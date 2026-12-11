(function () {
  "use strict";

  var FONT_SANS = '"Inter", "Segoe UI", "Hiragino Sans", "Yu Gothic UI", sans-serif';
  var FONT_MONO = '"JetBrains Mono", "Consolas", "Menlo", monospace';

  var PALETTE = {
    cyan: "#38bdf8",
    gold: "#fbbf24",
    emerald: "#10b981",
    pink: "#ec4899",
    violet: "#a78bfa",
    orange: "#f97316",
    teal: "#2dd4bf",
    magenta: "#e879f9",
    white: "#f8fafc",
    muted: "#94a3b8",
    grid: "rgba(148, 163, 184, 0.22)",
    axis: "rgba(148, 163, 184, 0.42)",
    panelBg: "rgba(15, 23, 42, 0.82)",
    panelBorder: "rgba(148, 163, 184, 0.28)"
  };

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    var rad = Math.min(r, Math.min(w * 0.5, h * 0.5));
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawPill(ctx, text, x, y, wCanvas, hCanvas, opts) {
    opts = opts || {};
    var font = opts.font || ("600 11px " + FONT_SANS);
    var fg = opts.fg || PALETTE.white;
    var bg = opts.bg || PALETTE.panelBg;
    var border = opts.border || PALETTE.panelBorder;
    var align = opts.align || "left";
    var padX = opts.padX || 6;
    var padY = opts.padY || 3;

    ctx.save();
    ctx.font = font;
    var tw = ctx.measureText(text).width;
    var bw = tw + padX * 2;
    var bh = (opts.height || 17);
    var bx = align === "right" ? x - bw : align === "center" ? x - bw * 0.5 : x;
    bx = clamp(bx, 10, wCanvas - 10 - bw);
    var by = clamp(y, 10, hCanvas - 10 - bh);

    roundRectPath(ctx, bx, by, bw, bh, 5);
    ctx.fillStyle = bg;
    ctx.fill();
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.fillStyle = fg;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(text, bx + padX, by + bh * 0.5 + 0.5);
    ctx.restore();
    return { x: bx, y: by, w: bw, h: bh };
  }

  function drawSafeText(ctx, text, x, y, wCanvas, hCanvas, opts) {
    opts = opts || {};
    ctx.save();
    ctx.font = opts.font || ("11px " + FONT_SANS);
    ctx.fillStyle = opts.color || PALETTE.muted;
    var align = opts.align || "left";
    var tw = ctx.measureText(text).width;
    var tx = align === "right" ? x - tw : align === "center" ? x - tw * 0.5 : x;
    tx = clamp(tx, 10, Math.max(10, wCanvas - 10 - tw));
    var ty = clamp(y, 16, hCanvas - 12);
    ctx.textAlign = "left";
    ctx.textBaseline = opts.baseline || "alphabetic";
    ctx.fillText(text, tx, ty);
    ctx.restore();
  }

  function drawArrowHead(ctx, x, y, angle, size, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(size * 0.6, 0);
    ctx.lineTo(-size * 0.65, -size * 0.48);
    ctx.lineTo(-size * 0.4, 0);
    ctx.lineTo(-size * 0.65, size * 0.48);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  // Deterministic PRNG helpers
  function makeRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return (s + 0.5) / 4294967296;
    };
  }

  // Precomputed deterministic uniform array for LLN & Shannon stream
  var LLN_UNIFORMS = (function () {
    var rng = makeRng(20260314);
    var arr = new Float64Array(320);
    for (var i = 0; i < 320; i++) {
      arr[i] = rng();
    }
    return arr;
  })();

  // Precomputed deterministic standard normal steps for 14 Brownian paths x 120 steps
  var BROWNIAN_NORMALS = (function () {
    var rng = makeRng(987654321);
    var paths = [];
    for (var p = 0; p < 14; p++) {
      var steps = new Float64Array(121);
      steps[0] = 0;
      for (var k = 1; k <= 120; k++) {
        var u1 = Math.max(1e-7, rng());
        var u2 = rng();
        var z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        steps[k] = steps[k - 1] + z * Math.sqrt(1 / 120);
      }
      paths.push(steps);
    }
    return paths;
  })();

  // Cached Lorenz RK4 integration keyed by epsLog
  var LORENZ_CACHE = {};
  function getLorenzPair(epsLog) {
    var key = Number(epsLog).toFixed(1);
    if (LORENZ_CACHE[key]) return LORENZ_CACHE[key];

    var sigma = 10.0;
    var rho = 28.0;
    var beta = 8.0 / 3.0;
    var dt = 0.0085;
    var steps = 2100;
    var eps = Math.pow(10, Number(epsLog));

    function integrate(x0, y0, z0) {
      var xs = new Float32Array(steps);
      var ys = new Float32Array(steps);
      var zs = new Float32Array(steps);
      var x = x0, y = y0, z = z0;

      // Burn-in onto attractor before divergence test if needed
      for (var i = 0; i < steps; i++) {
        xs[i] = x;
        ys[i] = y;
        zs[i] = z;

        var dx1 = sigma * (y - x);
        var dy1 = x * (rho - z) - y;
        var dz1 = x * y - beta * z;

        var x2 = x + 0.5 * dt * dx1;
        var y2 = y + 0.5 * dt * dy1;
        var z2 = z + 0.5 * dt * dz1;
        var dx2 = sigma * (y2 - x2);
        var dy2 = x2 * (rho - z2) - y2;
        var dz2 = x2 * y2 - beta * z2;

        var x3 = x + 0.5 * dt * dx2;
        var y3 = y + 0.5 * dt * dy2;
        var z3 = z + 0.5 * dt * dz2;
        var dx3 = sigma * (y3 - x3);
        var dy3 = x3 * (rho - z3) - y3;
        var dz3 = x3 * y3 - beta * z3;

        var x4 = x + dt * dx3;
        var y4 = y + dt * dy3;
        var z4 = z + dt * dz3;
        var dx4 = sigma * (y4 - x4);
        var dy4 = x4 * (rho - z4) - y4;
        var dz4 = x4 * y4 - beta * z4;

        x += (dt / 6) * (dx1 + 2 * dx2 + 2 * dx3 + dx4);
        y += (dt / 6) * (dy1 + 2 * dy2 + 2 * dy3 + dy4);
        z += (dt / 6) * (dz1 + 2 * dz2 + 2 * dz3 + dz4);
      }
      return { x: xs, y: ys, z: zs };
    }

    // Start right on a wing of the Lorenz attractor
    var bx = -8.0, by = -8.0, bz = 25.0;
    var trA = integrate(bx, by, bz);
    var trB = integrate(bx + eps, by, bz);
    LORENZ_CACHE[key] = { a: trA, b: trB, steps: steps };
    return LORENZ_CACHE[key];
  }

  // Exact discrete convolution for sum of n fair 6-sided dice
  var DICE_CONV_CACHE = {};
  function getDiceDistribution(n) {
    n = Math.round(clamp(n, 1, 10));
    if (DICE_CONV_CACHE[n]) return DICE_CONV_CACHE[n];
    var dist = new Float64Array(6 * n + 1);
    if (n === 1) {
      for (var s = 1; s <= 6; s++) dist[s] = 1 / 6;
    } else {
      var prev = getDiceDistribution(n - 1);
      for (var k = n - 1; k <= 6 * (n - 1); k++) {
        var pk = prev[k];
        if (pk > 0) {
          for (var face = 1; face <= 6; face++) {
            dist[k + face] += pk / 6;
          }
        }
      }
    }
    DICE_CONV_CACHE[n] = dist;
    return dist;
  }

  // Precompute Turing machine binary increment trace for integer val (1..15)
  function getTuringIncrementTrace(val) {
    val = Math.round(clamp(val, 1, 15));
    var bin = val.toString(2);
    // Fixed 6-cell active window: [␣, d3, d2, d1, d0, ␣] or padded nicely
    while (bin.length < 4) bin = "0" + bin;
    var tape = ["␣"];
    for (var i = 0; i < bin.length; i++) tape.push(bin.charAt(i));
    tape.push("␣");

    // Trim leading zeros except keep at least actual binary digits + 1 left blank cell for overflow carry
    var rawBin = val.toString(2);
    tape = ["␣"];
    for (var j = 0; j < rawBin.length; j++) tape.push(rawBin.charAt(j));
    tape.push("␣");

    var head = 1;
    var state = "q_scan";
    var frames = [];

    for (var step = 0; step < 24; step++) {
      var sym = tape[head];
      var rule = "";
      var nextState = state;
      var writeSym = sym;
      var move = 0;

      if (state === "q_scan") {
        if (sym === "0" || sym === "1") {
          writeSym = sym;
          nextState = "q_scan";
          move = 1;
          rule = "(q_scan, " + sym + ") → (q_scan, " + sym + ", R)";
        } else {
          writeSym = "␣";
          nextState = "q_carry";
          move = -1;
          rule = "(q_scan, ␣) → (q_carry, ␣, L)";
        }
      } else if (state === "q_carry") {
        if (sym === "1") {
          writeSym = "0";
          nextState = "q_carry";
          move = -1;
          rule = "(q_carry, 1) → (q_carry, 0, L)";
        } else {
          writeSym = "1";
          nextState = "q_halt";
          move = 0;
          rule = "(q_carry, " + sym + ") → (q_halt, 1, S)";
        }
      } else {
        rule = "q_halt: " + val + " + 1 = " + (val + 1);
      }

      frames.push({
        tape: tape.slice(),
        head: head,
        state: state,
        rule: rule
      });

      if (state === "q_halt") break;

      tape[head] = writeSym;
      state = nextState;
      head = clamp(head + move, 0, tape.length - 1);
    }
    return frames;
  }

  window.MATH_ATLAS_VISUALIZERS_03 = {
    // =========================================================================
    // 35. Taylor Polynomial Approximation
    // =========================================================================
    "viz_taylor_approx": {
      targets: ["chg_taylor"],
      title: "Taylor Polynomial Approximation of sin(x)",
      title_ja: "sin(x) のテイラー多項式近似",
      animated: false,
      controls: [
        { key: "deg", label: "Degree n", label_ja: "多項式の次数 n", min: 1, max: 15, step: 2, value: 5 }
      ],
      caption: function (params, lang) {
        var deg = Math.round(params.deg || 5);
        return lang === "ja"
          ? "次数 n = " + deg + " を上げるほど、x = 0 での高階微分が一致する金色の多項式が水色の sin(x) に広い区間でぴたりと重なります。"
          : "As degree n = " + deg + " increases, matching higher derivatives at x = 0 makes the gold Taylor polynomial hug the cyan sin(x) wave over a wider interval.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var deg = Math.round(clamp(params.deg !== undefined ? params.deg : 5, 1, 15));
        if (deg % 2 === 0) deg += 1;

        var padL = 26;
        var padR = 16;
        var padT = 26;
        var padB = 24;
        var pw = w - padL - padR;
        var ph = h - padT - padB;
        var xMin = -2 * Math.PI;
        var xMax = 2 * Math.PI;
        var yMin = -2.1;
        var yMax = 2.1;

        function toX(x) {
          return padL + ((x - xMin) / (xMax - xMin)) * pw;
        }
        function toY(y) {
          return padT + ((yMax - y) / (yMax - yMin)) * ph;
        }

        function evalTaylor(x, n) {
          var sum = 0;
          var term = x;
          sum += term;
          for (var m = 3; m <= n; m += 2) {
            term = -term * x * x / ((m - 1) * m);
            sum += term;
          }
          return sum;
        }

        // Grid & axes
        ctx.save();
        ctx.strokeStyle = PALETTE.grid;
        ctx.lineWidth = 1;
        var yTicks = [-1, 1];
        for (var i = 0; i < yTicks.length; i++) {
          var gy = toY(yTicks[i]);
          ctx.beginPath();
          ctx.moveTo(padL, gy);
          ctx.lineTo(padL + pw, gy);
          ctx.stroke();
        }
        var xTicks = [
          { v: -2 * Math.PI, lbl: "-2π" },
          { v: -Math.PI, lbl: "-π" },
          { v: 0, lbl: "0" },
          { v: Math.PI, lbl: "π" },
          { v: 2 * Math.PI, lbl: "2π" }
        ];
        for (var j = 0; j < xTicks.length; j++) {
          var gx = toX(xTicks[j].v);
          ctx.beginPath();
          ctx.moveTo(gx, padT);
          ctx.lineTo(gx, padT + ph);
          ctx.stroke();
          drawSafeText(ctx, xTicks[j].lbl, gx, h - 11, w, h, {
            align: "center",
            font: "10px " + FONT_MONO,
            color: PALETTE.muted
          });
        }

        // Zero axes
        ctx.strokeStyle = PALETTE.axis;
        ctx.beginPath();
        ctx.moveTo(padL, toY(0));
        ctx.lineTo(padL + pw, toY(0));
        ctx.moveTo(toX(0), padT);
        ctx.lineTo(toX(0), padT + ph);
        ctx.stroke();

        // Highlight good-approximation band where |T_n(x) - sin(x)| < 0.12
        var goodMax = 0;
        for (var tx = 0; tx <= xMax; tx += 0.04) {
          if (Math.abs(evalTaylor(tx, deg) - Math.sin(tx)) < 0.12) {
            goodMax = tx;
          } else {
            break;
          }
        }
        var bx1 = toX(-goodMax);
        var bx2 = toX(goodMax);
        ctx.fillStyle = "rgba(16, 185, 129, 0.09)";
        ctx.fillRect(bx1, padT, bx2 - bx1, ph);
        ctx.strokeStyle = "rgba(16, 185, 129, 0.32)";
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(bx1, padT);
        ctx.lineTo(bx1, padT + ph);
        ctx.moveTo(bx2, padT);
        ctx.lineTo(bx2, padT + ph);
        ctx.stroke();
        ctx.setLineDash([]);

        // Y-labels
        drawSafeText(ctx, "1", padL - 5, toY(1) + 3, w, h, { align: "right", font: "10px " + FONT_MONO });
        drawSafeText(ctx, "-1", padL - 5, toY(-1) + 3, w, h, { align: "right", font: "10px " + FONT_MONO });

        // Clip curves cleanly inside plot box
        ctx.beginPath();
        ctx.rect(padL, padT, pw, ph);
        ctx.clip();

        // Target sin(x) in cyan
        var samples = 220;
        ctx.beginPath();
        for (var s = 0; s <= samples; s++) {
          var xv = xMin + (s / samples) * (xMax - xMin);
          var px = toX(xv);
          var py = toY(Math.sin(xv));
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = PALETTE.cyan;
        ctx.lineWidth = 2.4;
        ctx.stroke();

        // Taylor polynomial in gold
        ctx.beginPath();
        var started = false;
        for (var k = 0; k <= samples; k++) {
          var xt = xMin + (k / samples) * (xMax - xMin);
          var yt = evalTaylor(xt, deg);
          if (Math.abs(yt) <= 4.5) {
            var gx2 = toX(xt);
            var gy2 = toY(yt);
            if (!started) {
              ctx.moveTo(gx2, gy2);
              started = true;
            } else {
              ctx.lineTo(gx2, gy2);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = PALETTE.gold;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Anchor point (0, 0)
        ctx.beginPath();
        ctx.arc(toX(0), toY(0), 4, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.emerald;
        ctx.fill();
        ctx.strokeStyle = PALETTE.white;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();

        // Legend pills
        var termsCount = (deg + 1) / 2;
        var polyLabel = lang === "ja"
          ? "T_" + deg + "(x) (" + termsCount + "項)"
          : "T_" + deg + "(x) (" + termsCount + (termsCount === 1 ? " term)" : " terms)");
        drawPill(ctx, "sin(x)", 12, 10, w, h, {
          fg: PALETTE.cyan,
          border: "rgba(56, 189, 248, 0.45)",
          font: "600 11px " + FONT_MONO
        });
        drawPill(ctx, polyLabel, w - 12, 10, w, h, {
          align: "right",
          fg: PALETTE.gold,
          border: "rgba(251, 191, 36, 0.45)",
          font: "600 11px " + FONT_SANS
        });
      }
    },

    // =========================================================================
    // 36. Vector Field Curl & Stokes Boundary Circulation
    // =========================================================================
    "viz_stokes_circulation": {
      targets: ["stokes_theorem", "spc_differential_form", "chg_partial_deriv", "chg_jacobian"],
      title: "Stokes' Theorem: Curl & Boundary Circulation",
      title_ja: "ストークスの定理：渦の回転と境界の周回積分",
      animated: true,
      controls: [
        { key: "radius", label: "Region Radius r", label_ja: "領域の半径 r", min: 0.25, max: 0.85, step: 0.05, value: 0.6 },
        { key: "vorticity", label: "Curl Strength ω", label_ja: "渦の強さ（回転）ω", min: -1.5, max: 1.5, step: 0.1, value: 1.0 }
      ],
      caption: function (params, lang) {
        var r = Number(params.radius !== undefined ? params.radius : 0.6);
        var vort = Number(params.vorticity !== undefined ? params.vorticity : 1.0);
        var circ = (vort * Math.PI * r * r).toFixed(2);
        return lang === "ja"
          ? "領域内部の微小な渦の合計 ∬(∇×F)dA = " + circ + " は、境界に沿う周回積分 ∮F·dr = " + circ + " と常に一致します。"
          : "Summing microscopic curl over the interior ∬(∇×F)dA = " + circ + " equals the boundary circulation ∮F·dr = " + circ + ".";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var rNorm = clamp(params.radius !== undefined ? params.radius : 0.6, 0.25, 0.85);
        var omega = clamp(params.vorticity !== undefined ? params.vorticity : 1.0, -1.5, 1.5);
        var t = timeSec || 0;

        var wide = w >= 390;
        var fieldCx = wide ? w * 0.34 : w * 0.36;
        var fieldCy = h * 0.54;
        var maxR = Math.min(h * 0.39, (wide ? w * 0.30 : w * 0.32));

        // 2D grid vector field F(x, y) = (-0.5 * omega * y, 0.5 * omega * x)
        var cols = 7;
        var rows = 5;
        var spanX = maxR * 2.15;
        var spanY = maxR * 1.8;

        ctx.save();
        for (var gy = 0; gy < rows; gy++) {
          var ny = (gy / (rows - 1)) * 2 - 1;
          for (var gx = 0; gx < cols; gx++) {
            var nx = (gx / (cols - 1)) * 2 - 1;
            var px = fieldCx + nx * spanX * 0.5;
            var py = fieldCy + ny * spanY * 0.5;
            if (px < 14 || px > w - 14 || py < 20 || py > h - 14) continue;

            // Canvas y points downward, math y points upward:
            // math (x, y) = (nx, -ny), math F = (-0.5*omega*y, 0.5*omega*x)
            // canvas vector = (F_x, -F_y) = (0.5*omega*ny, -0.5*omega*nx)
            var vx = 0.5 * omega * ny;
            var vy = -0.5 * omega * nx;
            var mag = Math.hypot(vx, vy);
            if (mag < 0.02) {
              ctx.beginPath();
              ctx.arc(px, py, 1.5, 0, Math.PI * 2);
              ctx.fillStyle = PALETTE.grid;
              ctx.fill();
              continue;
            }
            var len = clamp(mag * 18, 4, 15);
            var ang = Math.atan2(vy, vx);
            var ex = px + Math.cos(ang) * len;
            var ey = py + Math.sin(ang) * len;
            ctx.strokeStyle = "rgba(56, 189, 248, 0.36)";
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(px - Math.cos(ang) * len * 0.35, py - Math.sin(ang) * len * 0.35);
            ctx.lineTo(ex, ey);
            ctx.stroke();
            drawArrowHead(ctx, ex, ey, ang, 4.5, "rgba(56, 189, 248, 0.55)");
          }
        }

        // Flowing tracer particles orbiting at angular rate 0.5 * omega
        var numParticles = 14;
        for (var p = 0; p < numParticles; p++) {
          var ring = 0.25 + ((p % 4) * 0.22);
          var baseAng = (p * 2.39996) - 0.85 * omega * t;
          var pr = maxR * ring;
          var fx = fieldCx + Math.cos(baseAng) * pr;
          var fy = fieldCy + Math.sin(baseAng) * pr;
          ctx.beginPath();
          ctx.arc(fx, fy, 1.9, 0, Math.PI * 2);
          ctx.fillStyle = Math.abs(omega) < 0.05 ? PALETTE.muted : PALETTE.cyan;
          ctx.fill();
        }

        // Circular domain Omega
        var diskR = maxR * rNorm;
        var curlColor = omega >= 0 ? "16, 185, 129" : "236, 72, 153";
        var fillAlpha = clamp(Math.abs(omega) * 0.16, 0.03, 0.26);
        ctx.beginPath();
        ctx.arc(fieldCx, fieldCy, diskR, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + curlColor + ", " + fillAlpha.toFixed(3) + ")";
        ctx.fill();
        ctx.strokeStyle = PALETTE.gold;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Interior mini curl loops showing local vorticity cancelling inside
        if (Math.abs(omega) >= 0.08 && diskR >= 22) {
          var miniR = clamp(diskR * 0.24, 5, 11);
          var dir = omega > 0 ? -1 : 1; // CCW in math = negative angle delta in canvas
          var subOffsets = diskR > 36
            ? [[0, 0], [0.46, 0], [-0.46, 0], [0, 0.46], [0, -0.46]]
            : [[0, 0]];
          for (var m = 0; m < subOffsets.length; m++) {
            var mx = fieldCx + subOffsets[m][0] * diskR;
            var my = fieldCy + subOffsets[m][1] * diskR;
            var a0 = dir * t * 1.4;
            var a1 = a0 + dir * Math.PI * 1.35;
            ctx.beginPath();
            if (dir < 0) {
              ctx.arc(mx, my, miniR, a1, a0);
            } else {
              ctx.arc(mx, my, miniR, a0, a1);
            }
            ctx.strokeStyle = omega >= 0 ? "rgba(16, 185, 129, 0.75)" : "rgba(236, 72, 153, 0.75)";
            ctx.lineWidth = 1.3;
            ctx.stroke();
            var tipX = mx + Math.cos(a1) * miniR;
            var tipY = my + Math.sin(a1) * miniR;
            drawArrowHead(
              ctx,
              tipX,
              tipY,
              a1 + (dir < 0 ? -Math.PI * 0.5 : Math.PI * 0.5),
              4.5,
              omega >= 0 ? PALETTE.emerald : PALETTE.pink
            );
          }
        }

        // Animated boundary circulation arrows around ∂Ω
        var nBoundary = 6;
        for (var b = 0; b < nBoundary; b++) {
          var theta = (b / nBoundary) * Math.PI * 2 - omega * t * 0.9;
          var bx = fieldCx + Math.cos(theta) * diskR;
          var by = fieldCy + Math.sin(theta) * diskR;
          var tang = theta + (omega >= 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
          if (Math.abs(omega) > 0.04) {
            drawArrowHead(ctx, bx, by, tang, 6.8, PALETTE.gold);
          }
        }

        drawSafeText(ctx, "Ω", fieldCx - 4, fieldCy + 4, w, h, {
          font: "700 12px " + FONT_SANS,
          color: PALETTE.white
        });
        ctx.restore();

        // Verification readout card on right
        var area = Math.PI * rNorm * rNorm;
        var integralVal = omega * area;
        var signStr = integralVal >= 0 ? "+" : "";
        var valStr = signStr + integralVal.toFixed(2);

        var cardX = clamp(fieldCx + maxR + 14, w * 0.54, w - 122);
        var cardW = Math.max(106, w - 12 - cardX);
        var cardY = 28;
        var cardH = 136;

        roundRectPath(ctx, cardX, cardY, cardW, cardH, 7);
        ctx.fillStyle = PALETTE.panelBg;
        ctx.fill();
        ctx.strokeStyle = PALETTE.panelBorder;
        ctx.lineWidth = 1;
        ctx.stroke();

        var lblBound = lang === "ja" ? "境界 ∮ F·dr" : "Boundary ∮ F·dr";
        var lblSurf = lang === "ja" ? "面積分 ∬(∇×F)dA" : "Curl ∬(∇×F)dA";
        drawSafeText(ctx, lblBound, cardX + 8, cardY + 21, w, h, {
          font: "600 11px " + FONT_SANS,
          color: PALETTE.gold
        });
        drawSafeText(ctx, valStr, cardX + 8, cardY + 40, w, h, {
          font: "700 13px " + FONT_MONO,
          color: PALETTE.white
        });

        ctx.strokeStyle = PALETTE.grid;
        ctx.beginPath();
        ctx.moveTo(cardX + 8, cardY + 52);
        ctx.lineTo(cardX + cardW - 8, cardY + 52);
        ctx.stroke();

        drawSafeText(ctx, lblSurf, cardX + 8, cardY + 71, w, h, {
          font: "600 11px " + FONT_SANS,
          color: omega >= 0 ? PALETTE.emerald : PALETTE.pink
        });
        drawSafeText(ctx, valStr, cardX + 8, cardY + 90, w, h, {
          font: "700 13px " + FONT_MONO,
          color: PALETTE.white
        });

        drawSafeText(
          ctx,
          "∇×F = " + omega.toFixed(1),
          cardX + 8,
          cardY + 114,
          w,
          h,
          { font: "11px " + FONT_MONO, color: PALETTE.muted }
        );
        drawSafeText(
          ctx,
          "|Ω| = " + area.toFixed(2),
          cardX + 8,
          cardY + 129,
          w,
          h,
          { font: "11px " + FONT_MONO, color: PALETTE.muted }
        );
      }
    },

    // =========================================================================
    // 37. Heat Diffusion vs Wave Propagation PDE
    // =========================================================================
    "viz_heat_wave_pde": {
      targets: ["chg_pde", "chg_ode", "chg_sobolev"],
      title: "Heat Diffusion vs Wave Propagation PDEs",
      title_ja: "熱拡散方程式と波動方程式の違い",
      animated: true,
      controls: [
        { key: "eqType", label: "0: Heat / 1: Wave", label_ja: "0: 熱拡散 / 1: 波動", min: 0, max: 1, step: 1, value: 0 },
        { key: "speed", label: "Rate (α or c)", label_ja: "変化の速さ", min: 0.3, max: 2.0, step: 0.1, value: 1.0 }
      ],
      caption: function (params, lang) {
        var isWave = Math.round(params.eqType || 0) === 1;
        if (lang === "ja") {
          return isWave
            ? "波動方程式 ∂ₜₜu = c²∂ₓₓu では高い周波数の細かい波もエネルギーを保ったまま往復振動を続けます。"
            : "熱拡散方程式 ∂ₜu = α∂ₓₓu では細かい凹凸ほど急速に減衰して滑らかになり、やがて一様な平衡状態へ落ち着きます。";
        }
        return isWave
          ? "In the wave equation ∂ₜₜu = c²∂ₓₓu, all harmonic ripples conserve energy and oscillate back and forth."
          : "In the heat equation ∂ₜu = α∂ₓₓu, high-frequency ripples decay exponentially fast, smoothing the profile toward equilibrium.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var isWave = Math.round(clamp(params.eqType !== undefined ? params.eqType : 0, 0, 1)) === 1;
        var speed = clamp(params.speed !== undefined ? params.speed : 1.0, 0.3, 2.0);
        var rawT = timeSec || 0;

        // Heat cycles cleanly every 5.2s so user repeatedly sees fast high-freq smoothing
        var cycle = 5.2;
        var tHeat = ((rawT * 0.45 * speed) % 2.1);
        var tWave = rawT * 1.65 * speed;

        var modes = [
          { k: 1, a: 0.68, col: PALETTE.cyan },
          { k: 3, a: 0.28, col: PALETTE.gold },
          { k: 5, a: 0.19, col: PALETTE.orange },
          { k: 7, a: 0.13, col: PALETTE.pink }
        ];

        function modeAmp(m) {
          if (isWave) {
            return m.a * Math.cos(m.k * tWave);
          }
          return m.a * Math.exp(-0.18 * m.k * m.k * tHeat);
        }

        function evalU(x, initial) {
          var s = 0;
          for (var i = 0; i < modes.length; i++) {
            var amp = initial ? modes[i].a : modeAmp(modes[i]);
            s += amp * Math.sin(modes[i].k * x);
          }
          return s;
        }

        var padL = 22;
        var padR = w >= 400 ? 106 : 82;
        var padT = 32;
        var padB = 24;
        var pw = w - padL - padR;
        var ph = h - padT - padB;
        var midY = padT + ph * 0.52;
        var scaleY = ph * 0.44;

        function toX(x) {
          return padL + (x / Math.PI) * pw;
        }
        function toY(u) {
          return midY - u * scaleY;
        }

        // Equilibrium axis
        ctx.save();
        ctx.strokeStyle = PALETTE.axis;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padL, midY);
        ctx.lineTo(padL + pw, midY);
        ctx.stroke();

        // Boundary pins at x=0 and x=π
        var N = 150;
        // Dashed initial profile u(x, 0)
        ctx.beginPath();
        for (var i = 0; i <= N; i++) {
          var xi = (i / N) * Math.PI;
          var px = toX(xi);
          var py = toY(evalU(xi, true));
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.3;
        ctx.stroke();
        ctx.setLineDash([]);

        // Filled glow under active curve
        ctx.beginPath();
        ctx.moveTo(padL, midY);
        for (var j = 0; j <= N; j++) {
          var xj = (j / N) * Math.PI;
          ctx.lineTo(toX(xj), toY(evalU(xj, false)));
        }
        ctx.lineTo(padL + pw, midY);
        ctx.closePath();
        ctx.fillStyle = isWave ? "rgba(56, 189, 248, 0.14)" : "rgba(249, 115, 22, 0.16)";
        ctx.fill();

        // Active PDE solution curve
        ctx.beginPath();
        for (var s = 0; s <= N; s++) {
          var xs = (s / N) * Math.PI;
          var sx = toX(xs);
          var sy = toY(evalU(xs, false));
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = isWave ? PALETTE.cyan : PALETTE.orange;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Boundary nodes u(0,t)=0, u(π,t)=0
        var ends = [padL, padL + pw];
        for (var e = 0; e < 2; e++) {
          ctx.beginPath();
          ctx.arc(ends[e], midY, 3.8, 0, Math.PI * 2);
          ctx.fillStyle = PALETTE.white;
          ctx.fill();
        }
        drawSafeText(ctx, "x=0", padL, h - 11, w, h, { font: "10px " + FONT_MONO });
        drawSafeText(ctx, "x=π", padL + pw, h - 11, w, h, { align: "right", font: "10px " + FONT_MONO });

        // Top PDE formula badge
        var eqBadge = isWave
          ? (lang === "ja" ? "波動: ∂ₜₜu = c²∂ₓₓu" : "Wave: ∂ₜₜu = c²∂ₓₓu")
          : (lang === "ja" ? "熱拡散: ∂ₜu = α∂ₓₓu" : "Heat: ∂ₜu = α∂ₓₓu");
        drawPill(ctx, eqBadge, 12, 10, w, h, {
          fg: isWave ? PALETTE.cyan : PALETTE.orange,
          border: isWave ? "rgba(56, 189, 248, 0.45)" : "rgba(249, 115, 22, 0.45)"
        });

        // Right-side harmonic spectrum panel (k = 1, 3, 5, 7)
        var spX = padL + pw + 10;
        var spW = w - 12 - spX;
        var spY = 34;
        var spH = h - 48;
        roundRectPath(ctx, spX, spY, spW, spH, 6);
        ctx.fillStyle = PALETTE.panelBg;
        ctx.fill();
        ctx.strokeStyle = PALETTE.panelBorder;
        ctx.lineWidth = 1;
        ctx.stroke();

        drawSafeText(
          ctx,
          lang === "ja" ? "周波数成分" : "Modes k",
          spX + spW * 0.5,
          spY + 15,
          w,
          h,
          { align: "center", font: "600 10px " + FONT_SANS, color: PALETTE.muted }
        );

        var barAreaY = spY + 24;
        var barAreaH = spH - 32;
        var rowH = barAreaH / modes.length;
        for (var m = 0; m < modes.length; m++) {
          var md = modes[m];
          var ratio = isWave
            ? Math.abs(Math.cos(md.k * tWave))
            : Math.exp(-0.18 * md.k * md.k * tHeat);
          var ry = barAreaY + m * rowH + 3;
          drawSafeText(ctx, "k=" + md.k, spX + 5, ry + 9, w, h, {
            font: "10px " + FONT_MONO,
            color: md.col
          });
          var bx = spX + 30;
          var maxBw = Math.max(18, spW - 36);
          ctx.fillStyle = "rgba(148, 163, 184, 0.16)";
          ctx.fillRect(bx, ry + 1, maxBw, 8);
          ctx.fillStyle = md.col;
          ctx.fillRect(bx, ry + 1, maxBw * clamp(ratio, 0, 1), 8);
        }
        ctx.restore();
      }
    },

    // =========================================================================
    // 38. Lorenz Attractor & Butterfly Sensitivity
    // =========================================================================
    "viz_lorenz_chaos": {
      targets: ["chg_strange_attractor", "chg_dynamics", "chg_ergodic", "chg_hamiltonian"],
      title: "Lorenz Strange Attractor & Butterfly Effect",
      title_ja: "ローレンツ・アトラクタと初期値鋭敏性",
      animated: true,
      controls: [
        { key: "epsLog", label: "Initial Gap log₁₀(ε)", label_ja: "初期ずれ log₁₀(ε)", min: -5, max: -1, step: 0.5, value: -3 }
      ],
      caption: function (params, lang) {
        var epsLog = Number(params.epsLog !== undefined ? params.epsLog : -3);
        return lang === "ja"
          ? "わずか 10^(" + epsLog + ") だけ離れた2つの軌道（水色とピンク）は、最初は重なって進みますがやがて別々の羽へ分岐します。"
          : "Two trajectories separated initially by just 10^(" + epsLog + ") (cyan and pink) shadow each other closely before diverging onto opposite butterfly wings.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var epsLog = clamp(params.epsLog !== undefined ? params.epsLog : -3, -5, -1);
        var pair = getLorenzPair(epsLog);
        var steps = pair.steps;

        // Loop over steps smoothly
        var headIdx = Math.floor(((timeSec || 0) * 145) % (steps - 20)) + 15;
        var tailLen = 290;

        var plotCx = w * 0.44;
        var plotBottom = h - 16;
        var availW = w * 0.78;
        var availH = h - 34;
        var scaleX = (availW * 0.5) / 23.0;
        var scaleZ = availH / 48.0;
        var s = Math.min(scaleX, scaleZ);

        function projX(x) {
          return plotCx + x * s * 1.12;
        }
        function projY(z) {
          return plotBottom - (z - 2.0) * s;
        }

        ctx.save();
        // Faint full attractor ghost in background
        ctx.beginPath();
        for (var i = 0; i < steps; i += 2) {
          var gx = projX(pair.a.x[i]);
          var gy = projY(pair.a.z[i]);
          if (i === 0) ctx.moveTo(gx, gy);
          else ctx.lineTo(gx, gy);
        }
        ctx.strokeStyle = "rgba(167, 139, 250, 0.17)";
        ctx.lineWidth = 1.0;
        ctx.stroke();

        function drawComet(tr, colorHex, rgbStr) {
          var i0 = Math.max(0, headIdx - tailLen);
          ctx.beginPath();
          for (var k = i0; k <= headIdx; k++) {
            var px = projX(tr.x[k]);
            var py = projY(tr.z[k]);
            if (k === i0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = "rgba(" + rgbStr + ", 0.82)";
          ctx.lineWidth = 1.9;
          ctx.stroke();

          var hx = projX(tr.x[headIdx]);
          var hy = projY(tr.z[headIdx]);
          ctx.beginPath();
          ctx.arc(hx, hy, 6.5, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(" + rgbStr + ", 0.25)";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(hx, hy, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = colorHex;
          ctx.fill();
        }

        drawComet(pair.b, PALETTE.pink, "236, 72, 153");
        drawComet(pair.a, PALETTE.cyan, "56, 189, 248");

        // Compute 3D distance ||A(t) - B(t)||
        var dx = pair.a.x[headIdx] - pair.b.x[headIdx];
        var dy = pair.a.y[headIdx] - pair.b.y[headIdx];
        var dz = pair.a.z[headIdx] - pair.b.z[headIdx];
        var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        // Right-side live divergence meter
        var barX = w - 26;
        var barY = 34;
        var barH = h - 52;
        roundRectPath(ctx, barX, barY, 12, barH, 5);
        ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
        ctx.fill();
        ctx.strokeStyle = PALETTE.panelBorder;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Log-scaled fill from 1e-5 to 40
        var logNorm = clamp((Math.log10(Math.max(1e-6, dist)) + 5) / 6.6, 0.03, 1);
        var fillH = barH * logNorm;
        roundRectPath(ctx, barX + 2, barY + barH - fillH, 8, fillH, 3);
        ctx.fillStyle = dist > 5.0 ? PALETTE.pink : dist > 0.5 ? PALETTE.gold : PALETTE.emerald;
        ctx.fill();

        drawPill(ctx, "ε₀ = 10^(" + epsLog + ")", 12, 10, w, h, {
          fg: PALETTE.cyan,
          font: "600 11px " + FONT_MONO
        });
        var distText = (lang === "ja" ? "差 |Δx| = " : "|Δx| = ") +
          (dist < 0.01 ? dist.toExponential(1) : dist.toFixed(2));
        drawPill(ctx, distText, w - 12, 10, w, h, {
          align: "right",
          fg: dist > 5.0 ? PALETTE.pink : PALETTE.gold,
          font: "600 11px " + FONT_MONO
        });
        ctx.restore();
      }
    },

    // =========================================================================
    // 39. Central Limit Theorem: Sum of n Dice -> Gaussian
    // =========================================================================
    "viz_clt_gaussian": {
      targets: ["gaussian_clt", "chn_normal", "chn_random_variable", "chn_kolmogorov", "chance"],
      title: "Central Limit Theorem: Sum of n Dice",
      title_ja: "中心極限定理：n個のサイコロの和と正規分布",
      animated: false,
      controls: [
        { key: "n", label: "Dice Count n", label_ja: "サイコロの個数 n", min: 1, max: 10, step: 1, value: 3 }
      ],
      caption: function (params, lang) {
        var n = Math.round(params.n || 3);
        return lang === "ja"
          ? "1個では平坦な一様分布でも、n = " + n + " 個の和をとると分布の山は金色のガウス曲線（正規分布）へ急速に近づきます。"
          : "Though 1 die is flat and uniform, summing n = " + n + " independent dice shapes the cyan histogram rapidly into the gold Gaussian bell curve.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var n = Math.round(clamp(params.n !== undefined ? params.n : 3, 1, 10));
        var dist = getDiceDistribution(n);
        var minS = n;
        var maxS = 6 * n;
        var count = maxS - minS + 1;

        var mu = 3.5 * n;
        var variance = (35 / 12) * n;
        var sigma = Math.sqrt(variance);

        function gaussPdf(x) {
          var z = (x - mu) / sigma;
          return Math.exp(-0.5 * z * z) / (Math.sqrt(2 * Math.PI) * sigma);
        }

        var maxProb = gaussPdf(mu);
        for (var s = minS; s <= maxS; s++) {
          if (dist[s] > maxProb) maxProb = dist[s];
        }
        var yCeil = maxProb * 1.15;

        var padL = 22;
        var padR = 18;
        var padT = 32;
        var padB = 24;
        var pw = w - padL - padR;
        var ph = h - padT - padB;

        var xLo = minS - 0.8;
        var xHi = maxS + 0.8;
        function toX(v) {
          return padL + ((v - xLo) / (xHi - xLo)) * pw;
        }
        function toY(p) {
          return padT + ph - (p / yCeil) * ph;
        }

        ctx.save();
        // Baseline
        ctx.strokeStyle = PALETTE.axis;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padL, padT + ph);
        ctx.lineTo(padL + pw, padT + ph);
        ctx.stroke();

        // Histogram bars
        var barStep = pw / (xHi - xLo);
        var barW = Math.max(2, barStep * 0.76);
        for (var k = minS; k <= maxS; k++) {
          var pk = dist[k];
          var cx = toX(k);
          var topY = toY(pk);
          var bh = padT + ph - topY;
          ctx.fillStyle = "rgba(56, 189, 248, 0.42)";
          ctx.fillRect(cx - barW * 0.5, topY, barW, bh);
          ctx.strokeStyle = PALETTE.cyan;
          ctx.lineWidth = count > 30 ? 0.8 : 1.2;
          ctx.strokeRect(cx - barW * 0.5, topY, barW, bh);
        }

        // Mean dashed vertical marker
        var muX = toX(mu);
        ctx.strokeStyle = "rgba(251, 191, 36, 0.42)";
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(muX, padT + 4);
        ctx.lineTo(muX, padT + ph);
        ctx.stroke();
        ctx.setLineDash([]);

        // Theoretical Gaussian overlay in gold
        ctx.beginPath();
        var samples = 180;
        for (var i = 0; i <= samples; i++) {
          var xv = xLo + (i / samples) * (xHi - xLo);
          var px = toX(xv);
          var py = toY(gaussPdf(xv));
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = PALETTE.gold;
        ctx.lineWidth = 2.4;
        ctx.stroke();

        // X ticks: min, mean, max
        drawSafeText(ctx, String(minS), toX(minS), h - 11, w, h, {
          align: "center",
          font: "10px " + FONT_MONO
        });
        drawSafeText(ctx, "μ=" + mu.toFixed(1), muX, h - 11, w, h, {
          align: "center",
          font: "600 10px " + FONT_MONO,
          color: PALETTE.gold
        });
        drawSafeText(ctx, String(maxS), toX(maxS), h - 11, w, h, {
          align: "center",
          font: "10px " + FONT_MONO
        });

        drawPill(
          ctx,
          lang === "ja" ? "離散の和 S_" + n : "Exact Sum S_" + n,
          12,
          10,
          w,
          h,
          { fg: PALETTE.cyan, border: "rgba(56, 189, 248, 0.45)" }
        );
        drawPill(
          ctx,
          "N(" + mu.toFixed(1) + ", " + variance.toFixed(1) + ")",
          w - 12,
          10,
          w,
          h,
          { align: "right", fg: PALETTE.gold, border: "rgba(251, 191, 36, 0.45)", font: "600 11px " + FONT_MONO }
        );
        ctx.restore();
      }
    },

    // =========================================================================
    // 40. Law of Large Numbers: Running Sample Mean
    // =========================================================================
    "viz_lln_convergence": {
      targets: ["law_large_numbers", "chn_rand_vars", "chn_covariance_matrix"],
      title: "Law of Large Numbers: Running Sample Mean",
      title_ja: "大数の法則：標本平均の収束",
      animated: false,
      controls: [
        { key: "trials", label: "Trials N", label_ja: "試行回数 N", min: 20, max: 300, step: 10, value: 120 },
        { key: "p", label: "True Expectation p", label_ja: "真の確率 p", min: 0.2, max: 0.8, step: 0.05, value: 0.5 }
      ],
      caption: function (params, lang) {
        var trials = Math.round(params.trials || 120);
        var p = Number(params.p !== undefined ? params.p : 0.5).toFixed(2);
        return lang === "ja"
          ? "試行回数 N = " + trials + " を増やすと、経験平均 Sₖ/k の揺れ幅は ±1/√k の漏斗に収まりながら真の期待値 p = " + p + " へ収束します。"
          : "As trials grow to N = " + trials + ", fluctuations shrink inside the ±1/√k funnel and the sample mean Sₖ/k converges to p = " + p + ".";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var N = Math.round(clamp(params.trials !== undefined ? params.trials : 120, 20, 300));
        var p = clamp(params.p !== undefined ? params.p : 0.5, 0.2, 0.8);

        var padL = 32;
        var padR = 16;
        var padT = 30;
        var padB = 22;
        var pw = w - padL - padR;
        var ph = h - padT - padB;

        function toX(k) {
          return padL + ((k - 1) / Math.max(1, N - 1)) * pw;
        }
        function toY(val) {
          return padT + (1 - clamp(val, 0, 1)) * ph;
        }

        ctx.save();
        // Horizontal grid lines 0, 0.5, 1
        ctx.strokeStyle = PALETTE.grid;
        ctx.lineWidth = 1;
        var gyVals = [0, 0.5, 1];
        for (var g = 0; g < gyVals.length; g++) {
          var yy = toY(gyVals[g]);
          ctx.beginPath();
          ctx.moveTo(padL, yy);
          ctx.lineTo(padL + pw, yy);
          ctx.stroke();
          drawSafeText(ctx, gyVals[g].toFixed(1), padL - 5, yy + 3, w, h, {
            align: "right",
            font: "10px " + FONT_MONO
          });
        }

        // ±1 / (2*sqrt(k)) theoretical standard-error funnel (2*sigma = 2*sqrt(p(1-p)/k) <= 1/sqrt(k))
        var std1 = Math.sqrt(p * (1 - p));
        ctx.beginPath();
        for (var k1 = 1; k1 <= N; k1++) {
          var bandTop = clamp(p + 2 * std1 / Math.sqrt(k1), 0, 1);
          var x1 = toX(k1);
          var y1 = toY(bandTop);
          if (k1 === 1) ctx.moveTo(x1, y1);
          else ctx.lineTo(x1, y1);
        }
        for (var k2 = N; k2 >= 1; k2--) {
          var bandBot = clamp(p - 2 * std1 / Math.sqrt(k2), 0, 1);
          ctx.lineTo(toX(k2), toY(bandBot));
        }
        ctx.closePath();
        ctx.fillStyle = "rgba(167, 139, 250, 0.16)";
        ctx.fill();

        // Funnel borders
        ctx.strokeStyle = "rgba(167, 139, 250, 0.45)";
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        for (var kb = 1; kb <= N; kb++) {
          var yt = toY(clamp(p + 2 * std1 / Math.sqrt(kb), 0, 1));
          if (kb === 1) ctx.moveTo(toX(kb), yt);
          else ctx.lineTo(toX(kb), yt);
        }
        for (var kb2 = 1; kb2 <= N; kb2++) {
          var yb = toY(clamp(p - 2 * std1 / Math.sqrt(kb2), 0, 1));
          if (kb2 === 1) ctx.moveTo(toX(kb2), yb);
          else ctx.lineTo(toX(kb2), yb);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // True expectation line y = p
        ctx.strokeStyle = PALETTE.gold;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(padL, toY(p));
        ctx.lineTo(padL + pw, toY(p));
        ctx.stroke();

        // Running sample average S_k / k
        var sum = 0;
        var finalMean = p;
        ctx.beginPath();
        for (var k = 1; k <= N; k++) {
          if (LLN_UNIFORMS[k] < p) sum += 1;
          var avg = sum / k;
          if (k === N) finalMean = avg;
          var px = toX(k);
          var py = toY(avg);
          if (k === 1) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = PALETTE.cyan;
        ctx.lineWidth = 2.0;
        ctx.stroke();

        // Endpoint dot
        ctx.beginPath();
        ctx.arc(toX(N), toY(finalMean), 3.6, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.cyan;
        ctx.fill();
        ctx.strokeStyle = PALETTE.white;
        ctx.lineWidth = 1;
        ctx.stroke();

        drawSafeText(ctx, "k=1", padL, h - 10, w, h, { font: "10px " + FONT_MONO });
        drawSafeText(ctx, "k=" + N, padL + pw, h - 10, w, h, { align: "right", font: "10px " + FONT_MONO });

        drawPill(ctx, "S_" + N + "/" + N + " = " + finalMean.toFixed(3), 12, 10, w, h, {
          fg: PALETTE.cyan,
          font: "600 11px " + FONT_MONO
        });
        drawPill(ctx, "p = " + p.toFixed(2) + " (±2σ/√k)", w - 12, 10, w, h, {
          align: "right",
          fg: PALETTE.gold,
          font: "600 11px " + FONT_MONO
        });
        ctx.restore();
      }
    },

    // =========================================================================
    // 41. Brownian Motion Ensemble & sqrt(t) Diffusion Envelope
    // =========================================================================
    "viz_brownian_ito": {
      targets: ["chn_brownian", "chn_ito", "chn_sde", "ito_feynman_kac"],
      title: "Brownian Motion Ensemble & √t Diffusion",
      title_ja: "ブラウン運動の経路群と √t 拡散包絡線",
      animated: true,
      controls: [
        { key: "sigma", label: "Volatility σ", label_ja: "拡散の強さ σ", min: 0.4, max: 2.0, step: 0.1, value: 1.0 },
        { key: "drift", label: "Drift μ", label_ja: "ドリフト（傾き）μ", min: -0.8, max: 0.8, step: 0.1, value: 0.15 }
      ],
      caption: function (params, lang) {
        var sigma = Number(params.sigma !== undefined ? params.sigma : 1.0).toFixed(1);
        var drift = Number(params.drift !== undefined ? params.drift : 0.15).toFixed(2);
        return lang === "ja"
          ? "ランダムに揺れる14本の経路 Xₜ = μt + σWₜ は、平均直線 μt の周りで放物線 ±2σ√t（σ=" + sigma + ", μ=" + drift + "）の幅に沿って広がります。"
          : "Fourteen stochastic paths Xₜ = μt + σWₜ spread around drift line μt inside the parabolic ±2σ√t diffusion envelope (σ=" + sigma + ", μ=" + drift + ").";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var sigma = clamp(params.sigma !== undefined ? params.sigma : 1.0, 0.4, 2.0);
        var drift = clamp(params.drift !== undefined ? params.drift : 0.15, -0.8, 0.8);

        var totalSteps = 120;
        var cycle = ((timeSec || 0) * 0.24) % 1.25;
        var frac = clamp(cycle, 0.08, 1.0);
        var maxIdx = Math.max(2, Math.round(frac * totalSteps));

        var padL = 24;
        var padR = 18;
        var padT = 30;
        var padB = 22;
        var pw = w - padL - padR;
        var ph = h - padT - padB;
        var yRange = 4.6;

        function toX(t) {
          return padL + t * pw;
        }
        function toY(val) {
          return padT + ph * 0.5 - (val / yRange) * (ph * 0.48);
        }

        ctx.save();
        // Zero baseline
        ctx.strokeStyle = PALETTE.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padL, toY(0));
        ctx.lineTo(padL + pw, toY(0));
        ctx.stroke();

        // Clip inside plot area
        ctx.beginPath();
        ctx.rect(padL, padT, pw, ph);
        ctx.clip();

        // Shaded ±2σ√t envelope
        ctx.beginPath();
        for (var s = 0; s <= totalSteps; s++) {
          var tv = s / totalSteps;
          var envTop = drift * tv + 2 * sigma * Math.sqrt(tv);
          var sx = toX(tv);
          var sy = toY(envTop);
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        for (var s2 = totalSteps; s2 >= 0; s2--) {
          var tv2 = s2 / totalSteps;
          var envBot = drift * tv2 - 2 * sigma * Math.sqrt(tv2);
          ctx.lineTo(toX(tv2), toY(envBot));
        }
        ctx.closePath();
        ctx.fillStyle = "rgba(251, 191, 36, 0.08)";
        ctx.fill();

        // Mean drift line y = μ t
        ctx.strokeStyle = PALETTE.emerald;
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(toX(0), toY(0));
        ctx.lineTo(toX(1), toY(drift));
        ctx.stroke();

        // Parabolic ±2σ√t borders
        ctx.strokeStyle = PALETTE.gold;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        for (var e1 = 0; e1 <= totalSteps; e1++) {
          var te = e1 / totalSteps;
          var ye = toY(drift * te + 2 * sigma * Math.sqrt(te));
          if (e1 === 0) ctx.moveTo(toX(te), ye);
          else ctx.lineTo(toX(te), ye);
        }
        for (var e2 = 0; e2 <= totalSteps; e2++) {
          var te2 = e2 / totalSteps;
          var ye2 = toY(drift * te2 - 2 * sigma * Math.sqrt(te2));
          if (e2 === 0) ctx.moveTo(toX(te2), ye2);
          else ctx.lineTo(toX(te2), ye2);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // 14 stochastic sample paths
        var pathColors = [
          "rgba(56, 189, 248, 0.72)",
          "rgba(45, 212, 191, 0.65)",
          "rgba(167, 139, 250, 0.68)",
          "rgba(232, 121, 249, 0.60)",
          "rgba(236, 72, 153, 0.62)"
        ];
        for (var p = 0; p < BROWNIAN_NORMALS.length; p++) {
          var wArr = BROWNIAN_NORMALS[p];
          ctx.beginPath();
          for (var k = 0; k <= maxIdx; k++) {
            var tk = k / totalSteps;
            var xVal = drift * tk + sigma * wArr[k];
            var px = toX(tk);
            var py = toY(xVal);
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = pathColors[p % pathColors.length];
          ctx.lineWidth = p === 0 ? 1.9 : 1.15;
          ctx.stroke();

          var endT = maxIdx / totalSteps;
          var endVal = drift * endT + sigma * wArr[maxIdx];
          ctx.beginPath();
          ctx.arc(toX(endT), toY(endVal), p === 0 ? 2.6 : 1.8, 0, Math.PI * 2);
          ctx.fillStyle = p === 0 ? PALETTE.white : PALETTE.cyan;
          ctx.fill();
        }
        ctx.restore();

        drawSafeText(ctx, "t = 0", padL, h - 10, w, h, { font: "10px " + FONT_MONO });
        drawSafeText(ctx, "t = 1.0", padL + pw, h - 10, w, h, { align: "right", font: "10px " + FONT_MONO });

        drawPill(ctx, "dXₜ = μdt + σdWₜ", 12, 10, w, h, {
          fg: PALETTE.cyan,
          font: "600 11px " + FONT_MONO
        });
        drawPill(ctx, "μt ± 2σ√t", w - 12, 10, w, h, {
          align: "right",
          fg: PALETTE.gold,
          font: "600 11px " + FONT_MONO
        });
      }
    },

    // =========================================================================
    // 42. Bayes' Theorem Visual Population Grid
    // =========================================================================
    "viz_bayes_grid": {
      targets: ["chn_cond_prob", "birthday_bayes", "chn_asymptotic_stats"],
      title: "Bayes' Theorem: Base Rate & Posterior P(H|E)",
      title_ja: "ベイズの定理：事前確率と検査陽性時の事後確率",
      animated: false,
      controls: [
        { key: "priorPct", label: "Base Rate P(H) %", label_ja: "事前割合 P(H) %", min: 2, max: 40, step: 2, value: 10 },
        { key: "falsePosPct", label: "False Positive %", label_ja: "偽陽性率 %", min: 2, max: 25, step: 1, value: 8 }
      ],
      caption: function (params, lang) {
        var prior = Number(params.priorPct !== undefined ? params.priorPct : 10) / 100;
        var fpRate = Number(params.falsePosPct !== undefined ? params.falsePosPct : 8) / 100;
        var sens = 0.95;
        var tp = prior * sens;
        var fp = (1 - prior) * fpRate;
        var post = ((tp / (tp + fp)) * 100).toFixed(1);
        return lang === "ja"
          ? "感度95%の検査でも、元の割合が低いと偽陽性（ピンク）が無視できず、陽性時に本当に該当する確率 P(H|E) は " + post + "% になります。"
          : "Even at 95% sensitivity, a rare base rate means false positives (pink) compete with true positives (emerald), giving posterior P(H|E) = " + post + "%.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var priorPct = Math.round(clamp(params.priorPct !== undefined ? params.priorPct : 10, 2, 40));
        var fpPct = Math.round(clamp(params.falsePosPct !== undefined ? params.falsePosPct : 8, 2, 25));
        var sens = 0.95;

        // Exact expected rates out of 100 people
        var exactTP = priorPct * sens;
        var exactFN = priorPct * (1 - sens);
        var exactFP = (100 - priorPct) * (fpPct / 100);
        var posterior = exactTP / Math.max(1e-6, exactTP + exactFP);

        // Rounded grid cell counts (100 cells)
        var tpCells = Math.max(1, Math.round(exactTP));
        if (tpCells > priorPct) tpCells = priorPct;
        var fnCells = priorPct - tpCells;
        var fpCells = Math.round(exactFP);
        if (fpCells > 100 - priorPct) fpCells = 100 - priorPct;

        var gridSize = Math.min(h - 32, Math.min(w * 0.44, 146));
        var cellStep = gridSize / 10;
        var gx0 = 14;
        var gy0 = (h - gridSize) * 0.5 + 4;

        ctx.save();
        // Draw 10x10 population grid column-by-column
        for (var idx = 0; idx < 100; idx++) {
          var col = Math.floor(idx / 10);
          var row = idx % 10;
          var cx = gx0 + col * cellStep;
          var cy = gy0 + row * cellStep;
          var sz = Math.max(4, cellStep - 2.4);

          var fill = "rgba(148, 163, 184, 0.16)";
          var stroke = "rgba(148, 163, 184, 0.25)";
          if (idx < tpCells) {
            fill = PALETTE.emerald;
            stroke = "#34d399";
          } else if (idx < tpCells + fnCells) {
            fill = "rgba(16, 185, 129, 0.28)";
            stroke = PALETTE.emerald;
          } else if (idx < priorPct + fpCells) {
            fill = PALETTE.pink;
            stroke = "#f472b6";
          }

          roundRectPath(ctx, cx, cy, sz, sz, 2.2);
          ctx.fillStyle = fill;
          ctx.fill();
          ctx.strokeStyle = stroke;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        drawSafeText(
          ctx,
          lang === "ja" ? "集団 100人 (感度95%)" : "100 People (95% sens.)",
          gx0,
          19,
          w,
          h,
          { font: "600 11px " + FONT_SANS, color: PALETTE.muted }
        );

        // Right-hand Bayesian breakdown panel
        var rx = gx0 + gridSize + 12;
        var rw = Math.max(110, w - 12 - rx);
        var ry = 24;
        var rh = h - 36;

        roundRectPath(ctx, rx, ry, rw, rh, 7);
        ctx.fillStyle = PALETTE.panelBg;
        ctx.fill();
        ctx.strokeStyle = PALETTE.panelBorder;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Posterior headline
        var postTitle = lang === "ja" ? "事後確率 P(H|E)" : "Posterior P(H|E)";
        drawSafeText(ctx, postTitle, rx + 8, ry + 19, w, h, {
          font: "600 11px " + FONT_SANS,
          color: PALETTE.gold
        });
        drawSafeText(ctx, (posterior * 100).toFixed(1) + "%", rx + 8, ry + 43, w, h, {
          font: "700 19px " + FONT_MONO,
          color: PALETTE.white
        });

        // Stacked horizontal bar of all Positive tests = TP + FP
        var barX = rx + 8;
        var barY = ry + 56;
        var barW = rw - 16;
        var barH = 16;
        var tpWidth = barW * clamp(posterior, 0, 1);

        roundRectPath(ctx, barX, barY, barW, barH, 4);
        ctx.fillStyle = PALETTE.pink;
        ctx.fill();

        if (tpWidth > 2) {
          ctx.save();
          roundRectPath(ctx, barX, barY, barW, barH, 4);
          ctx.clip();
          ctx.fillStyle = PALETTE.emerald;
          ctx.fillRect(barX, barY, tpWidth, barH);
          ctx.restore();
        }

        // Legend stats
        var lblTP = (lang === "ja" ? "真陽性: " : "True + : ") + exactTP.toFixed(1);
        var lblFP = (lang === "ja" ? "偽陽性: " : "False +: ") + exactFP.toFixed(1);
        drawSafeText(ctx, "■ " + lblTP, rx + 8, ry + 93, w, h, {
          font: "600 11px " + FONT_MONO,
          color: PALETTE.emerald
        });
        drawSafeText(ctx, "■ " + lblFP, rx + 8, ry + 112, w, h, {
          font: "600 11px " + FONT_MONO,
          color: PALETTE.pink
        });
        drawSafeText(
          ctx,
          "TP / (TP + FP)",
          rx + 8,
          ry + 134,
          w,
          h,
          { font: "10px " + FONT_MONO, color: PALETTE.muted }
        );
        ctx.restore();
      }
    },

    // =========================================================================
    // 43. Shannon Binary Entropy H(p)
    // =========================================================================
    "viz_shannon_entropy": {
      targets: ["chn_entropy", "shannon_coding", "chn_kl_mutual_info"],
      title: "Shannon Binary Entropy H(p) & Compressibility",
      title_ja: "シャノン情報エントロピー H(p) と圧縮限界",
      animated: false,
      controls: [
        { key: "p", label: "Probability p", label_ja: "1が出る確率 p", min: 0.01, max: 0.99, step: 0.01, value: 0.5 }
      ],
      caption: function (params, lang) {
        var p = clamp(params.p !== undefined ? params.p : 0.5, 0.01, 0.99);
        var hp = -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
        return lang === "ja"
          ? "p = 0.5 で予測不能さが最大（1.00 bit）になり、p = " + p.toFixed(2) + " のように偏るほど H(p) = " + hp.toFixed(2) + " bit へ下がってデータ圧縮しやすくなります。"
          : "Uncertainty peaks at 1.00 bit when p = 0.5; at p = " + p.toFixed(2) + ", H(p) drops to " + hp.toFixed(2) + " bits per symbol, allowing shorter lossless codes.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var p = clamp(params.p !== undefined ? params.p : 0.5, 0.01, 0.99);
        function entropy(x) {
          if (x <= 0 || x >= 1) return 0;
          return -(x * Math.log2(x) + (1 - x) * Math.log2(1 - x));
        }
        var hp = entropy(p);

        var padL = 32;
        var padR = 18;
        var padT = 30;
        var padB = 54;
        var pw = w - padL - padR;
        var ph = h - padT - padB;

        function toX(x) {
          return padL + x * pw;
        }
        function toY(y) {
          return padT + (1 - y) * ph;
        }

        ctx.save();
        // Grid
        ctx.strokeStyle = PALETTE.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padL, toY(1));
        ctx.lineTo(padL + pw, toY(1));
        ctx.moveTo(padL, toY(0));
        ctx.lineTo(padL + pw, toY(0));
        ctx.moveTo(toX(0.5), padT);
        ctx.lineTo(toX(0.5), padT + ph);
        ctx.stroke();

        drawSafeText(ctx, "1.0", padL - 5, toY(1) + 4, w, h, { align: "right", font: "10px " + FONT_MONO });
        drawSafeText(ctx, "0", padL - 5, toY(0) + 3, w, h, { align: "right", font: "10px " + FONT_MONO });
        drawSafeText(ctx, "0", padL, padT + ph + 12, w, h, { align: "center", font: "10px " + FONT_MONO });
        drawSafeText(ctx, "0.5", toX(0.5), padT + ph + 12, w, h, { align: "center", font: "10px " + FONT_MONO });
        drawSafeText(ctx, "1", padL + pw, padT + ph + 12, w, h, { align: "center", font: "10px " + FONT_MONO });

        // Entropy arch fill & curve
        ctx.beginPath();
        ctx.moveTo(padL, toY(0));
        for (var i = 0; i <= 140; i++) {
          var xi = i / 140;
          ctx.lineTo(toX(xi), toY(entropy(xi)));
        }
        ctx.lineTo(padL + pw, toY(0));
        ctx.closePath();
        ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
        ctx.fill();

        ctx.beginPath();
        for (var j = 0; j <= 140; j++) {
          var xj = j / 140;
          var px = toX(xj);
          var py = toY(entropy(xj));
          if (j === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = PALETTE.cyan;
        ctx.lineWidth = 2.4;
        ctx.stroke();

        // Drop lines & gold marker at (p, H(p))
        var mx = toX(p);
        var my = toY(hp);
        ctx.strokeStyle = "rgba(251, 191, 36, 0.55)";
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(mx, padT + ph);
        ctx.lineTo(mx, my);
        ctx.lineTo(padL, my);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.arc(mx, my, 5, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.gold;
        ctx.fill();
        ctx.strokeStyle = PALETTE.white;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Bottom 24-bit sample stream + Shannon code length bar
        var nBits = 24;
        var stripX = 14;
        var stripW = w - 28;
        var cellW = stripW / nBits;
        var stripY = h - 29;
        var cellH = 15;

        for (var b = 0; b < nBits; b++) {
          var bit = LLN_UNIFORMS[b + 10] < p ? 1 : 0;
          var bx = stripX + b * cellW;
          ctx.fillStyle = bit === 1 ? "rgba(56, 189, 248, 0.35)" : "rgba(30, 41, 59, 0.85)";
          ctx.fillRect(bx + 0.6, stripY, cellW - 1.2, cellH);
          ctx.strokeStyle = bit === 1 ? PALETTE.cyan : PALETTE.panelBorder;
          ctx.lineWidth = 0.8;
          ctx.strokeRect(bx + 0.6, stripY, cellW - 1.2, cellH);
          if (cellW >= 10) {
            drawSafeText(ctx, String(bit), bx + cellW * 0.5, stripY + 11.5, w, h, {
              align: "center",
              font: "600 10px " + FONT_MONO,
              color: bit === 1 ? PALETTE.white : PALETTE.muted
            });
          }
        }

        drawPill(ctx, "p = " + p.toFixed(2), 12, 10, w, h, {
          fg: PALETTE.cyan,
          font: "600 11px " + FONT_MONO
        });
        var minBits = (24 * hp).toFixed(1);
        var compTxt = lang === "ja"
          ? "H = " + hp.toFixed(2) + " bit (24桁→約" + minBits + "bit)"
          : "H = " + hp.toFixed(2) + " bits (24b → " + minBits + "b)";
        drawPill(ctx, compTxt, w - 12, 10, w, h, {
          align: "right",
          fg: PALETTE.gold,
          font: "600 11px " + FONT_MONO
        });
        ctx.restore();
      }
    },

    // =========================================================================
    // 44. 4-Node Markov Chain & Stationary PageRank Distribution
    // =========================================================================
    "viz_markov_pagerank": {
      targets: ["chn_markov", "chn_transition_matrix", "markov_pagerank"],
      title: "Markov Chain & Stationary PageRank π = πP",
      title_ja: "マルコフ連鎖と定常分布（PageRank）",
      animated: true,
      controls: [
        { key: "damping", label: "Damping Factor d", label_ja: "リンク追跡率 d", min: 0.5, max: 0.95, step: 0.05, value: 0.85 }
      ],
      caption: function (params, lang) {
        var d = Number(params.damping !== undefined ? params.damping : 0.85).toFixed(2);
        return lang === "ja"
          ? "追跡率 d = " + d + " でリンクを辿り、確率 1−d でランダム移動すると、各頂点の滞在確率は固有ベクトル π = πP の定常分布に落ち着きます。"
          : "Following outgoing links with probability d = " + d + " and teleporting with 1−d drives node probabilities to the stationary PageRank vector π = πP.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var d = clamp(params.damping !== undefined ? params.damping : 0.85, 0.5, 0.95);
        var t = timeSec || 0;

        // Directed web graph:
        // 0 (A): -> 1(B), 2(C)
        // 1 (B): -> 2(C)
        // 2 (C, main hub): -> 0(A)
        // 3 (D, leaf source): -> 0(A), 1(B), 2(C)
        var adj = [
          [1, 2],
          [2],
          [0],
          [0, 1, 2]
        ];

        // Compute stationary distribution pi = pi * P via power iteration
        var pi = [0.25, 0.25, 0.25, 0.25];
        for (var it = 0; it < 50; it++) {
          var next = [(1 - d) / 4, (1 - d) / 4, (1 - d) / 4, (1 - d) / 4];
          for (var u = 0; u < 4; u++) {
            var outs = adj[u];
            var share = (d * pi[u]) / outs.length;
            for (var k = 0; k < outs.length; k++) {
              next[outs[k]] += share;
            }
          }
          pi = next;
        }

        var nodes = [
          { lbl: "A", x: w * 0.24, y: h * 0.33, col: PALETTE.cyan },
          { lbl: "B", x: w * 0.53, y: h * 0.26, col: PALETTE.violet },
          { lbl: "C", x: w * 0.48, y: h * 0.77, col: PALETTE.gold },
          { lbl: "D", x: w * 0.80, y: h * 0.54, col: PALETTE.emerald }
        ];

        function nodeRadius(idx) {
          return 13 + pi[idx] * 28;
        }

        var edges = [
          { u: 0, v: 1, bend: -14, wgt: 0.5 },
          { u: 0, v: 2, bend: -18, wgt: 0.5 },
          { u: 2, v: 0, bend: -18, wgt: 1.0 },
          { u: 1, v: 2, bend: 12, wgt: 1.0 },
          { u: 3, v: 1, bend: -12, wgt: 0.33 },
          { u: 3, v: 2, bend: 14, wgt: 0.33 },
          { u: 3, v: 0, bend: -32, wgt: 0.33 }
        ];

        ctx.save();
        // Draw directed curved edges and animated probability pulses
        for (var e = 0; e < edges.length; e++) {
          var ed = edges[e];
          var nu = nodes[ed.u];
          var nv = nodes[ed.v];
          var dx = nv.x - nu.x;
          var dy = nv.y - nu.y;
          var len = Math.max(1, Math.hypot(dx, dy));
          var nx = -dy / len;
          var ny = dx / len;

          var ru = nodeRadius(ed.u);
          var rv = nodeRadius(ed.v);
          var sx = nu.x + (dx / len) * ru;
          var sy = nu.y + (dy / len) * ru;
          var ex = nv.x - (dx / len) * (rv + 4);
          var ey = nv.y - (dy / len) * (rv + 4);
          var cx = (sx + ex) * 0.5 + nx * ed.bend;
          var cy = (sy + ey) * 0.5 + ny * ed.bend;

          var flow = d * pi[ed.u] * ed.wgt;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.quadraticCurveTo(cx, cy, ex, ey);
          ctx.strokeStyle = "rgba(148, 163, 184, " + clamp(0.22 + flow * 1.4, 0.22, 0.72).toFixed(2) + ")";
          ctx.lineWidth = 1.1 + flow * 6.5;
          ctx.stroke();

          var endAng = Math.atan2(ey - cy, ex - cx);
          drawArrowHead(ctx, ex, ey, endAng, 5.8, PALETTE.muted);

          // Animated pulse along quadratic Bezier
          var sParam = ((t * (0.48 + flow * 0.9) + e * 0.27) % 1.0);
          var omt = 1 - sParam;
          var px = omt * omt * sx + 2 * omt * sParam * cx + sParam * sParam * ex;
          var py = omt * omt * sy + 2 * omt * sParam * cy + sParam * sParam * ey;
          ctx.beginPath();
          ctx.arc(px, py, 2.2 + flow * 5, 0, Math.PI * 2);
          ctx.fillStyle = nu.col;
          ctx.fill();
        }

        // Draw nodes scaled by stationary rank pi[i]
        for (var i = 0; i < 4; i++) {
          var nd = nodes[i];
          var rad = nodeRadius(i);

          ctx.beginPath();
          ctx.arc(nd.x, nd.y, rad + 3, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(56, 189, 248, 0.08)";
          ctx.fill();

          ctx.beginPath();
          ctx.arc(nd.x, nd.y, rad, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
          ctx.fill();
          ctx.strokeStyle = nd.col;
          ctx.lineWidth = 2.3;
          ctx.stroke();

          drawSafeText(ctx, nd.lbl, nd.x, nd.y - 2, w, h, {
            align: "center",
            font: "700 12px " + FONT_SANS,
            color: nd.col
          });
          drawSafeText(ctx, (pi[i] * 100).toFixed(1) + "%", nd.x, nd.y + 11, w, h, {
            align: "center",
            font: "600 10px " + FONT_MONO,
            color: PALETTE.white
          });
        }

        drawPill(ctx, "π = πP (∑πᵢ = 100%)", 12, 10, w, h, {
          fg: PALETTE.gold,
          font: "600 11px " + FONT_MONO
        });
        drawPill(
          ctx,
          (lang === "ja" ? "ランダム移動 " : "Teleport ") + Math.round((1 - d) * 100) + "%",
          w - 12,
          10,
          w,
          h,
          { align: "right", fg: PALETTE.cyan, font: "600 11px " + FONT_SANS }
        );
        ctx.restore();
      }
    },

    // =========================================================================
    // 45. Seven Bridges of Konigsberg & Eulerian Trail
    // =========================================================================
    "viz_konigsberg_euler": {
      targets: ["konigsberg_bridges", "cmp_euler_path", "computation"],
      title: "Seven Bridges of Königsberg & Eulerian Trail",
      title_ja: "ケーニヒスベルクの橋とオイラーの一筆書き",
      animated: true,
      controls: [
        { key: "bridges", label: "Bridges (7 or 8)", label_ja: "橋の本数 (7または8)", min: 7, max: 8, step: 1, value: 7 }
      ],
      caption: function (params, lang) {
        var b = Math.round(params.bridges || 7);
        if (lang === "ja") {
          return b === 7
            ? "歴史的な7本の橋では4つの陸地すべてが奇数次数（5, 3, 3, 3）となるため、すべての橋を1回ずつ渡る一筆書きは不可能です。"
            : "橋を1本追加して8本にすると奇数次数の頂点が2個（5と3）だけに減り、金色の経路ですべての橋を1回ずつ渡り切れます。";
        }
        return b === 7
          ? "With the historical 7 bridges, all 4 landmasses have odd degree (5, 3, 3, 3), proving no walk can cross every bridge exactly once."
          : "Adding an 8th bridge leaves only 2 odd-degree vertices (5 and 3), unlocking an unbroken gold Eulerian trail across all 8 bridges.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var nBridges = Math.round(clamp(params.bridges !== undefined ? params.bridges : 7, 7, 8));
        var t = timeSec || 0;

        // 4 landmasses: 0=Center Island, 1=North Bank, 2=South Bank, 3=East Bank
        var verts = [
          { id: 0, x: w * 0.42, y: h * 0.53, name: "A" },
          { id: 1, x: w * 0.42, y: h * 0.21, name: "B" },
          { id: 2, x: w * 0.42, y: h * 0.85, name: "C" },
          { id: 3, x: w * 0.78, y: h * 0.53, name: "D" }
        ];

        // Stylized Pregel River channels behind bridges
        ctx.save();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
        ctx.lineCap = "round";
        ctx.lineWidth = 20;
        // Upper & lower branches around central island A
        ctx.beginPath();
        ctx.moveTo(12, h * 0.37);
        ctx.quadraticCurveTo(w * 0.42, h * 0.35, w * 0.61, h * 0.53);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(12, h * 0.69);
        ctx.quadraticCurveTo(w * 0.42, h * 0.71, w * 0.61, h * 0.53);
        ctx.stroke();

        // Eastern vertical fork separating A from D and splitting N/S
        ctx.lineWidth = 17;
        ctx.beginPath();
        ctx.moveTo(w * 0.61, h * 0.16);
        ctx.lineTo(w * 0.61, h * 0.90);
        ctx.stroke();

        // Edges: e0..e6 historical, e7 added west bridge B-C
        var bridgeDefs = [
          { u: 0, v: 1, cx: w * 0.31, cy: h * 0.37 }, // e0
          { u: 0, v: 1, cx: w * 0.52, cy: h * 0.37 }, // e1
          { u: 0, v: 2, cx: w * 0.31, cy: h * 0.69 }, // e2
          { u: 0, v: 2, cx: w * 0.52, cy: h * 0.69 }, // e3
          { u: 0, v: 3, cx: w * 0.60, cy: h * 0.53 }, // e4
          { u: 1, v: 3, cx: w * 0.64, cy: h * 0.28 }, // e5
          { u: 2, v: 3, cx: w * 0.64, cy: h * 0.78 }, // e6
          { u: 1, v: 2, cx: w * 0.12, cy: h * 0.53 }  // e7 (8th bridge!)
        ];

        // Traversal sequences
        // 8 bridges: exact Eulerian trail 0 -> 1 -> 0 -> 2 -> 0 -> 3 -> 1 -> 2 -> 3
        var trail8 = [
          { e: 0, from: 0, to: 1 },
          { e: 1, from: 1, to: 0 },
          { e: 2, from: 0, to: 2 },
          { e: 3, from: 2, to: 0 },
          { e: 4, from: 0, to: 3 },
          { e: 5, from: 3, to: 1 },
          { e: 7, from: 1, to: 2 },
          { e: 6, from: 2, to: 3 }
        ];
        // 7 bridges: best possible walk crosses 6 bridges and gets stuck at vertex 3 leaving e3 uncrossed
        var trail7 = [
          { e: 0, from: 1, to: 0 },
          { e: 1, from: 0, to: 1 },
          { e: 5, from: 1, to: 3 },
          { e: 4, from: 3, to: 0 },
          { e: 2, from: 0, to: 2 },
          { e: 6, from: 2, to: 3 }
        ];

        var activeTrail = nBridges === 8 ? trail8 : trail7;
        var totalSlots = activeTrail.length + 2.2;
        var phase = (t * 1.15) % totalSlots;
        var curStep = Math.floor(phase);
        var stepFrac = phase - curStep;

        var crossedMap = {};
        for (var s = 0; s < Math.min(curStep, activeTrail.length); s++) {
          crossedMap[activeTrail[s].e] = true;
        }

        // Draw bridges
        for (var i = 0; i < nBridges; i++) {
          var br = bridgeDefs[i];
          var vu = verts[br.u];
          var vv = verts[br.v];
          var isCrossed = !!crossedMap[i];
          var isCurrent = curStep < activeTrail.length && activeTrail[curStep].e === i;
          var isStranded = nBridges === 7 && curStep >= activeTrail.length && i === 3;

          ctx.beginPath();
          ctx.moveTo(vu.x, vu.y);
          ctx.quadraticCurveTo(br.cx, br.cy, vv.x, vv.y);

          if (isStranded) {
            var pulse = 0.55 + 0.45 * Math.sin(t * 7);
            ctx.strokeStyle = "rgba(236, 72, 153, " + pulse.toFixed(2) + ")";
            ctx.lineWidth = 3.6;
          } else if (isCrossed || isCurrent) {
            ctx.strokeStyle = nBridges === 8 ? PALETTE.gold : PALETTE.cyan;
            ctx.lineWidth = 3.2;
          } else {
            ctx.strokeStyle = i === 7 ? "rgba(16, 185, 129, 0.55)" : "rgba(148, 163, 184, 0.45)";
            ctx.lineWidth = 2.2;
          }
          ctx.stroke();
        }

        // Animated traveler dot
        var dotX = 0, dotY = 0;
        if (curStep < activeTrail.length) {
          var st = activeTrail[curStep];
          var bDef = bridgeDefs[st.e];
          var p0 = verts[st.from];
          var p2 = verts[st.to];
          var omt = 1 - stepFrac;
          dotX = omt * omt * p0.x + 2 * omt * stepFrac * bDef.cx + stepFrac * stepFrac * p2.x;
          dotY = omt * omt * p0.y + 2 * omt * stepFrac * bDef.cy + stepFrac * stepFrac * p2.y;
        } else {
          var lastNode = verts[activeTrail[activeTrail.length - 1].to];
          dotX = lastNode.x;
          dotY = lastNode.y;
        }

        ctx.beginPath();
        ctx.arc(dotX, dotY, 6, 0, Math.PI * 2);
        ctx.fillStyle = nBridges === 8 ? PALETTE.gold : PALETTE.pink;
        ctx.fill();
        ctx.strokeStyle = PALETTE.white;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Draw landmass vertices & degree badges
        var degs = nBridges === 7 ? [5, 3, 3, 3] : [5, 4, 4, 3];
        for (var v = 0; v < 4; v++) {
          var vt = verts[v];
          var deg = degs[v];
          var isOdd = (deg % 2) === 1;
          var col = isOdd ? PALETTE.pink : PALETTE.emerald;

          ctx.beginPath();
          ctx.arc(vt.x, vt.y, 14, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(15, 23, 42, 0.94)";
          ctx.fill();
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.2;
          ctx.stroke();

          drawSafeText(ctx, String(deg), vt.x, vt.y + 4, w, h, {
            align: "center",
            font: "700 12px " + FONT_MONO,
            color: col
          });
        }

        // Top badges
        var oddCount = nBridges === 7 ? 4 : 2;
        var oddTxt = lang === "ja"
          ? "奇点: " + oddCount + "個"
          : "Odd vertices: " + oddCount;
        drawPill(ctx, oddTxt, 12, 10, w, h, {
          fg: nBridges === 7 ? PALETTE.pink : PALETTE.emerald
        });

        var statusTxt = nBridges === 7
          ? (lang === "ja" ? "一筆書き不可 (1本残る)" : "No Euler Trail (1 missed)")
          : (lang === "ja" ? "全8本を一筆書き完了" : "Euler Trail: 8/8 Crossed");
        drawPill(ctx, statusTxt, w - 12, 10, w, h, {
          align: "right",
          fg: nBridges === 7 ? PALETTE.pink : PALETTE.gold
        });
        ctx.restore();
      }
    },

    // =========================================================================
    // 46. Minimum Spanning Tree & Planar 4-Coloring
    // =========================================================================
    "viz_mst_four_color": {
      targets: ["cmp_tree", "cmp_spanning_tree", "cmp_planar", "four_color"],
      title: "Minimum Spanning Tree & Planar 4-Coloring",
      title_ja: "最小全域木（クラスカル法）と平面グラフの4彩色",
      animated: false,
      controls: [
        { key: "edgesShown", label: "MST Edges k", label_ja: "選んだ木の辺数 k", min: 0, max: 7, step: 1, value: 7 }
      ],
      caption: function (params, lang) {
        var k = Math.round(clamp(params.edgesShown !== undefined ? params.edgesShown : 7, 0, 7));
        return lang === "ja"
          ? "隣り合う頂点が異なる4色で塗られた8頂点平面グラフで、閉路を作らず軽い順に k = " + k + " 本の辺を選ぶと最小コストの全域木が完成します。"
          : "On a 4-colored 8-vertex planar graph, Kruskal's rule adds the k = " + k + " cheapest cycle-free edges to connect all vertices with minimum weight.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var kEdges = Math.round(clamp(params.edgesShown !== undefined ? params.edgesShown : 7, 0, 7));

        var fourColors = [PALETTE.cyan, PALETTE.gold, PALETTE.emerald, PALETTE.pink];
        // 8 planar vertices with exact proper 4-coloring (0..3)
        var verts = [
          { x: 0.11, y: 0.56, c: 0 }, // 0 Cyan
          { x: 0.28, y: 0.29, c: 1 }, // 1 Gold
          { x: 0.28, y: 0.83, c: 2 }, // 2 Emerald
          { x: 0.45, y: 0.56, c: 3 }, // 3 Pink
          { x: 0.60, y: 0.29, c: 0 }, // 4 Cyan
          { x: 0.60, y: 0.83, c: 1 }, // 5 Gold
          { x: 0.75, y: 0.56, c: 2 }, // 6 Emerald
          { x: 0.90, y: 0.56, c: 3 }  // 7 Pink
        ];

        // 15 non-crossing planar triangulation edges sorted by weight for Kruskal
        var edges = [
          { u: 0, v: 1, w: 1 }, // MST #1
          { u: 3, v: 4, w: 2 }, // MST #2
          { u: 5, v: 6, w: 2 }, // MST #3
          { u: 1, v: 3, w: 3 }, // MST #4
          { u: 6, v: 7, w: 3 }, // MST #5
          { u: 0, v: 2, w: 4 }, // MST #6
          { u: 1, v: 4, w: 4 }, // cycle (1-3-4), skip
          { u: 3, v: 6, w: 5 }, // MST #7 -> all 8 connected!
          { u: 2, v: 3, w: 6 },
          { u: 4, v: 6, w: 6 },
          { u: 2, v: 5, w: 7 },
          { u: 4, v: 7, w: 7 },
          { u: 0, v: 3, w: 8 },
          { u: 3, v: 5, w: 8 },
          { u: 5, v: 7, w: 9 }
        ];

        // Run Kruskal Union-Find up to kEdges tree edges
        var parent = [0, 1, 2, 3, 4, 5, 6, 7];
        function find(x) {
          while (parent[x] !== x) x = parent[x];
          return x;
        }
        var chosenCount = 0;
        var totalWeight = 0;
        for (var i = 0; i < edges.length; i++) {
          var e = edges[i];
          var ru = find(e.u);
          var rv = find(e.v);
          if (ru !== rv) {
            if (chosenCount < kEdges) {
              parent[ru] = rv;
              e.state = "mst";
              chosenCount++;
              totalWeight += e.w;
            } else {
              e.state = "pending";
            }
          } else {
            e.state = chosenCount > 0 ? "cycle" : "pending";
          }
        }

        function vx(idx) { return verts[idx].x * w; }
        function vy(idx) { return verts[idx].y * h; }

        ctx.save();
        // Non-MST edges first
        for (var j = 0; j < edges.length; j++) {
          var ed = edges[j];
          if (ed.state === "mst") continue;
          ctx.beginPath();
          ctx.moveTo(vx(ed.u), vy(ed.u));
          ctx.lineTo(vx(ed.v), vy(ed.v));
          ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
          ctx.lineWidth = 1.1;
          ctx.stroke();

          var mx = (vx(ed.u) + vx(ed.v)) * 0.5;
          var my = (vy(ed.u) + vy(ed.v)) * 0.5;
          drawSafeText(ctx, String(ed.w), mx, my + 3, w, h, {
            align: "center",
            font: "10px " + FONT_MONO,
            color: "rgba(148, 163, 184, 0.62)"
          });
        }

        // Chosen MST edges in glowing white/gold
        for (var m = 0; m < edges.length; m++) {
          var me = edges[m];
          if (me.state !== "mst") continue;
          var x1 = vx(me.u), y1 = vy(me.u);
          var x2 = vx(me.v), y2 = vy(me.v);

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = "rgba(251, 191, 36, 0.28)";
          ctx.lineWidth = 6.5;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = PALETTE.white;
          ctx.lineWidth = 2.5;
          ctx.stroke();

          var wx = (x1 + x2) * 0.5;
          var wy = (y1 + y2) * 0.5;
          ctx.beginPath();
          ctx.arc(wx, wy, 7, 0, Math.PI * 2);
          ctx.fillStyle = "#0f172a";
          ctx.fill();
          ctx.strokeStyle = PALETTE.gold;
          ctx.lineWidth = 1;
          ctx.stroke();
          drawSafeText(ctx, String(me.w), wx, wy + 3.5, w, h, {
            align: "center",
            font: "700 10px " + FONT_MONO,
            color: PALETTE.gold
          });
        }

        // 4-colored vertices
        var nodeR = w < 340 ? 9.5 : 11.5;
        for (var v = 0; v < verts.length; v++) {
          var col = fourColors[verts[v].c];
          var px = vx(v);
          var py = vy(v);

          ctx.beginPath();
          ctx.arc(px, py, nodeR, 0, Math.PI * 2);
          ctx.fillStyle = col;
          ctx.fill();
          ctx.strokeStyle = "#050918";
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        var weightLabel = (lang === "ja" ? "重み合計 W = " : "MST Weight = ") + totalWeight;
        drawPill(ctx, weightLabel, 12, 10, w, h, {
          fg: PALETTE.gold,
          font: "600 11px " + FONT_MONO
        });
        var compLabel = lang === "ja"
          ? "連結成分: " + (8 - chosenCount) + " (4色塗り分け)"
          : "Components: " + (8 - chosenCount) + " (4-Colored)";
        drawPill(ctx, compLabel, w - 12, 10, w, h, {
          align: "right",
          fg: PALETTE.cyan,
          font: "600 11px " + FONT_SANS
        });
        ctx.restore();
      }
    },

    // =========================================================================
    // 47. Turing Machine Binary Increment Execution
    // =========================================================================
    "viz_turing_tape": {
      targets: ["cmp_turing", "halting_problem", "cmp_decidable_set"],
      title: "Turing Machine: Binary Increment n → n + 1",
      title_ja: "チューリングマシン：2進数インクリメント実行",
      animated: true,
      controls: [
        { key: "inputVal", label: "Input Value n", label_ja: "入力整数 n", min: 1, max: 15, step: 1, value: 7 }
      ],
      caption: function (params, lang) {
        var val = Math.round(params.inputVal || 7);
        var binIn = val.toString(2);
        var binOut = (val + 1).toString(2);
        return lang === "ja"
          ? "ヘッドが右端まで走査した後、末尾の連続する 1 を 0 に書き換えながら左へ繰り上がり、" + binIn + "₂ (" + val + ") を " + binOut + "₂ (" + (val + 1) + ") にして停止します。"
          : "The head scans right to the end, flips trailing 1s to 0s while carrying left, and halts after incrementing " + binIn + "₂ (" + val + ") to " + binOut + "₂ (" + (val + 1) + ").";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var val = Math.round(clamp(params.inputVal !== undefined ? params.inputVal : 7, 1, 15));
        var frames = getTuringIncrementTrace(val);
        // Hold final halt frame for 2 beats before cycling
        var cycleLen = frames.length + 2;
        var slot = Math.floor(((timeSec || 0) * 1.15) % cycleLen);
        var fIdx = Math.min(slot, frames.length - 1);
        var frame = frames[fIdx];

        var tape = frame.tape;
        var nCells = tape.length;
        var cellSize = clamp(Math.floor((w - 56) / (nCells + 1.2)), 26, 42);
        var totalW = nCells * cellSize;
        var startX = (w - totalW) * 0.5;
        var tapeY = h * 0.44;

        ctx.save();
        // Infinite tape fade rails on left & right
        ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(12, tapeY);
        ctx.lineTo(startX, tapeY);
        ctx.moveTo(startX + totalW, tapeY);
        ctx.lineTo(w - 12, tapeY);
        ctx.moveTo(12, tapeY + cellSize);
        ctx.lineTo(startX, tapeY + cellSize);
        ctx.moveTo(startX + totalW, tapeY + cellSize);
        ctx.lineTo(w - 12, tapeY + cellSize);
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw tape cells
        for (var i = 0; i < nCells; i++) {
          var cx = startX + i * cellSize;
          var isHead = i === frame.head;
          var sym = tape[i];

          roundRectPath(ctx, cx + 1.5, tapeY, cellSize - 3, cellSize, 5);
          if (isHead) {
            ctx.fillStyle = frame.state === "q_halt"
              ? "rgba(16, 185, 129, 0.24)"
              : "rgba(251, 191, 36, 0.22)";
            ctx.fill();
            ctx.strokeStyle = frame.state === "q_halt" ? PALETTE.emerald : PALETTE.gold;
            ctx.lineWidth = 2.2;
            ctx.stroke();
          } else {
            ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
            ctx.fill();
            ctx.strokeStyle = PALETTE.panelBorder;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }

          var symColor = sym === "1" ? PALETTE.cyan : sym === "0" ? PALETTE.white : PALETTE.muted;
          drawSafeText(ctx, sym, cx + cellSize * 0.5, tapeY + cellSize * 0.5 + 5, w, h, {
            align: "center",
            font: "700 15px " + FONT_MONO,
            color: symColor
          });
        }

        // Read/Write Head triangle above active cell
        var headCx = startX + (frame.head + 0.5) * cellSize;
        var triTipY = tapeY - 4;
        var headCol = frame.state === "q_halt"
          ? PALETTE.emerald
          : frame.state === "q_carry"
            ? PALETTE.orange
            : PALETTE.gold;

        ctx.beginPath();
        ctx.moveTo(headCx, triTipY);
        ctx.lineTo(headCx - 8, triTipY - 12);
        ctx.lineTo(headCx + 8, triTipY - 12);
        ctx.closePath();
        ctx.fillStyle = headCol;
        ctx.fill();

        // Top state register & step counter
        var stateLabel = (lang === "ja" ? "状態: " : "State: ") + frame.state;
        drawPill(ctx, stateLabel, 12, 10, w, h, {
          fg: headCol,
          border: headCol,
          font: "700 11px " + FONT_MONO
        });

        var stepTxt = (lang === "ja" ? "ステップ " : "Step ") + (fIdx + 1) + "/" + frames.length;
        drawPill(ctx, stepTxt, w - 12, 10, w, h, {
          align: "right",
          fg: PALETTE.cyan,
          font: "600 11px " + FONT_MONO
        });

        // Bottom live transition rule pill
        drawPill(ctx, "δ " + frame.rule, w * 0.5, h - 30, w, h, {
          align: "center",
          fg: PALETTE.white,
          font: "600 11px " + FONT_MONO
        });
        ctx.restore();
      }
    },

    // =========================================================================
    // 48. Time Complexity Curves: log n, n, n^2 vs 2^n
    // =========================================================================
    "viz_complexity_growth": {
      targets: ["cmp_complexity", "cmp_class_np", "p_vs_np", "cook_levin_pcp"],
      title: "Time Complexity Growth: Polynomial vs Exponential",
      title_ja: "計算量の爆発：log n, n, n² と指数時間 2ⁿ",
      animated: false,
      controls: [
        { key: "nMax", label: "Input Size n", label_ja: "入力サイズ n", min: 4, max: 20, step: 1, value: 12 }
      ],
      caption: function (params, lang) {
        var n = Math.round(params.nMax || 12);
        var expOps = Math.pow(2, n).toLocaleString();
        var sqOps = (n * n).toLocaleString();
        return lang === "ja"
          ? "n = " + n + " のとき O(n²) は " + sqOps + " 回で済みますが、指数時間 O(2ⁿ) は " + expOps + " 回へと急激に跳ね上がります。"
          : "At input size n = " + n + ", quadratic O(n²) takes " + sqOps + " steps while exponential O(2ⁿ) explodes to " + expOps + " operations.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var nMax = Math.round(clamp(params.nMax !== undefined ? params.nMax : 12, 4, 20));

        var padL = 26;
        var padR = 16;
        var padT = 32;
        var padB = 22;
        var pw = w - padL - padR;
        var ph = h - padT - padB;

        // Linear Y scale framed around 2.2 * nMax^2 so log n, n, n^2 stay proportional & clear while 2^n rockets vertically past the ceiling!
        var yCeil = Math.max(24, Math.min(Math.pow(2, nMax), 2.15 * nMax * nMax));

        function toX(x) {
          return padL + ((x - 1) / Math.max(1, nMax - 1)) * pw;
        }
        function toY(v) {
          return padT + ph - (v / yCeil) * ph;
        }

        ctx.save();
        // Grid & axes
        ctx.strokeStyle = PALETTE.grid;
        ctx.lineWidth = 1;
        for (var g = 1; g <= 3; g++) {
          var gy = padT + (g / 4) * ph;
          ctx.beginPath();
          ctx.moveTo(padL, gy);
          ctx.lineTo(padL + pw, gy);
          ctx.stroke();
        }
        ctx.strokeStyle = PALETTE.axis;
        ctx.beginPath();
        ctx.moveTo(padL, padT);
        ctx.lineTo(padL, padT + ph);
        ctx.lineTo(padL + pw, padT + ph);
        ctx.stroke();

        var curves = [
          { name: "log₂n", col: PALETTE.emerald, fn: function (x) { return Math.log2(x); } },
          { name: "n", col: PALETTE.cyan, fn: function (x) { return x; } },
          { name: "n²", col: PALETTE.gold, fn: function (x) { return x * x; } },
          { name: "2ⁿ", col: PALETTE.pink, fn: function (x) { return Math.pow(2, x); } }
        ];

        ctx.save();
        ctx.beginPath();
        ctx.rect(padL, padT, pw, ph);
        ctx.clip();

        var samples = 160;
        for (var c = 0; c < curves.length; c++) {
          var cv = curves[c];
          ctx.beginPath();
          var hitCeilX = null;
          for (var s = 0; s <= samples; s++) {
            var xv = 1 + (s / samples) * (nMax - 1);
            var yv = cv.fn(xv);
            var px = toX(xv);
            var py = toY(Math.min(yv, yCeil * 1.05));
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
            if (yv >= yCeil && hitCeilX === null) {
              hitCeilX = px;
            }
          }
          ctx.strokeStyle = cv.col;
          ctx.lineWidth = 2.3;
          ctx.stroke();

          if (hitCeilX !== null) {
            drawArrowHead(ctx, hitCeilX, padT + 5, -Math.PI * 0.5, 6.5, cv.col);
          } else {
            var endY = toY(cv.fn(nMax));
            ctx.beginPath();
            ctx.arc(toX(nMax), endY, 3.2, 0, Math.PI * 2);
            ctx.fillStyle = cv.col;
            ctx.fill();
          }
        }
        ctx.restore();

        // Compact operation count scoreboard at n = nMax
        var cardX = padL + 8;
        var cardY = padT + 6;
        var cardW = Math.min(168, pw * 0.62);
        var cardH = 74;
        roundRectPath(ctx, cardX, cardY, cardW, cardH, 6);
        ctx.fillStyle = "rgba(15, 23, 42, 0.86)";
        ctx.fill();
        ctx.strokeStyle = PALETTE.panelBorder;
        ctx.lineWidth = 1;
        ctx.stroke();

        var stats = [
          { lbl: "2ⁿ", val: Math.pow(2, nMax).toLocaleString(), col: PALETTE.pink },
          { lbl: "n²", val: (nMax * nMax).toLocaleString(), col: PALETTE.gold },
          { lbl: "n", val: String(nMax), col: PALETTE.cyan },
          { lbl: "log₂n", val: Math.log2(nMax).toFixed(1), col: PALETTE.emerald }
        ];
        for (var r = 0; r < stats.length; r++) {
          var sy = cardY + 15 + r * 15.5;
          drawSafeText(ctx, stats[r].lbl, cardX + 7, sy, w, h, {
            font: "700 10px " + FONT_MONO,
            color: stats[r].col
          });
          drawSafeText(ctx, stats[r].val, cardX + cardW - 7, sy, w, h, {
            align: "right",
            font: "600 10px " + FONT_MONO,
            color: PALETTE.white
          });
        }

        drawSafeText(ctx, "n=1", padL, h - 10, w, h, { font: "10px " + FONT_MONO });
        drawSafeText(ctx, "n=" + nMax, padL + pw, h - 10, w, h, { align: "right", font: "10px " + FONT_MONO });

        drawPill(
          ctx,
          lang === "ja" ? "入力 n = " + nMax + " での演算回数" : "Operations at n = " + nMax,
          12,
          10,
          w,
          h,
          { fg: PALETTE.white }
        );
        ctx.restore();
      }
    },

    // =========================================================================
    // 49. Hamming (7,4) Error-Correcting Venn Syndrome
    // =========================================================================
    "viz_hamming_code": {
      targets: ["cmp_error_codes"],
      title: "Hamming (7,4) Error-Correcting Venn Code",
      title_ja: "ハミング(7,4)誤り訂正符号とパリティ検査",
      animated: false,
      controls: [
        { key: "errorBit", label: "Flipped Bit (0=None)", label_ja: "反転ビット (0=なし)", min: 0, max: 7, step: 1, value: 5 },
        { key: "msg", label: "4-Bit Data (0–15)", label_ja: "送信データ (0〜15)", min: 0, max: 15, step: 1, value: 11 }
      ],
      caption: function (params, lang) {
        var err = Math.round(params.errorBit !== undefined ? params.errorBit : 5);
        if (lang === "ja") {
          return err === 0
            ? "3つの円それぞれの合計が偶数になるようパリティを設定すると、誤りがない状態ではすべての検査円が正常（緑）になります。"
            : "位置 b" + err + " が反転すると違反したパリティ円の重なり（シンドローム = " + err + "）から誤り箇所を特定し、自動で訂正できます。";
        }
        return err === 0
          ? "Each circle enforces even parity over its 4 bits; with 0 errors, all three parity checks pass in emerald."
          : "Flipping bit b" + err + " lights up the violated parity circles whose unique Venn intersection gives syndrome = " + err + " for automatic correction.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var errPos = Math.round(clamp(params.errorBit !== undefined ? params.errorBit : 5, 0, 7));
        var msg = Math.round(clamp(params.msg !== undefined ? params.msg : 11, 0, 15));

        // 1-indexed Hamming (7,4) bits: data at 3,5,6,7; parity at 1,2,4
        var bits = [0, 0, 0, 0, 0, 0, 0, 0];
        bits[3] = (msg >> 3) & 1;
        bits[5] = (msg >> 2) & 1;
        bits[6] = (msg >> 1) & 1;
        bits[7] = msg & 1;
        bits[1] = bits[3] ^ bits[5] ^ bits[7];
        bits[2] = bits[3] ^ bits[6] ^ bits[7];
        bits[4] = bits[5] ^ bits[6] ^ bits[7];

        if (errPos >= 1 && errPos <= 7) {
          bits[errPos] ^= 1;
        }

        var s1 = bits[1] ^ bits[3] ^ bits[5] ^ bits[7];
        var s2 = bits[2] ^ bits[3] ^ bits[6] ^ bits[7];
        var s4 = bits[4] ^ bits[5] ^ bits[6] ^ bits[7];
        var syndrome = (s4 << 2) | (s2 << 1) | s1;

        var vennCx = w >= 380 ? w * 0.33 : w * 0.34;
        var vennCy = h * 0.53;
        var R = Math.min(h * 0.285, w * 0.175);
        var dCenter = 0.56 * R;

        var angs = [-Math.PI * 5 / 6, -Math.PI / 6, Math.PI / 2]; // C1(top-left), C2(top-right), C4(bottom)
        var syndFlags = [s1, s2, s4];
        var circleNames = ["P₁", "P₂", "P₄"];

        ctx.save();
        // Draw 3 parity Venn circles
        for (var c = 0; c < 3; c++) {
          var ccx = vennCx + Math.cos(angs[c]) * dCenter;
          var ccy = vennCy + Math.sin(angs[c]) * dCenter;
          var bad = syndFlags[c] === 1;

          ctx.beginPath();
          ctx.arc(ccx, ccy, R, 0, Math.PI * 2);
          ctx.fillStyle = bad ? "rgba(236, 72, 153, 0.14)" : "rgba(16, 185, 129, 0.08)";
          ctx.fill();
          ctx.strokeStyle = bad ? PALETTE.pink : PALETTE.emerald;
          ctx.lineWidth = bad ? 2.2 : 1.5;
          ctx.stroke();

          var lx = vennCx + Math.cos(angs[c]) * (dCenter + R + 9);
          var ly = vennCy + Math.sin(angs[c]) * (dCenter + R + 7);
          drawSafeText(ctx, circleNames[c], lx, ly + 4, w, h, {
            align: "center",
            font: "700 10px " + FONT_MONO,
            color: bad ? PALETTE.pink : PALETTE.emerald
          });
        }

        // Exact 120-degree symmetric positions for bits 1..7
        var bitCoords = {
          7: { r: 0, a: 0 },
          3: { r: 0.62 * R, a: -Math.PI / 2 },
          5: { r: 0.62 * R, a: Math.PI * 5 / 6 },
          6: { r: 0.62 * R, a: Math.PI / 6 },
          1: { r: 1.07 * R, a: -Math.PI * 5 / 6 },
          2: { r: 1.07 * R, a: -Math.PI / 6 },
          4: { r: 1.07 * R, a: Math.PI / 2 }
        };

        var badgeR = R >= 46 ? 11.5 : 9.8;
        for (var pos = 1; pos <= 7; pos++) {
          var bc = bitCoords[pos];
          var bx = vennCx + Math.cos(bc.a) * bc.r;
          var by = vennCy + Math.sin(bc.a) * bc.r;
          var isErr = pos === syndrome;
          var isParity = (pos === 1 || pos === 2 || pos === 4);

          ctx.beginPath();
          ctx.arc(bx, by, badgeR, 0, Math.PI * 2);
          ctx.fillStyle = isErr ? "rgba(236, 72, 153, 0.92)" : "#0f172a";
          ctx.fill();
          ctx.strokeStyle = isErr ? PALETTE.gold : (isParity ? PALETTE.violet : PALETTE.cyan);
          ctx.lineWidth = isErr ? 2.4 : 1.6;
          ctx.stroke();

          drawSafeText(ctx, String(bits[pos]), bx, by + 4, w, h, {
            align: "center",
            font: "700 11px " + FONT_MONO,
            color: PALETTE.white
          });
        }

        // Right-side Syndrome Decoder panel
        var px = clamp(vennCx + R * 1.65 + 12, w * 0.56, w - 122);
        var pw = Math.max(108, w - 12 - px);
        var py = 22;
        var ph = h - 34;

        roundRectPath(ctx, px, py, pw, ph, 7);
        ctx.fillStyle = PALETTE.panelBg;
        ctx.fill();
        ctx.strokeStyle = PALETTE.panelBorder;
        ctx.lineWidth = 1;
        ctx.stroke();

        var synTitle = lang === "ja" ? "シンドローム検査" : "Syndrome Check";
        drawSafeText(ctx, synTitle, px + 8, py + 19, w, h, {
          font: "600 11px " + FONT_SANS,
          color: PALETTE.muted
        });

        var synBin = "" + s4 + s2 + s1;
        drawSafeText(ctx, "(" + synBin + ")₂ = " + syndrome, px + 8, py + 41, w, h, {
          font: "700 14px " + FONT_MONO,
          color: syndrome === 0 ? PALETTE.emerald : PALETTE.gold
        });

        var diagLine = syndrome === 0
          ? (lang === "ja" ? "誤りなし (正常)" : "No Error Detected")
          : (lang === "ja" ? "位置 b" + syndrome + " の反転を検出" : "Pinpoints Bit b" + syndrome);
        drawSafeText(ctx, diagLine, px + 8, py + 65, w, h, {
          font: "600 11px " + FONT_SANS,
          color: syndrome === 0 ? PALETTE.emerald : PALETTE.pink
        });

        // Show 7-bit codeword strip with corrected highlight
        var codeStr = "";
        for (var k = 1; k <= 7; k++) codeStr += bits[k];
        drawSafeText(
          ctx,
          (lang === "ja" ? "受信: " : "Recv: ") + codeStr,
          px + 8,
          py + 94,
          w,
          h,
          { font: "11px " + FONT_MONO, color: PALETTE.cyan }
        );

        var corrStr = "";
        for (var k2 = 1; k2 <= 7; k2++) {
          corrStr += (k2 === syndrome ? (bits[k2] ^ 1) : bits[k2]);
        }
        drawSafeText(
          ctx,
          (lang === "ja" ? "訂正: " : "Fix : ") + corrStr,
          px + 8,
          py + 115,
          w,
          h,
          { font: "700 11px " + FONT_MONO, color: PALETTE.emerald }
        );

        drawSafeText(
          ctx,
          (lang === "ja" ? "青=データ 紫=検査" : "Cyan=Data Violet=P"),
          px + 8,
          py + 138,
          w,
          h,
          { font: "10px " + FONT_SANS, color: PALETTE.muted }
        );
        ctx.restore();
      }
    },

    // =========================================================================
    // 50. Convex Contours & Gradient Descent
    // =========================================================================
    "viz_gradient_descent": {
      targets: ["cmp_convex_opt", "cmp_lp_ip_duality", "cmp_ilp"],
      title: "Convex Contours & Gradient Descent xₖ₊₁ = xₖ − η∇f",
      title_ja: "凸関数の等高線と勾配降下法 xₖ₊₁ = xₖ − η∇f",
      animated: true,
      controls: [
        { key: "lr", label: "Step Size η", label_ja: "学習率（歩幅）η", min: 0.05, max: 0.98, step: 0.03, value: 0.28 },
        { key: "anisotropy", label: "Valley Stretch a", label_ja: "谷の細長さ a", min: 1.0, max: 6.0, step: 0.5, value: 3.5 }
      ],
      caption: function (params, lang) {
        var lr = Number(params.lr !== undefined ? params.lr : 0.28);
        var a = Number(params.anisotropy !== undefined ? params.anisotropy : 3.5);
        if (lang === "ja") {
          return lr > 0.62 && a >= 2.0
            ? "歩幅 η = " + lr.toFixed(2) + " が大きすぎると、細長い谷（a = " + a.toFixed(1) + "）の急斜面を飛び越えてジグザグに振動します。"
            : "適切な歩幅 η = " + lr.toFixed(2) + " では、等高線に直交する負の勾配 −∇f に沿って最小点 (0, 0) へ滑らかに収束します。";
        }
        return lr > 0.62 && a >= 2.0
          ? "With a large step η = " + lr.toFixed(2) + " in a narrow valley (a = " + a.toFixed(1) + "), iterates overshoot the steep walls and zig-zag toward the minimum."
          : "At moderate step size η = " + lr.toFixed(2) + ", iterates follow −∇f smoothly across elliptical contours into the global minimum (0, 0).";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var lr = clamp(params.lr !== undefined ? params.lr : 0.28, 0.05, 0.98);
        var a = clamp(params.anisotropy !== undefined ? params.anisotropy : 3.5, 1.0, 6.0);
        var t = timeSec || 0;

        var cx = w * 0.5;
        var cy = h * 0.55;
        var rxMax = w * 0.41;
        var ryMax = h * 0.37;

        // World coordinates [-2.4, 2.4] x [-1.45, 1.45] with isotropic visual aspect
        var scale = Math.min(rxMax / 2.35, ryMax / 1.35);
        function toX(x) { return cx + x * scale; }
        function toY(y) { return cy - y * scale; }

        ctx.save();
        // Elliptical level sets of f(x, y) = 0.5 * (x^2 + a * y^2) = c
        // => x^2 / (2c) + y^2 / (2c / a) = 1
        var levels = [0.08, 0.25, 0.55, 1.0, 1.6, 2.35];
        var contourCols = [
          "rgba(16, 185, 129, 0.65)",
          "rgba(45, 212, 191, 0.52)",
          "rgba(56, 189, 248, 0.44)",
          "rgba(167, 139, 250, 0.36)",
          "rgba(232, 121, 249, 0.28)",
          "rgba(236, 72, 153, 0.22)"
        ];

        for (var i = levels.length - 1; i >= 0; i--) {
          var cVal = levels[i];
          var semiX = Math.sqrt(2 * cVal) * scale;
          var semiY = Math.sqrt((2 * cVal) / a) * scale;
          if (semiX > w * 0.47) continue;

          ctx.beginPath();
          ctx.ellipse(cx, cy, semiX, semiY, 0, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(56, 189, 248, 0.025)";
          ctx.fill();
          ctx.strokeStyle = contourCols[i];
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }

        // Coordinate crosshairs through global minimum (0, 0)
        ctx.strokeStyle = PALETTE.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(14, cy);
        ctx.lineTo(w - 14, cy);
        ctx.moveTo(cx, 26);
        ctx.lineTo(cx, h - 12);
        ctx.stroke();

        // Global minimum marker at (0, 0)
        ctx.beginPath();
        ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.emerald;
        ctx.fill();

        // Compute gradient descent iterates on f(x,y) = 0.5*(x^2 + a*y^2)
        // Normalized effective step eta_eff = lr * (1.92 / a) so lr in [0.05..0.98] spans smooth descent -> optimal -> heavy zig-zag cleanly!
        var etaEff = lr * (1.92 / Math.max(1.15, a));
        var nSteps = 22;
        var pts = [];
        var px = -2.05;
        var py = Math.min(1.18, 1.55 / Math.sqrt(a));
        for (var k = 0; k <= nSteps; k++) {
          pts.push({ x: px, y: py, f: 0.5 * (px * px + a * py * py) });
          var gx = px;
          var gy = a * py;
          px = px - etaEff * gx;
          py = py - etaEff * gy;
        }

        // Draw descent polyline & step dots
        ctx.beginPath();
        for (var s = 0; s < pts.length; s++) {
          var sx = toX(pts[s].x);
          var sy = toY(pts[s].y);
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = PALETTE.gold;
        ctx.lineWidth = 2.0;
        ctx.stroke();

        for (var d = 0; d < pts.length; d++) {
          var dx = toX(pts[d].x);
          var dy = toY(pts[d].y);
          ctx.beginPath();
          ctx.arc(dx, dy, d === 0 ? 4.0 : 2.5, 0, Math.PI * 2);
          ctx.fillStyle = d === 0 ? PALETTE.pink : PALETTE.gold;
          ctx.fill();
        }

        // Animated gliding ball along the descent trajectory
        var animPos = ((t * 3.2) % (nSteps + 2));
        var idx0 = Math.min(Math.floor(animPos), nSteps - 1);
        var frac = clamp(animPos - idx0, 0, 1);
        if (animPos >= nSteps) {
          idx0 = nSteps - 1;
          frac = 1;
        }
        var curX = pts[idx0].x + (pts[idx0 + 1].x - pts[idx0].x) * frac;
        var curY = pts[idx0].y + (pts[idx0 + 1].y - pts[idx0].y) * frac;
        var curF = 0.5 * (curX * curX + a * curY * curY);

        ctx.beginPath();
        ctx.arc(toX(curX), toY(curY), 5.5, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.cyan;
        ctx.fill();
        ctx.strokeStyle = PALETTE.white;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        drawPill(ctx, "f(x,y) = ½(x² + " + a.toFixed(1) + "y²)", 12, 10, w, h, {
          fg: PALETTE.cyan,
          font: "600 11px " + FONT_MONO
        });
        drawPill(ctx, "f(xₖ) = " + curF.toFixed(3), w - 12, 10, w, h, {
          align: "right",
          fg: PALETTE.gold,
          font: "600 11px " + FONT_MONO
        });
        ctx.restore();
      }
    }
  };
})();
