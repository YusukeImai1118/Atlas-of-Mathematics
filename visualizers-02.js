(function () {
  "use strict";

  var COLORS = {
    cyan: "#38bdf8",
    gold: "#fbbf24",
    emerald: "#10b981",
    pink: "#ec4899",
    violet: "#a78bfa",
    orange: "#f97316",
    teal: "#2dd4bf",
    magenta: "#e879f9",
    white: "#f8fafc",
    slate: "#94a3b8",
    grid: "rgba(148, 163, 184, 0.22)",
    axis: "rgba(148, 163, 184, 0.42)",
    panel: "rgba(15, 23, 42, 0.72)"
  };

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function num(v, fallback) {
    var n = Number(v);
    return typeof n === "number" && isFinite(n) ? n : fallback;
  }

  function hypot2(a, b) {
    return Math.sqrt(a * a + b * b);
  }

  function hypot3(a, b, c) {
    return Math.sqrt(a * a + b * b + c * c);
  }

  function cosh(x) {
    var e = Math.exp(x);
    return (e + 1 / e) * 0.5;
  }

  function sinh(x) {
    var e = Math.exp(x);
    return (e - 1 / e) * 0.5;
  }

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function safeText(ctx, text, x, y, color, align, sizePx, weight) {
    if (!text) return;
    ctx.save();
    var sz = sizePx || 11.5;
    var wt = weight || "500";
    ctx.font = wt + " " + sz + "px system-ui, -apple-system, 'Segoe UI', sans-serif";
    var wCanvas = ctx.canvas ? ctx.canvas.width / (window.devicePixelRatio || 1) : 400;
    if (ctx._logicalW) wCanvas = ctx._logicalW;
    var hCanvas = ctx._logicalH || 196;
    var mw = ctx.measureText(text).width;
    var maxW = Math.max(40, wCanvas - 20);
    if (mw > maxW && sz > 10) {
      sz = Math.max(10, sz * (maxW / mw));
      ctx.font = wt + " " + sz.toFixed(1) + "px system-ui, -apple-system, 'Segoe UI', sans-serif";
      mw = ctx.measureText(text).width;
    }
    var al = align || "left";
    ctx.textAlign = al;
    ctx.textBaseline = "middle";
    var dx = x;
    if (al === "left") {
      dx = clamp(x, 10, Math.max(10, wCanvas - 10 - mw));
    } else if (al === "right") {
      dx = clamp(x, Math.min(wCanvas - 10, 10 + mw), wCanvas - 10);
    } else {
      var half = mw * 0.5;
      dx = clamp(x, 10 + half, Math.max(10 + half, wCanvas - 10 - half));
    }
    var dy = clamp(y, 10 + sz * 0.5, hCanvas - 10 - sz * 0.4);
    ctx.fillStyle = color || COLORS.white;
    ctx.fillText(text, dx, dy);
    ctx.restore();
  }

  function drawDot(ctx, x, y, r, color, glowAlpha) {
    ctx.save();
    if (glowAlpha && glowAlpha > 0) {
      ctx.beginPath();
      ctx.arc(x, y, r * 2.3, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = glowAlpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, lw, head) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var len = hypot2(dx, dy);
    if (len < 1e-3) return;
    var hl = Math.min(head || 7, len * 0.55);
    var ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw || 1.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(ang - 0.42), y2 - hl * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - hl * Math.cos(ang + 0.42), y2 - hl * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function project3D(p, rotY, rotX, cx, cy, scale, camDist) {
    var cyaw = Math.cos(rotY);
    var syaw = Math.sin(rotY);
    var x1 = p[0] * cyaw + p[2] * syaw;
    var z1 = -p[0] * syaw + p[2] * cyaw;
    var cp = Math.cos(rotX);
    var sp = Math.sin(rotX);
    var y2 = p[1] * cp - z1 * sp;
    var z2 = p[1] * sp + z1 * cp;
    var d = camDist || 3.8;
    var persp = d / Math.max(1.1, d - z2);
    return {
      x: cx + x1 * scale * persp,
      y: cy - y2 * scale * persp,
      z: z2,
      s: persp
    };
  }

  // Precompute Platonic solids once
  var PLATONIC_CACHE = null;
  function getPlatonicSolids() {
    if (PLATONIC_CACHE) return PLATONIC_CACHE;
    var phi = (1 + Math.sqrt(5)) * 0.5;

    function normVerts(verts) {
      return verts.map(function (v) {
        var L = hypot3(v[0], v[1], v[2]) || 1;
        return [v[0] / L, v[1] / L, v[2] / L];
      });
    }

    function edgesByMinDist(verts) {
      var minD2 = Infinity;
      var i, j;
      for (i = 0; i < verts.length; i++) {
        for (j = i + 1; j < verts.length; j++) {
          var dx = verts[i][0] - verts[j][0];
          var dy = verts[i][1] - verts[j][1];
          var dz = verts[i][2] - verts[j][2];
          var d2 = dx * dx + dy * dy + dz * dz;
          if (d2 > 1e-5 && d2 < minD2) minD2 = d2;
        }
      }
      var edges = [];
      var tol = minD2 * 1.18;
      for (i = 0; i < verts.length; i++) {
        for (j = i + 1; j < verts.length; j++) {
          var dx2 = verts[i][0] - verts[j][0];
          var dy2 = verts[i][1] - verts[j][1];
          var dz2 = verts[i][2] - verts[j][2];
          if (dx2 * dx2 + dy2 * dy2 + dz2 * dz2 <= tol) {
            edges.push([i, j]);
          }
        }
      }
      return edges;
    }

    // 1. Tetrahedron
    var tetV = normVerts([
      [1, 1, 1],
      [1, -1, -1],
      [-1, 1, -1],
      [-1, -1, 1]
    ]);
    var tetF = [
      [0, 1, 2],
      [0, 2, 3],
      [0, 3, 1],
      [1, 3, 2]
    ];

    // 2. Cube
    var cubeV = normVerts([
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
    ]);
    var cubeF = [
      [0, 1, 2, 3], [4, 5, 6, 7],
      [0, 1, 5, 4], [2, 3, 7, 6],
      [0, 3, 7, 4], [1, 2, 6, 5]
    ];

    // 3. Octahedron
    var octV = normVerts([
      [1, 0, 0], [-1, 0, 0],
      [0, 1, 0], [0, -1, 0],
      [0, 0, 1], [0, 0, -1]
    ]);
    var octF = [
      [0, 2, 4], [2, 1, 4], [1, 3, 4], [3, 0, 4],
      [2, 0, 5], [1, 2, 5], [3, 1, 5], [0, 3, 5]
    ];

    // 5. Icosahedron
    var icoRaw = [
      [0, 1, phi], [0, -1, phi], [0, 1, -phi], [0, -1, -phi],
      [1, phi, 0], [-1, phi, 0], [1, -phi, 0], [-1, -phi, 0],
      [phi, 0, 1], [-phi, 0, 1], [phi, 0, -1], [-phi, 0, -1]
    ];
    var icoV = normVerts(icoRaw);
    var icoE = edgesByMinDist(icoV);
    var adj = {};
    icoE.forEach(function (e) {
      adj[e[0] + "_" + e[1]] = true;
      adj[e[1] + "_" + e[0]] = true;
    });
    var icoF = [];
    var a, b, c;
    for (a = 0; a < 12; a++) {
      for (b = a + 1; b < 12; b++) {
        if (!adj[a + "_" + b]) continue;
        for (c = b + 1; c < 12; c++) {
          if (adj[a + "_" + c] && adj[b + "_" + c]) {
            icoF.push([a, b, c]);
          }
        }
      }
    }

    // 4. Dodecahedron as exact dual of Icosahedron
    var dodV = normVerts(icoF.map(function (f) {
      return [
        (icoV[f[0]][0] + icoV[f[1]][0] + icoV[f[2]][0]) / 3,
        (icoV[f[0]][1] + icoV[f[1]][1] + icoV[f[2]][1]) / 3,
        (icoV[f[0]][2] + icoV[f[1]][2] + icoV[f[2]][2]) / 3
      ];
    }));
    var dodF = [];
    for (var iv = 0; iv < 12; iv++) {
      var n = icoV[iv];
      var incident = [];
      for (var fi = 0; fi < icoF.length; fi++) {
        if (icoF[fi].indexOf(iv) !== -1) incident.push(fi);
      }
      // Build tangent basis orthogonal to n
      var ref = Math.abs(n[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0];
      var ux = n[1] * ref[2] - n[2] * ref[1];
      var uy = n[2] * ref[0] - n[0] * ref[2];
      var uz = n[0] * ref[1] - n[1] * ref[0];
      var uL = hypot3(ux, uy, uz) || 1;
      ux /= uL; uy /= uL; uz /= uL;
      var vx = n[1] * uz - n[2] * uy;
      var vy = n[2] * ux - n[0] * uz;
      var vz = n[0] * uy - n[1] * ux;
      incident.sort(function (f1, f2) {
        var p1 = dodV[f1];
        var p2 = dodV[f2];
        var a1 = Math.atan2(p1[0] * vx + p1[1] * vy + p1[2] * vz, p1[0] * ux + p1[1] * uy + p1[2] * uz);
        var a2 = Math.atan2(p2[0] * vx + p2[1] * vy + p2[2] * vz, p2[0] * ux + p2[1] * uy + p2[2] * uz);
        return a1 - a2;
      });
      dodF.push(incident);
    }

    PLATONIC_CACHE = {
      1: { name: "Tetrahedron", name_ja: "正四面体", V: 4, E: 6, F: 4, verts: tetV, edges: edgesByMinDist(tetV), faces: tetF, color: COLORS.cyan },
      2: { name: "Cube", name_ja: "正六面体 (立方体)", V: 8, E: 12, F: 6, verts: cubeV, edges: edgesByMinDist(cubeV), faces: cubeF, color: COLORS.gold },
      3: { name: "Octahedron", name_ja: "正八面体", V: 6, E: 12, F: 8, verts: octV, edges: edgesByMinDist(octV), faces: octF, color: COLORS.emerald },
      4: { name: "Dodecahedron", name_ja: "正十二面体", V: 20, E: 30, F: 12, verts: dodV, edges: edgesByMinDist(dodV), faces: dodF, color: COLORS.violet },
      5: { name: "Icosahedron", name_ja: "正二十面体", V: 12, E: 30, F: 20, verts: icoV, edges: icoE, faces: icoF, color: COLORS.pink }
    };
    return PLATONIC_CACHE;
  }

  // Euler-Maclaurin table for Riemann zeta on critical line s = 1/2 + i*t
  var ZETA_CACHE = null;
  function evalZetaCritical(t) {
    var M = 26;
    var sr = 0.5;
    var si = t;
    var sumR = 0;
    var sumI = 0;
    for (var k = 1; k < M; k++) {
      var invSqrt = 1 / Math.sqrt(k);
      var ang = -t * Math.log(k);
      sumR += invSqrt * Math.cos(ang);
      sumI += invSqrt * Math.sin(ang);
    }
    // M^{-s}
    var mInvSqrt = 1 / Math.sqrt(M);
    var mAng = -t * Math.log(M);
    var msR = mInvSqrt * Math.cos(mAng);
    var msI = mInvSqrt * Math.sin(mAng);

    // M^{1-s} / (s - 1) = (M * M^{-s}) / (-0.5 + i*t)
    var numR = M * msR;
    var numI = M * msI;
    var den = 0.25 + t * t;
    sumR += (numR * (-0.5) + numI * t) / den;
    sumI += (numI * (-0.5) - numR * t) / den;

    // + 0.5 * M^{-s}
    sumR += 0.5 * msR;
    sumI += 0.5 * msI;

    function cMul(ar, ai, br, bi) {
      return [ar * br - ai * bi, ar * bi + ai * br];
    }

    // Term B2: + (s / 12) * M^{-s-1}
    var invM = 1 / M;
    var invM2 = invM * invM;
    var t1 = cMul(sr, si, msR * invM / 12, msI * invM / 12);
    sumR += t1[0];
    sumI += t1[1];

    // Term B4: - s(s+1)(s+2)/720 * M^{-s-3}
    var p = cMul(sr, si, sr + 1, si);
    p = cMul(p[0], p[1], sr + 2, si);
    var f4 = -invM * invM2 / 720;
    var t2 = cMul(p[0], p[1], msR * f4, msI * f4);
    sumR += t2[0];
    sumI += t2[1];

    // Term B6: + s(s+1)(s+2)(s+3)(s+4)/30240 * M^{-s-5}
    p = cMul(p[0], p[1], sr + 3, si);
    p = cMul(p[0], p[1], sr + 4, si);
    var f6 = invM * invM2 * invM2 / 30240;
    var t3 = cMul(p[0], p[1], msR * f6, msI * f6);
    sumR += t3[0];
    sumI += t3[1];

    return [sumR, sumI];
  }

  function getZetaTable() {
    if (ZETA_CACHE) return ZETA_CACHE;
    var step = 0.04;
    var pts = [];
    for (var t = 0; t <= 34.201; t += step) {
      var z = evalZetaCritical(t);
      pts.push({ t: t, re: z[0], im: z[1] });
    }
    ZETA_CACHE = { step: step, pts: pts };
    return ZETA_CACHE;
  }

  window.MATH_ATLAS_VISUALIZERS_02 = {
    // =========================================================================
    // 18. viz_lie_flow
    // =========================================================================
    viz_lie_flow: {
      targets: ["str_lie", "str_compact_lie", "str_lie_algebra", "str_lie_exp", "noether_theorem"],
      title: "Continuous Lie Symmetry Flow exp(tX) & Invariant Orbits",
      title_ja: "連続リー対称性の流れ exp(tX) と不変軌道",
      animated: true,
      controls: [
        { key: "omega", label: "Generator Rate ω", label_ja: "生成子の速度 ω", min: -2.0, max: 2.0, step: 0.1, value: 1.0 },
        { key: "mode", label: "Group (0:SO(2), 1:SO(1,1))", label_ja: "群 (0:回転, 1:双曲ブースト)", min: 0, max: 1, step: 1, value: 0 }
      ],
      caption: function (params, lang) {
        var mode = Math.round(num(params.mode, 0));
        if (lang === "ja") {
          return mode === 0
            ? "リー代数の生成子 X が回転の流れ exp(tωX) を生み、各点は不変量 x² + y² = r² の円軌道上を滑らかに巡ります。"
            : "ローレンツ型の双曲ブーストでは光円錐 y = ±x を漸近線とし、不変量 x² − y² = c を保ったまま双曲線上を流れます。";
        }
        return mode === 0
          ? "Infinitesimal generator X exponentiates into continuous SO(2) rotations exp(tωX), carrying points along conserved circular orbits x² + y² = r²."
          : "Under SO(1,1) hyperbolic boosts, points flow along invariant hyperbolas x² − y² = c bounded by the light-cone asymptotes y = ±x.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var omega = clamp(num(params.omega, 1.0), -2.0, 2.0);
        var mode = Math.round(clamp(num(params.mode, 0), 0, 1));
        var t = num(timeSec, 0);

        var cx = w * 0.44;
        var cy = h * 0.53;
        var R = Math.min(w * 0.34, h * 0.39);

        // Axes
        ctx.strokeStyle = COLORS.axis;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - R * 1.18, cy);
        ctx.lineTo(cx + R * 1.18, cy);
        ctx.moveTo(cx, cy - R * 1.08);
        ctx.lineTo(cx, cy + R * 1.08);
        ctx.stroke();

        if (mode === 0) {
          // SO(2) concentric invariant circles
          var radii = [0.34, 0.64, 0.94];
          radii.forEach(function (rf, idx) {
            ctx.beginPath();
            ctx.arc(cx, cy, R * rf, 0, Math.PI * 2);
            ctx.strokeStyle = idx === 1 ? "rgba(56, 189, 248, 0.45)" : "rgba(148, 163, 184, 0.24)";
            ctx.lineWidth = idx === 1 ? 1.4 : 1;
            ctx.stroke();
          });

          // Tangent vector field X = (-y, x)
          for (var gx = -1; gx <= 1; gx += 0.5) {
            for (var gy = -1; gy <= 1; gy += 0.5) {
              var rad = hypot2(gx, gy);
              if (rad < 0.25 || rad > 1.08) continue;
              var px = cx + gx * R;
              var py = cy - gy * R;
              var vx = -gy * omega * 13;
              var vy = gx * omega * 13;
              if (Math.abs(omega) > 0.04) {
                drawArrow(ctx, px, py, px + vx, py - vy, "rgba(251, 191, 36, 0.55)", 1.2, 5);
              } else {
                drawDot(ctx, px, py, 1.8, "rgba(251, 191, 36, 0.45)", 0);
              }
            }
          }

          // Flowing particles on invariant circles
          radii.forEach(function (rf, rIdx) {
            var count = rIdx + 2;
            for (var k = 0; k < count; k++) {
              var baseAng = (k * Math.PI * 2) / count + rIdx * 0.7;
              var ang = baseAng + t * omega * 1.15;
              // Comet trail
              ctx.beginPath();
              for (var s = 0; s <= 12; s++) {
                var aTrail = ang - (s / 12) * omega * 0.34;
                var tx = cx + Math.cos(aTrail) * R * rf;
                var ty = cy - Math.sin(aTrail) * R * rf;
                if (s === 0) ctx.moveTo(tx, ty);
                else ctx.lineTo(tx, ty);
              }
              ctx.strokeStyle = rIdx === 1 ? COLORS.cyan : COLORS.emerald;
              ctx.globalAlpha = 0.55;
              ctx.lineWidth = 2.2;
              ctx.stroke();
              ctx.globalAlpha = 1;

              var hx = cx + Math.cos(ang) * R * rf;
              var hy = cy - Math.sin(ang) * R * rf;
              drawDot(ctx, hx, hy, 3.3, rIdx === 1 ? COLORS.cyan : COLORS.emerald, 0.28);
            }
          });
        } else {
          // SO(1,1) Lorentz boost: light cone y = +-x
          ctx.save();
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = "rgba(251, 191, 36, 0.42)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(cx - R, cy - R);
          ctx.lineTo(cx + R, cy + R);
          ctx.moveTo(cx - R, cy + R);
          ctx.lineTo(cx + R, cy - R);
          ctx.stroke();
          ctx.restore();

          // Invariant hyperbolas x^2 - y^2 = +-c^2
          var levels = [0.36, 0.66];
          var signs = [
            { sx: 1, sy: 0, col: "rgba(56, 189, 248, 0.42)", dot: COLORS.cyan },
            { sx: -1, sy: 0, col: "rgba(56, 189, 248, 0.42)", dot: COLORS.cyan },
            { sx: 0, sy: 1, col: "rgba(236, 72, 153, 0.36)", dot: COLORS.pink },
            { sx: 0, sy: -1, col: "rgba(236, 72, 153, 0.36)", dot: COLORS.pink }
          ];
          levels.forEach(function (cVal) {
            signs.forEach(function (sg) {
              ctx.beginPath();
              var started = false;
              for (var u = -1.25; u <= 1.25; u += 0.08) {
                var ch = cosh(u) * cVal;
                var sh = sinh(u) * cVal;
                var x = sg.sx !== 0 ? sg.sx * ch : sh;
                var y = sg.sx !== 0 ? sh : sg.sy * ch;
                if (Math.abs(x) > 1.12 || Math.abs(y) > 1.04) continue;
                var sxp = cx + x * R;
                var syp = cy - y * R;
                if (!started) {
                  ctx.moveTo(sxp, syp);
                  started = true;
                } else {
                  ctx.lineTo(sxp, syp);
                }
              }
              ctx.strokeStyle = sg.col;
              ctx.lineWidth = 1.3;
              ctx.stroke();

              // Moving boosted particle u(t) wrapped smoothly in [-1.1, 1.1]
              var span = 2.2;
              var raw = (((t * omega * 0.75 + cVal * 1.3) % span) + span) % span - 1.1;
              var bx = sg.sx !== 0 ? sg.sx * cosh(raw) * cVal : sinh(raw) * cVal;
              var by = sg.sx !== 0 ? sinh(raw) * cVal : sg.sy * cosh(raw) * cVal;
              if (Math.abs(bx) <= 1.08 && Math.abs(by) <= 1.0) {
                drawDot(ctx, cx + bx * R, cy - by * R, 3.2, sg.dot, 0.25);
              }
            });
          });

          // Tangent field X = (y, x)
          for (var hx2 = -0.9; hx2 <= 0.9; hx2 += 0.45) {
            for (var hy2 = -0.9; hy2 <= 0.9; hy2 += 0.45) {
              if (hypot2(hx2, hy2) < 0.25) continue;
              var px2 = cx + hx2 * R;
              var py2 = cy - hy2 * R;
              var vx2 = hy2 * omega * 11;
              var vy2 = hx2 * omega * 11;
              if (Math.abs(omega) > 0.04) {
                drawArrow(ctx, px2, py2, px2 + vx2, py2 - vy2, "rgba(16, 185, 129, 0.55)", 1.15, 4.8);
              }
            }
          }
        }

        // Info labels on right
        var rx = w - 12;
        safeText(ctx, mode === 0 ? "SO(2): exp(tωX)" : "SO(1,1): exp(tωX)", rx, 20, COLORS.cyan, "right", 12, "600");
        safeText(
          ctx,
          mode === 0
            ? (lang === "ja" ? "保存量: x² + y² = r²" : "Invariant: x² + y² = r²")
            : (lang === "ja" ? "保存量: x² − y² = c" : "Invariant: x² − y² = c"),
          rx,
          38,
          COLORS.gold,
          "right",
          11,
          "500"
        );
        safeText(ctx, "ω = " + omega.toFixed(1), rx, h - 16, COLORS.slate, "right", 11);
        ctx.restore();
      }
    },

    // =========================================================================
    // 19. viz_category_functor
    // =========================================================================
    viz_category_functor: {
      targets: ["str_categories", "str_functor", "str_nat_trans", "yoneda_lemma"],
      title: "Commutative Diagram, Functors F, G & Natural Transformation η",
      title_ja: "可換図式・関手 F, G と自然変換 η",
      animated: true,
      controls: [
        { key: "path", label: "Path (0:Both, 1:G(f)∘ηX, 2:ηY∘F(f))", label_ja: "経路 (0:両方, 1:上右, 2:下右)", min: 0, max: 2, step: 1, value: 0 }
      ],
      caption: function (params, lang) {
        var p = Math.round(num(params.path, 0));
        if (lang === "ja") {
          if (p === 1) return "上を通って右へ下る合成射 G(f) ∘ η_X を強調しています。F(X) から G(Y) へと構造を保って移ります。";
          if (p === 2) return "左を下って底を進む合成射 η_Y ∘ F(f) を強調しています。上右の経路と完全に同じ結果へ到達します。";
          return "関手 F, G が対象と射を写し、自然変換 η の2つの経路 G(f) ∘ η_X と η_Y ∘ F(f) の信号が同時に G(Y) で合流して可換性を示します。";
        }
        if (p === 1) return "Highlighting the top-then-right composite G(f) ∘ η_X from F(X) to G(Y).";
        if (p === 2) return "Highlighting the down-then-bottom composite η_Y ∘ F(f), which yields the exact same morphism as the top-right route.";
        return "Functors F and G map X → Y into a naturality square where synchronized pulses along G(f) ∘ η_X and η_Y ∘ F(f) arrive together at G(Y).";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var pathMode = Math.round(clamp(num(params.path, 0), 0, 2));
        var cyc = (num(timeSec, 0) * 0.55) % 1;

        var compact = w < 350;
        var xSrc = w * 0.16;
        var xF = w * 0.50;
        var xG = w * 0.82;
        var yTop = h * 0.30;
        var yBot = h * 0.76;
        var nodeR = compact ? 14 : 17;

        // Subtle category regions
        ctx.fillStyle = "rgba(30, 41, 59, 0.38)";
        ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(12, 14, w * 0.23, h - 28, 8) : ctx.rect(12, 14, w * 0.23, h - 28);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        var dLeft = w * 0.39;
        ctx.roundRect ? ctx.roundRect(dLeft, 14, w - 12 - dLeft, h - 28, 8) : ctx.rect(dLeft, 14, w - 12 - dLeft, h - 28);
        ctx.fill();
        ctx.stroke();

        safeText(ctx, lang === "ja" ? "圏 C" : "Cat C", xSrc, 25, COLORS.slate, "center", 10.5, "600");
        safeText(ctx, lang === "ja" ? "圏 D (自然性の四角形)" : "Cat D (Naturality Square)", (xF + xG) * 0.5, 25, COLORS.slate, "center", 10.5, "600");

        // Functor dashed guide arrows C -> D
        ctx.save();
        ctx.setLineDash([3, 4]);
        drawArrow(ctx, xSrc + nodeR + 4, yTop, xF - nodeR - 5, yTop, "rgba(167, 139, 250, 0.55)", 1.2, 5);
        drawArrow(ctx, xSrc + nodeR + 4, yBot, xF - nodeR - 5, yBot, "rgba(167, 139, 250, 0.55)", 1.2, 5);
        ctx.restore();
        safeText(ctx, "F, G", (xSrc + xF) * 0.5, (yTop + yBot) * 0.5, COLORS.violet, "center", 11, "600");

        // Source arrow X -> Y
        drawArrow(ctx, xSrc, yTop + nodeR + 2, xSrc, yBot - nodeR - 3, COLORS.white, 1.7, 6);
        safeText(ctx, "f", xSrc - 11, (yTop + yBot) * 0.5, COLORS.white, "center", 12, "600");

        var showTopRight = pathMode === 0 || pathMode === 1;
        var showDownBot = pathMode === 0 || pathMode === 2;

        // Top-Right path: eta_X (top) then G(f) (right)
        var col1 = showTopRight ? COLORS.gold : "rgba(148, 163, 184, 0.25)";
        drawArrow(ctx, xF + nodeR + 3, yTop, xG - nodeR - 4, yTop, col1, showTopRight ? 2.1 : 1.2, 6.5);
        drawArrow(ctx, xG, yTop + nodeR + 3, xG, yBot - nodeR - 4, col1, showTopRight ? 2.1 : 1.2, 6.5);
        safeText(ctx, "ηX", (xF + xG) * 0.5, yTop - 12, col1, "center", 11.5, "600");
        safeText(ctx, "G(f)", xG + (compact ? 14 : 20), (yTop + yBot) * 0.5, col1, "center", 11, "600");

        // Down-Bottom path: F(f) (left) then eta_Y (bottom)
        var col2 = showDownBot ? COLORS.cyan : "rgba(148, 163, 184, 0.25)";
        drawArrow(ctx, xF, yTop + nodeR + 3, xF, yBot - nodeR - 4, col2, showDownBot ? 2.1 : 1.2, 6.5);
        drawArrow(ctx, xF + nodeR + 3, yBot, xG - nodeR - 4, yBot, col2, showDownBot ? 2.1 : 1.2, 6.5);
        safeText(ctx, "F(f)", xF - (compact ? 15 : 20), (yTop + yBot) * 0.5, col2, "center", 11, "600");
        safeText(ctx, "ηY", (xF + xG) * 0.5, yBot + 13, col2, "center", 11.5, "600");

        // Nodes
        var nodes = [
          { x: xSrc, y: yTop, label: "X", stroke: COLORS.white },
          { x: xSrc, y: yBot, label: "Y", stroke: COLORS.white },
          { x: xF, y: yTop, label: "F(X)", stroke: COLORS.emerald },
          { x: xG, y: yTop, label: "G(X)", stroke: COLORS.gold },
          { x: xF, y: yBot, label: "F(Y)", stroke: COLORS.cyan },
          { x: xG, y: yBot, label: "G(Y)", stroke: COLORS.pink }
        ];
        nodes.forEach(function (nd) {
          ctx.beginPath();
          ctx.arc(nd.x, nd.y, nodeR, 0, Math.PI * 2);
          ctx.fillStyle = "#0b132b";
          ctx.fill();
          ctx.lineWidth = 1.8;
          ctx.strokeStyle = nd.stroke;
          ctx.stroke();
          safeText(ctx, nd.label, nd.x, nd.y, COLORS.white, "center", compact ? 10.5 : 11.5, "600");
        });

        // Synchronized pulses
        var travel = clamp(cyc / 0.82, 0, 1);
        // Source pulse
        var sy = yTop + nodeR + (yBot - yTop - 2 * nodeR) * travel;
        drawDot(ctx, xSrc, sy, 3.2, COLORS.white, 0.25);

        if (travel < 1) {
          var sLeg = travel < 0.5 ? travel * 2 : (travel - 0.5) * 2;
          if (showTopRight) {
            var p1x = travel < 0.5 ? xF + (xG - xF) * sLeg : xG;
            var p1y = travel < 0.5 ? yTop : yTop + (yBot - yTop) * sLeg;
            drawDot(ctx, p1x, p1y, 4.2, COLORS.gold, 0.38);
          }
          if (showDownBot) {
            var p2x = travel < 0.5 ? xF : xF + (xG - xF) * sLeg;
            var p2y = travel < 0.5 ? yTop + (yBot - yTop) * sLeg : yBot;
            drawDot(ctx, p2x, p2y, 4.2, COLORS.cyan, 0.38);
          }
        } else {
          // Commutative arrival ring at G(Y)
          var ring = (cyc - 0.82) / 0.18;
          ctx.beginPath();
          ctx.arc(xG, yBot, nodeR + ring * 10, 0, Math.PI * 2);
          ctx.strokeStyle = COLORS.emerald;
          ctx.globalAlpha = 1 - ring;
          ctx.lineWidth = 2.2;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        ctx.restore();
      }
    },

    // =========================================================================
    // 20. viz_pythagoras_proof
    // =========================================================================
    viz_pythagoras_proof: {
      targets: ["pythagoras", "spc_euclidean_elem", "spc_euclidean_space", "space"],
      title: "Pythagorean Dissection Proof a² + b² = c²",
      title_ja: "ピタゴラスの定理の面積移動証明 a² + b² = c²",
      animated: false,
      controls: [
        { key: "t", label: "Slide Triangles t", label_ja: "三角形の移動 t", min: 0, max: 1, step: 0.02, value: 0 },
        { key: "ratio", label: "Leg Ratio b/a", label_ja: "辺の比 b/a", min: 0.4, max: 0.8, step: 0.02, value: 0.58 }
      ],
      caption: function (params, lang) {
        var t = num(params.t, 0);
        if (lang === "ja") {
          return t < 0.5
            ? "1辺 a + b の正方形から4つの合同な直角三角形を除いた残りの面積は、中央の傾いた正方形 c² になっています。"
            : "4つの直角三角形を回転させずに平行移動するだけで、同じ空き面積が2つの正方形 a² と b² に分かれ、a² + b² = c² が一目で分かります。";
        }
        return t < 0.5
          ? "Inside the (a + b) × (a + b) outer square, four congruent right triangles frame a tilted inner square of area c²."
          : "Sliding the exact same four triangles without rotation rearranges the uncovered area into two squares a² and b², proving a² + b² = c².";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var t = clamp(num(params.t, 0), 0, 1);
        var ratio = clamp(num(params.ratio, 0.58), 0.4, 0.8);

        var L = Math.min(w * 0.48, h - 38);
        var x0 = clamp(w * 0.28 - L * 0.5, 16, w * 0.45);
        var y0 = (h - L) * 0.5 + 3;

        var a = L / (1 + ratio);
        var b = L - a;

        function smooth(u) {
          u = clamp(u, 0, 1);
          return u * u * (3 - 2 * u);
        }

        // 3 collision-free sliding stages
        var s1 = smooth(t / 0.36);
        var s2 = smooth((t - 0.36) / 0.32);
        var s3 = smooth((t - 0.68) / 0.32);

        // Background uncovered area inside outer square
        ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
        ctx.fillRect(x0, y0, L, L);

        // Highlight c^2 when near t=0 and a^2, b^2 when near t=1
        if (t < 0.15) {
          var alpha0 = (1 - t / 0.15) * 0.25;
          ctx.beginPath();
          ctx.moveTo(x0 + a, y0);
          ctx.lineTo(x0 + L, y0 + a);
          ctx.lineTo(x0 + b, y0 + L);
          ctx.lineTo(x0, y0 + b);
          ctx.closePath();
          ctx.fillStyle = "rgba(56, 189, 248, " + alpha0.toFixed(3) + ")";
          ctx.fill();
        }
        if (t > 0.85) {
          var alpha1 = ((t - 0.85) / 0.15) * 0.28;
          ctx.fillStyle = "rgba(16, 185, 129, " + alpha1.toFixed(3) + ")";
          ctx.fillRect(x0 + b, y0, a, a);
          ctx.fillStyle = "rgba(236, 72, 153, " + alpha1.toFixed(3) + ")";
          ctx.fillRect(x0, y0 + a, b, b);
        }

        // 4 congruent right triangles
        var tris = [
          // T1: slides diagonally by (s1*b, s1*a)
          [[s1 * b, s1 * a], [a + s1 * b, s1 * a], [s1 * b, b + s1 * a]],
          // T2: slides left by (-s2*a, 0)
          [[L - s2 * a, 0], [L - s2 * a, a], [a - s2 * a, 0]],
          // T3: stationary in bottom-right
          [[L, L], [b, L], [L, a]],
          // T4: slides up by (0, -s3*b)
          [[0, L - s3 * b], [0, b - s3 * b], [b, L - s3 * b]]
        ];

        tris.forEach(function (pts) {
          ctx.beginPath();
          ctx.moveTo(x0 + pts[0][0], y0 + pts[0][1]);
          ctx.lineTo(x0 + pts[1][0], y0 + pts[1][1]);
          ctx.lineTo(x0 + pts[2][0], y0 + pts[2][1]);
          ctx.closePath();
          ctx.fillStyle = "rgba(251, 191, 36, 0.34)";
          ctx.fill();
          ctx.strokeStyle = COLORS.gold;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        });

        // Outer square frame
        ctx.strokeStyle = COLORS.white;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(x0, y0, L, L);

        // Area labels inside squares
        if (t < 0.22) {
          safeText(ctx, "c²", x0 + L * 0.5, y0 + L * 0.5, COLORS.cyan, "center", 14, "700");
        } else if (t > 0.82) {
          safeText(ctx, "a²", x0 + b + a * 0.5, y0 + a * 0.5, COLORS.emerald, "center", 13, "700");
          safeText(ctx, "b²", x0 + b * 0.5, y0 + a + b * 0.5, COLORS.pink, "center", 12, "700");
        }

        // Outer dimension hints
        if (t < 0.12) {
          safeText(ctx, "a", x0 + a * 0.5, y0 - 8, COLORS.emerald, "center", 10.5, "600");
          safeText(ctx, "b", x0 + a + b * 0.5, y0 - 8, COLORS.pink, "center", 10.5, "600");
        } else if (t > 0.88) {
          safeText(ctx, "b", x0 + b * 0.5, y0 - 8, COLORS.pink, "center", 10.5, "600");
          safeText(ctx, "a", x0 + b + a * 0.5, y0 - 8, COLORS.emerald, "center", 10.5, "600");
        }

        // Right-side numerical verification panel
        var normA = 1 / hypot2(1, ratio);
        var normB = ratio * normA;
        var a2 = normA * normA;
        var b2 = normB * normB;
        var px = x0 + L + Math.max(14, (w - (x0 + L)) * 0.12);
        var barMax = Math.max(36, w - px - 18);
        var cyPanel = h * 0.26;

        safeText(ctx, "a² + b² = c²", px, cyPanel, COLORS.white, "left", 12.5, "700");

        // Stacked visual bar comparing a^2 + b^2 vs c^2
        var barY = cyPanel + 18;
        ctx.fillStyle = COLORS.emerald;
        ctx.fillRect(px, barY, barMax * a2, 10);
        ctx.fillStyle = COLORS.pink;
        ctx.fillRect(px + barMax * a2, barY, barMax * b2, 10);

        ctx.fillStyle = COLORS.cyan;
        ctx.fillRect(px, barY + 20, barMax, 10);

        safeText(ctx, "a²=" + a2.toFixed(2) + "  b²=" + b2.toFixed(2), px, barY + 44, COLORS.slate, "left", 10.5);
        safeText(ctx, "c²=" + (a2 + b2).toFixed(2) + (lang === "ja" ? " (不変)" : " (constant)"), px, barY + 62, COLORS.cyan, "left", 11, "600");
        safeText(
          ctx,
          t < 0.5
            ? (lang === "ja" ? "状態: 傾いた c²" : "State: Tilted c²")
            : (lang === "ja" ? "状態: 分離した a², b²" : "State: Split a² & b²"),
          px,
          barY + 82,
          COLORS.gold,
          "left",
          11,
          "600"
        );

        ctx.restore();
      }
    },

    // =========================================================================
    // 21. viz_conic_sections
    // =========================================================================
    viz_conic_sections: {
      targets: ["spc_conics"],
      title: "Conic Sections & Eccentricity e",
      title_ja: "円錐曲線と離心率 e",
      animated: false,
      controls: [
        { key: "ecc", label: "Eccentricity e", label_ja: "離心率 e", min: 0, max: 1.8, step: 0.05, value: 0.75 }
      ],
      caption: function (params, lang) {
        var e = num(params.ecc, 0.75);
        var kindEn = Math.abs(e) < 0.025 ? "Circle (e = 0)" : Math.abs(e - 1) < 0.025 ? "Parabola (e = 1)" : e < 1 ? "Ellipse (0 < e < 1)" : "Hyperbola (e > 1)";
        var kindJa = Math.abs(e) < 0.025 ? "円 (e = 0)" : Math.abs(e - 1) < 0.025 ? "放物線 (e = 1)" : e < 1 ? "楕円 (0 < e < 1)" : "双曲線 (e > 1)";
        if (lang === "ja") {
          return "平面の傾きを変えると切り口は " + kindJa + " になります。右図は焦点 F と準線からの距離の比 e が描く軌跡です。";
        }
        return "Tilting the slicing plane produces a " + kindEn + ", plotted on the right via its focus F and directrix ratio e.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var e = clamp(num(params.ecc, 0.75), 0, 1.8);

        // Left: Double cone side/3D view
        var lcx = w * 0.22;
        var lcy = h * 0.54;
        var coneH = h * 0.36;
        var coneR = Math.min(w * 0.15, coneH * 0.72);
        var coneSlope = coneH / coneR; // generator slope dz/dx

        // Upper & lower cone silhouettes
        ctx.beginPath();
        ctx.moveTo(lcx - coneR, lcy - coneH);
        ctx.lineTo(lcx + coneR, lcy + coneH);
        ctx.lineTo(lcx - coneR, lcy + coneH);
        ctx.lineTo(lcx + coneR, lcy - coneH);
        ctx.closePath();
        ctx.fillStyle = "rgba(56, 189, 248, 0.11)";
        ctx.fill();
        ctx.strokeStyle = "rgba(148, 163, 184, 0.48)";
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Top and bottom base ellipses
        ctx.beginPath();
        ctx.ellipse(lcx, lcy - coneH, coneR, coneR * 0.22, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(lcx, lcy + coneH, coneR, coneR * 0.22, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Slicing plane line: slope = e * coneSlope, passing through upper nappe at z0 = 0.45 * coneH
        var planeSlope = Math.min(e * coneSlope, coneSlope * 1.9);
        var zAnchor = coneH * (e > 1.02 ? 0.34 : 0.48);
        var dxSpan = coneR * 1.22;
        var px1 = lcx - dxSpan;
        var py1 = lcy - (zAnchor - planeSlope * dxSpan);
        var px2 = lcx + dxSpan;
        var py2 = lcy - (zAnchor + planeSlope * dxSpan);

        // Clip plane segment to cone bounding box vertically
        ctx.save();
        ctx.beginPath();
        ctx.rect(10, 14, w * 0.42 - 10, h - 24);
        ctx.clip();

        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(px1, py1);
        ctx.lineTo(px2, py2);
        ctx.stroke();
        ctx.restore();

        safeText(ctx, lang === "ja" ? "円錐の切断" : "Double Cone", lcx, 18, COLORS.slate, "center", 10.5, "600");

        // Right: 2D conic locus r(theta) = p / (1 + e cos theta)
        var rx0 = w * 0.45;
        var rx1 = w - 14;
        var ry0 = 26;
        var ry1 = h - 16;
        var rcx = (rx0 + rx1) * 0.5;
        var rcy = (ry0 + ry1) * 0.5;
        var boxW = rx1 - rx0;
        var boxH = ry1 - ry0;

        ctx.save();
        ctx.fillStyle = "rgba(15, 23, 42, 0.55)";
        ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
        ctx.beginPath();
        ctx.rect(rx0, ry0, boxW, boxH);
        ctx.fill();
        ctx.stroke();
        ctx.clip();

        // Axes inside right panel
        var fx = e < 1 ? rcx + boxW * 0.10 * e : rcx + boxW * 0.08;
        var fy = rcy;
        ctx.strokeStyle = COLORS.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(rx0, fy);
        ctx.lineTo(rx1, fy);
        ctx.moveTo(fx, ry0);
        ctx.lineTo(fx, ry1);
        ctx.stroke();

        // Choose semi-latus rectum p so vertex & curve stay nicely framed across all e in [0, 1.8]
        var pScale = Math.min(boxW, boxH) * (e <= 1 ? 0.30 * (1 + 0.15 * e) : 0.24);

        // Directrix x = fx + pScale / e (for e > 0.05)
        if (e > 0.08) {
          var dirX = fx + pScale / e;
          if (dirX < rx1 - 4) {
            ctx.save();
            ctx.setLineDash([4, 3]);
            ctx.strokeStyle = COLORS.pink;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(dirX, ry0);
            ctx.lineTo(dirX, ry1);
            ctx.stroke();
            ctx.restore();
          }
        }

        // Draw conic curve branches where |1 + e cos theta| > 0.04
        ctx.strokeStyle = COLORS.cyan;
        ctx.lineWidth = 2.2;
        var steps = 360;
        var penDown = false;
        ctx.beginPath();
        for (var i = 0; i <= steps; i++) {
          var th = (i / steps) * Math.PI * 2;
          var denom = 1 + e * Math.cos(th);
          if (Math.abs(denom) < 0.07) {
            penDown = false;
            continue;
          }
          // For parabola/ellipse denom > 0; for hyperbola denom < 0 gives second branch!
          var r = pScale / denom;
          if (Math.abs(r) > boxW * 1.6) {
            penDown = false;
            continue;
          }
          var x = fx + r * Math.cos(th);
          var y = fy - r * Math.sin(th);
          if (!penDown) {
            ctx.moveTo(x, y);
            penDown = true;
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        // Focus F dot
        drawDot(ctx, fx, fy, 3.4, COLORS.gold, 0.35);
        ctx.restore();

        // Type badge
        var typeText;
        var badgeCol;
        if (e < 0.025) {
          typeText = lang === "ja" ? "円  (e = 0)" : "Circle  (e = 0)";
          badgeCol = COLORS.emerald;
        } else if (Math.abs(e - 1) < 0.025) {
          typeText = lang === "ja" ? "放物線  (e = 1.00)" : "Parabola  (e = 1.00)";
          badgeCol = COLORS.gold;
        } else if (e < 1) {
          typeText = (lang === "ja" ? "楕円  e = " : "Ellipse  e = ") + e.toFixed(2);
          badgeCol = COLORS.cyan;
        } else {
          typeText = (lang === "ja" ? "双曲線  e = " : "Hyperbola  e = ") + e.toFixed(2);
          badgeCol = COLORS.pink;
        }
        safeText(ctx, typeText, rcx, 16, badgeCol, "center", 11.5, "700");
        safeText(ctx, "F", clamp(fx - 9, rx0 + 8, rx1 - 12), clamp(fy + 11, ry0 + 10, ry1 - 8), COLORS.gold, "center", 10.5, "700");

        ctx.restore();
      }
    },

    // =========================================================================
    // 22. viz_gaussian_curvature
    // =========================================================================
    viz_gaussian_curvature: {
      targets: ["spc_curvature", "spc_riemannian", "spc_non_euclidean", "triangle_180", "gauss_bonnet"],
      title: "Gaussian Curvature K & Geodesic Triangle Angle Sum",
      title_ja: "ガウス曲率 K と測地線三角形の内角の和",
      animated: false,
      controls: [
        { key: "K", label: "Curvature K", label_ja: "ガウス曲率 K", min: -1.0, max: 1.0, step: 0.05, value: 0.7 },
        { key: "yaw", label: "View Angle", label_ja: "視点の回転", min: -0.8, max: 0.8, step: 0.05, value: 0.35 }
      ],
      caption: function (params, lang) {
        var K = num(params.K, 0.7);
        if (lang === "ja") {
          if (Math.abs(K) < 0.03) return "曲率 K = 0 の平坦なユークリッド平面では、三角形の内角の和 α + β + γ はちょうど 180° です。";
          return K > 0
            ? "正の曲率 K > 0 の球面・ドーム上では測地線が外側へ膨らみ、三角形の内角の和は 180° より大きくなります。"
            : "負の曲率 K < 0 の鞍型曲面では測地線が内側へくびれ、三角形の内角の和は 180° より小さくなります。";
        }
        if (Math.abs(K) < 0.03) return "On a flat Euclidean plane (K = 0), straight geodesics form a triangle with angle sum α + β + γ = 180°.";
        return K > 0
          ? "On a positively curved dome (K > 0), geodesic sides bow outward so α + β + γ exceeds 180° by Gauss–Bonnet."
          : "On a negatively curved saddle (K < 0), geodesic sides pinch inward so α + β + γ drops below 180°.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var K = clamp(num(params.K, 0.7), -1.0, 1.0);
        var yaw = clamp(num(params.yaw, 0.35), -0.8, 0.8);

        var cx = w * 0.45;
        var cy = h * 0.55 + (K > 0 ? -h * 0.05 * K : 0);
        var scale = Math.min(w * 0.25, h * 0.36);
        var rotY = yaw + 0.45;
        var rotX = 0.52;

        // Smooth surface morphing Saddle (K<0) -> Flat Plane (K=0) -> Dome (K>0)
        // At K>=0: y3d = 0.42 * K * (1 - u^2 - v^2) - 0.15*K; at K<0: y3d = 0.42 * (-K) * (u^2 - v^2)
        function surfPoint(u, v) {
          var zHeight = K >= 0 ? -0.46 * K * (u * u + v * v) + 0.18 * K : 0.44 * (-K) * (u * u - v * v);
          return project3D([u, zHeight, v], rotY, rotX, cx, cy, scale, 4.2);
        }

        // Draw wireframe grid u, v in [-1, 1]
        var N = 8;
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
        var i, j;
        for (i = 0; i <= N; i++) {
          var u0 = -1 + (2 * i) / N;
          ctx.beginPath();
          for (j = 0; j <= 16; j++) {
            var v0 = -1 + (2 * j) / 16;
            var p = surfPoint(u0, v0);
            if (j === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
        for (i = 0; i <= N; i++) {
          var v1 = -1 + (2 * i) / N;
          ctx.beginPath();
          for (j = 0; j <= 16; j++) {
            var u1 = -1 + (2 * j) / 16;
            var p2 = surfPoint(u1, v1);
            if (j === 0) ctx.moveTo(p2.x, p2.y);
            else ctx.lineTo(p2.x, p2.y);
          }
          ctx.stroke();
        }

        // Geodesic triangle vertices in parameter domain (u, v)
        var vertsUV = [
          [0.0, -0.72],
          [0.68, 0.48],
          [-0.68, 0.48]
        ];

        function geodesicUV(A, B, s) {
          var lu = A[0] + (B[0] - A[0]) * s;
          var lv = A[1] + (B[1] - A[1]) * s;
          // Bow outward from centroid (0, 0.08) for K > 0, pinch inward for K < 0
          var bulge = 4 * s * (1 - s) * 0.24 * K;
          var du = lu;
          var dv = lv - 0.08;
          return [lu + du * bulge, lv + dv * bulge];
        }

        // Fill & stroke curved triangle on surface
        var triPts = [];
        for (var edge = 0; edge < 3; edge++) {
          var A = vertsUV[edge];
          var B = vertsUV[(edge + 1) % 3];
          for (var st = 0; st < 20; st++) {
            var uv = geodesicUV(A, B, st / 20);
            triPts.push(surfPoint(uv[0], uv[1]));
          }
        }

        ctx.beginPath();
        triPts.forEach(function (pt, idx) {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.closePath();
        var triColor = Math.abs(K) < 0.03 ? COLORS.gold : K > 0 ? COLORS.cyan : COLORS.pink;
        ctx.fillStyle = Math.abs(K) < 0.03 ? "rgba(251, 191, 36, 0.22)" : K > 0 ? "rgba(56, 189, 248, 0.24)" : "rgba(236, 72, 153, 0.24)";
        ctx.fill();
        ctx.strokeStyle = triColor;
        ctx.lineWidth = 2.3;
        ctx.stroke();

        // Vertex dots
        vertsUV.forEach(function (v) {
          var pv = surfPoint(v[0], v[1]);
          drawDot(ctx, pv.x, pv.y, 3.3, COLORS.gold, 0.3);
        });

        // HUD readout
        var angleSum = 180 + K * 42;
        var cmp = Math.abs(K) < 0.025 ? "= 180°" : K > 0 ? "> 180°" : "< 180°";
        var shapeLabel = Math.abs(K) < 0.025
          ? (lang === "ja" ? "平面 (K = 0)" : "Flat Plane (K = 0)")
          : K > 0
            ? (lang === "ja" ? "球面・ドーム (K > 0)" : "Dome / Sphere (K > 0)")
            : (lang === "ja" ? "双曲・鞍型 (K < 0)" : "Saddle (K < 0)");

        safeText(ctx, shapeLabel, 14, 18, triColor, "left", 11.5, "700");
        safeText(ctx, "K = " + K.toFixed(2), w - 14, 18, COLORS.slate, "right", 11, "600");
        safeText(ctx, "α + β + γ ≈ " + angleSum.toFixed(0) + "°  (" + cmp + ")", w - 14, h - 16, COLORS.gold, "right", 11.5, "700");

        ctx.restore();
      }
    },

    // =========================================================================
    // 23. viz_platonic_euler
    // =========================================================================
    viz_platonic_euler: {
      targets: ["euler_polyhedron", "spc_platonic", "spc_convex_polyhedron", "five_platonic", "spc_euler_characteristic"],
      title: "3D Platonic Solids & Euler's Formula V − E + F = 2",
      title_ja: "5つの正多面体とオイラーの多面体定理 V − E + F = 2",
      animated: true,
      controls: [
        { key: "solid", label: "Platonic Solid (1-5)", label_ja: "正多面体 (1〜5)", min: 1, max: 5, step: 1, value: 4 }
      ],
      caption: function (params, lang) {
        var idx = clamp(Math.round(num(params.solid, 4)), 1, 5);
        var s = getPlatonicSolids()[idx];
        if (lang === "ja") {
          return s.name_ja + " は頂点 V=" + s.V + "、辺 E=" + s.E + "、面 F=" + s.F + " を持ち、常にオイラー標数 V − E + F = 2 が成り立ちます。";
        }
        return "The " + s.name + " has V = " + s.V + " vertices, E = " + s.E + " edges, and F = " + s.F + " faces, verifying V − E + F = 2.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var idx = clamp(Math.round(num(params.solid, 4)), 1, 5);
        var solid = getPlatonicSolids()[idx];
        var t = num(timeSec, 0);

        var cx = w * 0.33;
        var cy = h * 0.52;
        var scale = Math.min(w * 0.23, h * 0.37);
        var rotY = t * 0.65;
        var rotX = 0.42 + Math.sin(t * 0.4) * 0.18;

        var proj = solid.verts.map(function (v) {
          return project3D(v, rotY, rotX, cx, cy, scale, 3.7);
        });

        // Depth-sort faces back-to-front
        var sortedFaces = solid.faces.map(function (f) {
          var zAvg = 0;
          for (var i = 0; i < f.length; i++) zAvg += proj[f[i]].z;
          return { indices: f, z: zAvg / f.length };
        }).sort(function (a, b) {
          return a.z - b.z;
        });

        sortedFaces.forEach(function (face) {
          var f = face.indices;
          ctx.beginPath();
          for (var i = 0; i < f.length; i++) {
            var p = proj[f[i]];
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.closePath();
          var shade = clamp(0.06 + (face.z + 1) * 0.08, 0.04, 0.22);
          ctx.fillStyle = solid.color;
          ctx.globalAlpha = shade;
          ctx.fill();
          ctx.globalAlpha = 1;
        });

        // Depth-shaded edges
        var sortedEdges = solid.edges.map(function (e) {
          return { a: e[0], b: e[1], z: (proj[e[0]].z + proj[e[1]].z) * 0.5 };
        }).sort(function (x, y) {
          return x.z - y.z;
        });

        sortedEdges.forEach(function (ed) {
          var p1 = proj[ed.a];
          var p2 = proj[ed.b];
          var bright = clamp(0.32 + (ed.z + 0.9) * 0.42, 0.22, 0.98);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = solid.color;
          ctx.globalAlpha = bright;
          ctx.lineWidth = 1.1 + bright * 0.9;
          ctx.stroke();
          ctx.globalAlpha = 1;
        });

        // Vertices
        proj.forEach(function (p) {
          var alpha = clamp(0.4 + (p.z + 0.8) * 0.4, 0.3, 1);
          ctx.globalAlpha = alpha;
          drawDot(ctx, p.x, p.y, 2.4, COLORS.white, 0.15);
          ctx.globalAlpha = 1;
        });

        // Right-side Euler formula HUD
        var rx = w * 0.60;
        safeText(ctx, lang === "ja" ? solid.name_ja : solid.name, rx, h * 0.22, solid.color, "left", 13, "700");
        safeText(ctx, (lang === "ja" ? "頂点 V = " : "Vertices V = ") + solid.V, rx, h * 0.40, COLORS.white, "left", 11.5);
        safeText(ctx, (lang === "ja" ? "辺   E = " : "Edges    E = ") + solid.E, rx, h * 0.53, COLORS.slate, "left", 11.5);
        safeText(ctx, (lang === "ja" ? "面   F = " : "Faces    F = ") + solid.F, rx, h * 0.66, COLORS.white, "left", 11.5);
        safeText(
          ctx,
          solid.V + " − " + solid.E + " + " + solid.F + " = 2",
          rx,
          h * 0.83,
          COLORS.gold,
          "left",
          12.5,
          "700"
        );

        ctx.restore();
      }
    },

    // =========================================================================
    // 24. viz_mobius_strip
    // =========================================================================
    viz_mobius_strip: {
      targets: ["spc_top_spaces", "spc_manifolds"],
      title: "Möbius Strip & Non-Orientable Normal Transport",
      title_ja: "メビウスの帯と向き付け不可能な法線ベクトルの移動",
      animated: true,
      controls: [
        { key: "twists", label: "Half-Twists (0, 1, 2)", label_ja: "半ひねりの数 (0, 1, 2)", min: 0, max: 2, step: 1, value: 1 }
      ],
      caption: function (params, lang) {
        var tw = Math.round(num(params.twists, 1));
        if (lang === "ja") {
          if (tw === 0) return "ひねり 0 の円筒面は表と裏が分かれた向き付け可能な曲面で、法線矢印は1周すると同じ向きに戻ります。";
          if (tw === 1) return "180°の半ひねりを持つメビウスの帯では、法線矢印が中心線を1周すると上下が反転し、表裏の区別がないことが分かります。";
          return "360°ひねった帯は表と裏の2面を持ち、法線矢印は1周すると元の向きに戻ります。";
        }
        if (tw === 0) return "With 0 twists (a cylinder), the surface is orientable and the transported normal arrow returns upright after 1 lap.";
        if (tw === 1) return "With 1 half-twist (Möbius strip), gliding the normal arrow around 1 full lap flips it upside-down, showing non-orientability.";
        return "With 2 half-twists (a full 360° twist), the strip becomes two-sided and orientable again, restoring the normal after 1 lap.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var twists = clamp(Math.round(num(params.twists, 1)), 0, 2);
        var t = num(timeSec, 0);

        var cx = w * 0.46;
        var cy = h * 0.54;
        var scale = Math.min(w * 0.25, h * 0.36);
        var R = 1.05;
        var ws = 0.38;
        var rotY = 0.55;
        var rotX = 0.56;

        function stripPt(u, v) {
          var alpha = (twists * u) * 0.5;
          var rad = R + ws * v * Math.cos(alpha);
          // Map math (X, Y, Z_up) -> 3D viewer (X, Z_up, Y)
          var X = rad * Math.cos(u);
          var Y = rad * Math.sin(u);
          var Z = ws * v * Math.sin(alpha);
          return project3D([X, Z, Y], rotY, rotX, cx, cy, scale, 4.4);
        }

        function normalTip(u, len) {
          var alpha = (twists * u) * 0.5;
          var cx3 = R * Math.cos(u);
          var cy3 = R * Math.sin(u);
          var nx = -Math.sin(alpha) * Math.cos(u);
          var ny = -Math.sin(alpha) * Math.sin(u);
          var nz = Math.cos(alpha);
          return {
            base: project3D([cx3, 0, cy3], rotY, rotX, cx, cy, scale, 4.4),
            tip: project3D([cx3 + len * nx, len * nz, cy3 + len * ny], rotY, rotX, cx, cy, scale, 4.4),
            nz: nz
          };
        }

        // Draw wireframe quads depth-sorted
        var Nu = 44;
        var Nv = 4;
        var quads = [];
        for (var i = 0; i < Nu; i++) {
          var u0 = (i / Nu) * Math.PI * 2;
          var u1 = ((i + 1) / Nu) * Math.PI * 2;
          for (var j = 0; j < Nv; j++) {
            var v0 = -1 + (2 * j) / Nv;
            var v1 = -1 + (2 * (j + 1)) / Nv;
            var p00 = stripPt(u0, v0);
            var p10 = stripPt(u1, v0);
            var p11 = stripPt(u1, v1);
            var p01 = stripPt(u0, v1);
            quads.push({
              pts: [p00, p10, p11, p01],
              z: (p00.z + p10.z + p11.z + p01.z) * 0.25,
              edgeOuter: j === 0 || j === Nv - 1
            });
          }
        }
        quads.sort(function (a, b) {
          return a.z - b.z;
        });

        quads.forEach(function (q) {
          ctx.beginPath();
          ctx.moveTo(q.pts[0].x, q.pts[0].y);
          ctx.lineTo(q.pts[1].x, q.pts[1].y);
          ctx.lineTo(q.pts[2].x, q.pts[2].y);
          ctx.lineTo(q.pts[3].x, q.pts[3].y);
          ctx.closePath();
          ctx.fillStyle = twists === 1 ? "rgba(56, 189, 248, 0.14)" : "rgba(167, 139, 250, 0.14)";
          ctx.fill();
          ctx.strokeStyle = "rgba(148, 163, 184, 0.26)";
          ctx.lineWidth = 0.8;
          ctx.stroke();
        });

        // Centerline loop
        ctx.beginPath();
        for (var k = 0; k <= 64; k++) {
          var uc = (k / 64) * Math.PI * 2;
          var pc = stripPt(uc, 0);
          if (k === 0) ctx.moveTo(pc.x, pc.y);
          else ctx.lineTo(pc.x, pc.y);
        }
        ctx.strokeStyle = "rgba(251, 191, 36, 0.55)";
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Reference initial normal at u = 0 (always pointing UP)
        var refN = normalTip(0, 0.52);
        drawArrow(ctx, refN.base.x, refN.base.y, refN.tip.x, refN.tip.y, "rgba(16, 185, 129, 0.65)", 1.6, 5.5);

        // Moving normal over 2 full laps [0, 4*pi]
        var uAnim = (t * 1.35) % (Math.PI * 4);
        var lap = uAnim >= Math.PI * 2 ? 2 : 1;
        var curN = normalTip(uAnim, 0.56);
        var arrowCol = twists === 1 && lap === 2 ? COLORS.pink : COLORS.gold;
        drawDot(ctx, curN.base.x, curN.base.y, 3.2, arrowCol, 0.3);
        drawArrow(ctx, curN.base.x, curN.base.y, curN.tip.x, curN.tip.y, arrowCol, 2.4, 7);

        // Status labels
        var orientStr = twists === 1
          ? (lang === "ja" ? "メビウスの帯 (向き付け不可能)" : "Möbius Strip (Non-Orientable)")
          : twists === 0
            ? (lang === "ja" ? "円筒 (向き付け可能)" : "Cylinder (Orientable)")
            : (lang === "ja" ? "360°ひねり (向き付け可能)" : "Full 360° Twist (Orientable)");
        safeText(ctx, orientStr, 14, 18, twists === 1 ? COLORS.cyan : COLORS.violet, "left", 11.5, "700");

        var lapStatus = twists === 1
          ? (lap === 1
            ? (lang === "ja" ? "1周目: 移動中" : "Lap 1: Normal upright")
            : (lang === "ja" ? "2周目: 法線が反転" : "Lap 2: Normal flipped"))
          : (lang === "ja" ? "1周で元の向きに復帰" : "Normal restored each lap");
        safeText(ctx, lapStatus, w - 14, h - 16, arrowCol, "right", 11, "600");

        ctx.restore();
      }
    },

    // =========================================================================
    // 25. viz_torus_knot
    // =========================================================================
    viz_torus_knot: {
      targets: ["spc_knot", "spc_homotopy"],
      title: "3D (p, q) Torus Knot & Winding Numbers",
      title_ja: "3次元 (p, q) トーラス結び目と巻き数",
      animated: true,
      controls: [
        { key: "p", label: "Longitudinal Winds p", label_ja: "経線方向の巻き数 p", min: 1, max: 5, step: 1, value: 2 },
        { key: "q", label: "Meridional Winds q", label_ja: "子午線方向の巻き数 q", min: 2, max: 7, step: 1, value: 3 }
      ],
      caption: function (params, lang) {
        var p = Math.round(num(params.p, 2));
        var q = Math.round(num(params.q, 3));
        var g = gcd(p, q);
        if (lang === "ja") {
          return g === 1
            ? "(" + p + ", " + q + ") トーラス結び目は、トーラスの穴の周りを " + p + " 回、管の断面を " + q + " 回巻いて閉じる1本の結び目です。"
            : "p と q の最大公約数が " + g + " のため、" + g + " 本の閉曲線が互いに絡み合うトーラス絡み目になります。";
        }
        return g === 1
          ? "The (" + p + ", " + q + ") torus knot winds " + p + " times longitudinally and " + q + " times meridionally as a single closed loop."
          : "Because gcd(" + p + ", " + q + ") = " + g + ", the curve splits into a " + g + "-component linked torus link.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var p = clamp(Math.round(num(params.p, 2)), 1, 5);
        var q = clamp(Math.round(num(params.q, 3)), 2, 7);
        var t = num(timeSec, 0);

        var cx = w * 0.46;
        var cy = h * 0.53;
        var scale = Math.min(w * 0.24, h * 0.35);
        var R = 1.02;
        var r = 0.40;
        var rotY = t * 0.42;
        var rotX = 0.55;

        function torusPt(u, v) {
          var rad = R + r * Math.cos(v);
          return project3D([rad * Math.cos(u), r * Math.sin(v), rad * Math.sin(u)], rotY, rotX, cx, cy, scale, 4.3);
        }

        // Faint wireframe torus
        ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
        ctx.lineWidth = 0.85;
        var iu, iv;
        for (iu = 0; iu < 16; iu++) {
          var u0 = (iu / 16) * Math.PI * 2;
          ctx.beginPath();
          for (iv = 0; iv <= 20; iv++) {
            var pt = torusPt(u0, (iv / 20) * Math.PI * 2);
            if (iv === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();
        }
        for (iv = 0; iv < 8; iv++) {
          var v0 = (iv / 8) * Math.PI * 2;
          ctx.beginPath();
          for (iu = 0; iu <= 36; iu++) {
            var pt2 = torusPt((iu / 36) * Math.PI * 2, v0);
            if (iu === 0) ctx.moveTo(pt2.x, pt2.y);
            else ctx.lineTo(pt2.x, pt2.y);
          }
          ctx.stroke();
        }

        var g = gcd(p, q);
        var p1 = p / g;
        var q1 = q / g;
        var palette = [COLORS.cyan, COLORS.gold, COLORS.pink, COLORS.emerald, COLORS.violet];
        var segs = [];
        var steps = Math.max(160, (p1 + q1) * 34);

        for (var comp = 0; comp < g; comp++) {
          var phaseShift = (comp * Math.PI * 2) / q;
          var col = palette[comp % palette.length];
          var prev = null;
          for (var s = 0; s <= steps; s++) {
            var th = (s / steps) * Math.PI * 2;
            var cur = torusPt(p1 * th, q1 * th + phaseShift);
            if (prev) {
              segs.push({
                x1: prev.x,
                y1: prev.y,
                x2: cur.x,
                y2: cur.y,
                z: (prev.z + cur.z) * 0.5,
                col: col
              });
            }
            prev = cur;
          }
        }

        // Sort segments back-to-front so over/under crossings have crisp dark halos
        segs.sort(function (a, b) {
          return a.z - b.z;
        });

        segs.forEach(function (sg) {
          // Dark crossing casing
          ctx.beginPath();
          ctx.moveTo(sg.x1, sg.y1);
          ctx.lineTo(sg.x2, sg.y2);
          ctx.strokeStyle = "#050918";
          ctx.lineWidth = 5.2;
          ctx.lineCap = "round";
          ctx.stroke();

          // Bright core
          ctx.beginPath();
          ctx.moveTo(sg.x1, sg.y1);
          ctx.lineTo(sg.x2, sg.y2);
          ctx.strokeStyle = sg.col;
          ctx.lineWidth = 2.6;
          ctx.stroke();
        });

        // Traveling spark along primary component
        var sparkT = (t * 0.9) % (Math.PI * 2);
        var sp = torusPt(p1 * sparkT, q1 * sparkT);
        drawDot(ctx, sp.x, sp.y, 3.6, COLORS.white, 0.4);

        var nameStr = p === 2 && q === 3
          ? (lang === "ja" ? "(2, 3) 三葉結び目" : "(2, 3) Trefoil Knot")
          : p === 1
            ? (lang === "ja" ? "(" + p + ", " + q + ") 自明な結び目" : "(" + p + ", " + q + ") Unknot")
            : g === 1
              ? (lang === "ja" ? "(" + p + ", " + q + ") トーラス結び目" : "(" + p + ", " + q + ") Torus Knot")
              : (lang === "ja" ? "(" + p + ", " + q + ") " + g + "成分の絡み目" : "(" + p + ", " + q + ") " + g + "-Link");

        safeText(ctx, nameStr, 14, 18, COLORS.cyan, "left", 11.5, "700");
        safeText(ctx, "p = " + p + ", q = " + q, w - 14, h - 16, COLORS.gold, "right", 11, "600");

        ctx.restore();
      }
    },

    // =========================================================================
    // 26. viz_elliptic_curve
    // =========================================================================
    viz_elliptic_curve: {
      targets: ["spc_elliptic_curves", "bsd_conjecture", "fermat_modularity"],
      title: "Elliptic Curve Group Law P + Q",
      title_ja: "楕円曲線 y² = x³ − 2x + 2 の群演算 P + Q",
      animated: false,
      controls: [
        { key: "xP", label: "Point P (xP)", label_ja: "点 P の x座標", min: -1.25, max: 1.8, step: 0.05, value: -0.9 },
        { key: "xQ", label: "Point Q (xQ)", label_ja: "点 Q の x座標", min: -1.1, max: 2.0, step: 0.05, value: 0.35 }
      ],
      caption: function (params, lang) {
        if (lang === "ja") {
          return "楕円曲線上の2点 P, Q を結ぶ直線が曲線と再び交わる点を R' とし、x 軸に関して対称に折り返した点が和 P + Q と定義されます。";
        }
        return "The line through P and Q intersects y² = x³ − 2x + 2 at a third point R', whose vertical reflection across the x-axis defines P + Q.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var xP = clamp(num(params.xP, -0.9), -1.25, 1.8);
        var xQ = clamp(num(params.xQ, 0.35), -1.1, 2.0);

        function fCubic(x) {
          return x * x * x - 2 * x + 2;
        }

        var yP = Math.sqrt(Math.max(0, fCubic(xP)));
        var yQ = Math.sqrt(Math.max(0, fCubic(xQ)));

        var m;
        if (Math.abs(xQ - xP) < 1e-4) {
          m = (3 * xP * xP - 2) / Math.max(1e-4, 2 * yP);
        } else {
          m = (yQ - yP) / (xQ - xP);
        }
        var xR = m * m - xP - xQ;
        var yRprime = yP + m * (xR - xP);
        var ySum = -yRprime;

        // Dynamic framing so P, Q, R', and P+Q always stay comfortably inside viewport
        var xMin = -2.15;
        var xMax = Math.max(2.75, xR + 0.45);
        var yBound = Math.max(3.35, Math.abs(yRprime) + 0.65, yQ + 0.5);

        var padL = 22;
        var padR = 18;
        var padT = 20;
        var padB = 18;
        var pw = w - padL - padR;
        var ph = h - padT - padB;

        function toX(x) {
          return padL + ((x - xMin) / (xMax - xMin)) * pw;
        }
        function toY(y) {
          return padT + ((yBound - y) / (2 * yBound)) * ph;
        }

        // Axes
        ctx.strokeStyle = COLORS.axis;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padL, toY(0));
        ctx.lineTo(w - padR, toY(0));
        ctx.moveTo(toX(0), padT);
        ctx.lineTo(toX(0), h - padB);
        ctx.stroke();

        // Plot elliptic curve y = +-sqrt(x^3 - 2x + 2) from root xRoot = -1.76929235
        var xRoot = -1.76929235;
        ctx.strokeStyle = COLORS.cyan;
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        var steps = 160;
        var k;
        for (k = steps; k >= 0; k--) {
          var u = k / steps;
          var xUpper = xRoot + u * u * (xMax - xRoot);
          var yVal = Math.sqrt(Math.max(0, fCubic(xUpper)));
          var sx = toX(xUpper);
          var sy = toY(yVal);
          if (k === steps) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        for (k = 1; k <= steps; k++) {
          var u2 = k / steps;
          var xLower = xRoot + u2 * u2 * (xMax - xRoot);
          var yVal2 = -Math.sqrt(Math.max(0, fCubic(xLower)));
          ctx.lineTo(toX(xLower), toY(yVal2));
        }
        ctx.stroke();

        // Secant / tangent line across viewport
        ctx.save();
        ctx.beginPath();
        ctx.rect(padL, padT, pw, ph);
        ctx.clip();
        ctx.strokeStyle = "rgba(251, 191, 36, 0.78)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(toX(xMin), toY(yP + m * (xMin - xP)));
        ctx.lineTo(toX(xMax), toY(yP + m * (xMax - xP)));
        ctx.stroke();
        ctx.restore();

        // Dashed vertical reflection R' -> P + Q
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = COLORS.pink;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(toX(xR), toY(yRprime));
        ctx.lineTo(toX(xR), toY(ySum));
        ctx.stroke();
        ctx.restore();

        // Points
        drawDot(ctx, toX(xP), toY(yP), 3.8, COLORS.gold, 0.3);
        drawDot(ctx, toX(xQ), toY(yQ), 3.8, COLORS.gold, 0.3);
        drawDot(ctx, toX(xR), toY(yRprime), 3.5, COLORS.violet, 0.25);
        drawDot(ctx, toX(xR), toY(ySum), 4.2, COLORS.emerald, 0.38);

        safeText(ctx, "P", toX(xP) - 8, toY(yP) - 10, COLORS.gold, "center", 11, "700");
        safeText(ctx, "Q", toX(xQ) - 8, toY(yQ) - 10, COLORS.gold, "center", 11, "700");
        safeText(ctx, "R'", toX(xR) + 12, toY(yRprime) - 8, COLORS.violet, "left", 10.5, "600");
        safeText(ctx, "P+Q", toX(xR) + 12, toY(ySum) + 8, COLORS.emerald, "left", 11, "700");

        safeText(ctx, "y² = x³ − 2x + 2", 14, 16, COLORS.cyan, "left", 11, "600");
        safeText(ctx, "P+Q = (" + xR.toFixed(2) + ", " + ySum.toFixed(2) + ")", w - 14, 16, COLORS.emerald, "right", 11, "600");

        ctx.restore();
      }
    },

    // =========================================================================
    // 27. viz_unit_circle_trig
    // =========================================================================
    viz_unit_circle_trig: {
      targets: ["fn_trig", "functions"],
      title: "Unit Circle & sin θ / cos θ Waves",
      title_ja: "単位円上の回転と sin θ・cos θ の波形",
      animated: true,
      controls: [
        { key: "freq", label: "Frequency ω", label_ja: "角周波数 ω", min: 0.5, max: 3.0, step: 0.1, value: 1.0 },
        { key: "amp", label: "Amplitude A", label_ja: "振幅 A", min: 0.5, max: 1.2, step: 0.05, value: 1.0 }
      ],
      caption: function (params, lang) {
        if (lang === "ja") {
          return "円周上を回る点の縦方向の高さが sin 波（水色）、横方向の位置が cos 波（金色）として時間とともに右へ描き出されます。";
        }
        return "As the radius rotates at frequency ω, its vertical projection traces A sin(ωt) in cyan while its horizontal projection traces A cos(ωt) in gold.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var freq = clamp(num(params.freq, 1.0), 0.5, 3.0);
        var amp = clamp(num(params.amp, 1.0), 0.5, 1.2);
        var t = num(timeSec, 0);

        var cx = w * 0.22;
        var cy = h * 0.54;
        var R0 = Math.min(w * 0.145, h * 0.28);
        var R = R0 * amp;
        var theta = t * 1.45 * freq;

        // Reference unit circle (dashed) & active amplitude circle
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
        ctx.beginPath();
        ctx.arc(cx, cy, R0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = "rgba(248, 250, 252, 0.35)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.stroke();

        // Circle axes
        ctx.strokeStyle = COLORS.axis;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - R0 * 1.28, cy);
        ctx.lineTo(cx + R0 * 1.28, cy);
        ctx.moveTo(cx, cy - R0 * 1.28);
        ctx.lineTo(cx, cy + R0 * 1.28);
        ctx.stroke();

        var px = cx + R * Math.cos(theta);
        var py = cy - R * Math.sin(theta);

        // Gold horizontal cos leg & Cyan vertical sin leg
        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(px, cy);
        ctx.stroke();

        ctx.strokeStyle = COLORS.cyan;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(px, cy);
        ctx.lineTo(px, py);
        ctx.stroke();

        // Radius vector
        ctx.strokeStyle = COLORS.white;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(px, py);
        ctx.stroke();

        // Wave viewport on right
        var wx0 = w * 0.44;
        var wx1 = w - 14;
        var waveSpan = wx1 - wx0;

        ctx.strokeStyle = COLORS.axis;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(wx0, cy);
        ctx.lineTo(wx1, cy);
        ctx.moveTo(wx0, cy - R0 * 1.3);
        ctx.lineTo(wx0, cy + R0 * 1.3);
        ctx.stroke();

        // Dashed horizontal guide from circle tip to sine wave head
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = "rgba(56, 189, 248, 0.65)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(wx0, py);
        ctx.stroke();
        ctx.restore();

        // Plot scrolling cos(theta - phase) (gold) and sin(theta - phase) (cyan)
        var samples = 140;
        var timeWindow = 3.2; // seconds across waveSpan

        // cos wave
        ctx.beginPath();
        for (var i = 0; i <= samples; i++) {
          var dt = (i / samples) * timeWindow;
          var ang = (t - dt) * 1.45 * freq;
          var xw = wx0 + (i / samples) * waveSpan;
          var yw = cy - R * Math.cos(ang);
          if (i === 0) ctx.moveTo(xw, yw);
          else ctx.lineTo(xw, yw);
        }
        ctx.strokeStyle = "rgba(251, 191, 36, 0.78)";
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // sin wave
        ctx.beginPath();
        for (var j = 0; j <= samples; j++) {
          var dt2 = (j / samples) * timeWindow;
          var ang2 = (t - dt2) * 1.45 * freq;
          var xw2 = wx0 + (j / samples) * waveSpan;
          var yw2 = cy - R * Math.sin(ang2);
          if (j === 0) ctx.moveTo(xw2, yw2);
          else ctx.lineTo(xw2, yw2);
        }
        ctx.strokeStyle = COLORS.cyan;
        ctx.lineWidth = 2.3;
        ctx.stroke();

        drawDot(ctx, px, py, 3.6, COLORS.cyan, 0.32);
        drawDot(ctx, wx0, py, 3.6, COLORS.cyan, 0.32);
        drawDot(ctx, wx0, cy - R * Math.cos(theta), 3.0, COLORS.gold, 0.25);

        safeText(ctx, "sin", wx0 + 18, 18, COLORS.cyan, "left", 11.5, "700");
        safeText(ctx, "cos", wx0 + 52, 18, COLORS.gold, "left", 11.5, "700");
        safeText(ctx, "A=" + amp.toFixed(2) + "  ω=" + freq.toFixed(1), w - 14, 18, COLORS.slate, "right", 11);

        ctx.restore();
      }
    },

    // =========================================================================
    // 28. viz_fourier_harmonics
    // =========================================================================
    viz_fourier_harmonics: {
      targets: ["fn_fourier_series", "fourier_theorem", "fn_fourier"],
      title: "Fourier Epicycles & Harmonic Waveform Synthesis",
      title_ja: "フーリエ周転円と高調波による波形合成",
      animated: true,
      controls: [
        { key: "terms", label: "Harmonics N", label_ja: "重ねる波の数 N", min: 1, max: 15, step: 1, value: 5 },
        { key: "wave", label: "Target (0:Square, 1:Saw)", label_ja: "目標波形 (0:矩形波, 1:鋸歯状波)", min: 0, max: 1, step: 1, value: 0 }
      ],
      caption: function (params, lang) {
        var N = Math.round(num(params.terms, 5));
        var wv = Math.round(num(params.wave, 0));
        if (lang === "ja") {
          return N + " 個の回転する円（高調波）を繋ぎ合わせると、滑らかな正弦波の和から角のある" + (wv === 0 ? "矩形波" : "鋸歯状波") + "が浮かび上がります。";
        }
        return "Summing " + N + " chained rotating Fourier epicycles approximates the sharp " + (wv === 0 ? "square" : "sawtooth") + " waveform from pure sinusoids.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var terms = clamp(Math.round(num(params.terms, 5)), 1, 15);
        var wave = clamp(Math.round(num(params.wave, 0)), 0, 1);
        var theta = num(timeSec, 0) * 1.65;

        var cx = w * 0.23;
        var cy = h * 0.54;
        var R0 = Math.min(w * 0.135, h * 0.26);

        function harmonicTerm(k) {
          if (wave === 0) {
            var nSq = 2 * k + 1;
            return { n: nSq, amp: (4 / (Math.PI * nSq)) * 0.82 };
          }
          var nSaw = k + 1;
          var sgn = k % 2 === 0 ? 1 : -1;
          return { n: nSaw, amp: sgn * (2 / (Math.PI * nSaw)) * 0.88 };
        }

        // Draw chained epicycles
        var ex = cx;
        var ey = cy;
        for (var k = 0; k < terms; k++) {
          var hm = harmonicTerm(k);
          var rad = Math.abs(hm.amp) * R0;
          var ang = hm.n * theta + (hm.amp < 0 ? Math.PI : 0);

          ctx.beginPath();
          ctx.arc(ex, ey, rad, 0, Math.PI * 2);
          ctx.strokeStyle = k === 0 ? "rgba(56, 189, 248, 0.36)" : "rgba(167, 139, 250, 0.28)";
          ctx.lineWidth = 1;
          ctx.stroke();

          var nx = ex + rad * Math.cos(ang);
          var ny = ey - rad * Math.sin(ang);
          ctx.beginPath();
          ctx.moveTo(ex, ey);
          ctx.lineTo(nx, ny);
          ctx.strokeStyle = COLORS.gold;
          ctx.lineWidth = 1.3;
          ctx.stroke();

          ex = nx;
          ey = ny;
        }

        var wx0 = w * 0.45;
        var wx1 = w - 14;
        var span = wx1 - wx0;

        // Axis
        ctx.strokeStyle = COLORS.axis;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(wx0, cy);
        ctx.lineTo(wx1, cy);
        ctx.stroke();

        // Connector from epicycle tip to waveform start
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = "rgba(251, 191, 36, 0.65)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(wx0, ey);
        ctx.stroke();
        ctx.restore();

        // Ideal target waveform (faint dashed)
        var samples = 180;
        var phaseSpan = Math.PI * 3.1;
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.40)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        for (var s = 0; s <= samples; s++) {
          var ph = theta - (s / samples) * phaseSpan;
          var wrapped = ((ph % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2); // [0, 2pi)
          var ideal;
          if (wave === 0) {
            ideal = (wrapped < Math.PI ? 1 : -1) * 0.82;
          } else {
            // Sawtooth matching sum_{n>=1} (-1)^{n-1} (2/(pi*n)) sin(n*ph) on (-pi, pi)
            var shifted = ((ph + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
            ideal = (shifted / Math.PI) * 0.88;
          }
          var ix = wx0 + (s / samples) * span;
          var iy = cy - ideal * R0;
          if (s === 0) ctx.moveTo(ix, iy);
          else ctx.lineTo(ix, iy);
        }
        ctx.stroke();
        ctx.restore();

        // Synthesized Fourier sum wave
        ctx.beginPath();
        for (var i = 0; i <= samples; i++) {
          var ph2 = theta - (i / samples) * phaseSpan;
          var sumY = 0;
          for (var j = 0; j < terms; j++) {
            var h2 = harmonicTerm(j);
            sumY += h2.amp * Math.sin(h2.n * ph2);
          }
          var sx = wx0 + (i / samples) * span;
          var sy = cy - sumY * R0;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = COLORS.cyan;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        drawDot(ctx, ex, ey, 3.2, COLORS.gold, 0.3);
        drawDot(ctx, wx0, ey, 3.4, COLORS.cyan, 0.35);

        safeText(
          ctx,
          (wave === 0 ? (lang === "ja" ? "矩形波" : "Square Wave") : (lang === "ja" ? "鋸歯状波" : "Sawtooth")) + "  N = " + terms,
          w - 14,
          18,
          COLORS.cyan,
          "right",
          11.5,
          "700"
        );

        ctx.restore();
      }
    },

    // =========================================================================
    // 29. viz_exp_log_mirror
    // =========================================================================
    viz_exp_log_mirror: {
      targets: ["fn_exp_log", "num_constants"],
      title: "Compound Limit (1 + x/n)ⁿ → eˣ & Inverse Mirror ln x",
      title_ja: "極限 (1 + x/n)ⁿ → eˣ と逆関数の鏡映対称 ln x",
      animated: false,
      controls: [
        { key: "n", label: "Compound Steps n", label_ja: "分割数 n", min: 1, max: 30, step: 1, value: 4 }
      ],
      caption: function (params, lang) {
        var n = Math.round(num(params.n, 4));
        var approxE = Math.pow(1 + 1 / n, n).toFixed(3);
        if (lang === "ja") {
          return "分割数 n = " + n + " を増やすと (1 + x/n)ⁿ（金色）は eˣ（水色）へ収束し ((1+1/n)ⁿ ≈ " + approxE + ")、直線 y = x に関して ln x（緑）と鏡映対称をなします。";
        }
        return "As n = " + n + " grows, (1 + x/n)ⁿ (gold) converges to eˣ (cyan) with (1+1/n)ⁿ ≈ " + approxE + ", while ln x (emerald) reflects eˣ across y = x.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var n = clamp(Math.round(num(params.n, 4)), 1, 30);

        // Equal aspect ratio scale so y = x is a true 45-degree mirror!
        var scale = Math.min((w - 36) / 6.2, (h - 28) / 4.8);
        var ox = w * 0.42 - 0.35 * scale;
        var oy = h * 0.62 + 0.25 * scale;

        function toX(x) {
          return ox + x * scale;
        }
        function toY(y) {
          return oy - y * scale;
        }

        ctx.save();
        ctx.beginPath();
        ctx.rect(12, 12, w - 24, h - 24);
        ctx.clip();

        // Grid lines
        ctx.strokeStyle = COLORS.grid;
        ctx.lineWidth = 1;
        for (var g = -4; g <= 6; g++) {
          ctx.beginPath();
          ctx.moveTo(toX(g), 12);
          ctx.lineTo(toX(g), h - 12);
          ctx.moveTo(12, toY(g));
          ctx.lineTo(w - 12, toY(g));
          ctx.stroke();
        }

        // Axes
        ctx.strokeStyle = COLORS.axis;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(12, oy);
        ctx.lineTo(w - 12, oy);
        ctx.moveTo(ox, 12);
        ctx.lineTo(ox, h - 12);
        ctx.stroke();

        // Mirror diagonal y = x
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = "rgba(248, 250, 252, 0.38)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(toX(-5), toY(-5));
        ctx.lineTo(toX(6), toY(6));
        ctx.stroke();
        ctx.restore();

        // True y = e^x (cyan)
        ctx.beginPath();
        for (var i = 0; i <= 140; i++) {
          var x = -3.8 + (i / 140) * 5.6;
          var y = Math.exp(x);
          if (i === 0) ctx.moveTo(toX(x), toY(y));
          else ctx.lineTo(toX(x), toY(y));
        }
        ctx.strokeStyle = COLORS.cyan;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Compound approximation y = (1 + x/n)^n for x >= -n (gold)
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        var xStart = Math.max(-3.8, -n);
        for (var j = 0; j <= 130; j++) {
          var xc = xStart + (j / 130) * (1.8 - xStart);
          var yc = Math.pow(Math.max(0, 1 + xc / n), n);
          if (j === 0) ctx.moveTo(toX(xc), toY(yc));
          else ctx.lineTo(toX(xc), toY(yc));
        }
        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 2.0;
        ctx.stroke();
        ctx.restore();

        // Inverse y = ln x (emerald)
        ctx.beginPath();
        for (var k = 0; k <= 140; k++) {
          var yl = -3.6 + (k / 140) * 5.5;
          var xl = Math.exp(yl);
          if (k === 0) ctx.moveTo(toX(xl), toY(yl));
          else ctx.lineTo(toX(xl), toY(yl));
        }
        ctx.strokeStyle = COLORS.emerald;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Reflected points (a, e^a) <-> (e^a, a) for a = 0 and a = 0.85
        var pairs = [0, 0.82];
        pairs.forEach(function (aVal) {
          var ea = Math.exp(aVal);
          ctx.save();
          ctx.setLineDash([2, 3]);
          ctx.strokeStyle = "rgba(236, 72, 153, 0.6)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(toX(aVal), toY(ea));
          ctx.lineTo(toX(ea), toY(aVal));
          ctx.stroke();
          ctx.restore();

          drawDot(ctx, toX(aVal), toY(ea), 3.3, COLORS.cyan, 0.3);
          drawDot(ctx, toX(ea), toY(aVal), 3.3, COLORS.emerald, 0.3);
        });

        ctx.restore();

        // Legend & limit value
        var eApprox = Math.pow(1 + 1 / n, n);
        safeText(ctx, "eˣ", 16, 18, COLORS.cyan, "left", 11.5, "700");
        safeText(ctx, "(1+x/n)ⁿ", 40, 18, COLORS.gold, "left", 11.5, "700");
        safeText(ctx, "ln x", 108, 18, COLORS.emerald, "left", 11.5, "700");
        safeText(ctx, "(1+1/" + n + ")^" + n + " = " + eApprox.toFixed(4), w - 14, 18, COLORS.gold, "right", 11, "600");
        safeText(ctx, "e = 2.7183", w - 14, h - 16, COLORS.cyan, "right", 11, "600");

        ctx.restore();
      }
    },

    // =========================================================================
    // 30. viz_conformal_grid
    // =========================================================================
    viz_conformal_grid: {
      targets: ["fn_complex", "riemann_mapping", "cauchy_residue"],
      title: "Holomorphic Conformal Grid Morph z ↦ f(z)",
      title_ja: "正則関数による等角写像と直交グリッドの変形 z ↦ f(z)",
      animated: false,
      controls: [
        { key: "t", label: "Morph t", label_ja: "変形の進行度 t", min: 0, max: 1, step: 0.02, value: 0.85 },
        { key: "mapType", label: "Map (1:z², 2:e^0.6z, 3:z+0.25z²)", label_ja: "写像 (1:z², 2:指数, 3:多項式)", min: 1, max: 3, step: 1, value: 1 }
      ],
      caption: function (params, lang) {
        var mt = Math.round(num(params.mapType, 1));
        var fnStr = mt === 1 ? "f(z) = z²" : mt === 2 ? "f(z) = exp(0.6z)" : "f(z) = z + 0.25z²";
        if (lang === "ja") {
          return "正則関数 " + fnStr + " は平面全体を曲げたり伸縮させたりしますが、水色と金色の格子線が交わる 90° の角度は局所的に保たれます。";
        }
        return "Under holomorphic map " + fnStr + ", grid curves bend and scale smoothly while locally preserving every 90° right-angle crossing.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var t = clamp(num(params.t, 0.85), 0, 1);
        var mapType = clamp(Math.round(num(params.mapType, 1)), 1, 3);

        // Domain patch chosen free of critical points so grid never folds onto itself
        var uMin = mapType === 1 ? 0.20 : -1.15;
        var uMax = mapType === 1 ? 1.35 : 1.15;
        var vMin = mapType === 1 ? -0.85 : -1.05;
        var vMax = mapType === 1 ? 0.85 : 1.05;

        function mapZ(u, v) {
          var fu, fv;
          if (mapType === 1) {
            fu = u * u - v * v;
            fv = 2 * u * v;
          } else if (mapType === 2) {
            var r = Math.exp(0.6 * u);
            fu = r * Math.cos(0.6 * v);
            fv = r * Math.sin(0.6 * v);
          } else {
            fu = u + 0.25 * (u * u - v * v);
            fv = v + 0.5 * u * v;
          }
          return [(1 - t) * u + t * fu, (1 - t) * v + t * fv];
        }

        // Compute bounding box to center with EQUAL X/Y scale (essential for true 90-degree visual angles)
        var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        var si, sj;
        for (si = 0; si <= 10; si++) {
          for (sj = 0; sj <= 10; sj++) {
            var pt = mapZ(uMin + (si / 10) * (uMax - uMin), vMin + (sj / 10) * (vMax - vMin));
            if (pt[0] < minX) minX = pt[0];
            if (pt[0] > maxX) maxX = pt[0];
            if (pt[1] < minY) minY = pt[1];
            if (pt[1] > maxY) maxY = pt[1];
          }
        }
        var spanX = Math.max(0.5, maxX - minX);
        var spanY = Math.max(0.5, maxY - minY);
        var scale = Math.min((w - 44) / spanX, (h - 42) / spanY);
        var midX = (minX + maxX) * 0.5;
        var midY = (minY + maxY) * 0.5;

        function toScreen(p) {
          return [w * 0.5 + (p[0] - midX) * scale, h * 0.53 - (p[1] - midY) * scale];
        }

        var linesCount = 7;
        var samples = 48;

        // u = const curves (cyan)
        for (var i = 0; i < linesCount; i++) {
          var uVal = uMin + (i / (linesCount - 1)) * (uMax - uMin);
          ctx.beginPath();
          for (var s = 0; s <= samples; s++) {
            var vVal = vMin + (s / samples) * (vMax - vMin);
            var sp = toScreen(mapZ(uVal, vVal));
            if (s === 0) ctx.moveTo(sp[0], sp[1]);
            else ctx.lineTo(sp[0], sp[1]);
          }
          ctx.strokeStyle = i === 3 ? COLORS.cyan : "rgba(56, 189, 248, 0.62)";
          ctx.lineWidth = i === 3 ? 2.0 : 1.25;
          ctx.stroke();
        }

        // v = const curves (gold)
        for (var j = 0; j < linesCount; j++) {
          var vFixed = vMin + (j / (linesCount - 1)) * (vMax - vMin);
          ctx.beginPath();
          for (var s2 = 0; s2 <= samples; s2++) {
            var uVar = uMin + (s2 / samples) * (uMax - uMin);
            var sp2 = toScreen(mapZ(uVar, vFixed));
            if (s2 === 0) ctx.moveTo(sp2[0], sp2[1]);
            else ctx.lineTo(sp2[0], sp2[1]);
          }
          ctx.strokeStyle = j === 3 ? COLORS.gold : "rgba(251, 191, 36, 0.62)";
          ctx.lineWidth = j === 3 ? 2.0 : 1.25;
          ctx.stroke();
        }

        // Highlight 90-degree angle marker at interior intersection (i=3, j=3)
        var uc = uMin + 0.5 * (uMax - uMin);
        var vc = vMin + 0.5 * (vMax - vMin);
        var eps = 0.02;
        var p0 = toScreen(mapZ(uc, vc));
        var pu = toScreen(mapZ(uc + eps, vc));
        var pv = toScreen(mapZ(uc, vc + eps));
        var tux = pu[0] - p0[0], tuy = pu[1] - p0[1];
        var tvx = pv[0] - p0[0], tvy = pv[1] - p0[1];
        var lu = hypot2(tux, tuy) || 1;
        var lv = hypot2(tvx, tvy) || 1;
        var boxLen = 8;
        tux = (tux / lu) * boxLen; tuy = (tuy / lu) * boxLen;
        tvx = (tvx / lv) * boxLen; tvy = (tvy / lv) * boxLen;

        ctx.beginPath();
        ctx.moveTo(p0[0] + tux, p0[1] + tuy);
        ctx.lineTo(p0[0] + tux + tvx, p0[1] + tuy + tvy);
        ctx.lineTo(p0[0] + tvx, p0[1] + tvy);
        ctx.strokeStyle = COLORS.emerald;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        drawDot(ctx, p0[0], p0[1], 3.0, COLORS.white, 0.35);

        var labelMap = mapType === 1 ? "f(z) = z²" : mapType === 2 ? "f(z) = exp(0.6z)" : "f(z) = z + 0.25z²";
        safeText(ctx, labelMap, 14, 18, COLORS.cyan, "left", 11.5, "700");
        safeText(ctx, lang === "ja" ? "直交 90° 保存" : "90° angles preserved", w - 14, 18, COLORS.emerald, "right", 11, "600");

        ctx.restore();
      }
    },

    // =========================================================================
    // 31. viz_hilbert_quantum
    // =========================================================================
    viz_hilbert_quantum: {
      targets: ["fn_hilbert", "fn_normed_space", "fn_banach_space", "fn_reflexive_space"],
      title: "Hilbert Space Superposition |ψ⟩ = c₁|ψ₁⟩ + e^(iφ)c₂|ψ₂⟩",
      title_ja: "ヒルベルト空間の重ね合わせ |ψ⟩ と量子干渉確率密度",
      animated: true,
      controls: [
        { key: "mix", label: "State Mix c₂²", label_ja: "混合比 c₂²", min: 0, max: 1, step: 0.05, value: 0.5 },
        { key: "phase", label: "Relative Phase φ", label_ja: "相対位相 φ", min: 0, max: 6.28, step: 0.1, value: 1.2 }
      ],
      caption: function (params, lang) {
        if (lang === "ja") {
          return "左図は正規直交基底 |ψ₁⟩, |ψ₂⟩ 上の単位長ベクトル |ψ⟩（c₁² + c₂² = 1）、右図は井戸型ポテンシャル内で干渉して揺れる確率密度 |ψ(x)|² を示します。";
        }
        return "Left: unit-norm state vector projections onto orthonormal basis states |ψ₁⟩, |ψ₂⟩. Right: interfering probability density |ψ(x)|² in a 1D box.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var mix = clamp(num(params.mix, 0.5), 0, 1);
        var phase0 = clamp(num(params.phase, 1.2), 0, 6.2832);
        var t = num(timeSec, 0);

        var c1 = Math.sqrt(1 - mix);
        var c2 = Math.sqrt(mix);
        var dynPhase = phase0 + t * 1.6;

        // Left: Orthonormal Hilbert quadrant
        var ox = 28;
        var oy = h - 28;
        var R = Math.min(w * 0.31, h - 58);

        // Quarter/unit norm arc
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.38)";
        ctx.beginPath();
        ctx.arc(ox, oy, R, -Math.PI * 0.5, 0);
        ctx.stroke();
        ctx.restore();

        // Basis axes |psi_1>, |psi_2>
        drawArrow(ctx, ox, oy, ox + R * 1.12, oy, COLORS.cyan, 1.4, 5.5);
        drawArrow(ctx, ox, oy, ox, oy - R * 1.12, COLORS.gold, 1.4, 5.5);
        safeText(ctx, "|ψ₁⟩", ox + R * 1.05, oy + 12, COLORS.cyan, "center", 10.5, "600");
        safeText(ctx, "|ψ₂⟩", ox + 16, oy - R * 1.04, COLORS.gold, "left", 10.5, "600");

        var vx = ox + c1 * R;
        var vy = oy - c2 * R;

        // Orthogonal projections
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
        ctx.beginPath();
        ctx.moveTo(vx, vy);
        ctx.lineTo(vx, oy);
        ctx.stroke();
        ctx.strokeStyle = "rgba(251, 191, 36, 0.5)";
        ctx.beginPath();
        ctx.moveTo(vx, vy);
        ctx.lineTo(ox, vy);
        ctx.stroke();
        ctx.restore();

        drawArrow(ctx, ox, oy, vx, vy, COLORS.violet, 2.3, 6.5);
        drawDot(ctx, vx, oy, 2.8, COLORS.cyan, 0);
        drawDot(ctx, ox, vy, 2.8, COLORS.gold, 0);

        // Small phase dial on |psi> tip
        var dialR = 8;
        ctx.beginPath();
        ctx.arc(vx, vy, dialR, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(232, 121, 249, 0.55)";
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(vx, vy);
        ctx.lineTo(vx + dialR * Math.cos(dynPhase), vy - dialR * Math.sin(dynPhase));
        ctx.strokeStyle = COLORS.pink;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Right: 1D potential box x in [0, 1]
        var bx0 = w * 0.48;
        var bx1 = w - 16;
        var bw = bx1 - bx0;
        var byBase = h - 28;
        var boxH = h - 54;

        // Potential well walls
        ctx.strokeStyle = COLORS.slate;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(bx0, byBase - boxH);
        ctx.lineTo(bx0, byBase);
        ctx.lineTo(bx1, byBase);
        ctx.lineTo(bx1, byBase - boxH);
        ctx.stroke();

        // Faint basis wavefunctions psi_1(x) and psi_2(x)
        var samples = 90;
        ctx.strokeStyle = "rgba(56, 189, 248, 0.30)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (var i = 0; i <= samples; i++) {
          var u = i / samples;
          var y1 = byBase - boxH * 0.32 * Math.sin(Math.PI * u);
          if (i === 0) ctx.moveTo(bx0 + u * bw, y1);
          else ctx.lineTo(bx0 + u * bw, y1);
        }
        ctx.stroke();

        // Probability density |psi(x)|^2 = c1^2 * 2 sin^2(pi x) + c2^2 * 2 sin^2(2pi x) + 4 c1 c2 sin(pi x) sin(2pi x) cos(dynPhase)
        // Peak possible value is ~3.6, scale by boxH / 3.75
        var yScale = boxH / 3.75;
        ctx.beginPath();
        ctx.moveTo(bx0, byBase);
        for (var j = 0; j <= samples; j++) {
          var x = j / samples;
          var p1 = Math.SQRT2 * Math.sin(Math.PI * x);
          var p2 = Math.SQRT2 * Math.sin(2 * Math.PI * x);
          var prob = c1 * c1 * p1 * p1 + c2 * c2 * p2 * p2 + 2 * c1 * c2 * p1 * p2 * Math.cos(dynPhase);
          ctx.lineTo(bx0 + x * bw, byBase - Math.max(0, prob) * yScale);
        }
        ctx.lineTo(bx1, byBase);
        ctx.closePath();
        ctx.fillStyle = "rgba(167, 139, 250, 0.28)";
        ctx.fill();

        ctx.beginPath();
        for (var k = 0; k <= samples; k++) {
          var x2 = k / samples;
          var q1 = Math.SQRT2 * Math.sin(Math.PI * x2);
          var q2 = Math.SQRT2 * Math.sin(2 * Math.PI * x2);
          var prob2 = c1 * c1 * q1 * q1 + c2 * c2 * q2 * q2 + 2 * c1 * c2 * q1 * q2 * Math.cos(dynPhase);
          var sy = byBase - Math.max(0, prob2) * yScale;
          if (k === 0) ctx.moveTo(bx0 + x2 * bw, sy);
          else ctx.lineTo(bx0 + x2 * bw, sy);
        }
        ctx.strokeStyle = COLORS.violet;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        safeText(ctx, "‖ψ‖² = c₁²+c₂² = 1", 14, 16, COLORS.violet, "left", 11, "600");
        safeText(ctx, "|ψ(x)|²", (bx0 + bx1) * 0.5, 16, COLORS.emerald, "center", 11.5, "700");

        ctx.restore();
      }
    },

    // =========================================================================
    // 32. viz_zeta_spiral
    // =========================================================================
    viz_zeta_spiral: {
      targets: ["fn_zeta", "riemann_hypothesis"],
      title: "Riemann Zeta Critical-Line Curve ζ(1/2 + it)",
      title_ja: "リーマンゼータ関数の臨界線上の軌跡 ζ(1/2 + it)",
      animated: false,
      controls: [
        { key: "tMax", label: "Imaginary Height t", label_ja: "虚部の高さ t", min: 5, max: 34, step: 0.2, value: 26.0 }
      ],
      caption: function (params, lang) {
        var tm = num(params.tMax, 26.0);
        var zeros = [14.13, 21.02, 25.01, 30.42].filter(function (z) { return z <= tm + 0.08; });
        if (lang === "ja") {
          return "臨界線 Re(s) = 1/2 に沿って t を " + tm.toFixed(1) + " まで増やすと、複素平面上の軌跡は非自明な零点（現在 " + zeros.length + " 回通過）で原点 0 + 0i を正確に貫きます。";
        }
        return "As t rises to " + tm.toFixed(1) + " along Re(s) = 1/2, ζ(1/2 + it) winds through ℂ and passes directly through 0 + 0i at non-trivial zeros (" + zeros.length + " reached).";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var tMax = clamp(num(params.tMax, 26.0), 5, 34);
        var tbl = getZetaTable();

        // Complex plane domain Re in [-2.2, 3.6], Im in [-2.5, 2.5] with equal scale
        var scale = Math.min((w - 38) / 5.8, (h - 32) / 5.0);
        var ox = w * 0.44 - 0.65 * scale;
        var oy = h * 0.52;

        function toX(re) {
          return ox + re * scale;
        }
        function toY(im) {
          return oy - im * scale;
        }

        // Axes & origin target rings
        ctx.strokeStyle = COLORS.axis;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(14, oy);
        ctx.lineTo(w - 14, oy);
        ctx.moveTo(ox, 14);
        ctx.lineTo(ox, h - 14);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(ox, oy, scale * 1.0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
        ctx.stroke();

        // Draw spiral trajectory in gradient-colored chunks
        var maxIdx = Math.min(tbl.pts.length - 1, Math.floor(tMax / tbl.step));
        for (var i = 0; i < maxIdx; i++) {
          var p0 = tbl.pts[i];
          var p1 = tbl.pts[i + 1];
          var frac = i / Math.max(1, maxIdx);
          ctx.beginPath();
          ctx.moveTo(toX(p0.re), toY(p0.im));
          ctx.lineTo(toX(p1.re), toY(p1.im));
          ctx.strokeStyle = frac < 0.5 ? COLORS.cyan : frac < 0.82 ? COLORS.violet : COLORS.gold;
          ctx.globalAlpha = 0.42 + 0.58 * frac;
          ctx.lineWidth = 1.5 + 0.7 * frac;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // Exact tip evaluation at tMax
        var zNow = evalZetaCritical(tMax);
        var tipX = toX(zNow[0]);
        var tipY = toY(zNow[1]);

        // Highlight origin 0 + 0i and zero crossings reached so far
        var zeroHeights = [14.1347, 21.0220, 25.0109, 30.4249];
        var hitCount = 0;
        var nearZero = false;
        zeroHeights.forEach(function (zt) {
          if (tMax >= zt - 0.08) hitCount++;
          if (Math.abs(tMax - zt) < 0.22) nearZero = true;
        });

        drawDot(ctx, ox, oy, nearZero ? 5.2 : 3.6, hitCount > 0 ? COLORS.emerald : COLORS.pink, nearZero ? 0.5 : 0.25);
        drawDot(ctx, tipX, tipY, 3.8, COLORS.gold, 0.35);

        safeText(ctx, "0+0i", ox - 16, oy + 13, hitCount > 0 ? COLORS.emerald : COLORS.slate, "center", 10.5, "700");
        safeText(ctx, "ζ(1/2 + i·" + tMax.toFixed(1) + ")", 14, 17, COLORS.cyan, "left", 11.5, "700");
        safeText(
          ctx,
          (lang === "ja" ? "通過した零点: " : "Zeros hit: ") + hitCount + (nearZero ? " ★" : ""),
          w - 14,
          17,
          hitCount > 0 ? COLORS.emerald : COLORS.slate,
          "right",
          11,
          "700"
        );
        safeText(
          ctx,
          "|ζ| = " + hypot2(zNow[0], zNow[1]).toFixed(2),
          w - 14,
          h - 16,
          nearZero ? COLORS.emerald : COLORS.gold,
          "right",
          11,
          "600"
        );

        ctx.restore();
      }
    },

    // =========================================================================
    // 33. viz_derivative_tangent
    // =========================================================================
    viz_derivative_tangent: {
      targets: ["chg_derivative", "chg_limits", "change"],
      title: "Secant-to-Tangent Limit Δx → 0",
      title_ja: "割線から接線への極限 Δx → 0 と微分係数",
      animated: false,
      controls: [
        { key: "x0", label: "Base Point x₀", label_ja: "基準点 x₀", min: -1.4, max: 1.4, step: 0.05, value: -0.5 },
        { key: "dx", label: "Step Δx", label_ja: "幅 Δx", min: 0.02, max: 1.5, step: 0.02, value: 0.85 }
      ],
      caption: function (params, lang) {
        var x0 = num(params.x0, -0.5);
        var dx = num(params.dx, 0.85);
        var f0 = 0.35 * x0 * x0 * x0 - 0.6 * x0;
        var x1 = x0 + dx;
        var f1 = 0.35 * x1 * x1 * x1 - 0.6 * x1;
        var sec = (f1 - f0) / dx;
        var tan = 1.05 * x0 * x0 - 0.6;
        if (lang === "ja") {
          return "幅 Δx = " + dx.toFixed(2) + " を 0 に近づけると、2点を結ぶ金色の割線の傾き Δy/Δx = " + sec.toFixed(2) + " が水色の接線の傾き f'(x₀) = " + tan.toFixed(2) + " に収束します。";
        }
        return "Shrinking Δx = " + dx.toFixed(2) + " toward 0 brings the gold secant slope Δy/Δx = " + sec.toFixed(2) + " onto the cyan tangent derivative f'(x₀) = " + tan.toFixed(2) + ".";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var x0 = clamp(num(params.x0, -0.5), -1.4, 1.4);
        var dx = clamp(num(params.dx, 0.85), 0.02, 1.5);

        function f(x) {
          return 0.35 * x * x * x - 0.6 * x;
        }
        function df(x) {
          return 1.05 * x * x - 0.6;
        }

        var x1 = x0 + dx;
        var y0 = f(x0);
        var y1 = f(x1);
        var secSlope = (y1 - y0) / dx;
        var tanSlope = df(x0);

        // Adaptive viewport so (x1, y1) never clips even at x0=1.4, dx=1.5
        var xMin = -1.95;
        var xMax = Math.max(2.15, x1 + 0.35);
        var yMin = Math.min(-1.35, y0 - 0.55, y1 - 0.45);
        var yMax = Math.max(1.55, y0 + 0.55, y1 + 0.55);

        var padL = 20, padR = 18, padT = 22, padB = 18;
        var pw = w - padL - padR;
        var ph = h - padT - padB;

        function toX(x) {
          return padL + ((x - xMin) / (xMax - xMin)) * pw;
        }
        function toY(y) {
          return padT + ((yMax - y) / (yMax - yMin)) * ph;
        }

        // Axes
        ctx.strokeStyle = COLORS.axis;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padL, toY(0));
        ctx.lineTo(w - padR, toY(0));
        ctx.moveTo(toX(0), padT);
        ctx.lineTo(toX(0), h - padB);
        ctx.stroke();

        ctx.save();
        ctx.beginPath();
        ctx.rect(padL, padT, pw, ph);
        ctx.clip();

        // Curve f(x) = 0.35x^3 - 0.6x
        ctx.beginPath();
        for (var i = 0; i <= 140; i++) {
          var xv = xMin + (i / 140) * (xMax - xMin);
          var yv = f(xv);
          if (i === 0) ctx.moveTo(toX(xv), toY(yv));
          else ctx.lineTo(toX(xv), toY(yv));
        }
        ctx.strokeStyle = COLORS.white;
        ctx.lineWidth = 2.0;
        ctx.stroke();

        // True tangent line (cyan)
        ctx.beginPath();
        ctx.moveTo(toX(xMin), toY(y0 + tanSlope * (xMin - x0)));
        ctx.lineTo(toX(xMax), toY(y0 + tanSlope * (xMax - x0)));
        ctx.strokeStyle = COLORS.cyan;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Secant line (gold)
        ctx.beginPath();
        ctx.moveTo(toX(xMin), toY(y0 + secSlope * (xMin - x0)));
        ctx.lineTo(toX(xMax), toY(y0 + secSlope * (xMax - x0)));
        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 1.9;
        ctx.stroke();

        // Rise / Run dashed triangle
        if (dx > 0.08) {
          ctx.setLineDash([3, 3]);
          ctx.strokeStyle = "rgba(251, 191, 36, 0.7)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(toX(x0), toY(y0));
          ctx.lineTo(toX(x1), toY(y0));
          ctx.lineTo(toX(x1), toY(y1));
          ctx.stroke();
        }
        ctx.restore();

        drawDot(ctx, toX(x0), toY(y0), 4.0, COLORS.cyan, 0.35);
        drawDot(ctx, toX(x1), toY(y1), 3.6, COLORS.gold, 0.32);

        if (dx > 0.22) {
          safeText(ctx, "Δx", toX((x0 + x1) * 0.5), toY(y0) + 11, COLORS.gold, "center", 10.5, "600");
          safeText(ctx, "Δy", toX(x1) + 12, toY((y0 + y1) * 0.5), COLORS.gold, "left", 10.5, "600");
        }

        safeText(ctx, "Δy/Δx = " + secSlope.toFixed(3), 14, 17, COLORS.gold, "left", 11, "700");
        safeText(ctx, "f'(x₀) = " + tanSlope.toFixed(3), w - 14, 17, COLORS.cyan, "right", 11, "700");

        ctx.restore();
      }
    },

    // =========================================================================
    // 34. viz_riemann_integral
    // =========================================================================
    viz_riemann_integral: {
      targets: ["chg_integral", "chg_lebesgue_integral", "chg_lebesgue_measure"],
      title: "Riemann Vertical Slices vs Lebesgue Horizontal Slices",
      title_ja: "リーマン積分の縦分割とルベーグ積分の横分割",
      animated: false,
      controls: [
        { key: "bins", label: "Slices N", label_ja: "分割数 N", min: 4, max: 40, step: 1, value: 10 },
        { key: "mode", label: "Mode (0:Riemann, 1:Lebesgue)", label_ja: "方式 (0:リーマン, 1:ルベーグ)", min: 0, max: 1, step: 1, value: 0 }
      ],
      caption: function (params, lang) {
        var mode = Math.round(num(params.mode, 0));
        var bins = Math.round(num(params.bins, 10));
        if (lang === "ja") {
          return mode === 0
            ? "リーマン積分は定義域（横軸 x）を " + bins + " 個に縦切りにして短冊の面積を足し合わせます。"
            : "ルベーグ積分は値域（縦軸 y）を " + bins + " 段に横切りにし、「高さが y 以上の集合の測度（横幅の合計）」を積み上げます。";
        }
        return mode === 0
          ? "Riemann integration slices the x-domain vertically into " + bins + " thin columns and sums f(x_k)·Δx."
          : "Lebesgue integration slices the y-range horizontally into " + bins + " levels and sums Δy · μ({x : f(x) ≥ y_k}).";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        ctx.save();
        ctx._logicalW = w;
        ctx._logicalH = h;
        var bins = clamp(Math.round(num(params.bins, 10)), 4, 40);
        var mode = clamp(Math.round(num(params.mode, 0)), 0, 1);

        // Two-peak positive curve on [0, 4] so horizontal Lebesgue layers split across disconnected peaks
        var a = 0;
        var b = 4.0;
        function f(x) {
          return 1.05 + 0.58 * Math.sin(2.3 * x - 0.3) + 0.36 * Math.sin(0.85 * x + 0.4);
        }
        function F(x) {
          return 1.05 * x - (0.58 / 2.3) * Math.cos(2.3 * x - 0.3) - (0.36 / 0.85) * Math.cos(0.85 * x + 0.4);
        }
        var exactArea = F(b) - F(a);

        var yTopVal = 2.15;
        var padL = 26, padR = 16, padT = 26, padB = 20;
        var pw = w - padL - padR;
        var ph = h - padT - padB;

        function toX(x) {
          return padL + ((x - a) / (b - a)) * pw;
        }
        function toY(y) {
          return padT + ((yTopVal - y) / yTopVal) * ph;
        }

        var approxArea = 0;

        if (mode === 0) {
          // Riemann x-partition (left-biased sample so convergence with N is visibly clear)
          var dx = (b - a) / bins;
          for (var i = 0; i < bins; i++) {
            var xLeft = a + i * dx;
            var hVal = f(xLeft + 0.25 * dx);
            approxArea += hVal * dx;
            var sx = toX(xLeft);
            var sw = toX(xLeft + dx) - sx;
            var sy = toY(hVal);
            var sh = toY(0) - sy;
            ctx.fillStyle = "rgba(56, 189, 248, 0.28)";
            ctx.fillRect(sx, sy, sw, sh);
            ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
            ctx.lineWidth = bins > 26 ? 0.6 : 1.0;
            ctx.strokeRect(sx, sy, sw, sh);
          }
        } else {
          // Lebesgue y-range partition: horizontal slabs {x : f(x) >= y_{j+1}} (lower simple function)
          var yPeak = 1.98;
          var dy = yPeak / bins;
          var fine = 320;
          var dxf = (b - a) / fine;
          var fSamples = [];
          for (var m = 0; m <= fine; m++) {
            fSamples.push(f(a + m * dxf));
          }

          for (var j = 0; j < bins; j++) {
            var yLo = j * dy;
            var yHi = (j + 1) * dy;
            var yMid = yLo + 0.55 * dy;
            var syTop = toY(yHi);
            var slabH = toY(yLo) - syTop;

            // Subtle y-tick on vertical axis
            ctx.strokeStyle = "rgba(251, 191, 36, 0.35)";
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(padL - 4, syTop);
            ctx.lineTo(padL, syTop);
            ctx.stroke();

            // Extract connected intervals where f(x) >= yMid
            var inSeg = false;
            var segStart = a;
            for (var s = 0; s <= fine; s++) {
              var above = s < fine && fSamples[s] >= yMid;
              if (above && !inSeg) {
                inSeg = true;
                segStart = a + s * dxf;
              } else if (!above && inSeg) {
                inSeg = false;
                var segEnd = a + s * dxf;
                var meas = segEnd - segStart;
                approxArea += dy * meas;
                var rx = toX(segStart);
                var rw = toX(segEnd) - rx;
                ctx.fillStyle = "rgba(16, 185, 129, 0.28)";
                ctx.fillRect(rx, syTop, rw, slabH);
                ctx.strokeStyle = "rgba(251, 191, 36, 0.72)";
                ctx.lineWidth = bins > 26 ? 0.6 : 0.95;
                ctx.strokeRect(rx, syTop, rw, slabH);
              }
            }
          }
        }

        // Smooth curve f(x) overlaid on top
        ctx.beginPath();
        for (var k = 0; k <= 140; k++) {
          var xv = a + (k / 140) * (b - a);
          var yv = f(xv);
          if (k === 0) ctx.moveTo(toX(xv), toY(yv));
          else ctx.lineTo(toX(xv), toY(yv));
        }
        ctx.strokeStyle = COLORS.white;
        ctx.lineWidth = 2.1;
        ctx.stroke();

        // Axes
        ctx.strokeStyle = COLORS.axis;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(padL, padT - 4);
        ctx.lineTo(padL, toY(0));
        ctx.lineTo(w - padR + 4, toY(0));
        ctx.stroke();

        var modeTitle = mode === 0
          ? (lang === "ja" ? "リーマン積分 (x軸の縦分割)" : "Riemann (Vertical x-slices)")
          : (lang === "ja" ? "ルベーグ積分 (y軸の横分割)" : "Lebesgue (Horizontal y-layers)");
        safeText(ctx, modeTitle, 14, 15, mode === 0 ? COLORS.cyan : COLORS.emerald, "left", 11, "700");
        safeText(
          ctx,
          (lang === "ja" ? "近似: " : "Approx: ") + approxArea.toFixed(3) + " / " + exactArea.toFixed(3),
          w - 14,
          15,
          COLORS.gold,
          "right",
          11,
          "700"
        );

        ctx.restore();
      }
    }
  };
})();
