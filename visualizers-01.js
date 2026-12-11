(function () {
  "use strict";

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
    slate: "#94a3b8",
    grid: "rgba(148, 163, 184, 0.25)",
    panelBg: "rgba(15, 23, 42, 0.65)",
    panelStroke: "rgba(148, 163, 184, 0.22)"
  };

  var CLASS_COLORS = [
    "#38bdf8",
    "#fbbf24",
    "#10b981",
    "#ec4899",
    "#a78bfa",
    "#f97316",
    "#2dd4bf",
    "#e879f9",
    "#60a5fa"
  ];

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function hypot2(a, b) {
    return Math.sqrt(a * a + b * b);
  }

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      var t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function isPrime(n) {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (var i = 3; i * i <= n; i += 2) {
      if (n % i === 0) return false;
    }
    return true;
  }

  function roundRectPath(ctx, x, y, rw, rh, r) {
    var rad = Math.max(0, Math.min(r, rw * 0.5, rh * 0.5));
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + rw, y, x + rw, y + rh, rad);
    ctx.arcTo(x + rw, y + rh, x, y + rh, rad);
    ctx.arcTo(x, y + rh, x, y, rad);
    ctx.arcTo(x, y, x + rw, y, rad);
    ctx.closePath();
  }

  function drawBadge(ctx, text, x, y, maxW, bg, fg, align) {
    ctx.save();
    ctx.font = "600 11px system-ui, -apple-system, sans-serif";
    var tw = Math.min(maxW - 12, ctx.measureText(text).width);
    var bw = tw + 12;
    var bh = 18;
    var bx = align === "center" ? x - bw * 0.5 : align === "right" ? x - bw : x;
    bx = clamp(bx, 10, ctx.canvas ? Math.max(10, 9999) : bx);
    roundRectPath(ctx, bx, y - bh * 0.5, bw, bh, 5);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.strokeStyle = fg;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = fg;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, bx + bw * 0.5, y + 0.5, bw - 8);
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, lw, headLen) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var len = hypot2(dx, dy);
    if (len < 1e-3) return;
    var hl = Math.min(headLen || 7, len * 0.45);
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

  function smoothstep(t) {
    t = clamp(t, 0, 1);
    return t * t * (3 - 2 * t);
  }

  window.MATH_ATLAS_VISUALIZERS_01 = {
    // =========================================================================
    // 1. VENN DIAGRAMS & BOOLEAN SET OPERATIONS
    // =========================================================================
    viz_venn_boolean: {
      targets: ["logic_sets", "logic_boolean_algebra", "logic_connective", "logic"],
      title: "Venn Diagrams & Boolean Set Operations",
      title_ja: "ベン図とブール集合演算",
      animated: false,
      controls: [
        { key: "op", label: "Set Operation (1-5)", label_ja: "集合演算 (1〜5)", min: 1, max: 5, step: 1, value: 1 },
        { key: "sep", label: "Circle Separation", label_ja: "円の中心距離", min: 0, max: 1.3, step: 0.05, value: 0.55 }
      ],
      caption: function (params, lang) {
        var op = Math.round(Number(params.op) || 1);
        var jaMap = {
          1: "和集合 A ∪ B は、A または B の少なくとも一方に含まれる要素全体を表します。",
          2: "積集合 A ∩ B は、A と B の両方に共通して含まれる重なり部分だけを取り出します。",
          3: "差集合 A \\ B は、A の要素のうち B には含まれない部分だけを残します。",
          4: "対称差 A ⊕ B (XOR) は、A と B のどちらか一方だけに含まれる要素の集合です。",
          5: "ド・モルガンの法則 (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ は、A にも B にも入らない外側領域と一致します。"
        };
        var enMap = {
          1: "Union A ∪ B shades every element belonging to A, to B, or to both sets.",
          2: "Intersection A ∩ B isolates only the overlap shared simultaneously by A and B.",
          3: "Set difference A \\ B keeps elements in A while removing anything that enters B.",
          4: "Symmetric difference A ⊕ B (exclusive OR) selects elements in exactly one of the two sets.",
          5: "De Morgan's law (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ highlights the region outside both circles inside U."
        };
        return lang === "ja" ? (jaMap[op] || jaMap[1]) : (enMap[op] || enMap[1]);
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var op = clamp(Math.round(Number(params.op) || 1), 1, 5);
        var sep = clamp(Number(params.sep !== undefined ? params.sep : 0.55), 0, 1.3);

        var titlesEn = [
          "",
          "1: A ∪ B  (Union / OR)",
          "2: A ∩ B  (Intersection / AND)",
          "3: A \\ B  (Set Difference)",
          "4: A ⊕ B  (Symmetric Diff / XOR)",
          "5: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ  (De Morgan)"
        ];
        var titlesJa = [
          "",
          "1: A ∪ B  (和集合 / または)",
          "2: A ∩ B  (積集合 / かつ)",
          "3: A \\ B  (差集合)",
          "4: A ⊕ B  (対称差 / 排他的論理和)",
          "5: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ  (ド・モルガン)"
        ];

        var ux = 14;
        var uy = 30;
        var uw = w - 28;
        var uh = h - 42;
        var r = Math.min(uh * 0.36, uw * 0.205);
        var cy = uy + uh * 0.52;
        var dx = sep * r;
        var ax = ux + uw * 0.5 - dx;
        var bx = ux + uw * 0.5 + dx;

        // Header formula
        ctx.save();
        ctx.font = "600 12px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = PALETTE.gold;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(lang === "ja" ? titlesJa[op] : titlesEn[op], w * 0.5, 18, w - 24);
        ctx.restore();

        // Universe background
        roundRectPath(ctx, ux, uy, uw, uh, 8);
        ctx.fillStyle = "rgba(15, 23, 42, 0.55)";
        ctx.fill();

        // Helper to fill an atomic Venn region cleanly with vector clips
        function shadeAtom(inA, inB, fillCol, hatchCol) {
          ctx.save();
          roundRectPath(ctx, ux, uy, uw, uh, 8);
          ctx.clip();

          // Clip A or A^c
          ctx.beginPath();
          if (!inA) {
            ctx.rect(ux - 2, uy - 2, uw + 4, uh + 4);
          }
          ctx.arc(ax, cy, r, 0, Math.PI * 2);
          ctx.clip("evenodd");

          // Clip B or B^c
          ctx.beginPath();
          if (!inB) {
            ctx.rect(ux - 2, uy - 2, uw + 4, uh + 4);
          }
          ctx.arc(bx, cy, r, 0, Math.PI * 2);
          ctx.clip("evenodd");

          ctx.fillStyle = fillCol;
          ctx.fillRect(ux, uy, uw, uh);

          // Subtle diagonal hatch lines for crisp mathematical legibility
          ctx.strokeStyle = hatchCol;
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (var s = -uh; s < uw + uh; s += 9) {
            ctx.moveTo(ux + s, uy);
            ctx.lineTo(ux + s - uh, uy + uh);
          }
          ctx.stroke();
          ctx.restore();
        }

        // Truth table of atoms: (inA, inB)
        var useAB = op === 1 || op === 2;
        var useAnB = op === 1 || op === 3 || op === 4;
        var useBnA = op === 1 || op === 4;
        var useOut = op === 5;

        var activeFill = op === 5 ? "rgba(16, 185, 129, 0.28)" : "rgba(56, 189, 248, 0.30)";
        var activeHatch = op === 5 ? "rgba(16, 185, 129, 0.38)" : "rgba(251, 191, 36, 0.36)";

        if (useAB) shadeAtom(true, true, activeFill, activeHatch);
        if (useAnB) shadeAtom(true, false, activeFill, activeHatch);
        if (useBnA) shadeAtom(false, true, activeFill, activeHatch);
        if (useOut) shadeAtom(false, false, activeFill, activeHatch);

        // Universe border & U label
        ctx.save();
        roundRectPath(ctx, ux, uy, uw, uh, 8);
        ctx.strokeStyle = op === 5 ? PALETTE.emerald : "rgba(148, 163, 184, 0.45)";
        ctx.lineWidth = op === 5 ? 1.8 : 1.2;
        ctx.stroke();
        ctx.font = "600 11px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = PALETTE.slate;
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillText("U", ux + 7, uy + 6);
        ctx.restore();

        // Circle outlines
        ctx.save();
        ctx.lineWidth = 2;
        ctx.strokeStyle = PALETTE.cyan;
        ctx.shadowColor = PALETTE.cyan;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(ax, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = PALETTE.pink;
        ctx.shadowColor = PALETTE.pink;
        ctx.beginPath();
        ctx.arc(bx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Circle A and B labels positioned cleanly
        ctx.save();
        ctx.font = "700 13px system-ui, -apple-system, sans-serif";
        ctx.textBaseline = "middle";
        var labelOffset = dx < 6 ? r * 0.62 : Math.min(r * 0.52, dx + r * 0.3);
        ctx.fillStyle = PALETTE.cyan;
        ctx.textAlign = "center";
        ctx.fillText("A", clamp(ax - labelOffset * 0.65, ux + 18, ux + uw - 18), cy - (dx < 6 ? r * 0.35 : 0));
        ctx.fillStyle = PALETTE.pink;
        ctx.fillText("B", clamp(bx + labelOffset * 0.65, ux + 18, ux + uw - 18), cy + (dx < 6 ? r * 0.35 : 0));

        if (sep > 1.0 && op === 2) {
          ctx.font = "600 11px system-ui, -apple-system, sans-serif";
          ctx.fillStyle = PALETTE.gold;
          ctx.fillText("A ∩ B = ∅", ux + uw * 0.5, uy + uh - 11, uw - 20);
        }
        ctx.restore();
      }
    },

    // =========================================================================
    // 2. TRUTH TABLE & LOGIC GATE SIGNAL FLOW
    // =========================================================================
    viz_truth_gates: {
      targets: ["logic_riddles", "logic_prop_calc", "cmp_boolean", "cmp_bool_circuit"],
      title: "Truth Table & Logic Gate Signal Flow",
      title_ja: "真理値表と論理ゲートの信号フロー",
      animated: true,
      controls: [
        { key: "p", label: "Input P (0 / 1)", label_ja: "入力 P (0 / 1)", min: 0, max: 1, step: 1, value: 1 },
        { key: "q", label: "Input Q (0 / 1)", label_ja: "入力 Q (0 / 1)", min: 0, max: 1, step: 1, value: 0 }
      ],
      caption: function (params, lang) {
        var p = Math.round(Number(params.p) || 0) ? 1 : 0;
        var q = Math.round(Number(params.q) || 0) ? 1 : 0;
        var imp = (!p || q) ? 1 : 0;
        return lang === "ja"
          ? "入力 P=" + p + ", Q=" + q + " の信号が各論理ゲートを流れ、右の真理値表の対応する行がハイライトされます（P⇒Q は " + imp + "）。"
          : "Signals P=" + p + " and Q=" + q + " flow through AND, OR, NOT, and P⇒Q gates while highlighting the active row in the truth table (P⇒Q = " + imp + ").";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var p = Math.round(Number(params.p) !== undefined ? Number(params.p) : 1) ? 1 : 0;
        var q = Math.round(Number(params.q) !== undefined ? Number(params.q) : 0) ? 1 : 0;
        var phase = ((Number(timeSec) || 0) * 0.9) % 1;

        var circuitRight = w * 0.55;
        var tableLeft = w * 0.58;
        var tableW = w - 12 - tableLeft;

        var xIn = 26;
        var yP = h * 0.34;
        var yQ = h * 0.70;
        var xGate = 14 + (circuitRight - 14) * 0.54;
        var xOut = circuitRight - 14;

        var gates = [
          { name: "AND", sym: "P∧Q", val: (p & q), usesQ: true, y: h * 0.19 },
          { name: "OR", sym: "P∨Q", val: (p | q), usesQ: true, y: h * 0.41 },
          { name: "NOT", sym: "¬P", val: 1 - p, usesQ: false, y: h * 0.63 },
          { name: "IMP", sym: "P⇒Q", val: (!p || q) ? 1 : 0, usesQ: true, y: h * 0.85 }
        ];

        function drawWire(x1, y1, x2, y2, val, pulseOffset) {
          var active = val === 1;
          var col = active ? PALETTE.cyan : "rgba(148, 163, 184, 0.28)";
          var mx = (x1 + x2) * 0.5;
          ctx.save();
          ctx.strokeStyle = col;
          ctx.lineWidth = active ? 2 : 1.3;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.bezierCurveTo(mx, y1, mx, y2, x2, y2);
          ctx.stroke();

          if (active) {
            var t = (phase + pulseOffset) % 1;
            var it = 1 - t;
            var px = it * it * it * x1 + 3 * it * it * t * mx + 3 * it * t * t * mx + t * t * t * x2;
            var py = it * it * it * y1 + 3 * it * it * t * y1 + 3 * it * t * t * y2 + t * t * t * y2;
            ctx.fillStyle = PALETTE.gold;
            ctx.shadowColor = PALETTE.gold;
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.arc(px, py, 2.6, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        var gateW = Math.min(48, (circuitRight - 14) * 0.34);
        var gateH = 22;

        // Wires
        for (var i = 0; i < gates.length; i++) {
          var g = gates[i];
          var gyP = g.usesQ ? g.y - 4 : g.y;
          drawWire(xIn + 14, yP, xGate - gateW * 0.5, gyP, p, i * 0.17);
          if (g.usesQ) {
            drawWire(xIn + 14, yQ, xGate - gateW * 0.5, g.y + 4, q, i * 0.17 + 0.35);
          }
          drawWire(xGate + gateW * 0.5, g.y, xOut - 10, g.y, g.val, 0.5 + i * 0.12);
        }

        // Input nodes P and Q
        function drawInputNode(label, val, x, y) {
          var col = val ? PALETTE.emerald : PALETTE.pink;
          ctx.save();
          roundRectPath(ctx, x - 14, y - 12, 28, 24, 6);
          ctx.fillStyle = val ? "rgba(16, 185, 129, 0.22)" : "rgba(236, 72, 153, 0.16)";
          ctx.fill();
          ctx.strokeStyle = col;
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.font = "700 11px system-ui, -apple-system, sans-serif";
          ctx.fillStyle = PALETTE.white;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(label + ":" + val, x, y + 0.5, 25);
          ctx.restore();
        }

        drawInputNode("P", p, xIn, yP);
        drawInputNode("Q", q, xIn, yQ);

        // Gate boxes & output badges
        for (var j = 0; j < gates.length; j++) {
          var gt = gates[j];
          var gActive = gt.val === 1;
          ctx.save();
          roundRectPath(ctx, xGate - gateW * 0.5, gt.y - gateH * 0.5, gateW, gateH, 6);
          ctx.fillStyle = gActive ? "rgba(56, 189, 248, 0.18)" : "rgba(15, 23, 42, 0.85)";
          ctx.fill();
          ctx.strokeStyle = gActive ? PALETTE.cyan : "rgba(148, 163, 184, 0.4)";
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.font = "700 10.5px system-ui, -apple-system, sans-serif";
          ctx.fillStyle = gActive ? PALETTE.white : PALETTE.slate;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(w < 340 ? gt.name : gt.sym, xGate, gt.y + 0.5, gateW - 6);

          // Output LED circle
          ctx.beginPath();
          ctx.arc(xOut, gt.y, 9, 0, Math.PI * 2);
          ctx.fillStyle = gActive ? "rgba(16, 185, 129, 0.28)" : "rgba(30, 41, 59, 0.9)";
          ctx.fill();
          ctx.strokeStyle = gActive ? PALETTE.emerald : "rgba(148, 163, 184, 0.4)";
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.fillStyle = gActive ? PALETTE.emerald : PALETTE.slate;
          ctx.font = "700 11px system-ui, -apple-system, sans-serif";
          ctx.fillText(String(gt.val), xOut, gt.y + 0.5);
          ctx.restore();
        }

        // Right Truth Table
        var ty = 16;
        var th = h - 32;
        var rowH = th / 5;
        var cols = ["P", "Q", "∧", "∨", "⇒"];
        var colW = tableW / cols.length;

        ctx.save();
        roundRectPath(ctx, tableLeft, ty, tableW, th, 7);
        ctx.fillStyle = PALETTE.panelBg;
        ctx.fill();
        ctx.strokeStyle = PALETTE.panelStroke;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Header row
        ctx.font = "700 11px system-ui, -apple-system, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        for (var c = 0; c < cols.length; c++) {
          ctx.fillStyle = c < 2 ? PALETTE.cyan : PALETTE.gold;
          ctx.fillText(cols[c], tableLeft + (c + 0.5) * colW, ty + rowH * 0.5, colW - 2);
        }

        ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
        ctx.beginPath();
        ctx.moveTo(tableLeft + 4, ty + rowH);
        ctx.lineTo(tableLeft + tableW - 4, ty + rowH);
        ctx.stroke();

        var combos = [
          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1]
        ];
        for (var rIdx = 0; rIdx < 4; rIdx++) {
          var rp = combos[rIdx][0];
          var rq = combos[rIdx][1];
          var ry = ty + (rIdx + 1) * rowH;
          var isCurr = rp === p && rq === q;

          if (isCurr) {
            roundRectPath(ctx, tableLeft + 3, ry + 2, tableW - 6, rowH - 4, 5);
            ctx.fillStyle = "rgba(251, 191, 36, 0.20)";
            ctx.fill();
            ctx.strokeStyle = PALETTE.gold;
            ctx.lineWidth = 1.4;
            ctx.stroke();
          }

          var vals = [rp, rq, rp & rq, rp | rq, (!rp || rq) ? 1 : 0];
          ctx.font = (isCurr ? "700 " : "500 ") + "11px system-ui, -apple-system, sans-serif";
          for (var vc = 0; vc < 5; vc++) {
            var v = vals[vc];
            ctx.fillStyle = isCurr
              ? (v ? PALETTE.emerald : PALETTE.pink)
              : (v ? "rgba(248, 250, 252, 0.85)" : "rgba(148, 163, 184, 0.65)");
            ctx.fillText(String(v), tableLeft + (vc + 0.5) * colW, ry + rowH * 0.5 + 0.5, colW - 2);
          }
        }
        ctx.restore();
      }
    },

    // =========================================================================
    // 3. CANTOR'S DIAGONALIZATION
    // =========================================================================
    viz_cantor_diag: {
      targets: ["cantor", "logic_cardinal"],
      title: "Cantor's Diagonalization Argument",
      title_ja: "カントールの対角線論法",
      animated: false,
      controls: [
        { key: "rows", label: "Listed Reals N", label_ja: "並べる実数の数 N", min: 4, max: 8, step: 1, value: 5 }
      ],
      caption: function (params, lang) {
        var n = clamp(Math.round(Number(params.rows) || 5), 4, 8);
        return lang === "ja"
          ? n + " 個の実数の対角成分（金色）をすべて 0↔1 反転させて新しい実数 s（緑色）を作ると、s はどの行 rᵢ とも i 桁目で必ず異なります。"
          : "Flipping each gold diagonal digit dᵢᵢ across " + n + " listed reals constructs a new emerald real s that differs from every row rᵢ at digit i.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var n = clamp(Math.round(Number(params.rows) || 5), 4, 8);

        var topY = 14;
        var bottomStripY = h - 25;
        var availH = bottomStripY - topY - 12;
        var rowH = Math.min(22, availH / n);
        var cellS = Math.min(18, rowH - 2.5, (w - 110) / n);
        var stepX = cellS + Math.min(6, Math.max(2, (w - 120 - n * cellS) / Math.max(1, n)));

        var totalGridW = 46 + n * stepX + 16;
        var startX = Math.max(14, (w - totalGridW) * 0.5 - (w >= 420 ? 44 : 0));
        var digitsX = startX + 44;

        function bitAt(r, c) {
          return ((r * 7 + c * 11 + r * c * 3 + 2) % 5) < 2 ? 1 : 0;
        }

        // Subtle diagonal connector line behind diagonal boxes
        ctx.save();
        ctx.strokeStyle = "rgba(251, 191, 36, 0.45)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(digitsX + cellS * 0.5, topY + rowH * 0.5);
        ctx.lineTo(digitsX + (n - 1) * stepX + cellS * 0.5, topY + (n - 0.5) * rowH);
        ctx.stroke();
        ctx.restore();

        var diagBits = [];

        for (var r = 0; r < n; r++) {
          var cy = topY + (r + 0.5) * rowH;

          // Row label r_i = 0.
          ctx.save();
          ctx.font = "600 11px ui-monospace, SFMono-Regular, Consolas, monospace";
          ctx.fillStyle = PALETTE.slate;
          ctx.textAlign = "right";
          ctx.textBaseline = "middle";
          ctx.fillText("r" + (r + 1) + "=0.", digitsX - 5, cy);
          ctx.restore();

          for (var c = 0; c < n; c++) {
            var b = bitAt(r, c);
            var isDiag = r === c;
            if (isDiag) diagBits.push(b);
            var bx = digitsX + c * stepX;
            var by = cy - cellS * 0.5;

            ctx.save();
            roundRectPath(ctx, bx, by, cellS, cellS, 3.5);
            if (isDiag) {
              ctx.fillStyle = "rgba(251, 191, 36, 0.24)";
              ctx.fill();
              ctx.strokeStyle = PALETTE.gold;
              ctx.lineWidth = 1.5;
              ctx.stroke();
            } else {
              ctx.fillStyle = "rgba(15, 23, 42, 0.7)";
              ctx.fill();
              ctx.strokeStyle = "rgba(148, 163, 184, 0.2)";
              ctx.lineWidth = 1;
              ctx.stroke();
            }

            ctx.font = (isDiag ? "700 " : "500 ") + "11px ui-monospace, SFMono-Regular, Consolas, monospace";
            ctx.fillStyle = isDiag ? PALETTE.gold : "rgba(248, 250, 252, 0.78)";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(String(b), bx + cellS * 0.5, cy + 0.5);
            ctx.restore();
          }

          // Trailing ellipsis
          ctx.save();
          ctx.font = "600 11px system-ui, sans-serif";
          ctx.fillStyle = PALETTE.slate;
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillText("…", digitsX + n * stepX + 2, cy);
          ctx.restore();
        }

        // Divider above constructed real s
        var divY = bottomStripY - 12;
        ctx.save();
        ctx.strokeStyle = "rgba(16, 185, 129, 0.35)";
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(startX, divY);
        ctx.lineTo(digitsX + n * stepX + 16, divY);
        ctx.stroke();
        ctx.restore();

        // Constructed s row with flipped bits 1 - d_ii
        ctx.save();
        ctx.font = "700 11.5px ui-monospace, SFMono-Regular, Consolas, monospace";
        ctx.fillStyle = PALETTE.emerald;
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.fillText("s =0.", digitsX - 5, bottomStripY);

        var sBox = Math.min(18, cellS + 1);
        for (var k = 0; k < n; k++) {
          var flipped = 1 - diagBits[k];
          var sx = digitsX + k * stepX;
          roundRectPath(ctx, sx, bottomStripY - sBox * 0.5, cellS, sBox, 3.5);
          ctx.fillStyle = "rgba(16, 185, 129, 0.25)";
          ctx.fill();
          ctx.strokeStyle = PALETTE.emerald;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.fillStyle = PALETTE.white;
          ctx.textAlign = "center";
          ctx.fillText(String(flipped), sx + cellS * 0.5, bottomStripY + 0.5);
        }
        ctx.fillStyle = PALETTE.emerald;
        ctx.textAlign = "left";
        ctx.fillText("…", digitsX + n * stepX + 2, bottomStripY);
        ctx.restore();

        // Side explanation panel when space allows, otherwise compact top-right badge
        if (w >= 410) {
          var rx = digitsX + n * stepX + 26;
          var rw = w - 12 - rx;
          if (rw > 72) {
            ctx.save();
            roundRectPath(ctx, rx, 20, rw, h - 40, 8);
            ctx.fillStyle = PALETTE.panelBg;
            ctx.fill();
            ctx.strokeStyle = PALETTE.panelStroke;
            ctx.stroke();

            ctx.textAlign = "left";
            ctx.textBaseline = "middle";
            ctx.font = "700 11.5px system-ui, sans-serif";
            ctx.fillStyle = PALETTE.gold;
            ctx.fillText(lang === "ja" ? "対角成分 dᵢᵢ" : "Diagonal dᵢᵢ", rx + 10, 44, rw - 16);

            ctx.fillStyle = PALETTE.emerald;
            ctx.fillText("sᵢ = 1 − dᵢᵢ", rx + 10, 74, rw - 16);

            ctx.font = "600 11px system-ui, sans-serif";
            ctx.fillStyle = PALETTE.white;
            ctx.fillText("∀i, sᵢ ≠ rᵢ,ᵢ", rx + 10, 106, rw - 16);
            ctx.fillStyle = PALETTE.cyan;
            ctx.fillText(lang === "ja" ? "∴ s は表に存在しない" : "∴ s ∉ {r₁, …, rₙ}", rx + 10, 134, rw - 16);
            ctx.restore();
          }
        } else {
          drawBadge(ctx, "sᵢ = 1−dᵢᵢ ⇒ s ≠ rᵢ", w - 12, bottomStripY, 115, "rgba(16,185,129,0.16)", PALETTE.emerald, "right");
        }
      }
    },

    // =========================================================================
    // 4. MATHEMATICAL INDUCTION CASCADE
    // =========================================================================
    viz_induction_domino: {
      targets: ["logic_peano", "logic_math_induction"],
      title: "Mathematical Induction Domino Cascade",
      title_ja: "数学的帰納法のドミノ連鎖",
      animated: true,
      controls: [
        { key: "start", label: "Base Step k₀", label_ja: "起点ステップ k₀", min: 1, max: 5, step: 1, value: 1 }
      ],
      caption: function (params, lang) {
        var k0 = clamp(Math.round(Number(params.start) || 1), 1, 5);
        return lang === "ja"
          ? "起点 P(" + k0 + ") が成立し P(k)⇒P(k+1) が連鎖すると、" + k0 + " 番目以降のすべてのドミノが次々と倒れます（起点より前は動きません）。"
          : "Triggering base case P(" + k0 + ") propagates P(k)⇒P(k+1) rightward through every step k ≥ " + k0 + ", while earlier steps stay untouched.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var k0 = clamp(Math.round(Number(params.start) || 1), 1, 5);
        var count = 9;
        var span = (count - k0) * 0.52 + 2.4;
        var cycle = ((Number(timeSec) || 0) * 1.55) % span;

        var leftX = 24;
        var rightX = w - 34;
        var stepX = (rightX - leftX) / (count - 1);
        var baseY = h * 0.77;
        var domW = Math.min(14, stepX * 0.38);
        var domH = Math.min(58, h * 0.34);

        // Header banner
        ctx.save();
        ctx.font = "600 11.5px system-ui, -apple-system, sans-serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillStyle = PALETTE.gold;
        ctx.fillText(
          lang === "ja"
            ? "基底: P(" + k0 + ")   帰納ステップ: P(k) ⇒ P(k+1)"
            : "Base: P(" + k0 + ")   Inductive Step: P(k) ⇒ P(k+1)",
          14,
          20,
          w - 28
        );
        ctx.restore();

        // Ground line
        ctx.save();
        ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(12, baseY + 1);
        ctx.lineTo(w - 12, baseY + 1);
        ctx.stroke();
        ctx.restore();

        for (var i = 1; i <= count; i++) {
          var pivotX = leftX + (i - 1) * stepX;
          var triggered = false;
          var tilt = 0;

          if (i >= k0) {
            var localT = cycle - (i - k0) * 0.52;
            if (localT > 0) {
              triggered = true;
              var maxTilt = i === count ? 1.18 : 1.02;
              tilt = smoothstep(localT / 0.65) * maxTilt;
            }
          }

          var isBase = i === k0;
          var strokeCol = i < k0
            ? "rgba(148, 163, 184, 0.32)"
            : isBase
              ? PALETTE.gold
              : triggered
                ? PALETTE.emerald
                : PALETTE.cyan;
          var fillCol = i < k0
            ? "rgba(30, 41, 59, 0.45)"
            : isBase
              ? "rgba(251, 191, 36, 0.26)"
              : triggered
                ? "rgba(16, 185, 129, 0.25)"
                : "rgba(56, 189, 248, 0.14)";

          // Draw domino pivoting around bottom-right corner (pivotX + domW*0.5, baseY)
          ctx.save();
          ctx.translate(pivotX + domW * 0.5, baseY);
          ctx.rotate(tilt);
          roundRectPath(ctx, -domW, -domH, domW, domH, 3);
          ctx.fillStyle = fillCol;
          ctx.fill();
          ctx.strokeStyle = strokeCol;
          ctx.lineWidth = isBase ? 2 : 1.5;
          if (triggered) {
            ctx.shadowColor = isBase ? PALETTE.gold : PALETTE.emerald;
            ctx.shadowBlur = 7;
          }
          ctx.stroke();

          // Center divider line on domino tile
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.moveTo(-domW + 2, -domH * 0.5);
          ctx.lineTo(-2, -domH * 0.5);
          ctx.stroke();
          ctx.restore();

          // Implication arc from i to i+1 when falling
          if (i >= k0 && i < count && triggered) {
            var nextLocal = cycle - (i + 1 - k0) * 0.52;
            var arcAlpha = clamp(localT * 2.2, 0, 1) * (nextLocal > 0.6 ? 0.45 : 1);
            var x1 = pivotX + 3;
            var x2 = pivotX + stepX - 3;
            var arcY = baseY - domH - 14;
            ctx.save();
            ctx.globalAlpha = arcAlpha;
            ctx.strokeStyle = PALETTE.cyan;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(x1, arcY + 7);
            ctx.quadraticCurveTo((x1 + x2) * 0.5, arcY - 8, x2, arcY + 7);
            ctx.stroke();
            drawArrow(ctx, (x1 + x2) * 0.5 + 3, arcY - 1, x2, arcY + 7, PALETTE.cyan, 1.3, 5);
            ctx.restore();
          }

          // Base trigger badge P(k0)
          if (isBase) {
            ctx.save();
            ctx.font = "700 10.5px system-ui, sans-serif";
            ctx.fillStyle = PALETTE.gold;
            ctx.textAlign = "center";
            ctx.fillText("k₀", pivotX, baseY - domH - 18);
            ctx.restore();
          }

          // Index label under baseline
          ctx.save();
          ctx.font = (i >= k0 ? "700 " : "500 ") + "11px system-ui, sans-serif";
          ctx.fillStyle = i < k0
            ? "rgba(148, 163, 184, 0.45)"
            : isBase
              ? PALETTE.gold
              : triggered
                ? PALETTE.emerald
                : PALETTE.white;
          ctx.textAlign = "center";
          ctx.textBaseline = "top";
          ctx.fillText("P(" + i + ")", pivotX, baseY + 6, stepX - 1);
          ctx.restore();
        }
      }
    },

    // =========================================================================
    // 5. EQUIVALENCE CLASSES & QUOTIENT PARTITION MOD m
    // =========================================================================
    viz_quotient_classes: {
      targets: ["logic_relations", "logic_quotient_set", "str_cosets_quotients", "str_quotient_ring"],
      title: "Equivalence Classes & Quotient Partition (mod m)",
      title_ja: "同値類と商集合への分割 (mod m)",
      animated: false,
      controls: [
        { key: "mod", label: "Modulus m", label_ja: "法 m (クラス数)", min: 2, max: 7, step: 1, value: 4 }
      ],
      caption: function (params, lang) {
        var m = clamp(Math.round(Number(params.mod) || 4), 2, 7);
        return lang === "ja"
          ? "0〜20 の整数を「" + m + " で割った余りが等しい」という同値関係で分類すると、重なりのない " + m + " 個の同値類 [0]〜[" + (m - 1) + "]（商集合 ℤ/" + m + "ℤ）に分割されます。"
          : "Partitioning 0..20 by remainder modulo " + m + " groups integers into " + m + " disjoint equivalence classes [0]..[" + (m - 1) + "], forming the quotient set ℤ/" + m + "ℤ.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var m = clamp(Math.round(Number(params.mod) || 4), 2, 7);

        ctx.save();
        ctx.font = "600 11.5px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = PALETTE.white;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(
          lang === "ja"
            ? "商集合 ℤ/" + m + "ℤ :  a ~ b  ⇔  a ≡ b (mod " + m + ")"
            : "Quotient ℤ/" + m + "ℤ :  a ~ b  ⇔  a ≡ b (mod " + m + ")",
          w * 0.5,
          18,
          w - 24
        );
        ctx.restore();

        var padX = 12;
        var gap = m >= 6 ? 4 : 6;
        var boxTop = 32;
        var boxH = h - boxTop - 12;
        var boxW = (w - padX * 2 - gap * (m - 1)) / m;

        for (var r = 0; r < m; r++) {
          var col = CLASS_COLORS[r % CLASS_COLORS.length];
          var bx = padX + r * (boxW + gap);

          // Bucket frame
          ctx.save();
          roundRectPath(ctx, bx, boxTop, boxW, boxH, 7);
          ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
          ctx.fill();
          ctx.strokeStyle = col;
          ctx.lineWidth = 1.4;
          ctx.stroke();

          // Bucket header [r]
          roundRectPath(ctx, bx + 2, boxTop + 2, boxW - 4, 21, 5);
          ctx.fillStyle = col;
          ctx.globalAlpha = 0.22;
          ctx.fill();
          ctx.globalAlpha = 1;

          ctx.font = "700 11.5px system-ui, -apple-system, sans-serif";
          ctx.fillStyle = col;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("[" + r + "]", bx + boxW * 0.5, boxTop + 12.5, boxW - 4);

          // Gather elements 0..20 in class r
          var items = [];
          for (var v = r; v <= 20; v += m) {
            items.push(v);
          }

          var innerTop = boxTop + 28;
          var innerH = boxH - 32;
          var subCols = Math.max(1, Math.min(items.length, Math.floor((boxW - 6) / 24)));
          if (Math.ceil(items.length / subCols) > 5 && boxW >= 42) {
            subCols = Math.max(subCols, 2);
          }
          var subRows = Math.ceil(items.length / subCols);
          var cellW = (boxW - 6) / subCols;
          var cellH = Math.min(24, innerH / Math.max(1, subRows));

          for (var idx = 0; idx < items.length; idx++) {
            var sc = idx % subCols;
            var sr = Math.floor(idx / subCols);
            var cx = bx + 3 + (sc + 0.5) * cellW;
            var cy = innerTop + (sr + 0.5) * cellH;
            var pillW = Math.min(22, cellW - 2);
            var pillH = Math.min(18, cellH - 2);

            roundRectPath(ctx, cx - pillW * 0.5, cy - pillH * 0.5, pillW, pillH, 4);
            ctx.fillStyle = col;
            ctx.globalAlpha = 0.16;
            ctx.fill();
            ctx.globalAlpha = 0.65;
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.globalAlpha = 1;

            ctx.font = "600 10.5px system-ui, -apple-system, sans-serif";
            ctx.fillStyle = PALETTE.white;
            ctx.fillText(String(items[idx]), cx, cy + 0.5, pillW - 2);
          }
          ctx.restore();
        }
      }
    },

    // =========================================================================
    // 6. FREE GROUP F2 SELF-SIMILAR PARADOXICAL DECOMPOSITION
    // =========================================================================
    viz_banach_tarski_tree: {
      targets: ["banach_tarski", "logic_axiom_of_choice"],
      title: "Free Group F₂ Paradoxical Self-Similarity",
      title_ja: "自由群 F₂ の自己相似な逆説的分割",
      animated: false,
      controls: [
        { key: "depth", label: "Cayley Tree Depth", label_ja: "ケイリー木の深さ", min: 1, max: 4, step: 1, value: 3 },
        { key: "shift", label: "Translate a⁻¹·S(a) %", label_ja: "平行移動 a⁻¹·S(a) %", min: 0, max: 100, step: 2, value: 0 }
      ],
      caption: function (params, lang) {
        var sh = Math.round(Number(params.shift) || 0);
        return lang === "ja"
          ? "右の1枝 S(a) に左から a⁻¹ を掛けて移動（" + sh + "%）させると、自己相似性によって S(a) だけで中心 e と上下右の3枝すべてを覆い尽くします。"
          : "Translating the single right branch S(a) by a⁻¹ (" + sh + "%) expands it via self-similarity to cover e plus three full branches S(a), S(b), and S(b⁻¹).";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var maxDepth = clamp(Math.round(Number(params.depth) || 3), 1, 4);
        var shiftPct = clamp(Number(params.shift) || 0, 0, 100);
        var t = smoothstep(shiftPct / 100);

        var cx = w >= 380 ? w * 0.38 : w * 0.46;
        var cy = h * 0.50;
        var ratio = 0.45;
        var r0 = Math.min(cx - 34, h * 0.36) / 1.78;

        // Directions: 0 = a (+x), 1 = b (-y), 2 = a^-1 (-x), 3 = b^-1 (+y)
        var DX = [1, 0, -1, 0];
        var DY = [0, -1, 0, 1];
        var opp = [2, 3, 0, 1];
        var branchBaseCols = [PALETTE.emerald, PALETTE.cyan, PALETTE.pink, PALETTE.gold];

        function wordPos(dirs) {
          var x = cx;
          var y = cy;
          var step = r0;
          for (var i = 0; i < dirs.length; i++) {
            x += DX[dirs[i]] * step;
            y += DY[dirs[i]] * step;
            step *= ratio;
          }
          return { x: x, y: y };
        }

        // 1. Draw full reference Cayley tree up to maxDepth
        function drawGhostSubtree(dirs, rootDir) {
          var p0 = wordPos(dirs);
          if (dirs.length < maxDepth) {
            var last = dirs[dirs.length - 1];
            for (var d = 0; d < 4; d++) {
              if (d === opp[last]) continue;
              var next = dirs.concat([d]);
              var p1 = wordPos(next);
              ctx.save();
              ctx.strokeStyle = branchBaseCols[rootDir];
              ctx.globalAlpha = rootDir === 2 ? 0.55 : 0.22;
              ctx.lineWidth = Math.max(1, 2.4 - dirs.length * 0.45);
              ctx.beginPath();
              ctx.moveTo(p0.x, p0.y);
              ctx.lineTo(p1.x, p1.y);
              ctx.stroke();
              ctx.restore();
              drawGhostSubtree(next, rootDir);
            }
          }
        }

        for (var rootD = 0; rootD < 4; rootD++) {
          var pRoot = wordPos([rootD]);
          ctx.save();
          ctx.strokeStyle = branchBaseCols[rootD];
          ctx.globalAlpha = rootD === 2 ? 0.6 : 0.24;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(pRoot.x, pRoot.y);
          ctx.stroke();
          ctx.restore();
          drawGhostSubtree([rootD], rootD);
        }

        // 2. Draw morphing S(a) subtree (words starting with 0, length 1 .. maxDepth + 1)
        // Under w -> a^-1 w, dirs = [0, d2, d3, ...] maps to targetDirs = [d2, d3, ...]
        function lerpPos(dirsA) {
          var src = wordPos(dirsA);
          var dst = wordPos(dirsA.slice(1));
          return {
            x: src.x + (dst.x - src.x) * t,
            y: src.y + (dst.y - src.y) * t
          };
        }

        function drawMorphSA(dirsA) {
          var p0 = lerpPos(dirsA);
          if (dirsA.length < maxDepth + 1) {
            var last = dirsA[dirsA.length - 1];
            for (var d = 0; d < 4; d++) {
              if (d === opp[last]) continue;
              var next = dirsA.concat([d]);
              var p1 = lerpPos(next);

              // Color transitions from pure emerald S(a) to target branch colors as t -> 1
              var targetRoot = next.length >= 2 ? next[1] : 0;
              var col = t > 0.55 ? branchBaseCols[targetRoot] : PALETTE.emerald;

              ctx.save();
              ctx.strokeStyle = col;
              ctx.shadowColor = col;
              ctx.shadowBlur = dirsA.length <= 2 ? 6 : 0;
              ctx.lineWidth = Math.max(1.1, 2.8 - (dirsA.length - 1) * 0.45);
              ctx.beginPath();
              ctx.moveTo(p0.x, p0.y);
              ctx.lineTo(p1.x, p1.y);
              ctx.stroke();
              ctx.restore();

              drawMorphSA(next);
            }
          }
          if (dirsA.length <= 2) {
            ctx.save();
            ctx.fillStyle = dirsA.length === 1 ? PALETTE.white : PALETTE.emerald;
            ctx.beginPath();
            ctx.arc(p0.x, p0.y, dirsA.length === 1 ? 3.5 : 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }

        drawMorphSA([0]);

        // Origin e marker & branch tip labels
        ctx.save();
        ctx.fillStyle = PALETTE.gold;
        ctx.beginPath();
        ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = "700 11px system-ui, -apple-system, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        var reach = r0 * 1.82;
        ctx.fillStyle = PALETTE.emerald;
        ctx.fillText("S(a)", clamp(cx + reach + 14, 20, w - 20), cy);
        ctx.fillStyle = PALETTE.pink;
        ctx.fillText("S(a⁻¹)", clamp(cx - reach - 18, 30, w - 20), cy);
        ctx.fillStyle = PALETTE.cyan;
        ctx.fillText("S(b)", cx, clamp(cy - reach - 8, 16, h - 14));
        ctx.fillStyle = PALETTE.gold;
        ctx.fillText("S(b⁻¹)", cx, clamp(cy + reach + 9, 16, h - 14));
        ctx.fillStyle = PALETTE.white;
        ctx.fillText("e", cx - 9, cy - 9);
        ctx.restore();

        // Right-side summary box when wide enough
        if (w >= 360) {
          var px = w * 0.68;
          var pw = w - 12 - px;
          ctx.save();
          roundRectPath(ctx, px, 18, pw, h - 36, 8);
          ctx.fillStyle = PALETTE.panelBg;
          ctx.fill();
          ctx.strokeStyle = PALETTE.panelStroke;
          ctx.stroke();

          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.font = "700 11.5px system-ui, sans-serif";
          ctx.fillStyle = PALETTE.emerald;
          ctx.fillText("F₂ = ⟨a, b⟩", px + 10, 38, pw - 16);

          ctx.font = "600 11px system-ui, sans-serif";
          ctx.fillStyle = PALETTE.white;
          ctx.fillText(
            lang === "ja" ? "移動率: " + Math.round(shiftPct) + "%" : "Shift: " + Math.round(shiftPct) + "%",
            px + 10,
            64,
            pw - 16
          );

          ctx.fillStyle = PALETTE.gold;
          ctx.fillText("a⁻¹ · S(a) =", px + 10, 94, pw - 16);
          ctx.fillStyle = PALETTE.cyan;
          ctx.fillText("{e} ∪ S(a)", px + 10, 114, pw - 16);
          ctx.fillText("∪ S(b) ∪ S(b⁻¹)", px + 10, 134, pw - 16);

          ctx.fillStyle = PALETTE.pink;
          ctx.font = "500 10.5px system-ui, sans-serif";
          ctx.fillText(lang === "ja" ? "1枝 → 3枝へ拡大" : "1 branch → 3 branches", px + 10, 160, pw - 16);
          ctx.restore();
        }
      }
    },

    // =========================================================================
    // 7. SIEVE OF ERATOSTHENES
    // =========================================================================
    viz_prime_sieve: {
      targets: ["num_primes", "fundamental_arith"],
      title: "Sieve of Eratosthenes (1 to 100)",
      title_ja: "エラトステネスの篩 (1〜100)",
      animated: false,
      controls: [
        { key: "step", label: "Sieve Stage (1-5)", label_ja: "篩のステップ (1〜5)", min: 1, max: 5, step: 1, value: 5 }
      ],
      caption: function (params, lang) {
        var st = clamp(Math.round(Number(params.step) || 5), 1, 5);
        var pNames = ["", "2", "2, 3", "2, 3, 5", "2, 3, 5, 7", "2, 3, 5, 7"];
        if (st === 5) {
          return lang === "ja"
            ? "2, 3, 5, 7 の倍数をすべて篩い落とすと、100 以下の生き残った 25 個の数がすべて素数（金色）として確定します。"
            : "Once multiples of 2, 3, 5, and 7 are crossed out, all 25 surviving numbers up to 100 glow gold as guaranteed primes.";
        }
        return lang === "ja"
          ? "素数 " + pNames[st] + " の倍数を色分けして消去しています。√100 = 10 未満の素数で篩えば完了します。"
          : "Crossing out multiples of " + pNames[st] + " in distinct colors; sieving primes below √100 = 10 suffices.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var st = clamp(Math.round(Number(params.step) || 5), 1, 5);
        var sievePrimes = [2, 3, 5, 7];
        var primeCols = {
          2: PALETTE.cyan,
          3: PALETTE.pink,
          5: PALETTE.emerald,
          7: PALETTE.violet
        };
        var activeCount = Math.min(4, st);

        var sideLegend = w >= 390;
        var gx = 12;
        var gy = sideLegend ? 12 : 28;
        var gw = sideLegend ? w * 0.70 - 16 : w - 24;
        var gh = h - gy - 11;
        var cw = gw / 10;
        var ch = gh / 10;

        // Top compact legend when narrow, right panel legend when wide
        if (!sideLegend) {
          ctx.save();
          ctx.font = "600 10.5px system-ui, sans-serif";
          ctx.textBaseline = "middle";
          ctx.textAlign = "left";
          var lx = 14;
          for (var li = 0; li < 4; li++) {
            var lp = sievePrimes[li];
            ctx.fillStyle = li < activeCount ? primeCols[lp] : "rgba(148,163,184,0.35)";
            ctx.fillText("×" + lp, lx, 17);
            lx += 28;
          }
          ctx.fillStyle = PALETTE.gold;
          ctx.textAlign = "right";
          ctx.fillText(
            st === 5 ? (lang === "ja" ? "素数 25個" : "25 Primes") : (lang === "ja" ? "段階 " + st + "/5" : "Step " + st + "/5"),
            w - 14,
            17
          );
          ctx.restore();
        } else {
          var px = w * 0.71;
          var pw = w - 12 - px;
          ctx.save();
          roundRectPath(ctx, px, 12, pw, h - 24, 8);
          ctx.fillStyle = PALETTE.panelBg;
          ctx.fill();
          ctx.strokeStyle = PALETTE.panelStroke;
          ctx.stroke();

          ctx.font = "700 11px system-ui, sans-serif";
          ctx.fillStyle = PALETTE.white;
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillText(lang === "ja" ? "消去した倍数" : "Sieved Multiples", px + 10, 30, pw - 16);

          for (var si = 0; si < 4; si++) {
            var sp = sievePrimes[si];
            var sy = 54 + si * 24;
            var on = si < activeCount;
            ctx.fillStyle = on ? primeCols[sp] : "rgba(148, 163, 184, 0.35)";
            ctx.beginPath();
            ctx.arc(px + 16, sy, 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.font = "600 11px system-ui, sans-serif";
            ctx.fillText(
              lang === "ja" ? sp + " の倍数" : "Multiples of " + sp,
              px + 26,
              sy + 0.5,
              pw - 32
            );
          }

          ctx.fillStyle = PALETTE.gold;
          ctx.font = "700 11px system-ui, sans-serif";
          ctx.fillText(
            st === 5
              ? (lang === "ja" ? "★ 素数: 25個確定" : "★ 25 Primes Found")
              : (lang === "ja" ? "★ 金枠: 確定素数" : "★ Gold: Sieve Prime"),
            px + 10,
            162,
            pw - 16
          );
          ctx.restore();
        }

        // Draw 10x10 grid 1..100
        for (var num = 1; num <= 100; num++) {
          var idx = num - 1;
          var colIdx = idx % 10;
          var rowIdx = Math.floor(idx / 10);
          var x = gx + colIdx * cw;
          var y = gy + rowIdx * ch;

          var eliminatedBy = 0;
          var isActiveBasePrime = false;
          for (var pi = 0; pi < activeCount; pi++) {
            var pr = sievePrimes[pi];
            if (num === pr) {
              isActiveBasePrime = true;
              break;
            }
            if (num > pr && num % pr === 0) {
              eliminatedBy = pr;
              break;
            }
          }

          var primeSurviving = st === 5 && isPrime(num);
          var highlightGold = primeSurviving || isActiveBasePrime;

          ctx.save();
          roundRectPath(ctx, x + 1, y + 1, cw - 2, ch - 2, 3);
          if (num === 1) {
            ctx.fillStyle = "rgba(15, 23, 42, 0.4)";
            ctx.fill();
            ctx.strokeStyle = "rgba(148, 163, 184, 0.18)";
            ctx.stroke();
          } else if (highlightGold) {
            ctx.fillStyle = "rgba(251, 191, 36, 0.24)";
            ctx.fill();
            ctx.strokeStyle = PALETTE.gold;
            ctx.lineWidth = 1.3;
            ctx.stroke();
          } else if (eliminatedBy > 0) {
            ctx.fillStyle = "rgba(15, 23, 42, 0.65)";
            ctx.fill();
            ctx.strokeStyle = primeCols[eliminatedBy];
            ctx.globalAlpha = 0.35;
            ctx.stroke();
            ctx.globalAlpha = 0.72;
            ctx.beginPath();
            ctx.moveTo(x + 3, y + ch - 3);
            ctx.lineTo(x + cw - 3, y + 3);
            ctx.lineWidth = 1.2;
            ctx.stroke();
          } else {
            ctx.fillStyle = "rgba(30, 41, 59, 0.55)";
            ctx.fill();
            ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
            ctx.stroke();
          }

          ctx.globalAlpha = 1;
          ctx.font = (highlightGold ? "700 " : "500 ") + "10px system-ui, -apple-system, sans-serif";
          ctx.fillStyle = num === 1
            ? "rgba(148, 163, 184, 0.4)"
            : highlightGold
              ? PALETTE.gold
              : eliminatedBy > 0
                ? "rgba(148, 163, 184, 0.48)"
                : PALETTE.white;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(num), x + cw * 0.5, y + ch * 0.5 + 0.5, cw - 3);
          ctx.restore();
        }
      }
    },

    // =========================================================================
    // 8. ODD NUMBERS BUILDING n^2 & GAUSS STAIRCASE
    // =========================================================================
    viz_figurate_gauss: {
      targets: ["gauss_sum", "num_figurate", "num_natural", "numbers"],
      title: "Odd Gnomons Building n² & Gauss Staircase",
      title_ja: "奇数のグノモンとガウスの階段和",
      animated: false,
      controls: [
        { key: "n", label: "Steps n", label_ja: "段数 n", min: 2, max: 9, step: 1, value: 5 }
      ],
      caption: function (params, lang) {
        var n = clamp(Math.round(Number(params.n) || 5), 2, 9);
        var tri = (n * (n + 1)) / 2;
        return lang === "ja"
          ? "左: L字型の奇数層 1+3+…+" + (2 * n - 1) + " を重ねると正方形 " + n + "²=" + (n * n) + " になります。右: 階段 1+…+" + n + " を2つ組むと " + n + "×" + (n + 1) + " 長方形になり和は " + tri + " です。"
          : "Left: concentric odd L-layers 1+3+…+" + (2 * n - 1) + " tile an " + n + "×" + n + " square (" + (n * n) + "). Right: pairing two 1..n staircases forms an " + n + "×" + (n + 1) + " rectangle, giving sum " + tri + ".";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var n = clamp(Math.round(Number(params.n) || 5), 2, 9);

        var topPad = 30;
        var botPad = 24;
        var availH = h - topPad - botPad;

        // Left half: n x n Gnomon square
        var leftCenterX = w * 0.25;
        var leftMaxW = w * 0.44;
        var c1 = Math.min(leftMaxW / n, availH / n);
        var sqW = c1 * n;
        var lx = leftCenterX - sqW * 0.5;
        var ly = topPad + (availH - sqW) * 0.5;

        ctx.save();
        ctx.font = "700 11px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = PALETTE.gold;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(
          "1+3+…+" + (2 * n - 1) + " = " + n + "² = " + (n * n),
          leftCenterX,
          17,
          w * 0.46
        );

        for (var r = 0; r < n; r++) {
          for (var c = 0; c < n; c++) {
            var layer = Math.max(r, c);
            var col = CLASS_COLORS[layer % CLASS_COLORS.length];
            var cx = lx + c * c1;
            var cy = ly + r * c1;
            roundRectPath(ctx, cx + 1, cy + 1, c1 - 2, c1 - 2, 2.5);
            ctx.fillStyle = col;
            ctx.globalAlpha = 0.34;
            ctx.fill();
            ctx.globalAlpha = 0.9;
            ctx.strokeStyle = col;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
        ctx.font = "500 10.5px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.slate;
        ctx.fillText(
          lang === "ja" ? "奇数層の正方形 (" + n + "×" + n + ")" : "Odd L-layers (" + n + "×" + n + ")",
          leftCenterX,
          h - 12,
          w * 0.46
        );
        ctx.restore();

        // Center divider
        ctx.save();
        ctx.strokeStyle = "rgba(148, 163, 184, 0.2)";
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 12);
        ctx.lineTo(w * 0.5, h - 12);
        ctx.stroke();
        ctx.restore();

        // Right half: n rows x (n + 1) cols Gauss paired staircase
        var rightCenterX = w * 0.75;
        var rightMaxW = w * 0.44;
        var c2 = Math.min(rightMaxW / (n + 1), availH / n);
        var rectW = c2 * (n + 1);
        var rectH = c2 * n;
        var rx = rightCenterX - rectW * 0.5;
        var ry = topPad + (availH - rectH) * 0.5;

        ctx.save();
        ctx.font = "700 11px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = PALETTE.cyan;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(
          "1+…+" + n + " = " + n + "·" + (n + 1) + "/2 = " + ((n * (n + 1)) / 2),
          rightCenterX,
          17,
          w * 0.46
        );

        for (var gr = 0; gr < n; gr++) {
          for (var gc = 0; gc < n + 1; gc++) {
            var inPrimary = gc <= gr;
            var gx = rx + gc * c2;
            var gy = ry + gr * c2;
            var gCol = inPrimary ? PALETTE.cyan : PALETTE.orange;
            roundRectPath(ctx, gx + 1, gy + 1, c2 - 2, c2 - 2, 2.5);
            ctx.fillStyle = gCol;
            ctx.globalAlpha = inPrimary ? 0.36 : 0.22;
            ctx.fill();
            ctx.globalAlpha = inPrimary ? 0.95 : 0.65;
            ctx.strokeStyle = gCol;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }

        // Crisp white staircase seam between the two triangles
        ctx.globalAlpha = 1;
        ctx.strokeStyle = PALETTE.white;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(rx + c2, ry);
        for (var s = 0; s < n; s++) {
          ctx.lineTo(rx + (s + 1) * c2, ry + (s + 1) * c2);
          if (s < n - 1) {
            ctx.lineTo(rx + (s + 2) * c2, ry + (s + 1) * c2);
          }
        }
        ctx.stroke();

        ctx.font = "500 10.5px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.slate;
        ctx.fillText(
          lang === "ja" ? "階段2つ = " + n + "×" + (n + 1) + " 長方形" : "2 staircases = " + n + "×" + (n + 1),
          rightCenterX,
          h - 12,
          w * 0.46
        );
        ctx.restore();
      }
    },

    // =========================================================================
    // 9. ARCHIMEDES / LIU HUI POLYGON APPROXIMATION OF PI
    // =========================================================================
    viz_pi_polygons: {
      targets: ["num_pi"],
      title: "Polygon Bounds Approximating π",
      title_ja: "正多角形による円周率 π の挟み撃ち",
      animated: false,
      controls: [
        { key: "sides", label: "Polygon Sides n", label_ja: "正多角形の辺数 n", min: 4, max: 48, step: 1, value: 6 }
      ],
      caption: function (params, lang) {
        var n = clamp(Math.round(Number(params.sides) || 6), 4, 48);
        var lo = (n * Math.sin(Math.PI / n)).toFixed(5);
        var hi = (n * Math.tan(Math.PI / n)).toFixed(5);
        return lang === "ja"
          ? "内接・外接する正 " + n + " 角形の周長から " + lo + " < π < " + hi + " が得られ、辺数 n を増やすほど π に収束します。"
          : "Inscribed and circumscribed regular " + n + "-gons trap π inside " + lo + " < π < " + hi + ", converging rapidly as n grows.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var n = clamp(Math.round(Number(params.sides) || 6), 4, 48);
        var lo = n * Math.sin(Math.PI / n);
        var hi = n * Math.tan(Math.PI / n);

        var cx = w * 0.29;
        var cy = h * 0.52;
        var r = Math.min(w * 0.22, h * 0.32);
        var rOut = r / Math.cos(Math.PI / n);

        // Circumscribed n-gon (gold)
        ctx.save();
        ctx.beginPath();
        for (var i = 0; i < n; i++) {
          var aOut = -Math.PI * 0.5 + (Math.PI * (2 * i + 1)) / n;
          var ox = cx + rOut * Math.cos(aOut);
          var oy = cy + rOut * Math.sin(aOut);
          if (i === 0) ctx.moveTo(ox, oy);
          else ctx.lineTo(ox, oy);
        }
        ctx.closePath();
        ctx.fillStyle = "rgba(251, 191, 36, 0.08)";
        ctx.fill();
        ctx.strokeStyle = PALETTE.gold;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();

        // True unit circle (white)
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(248, 250, 252, 0.85)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.restore();

        // Inscribed n-gon (cyan)
        ctx.save();
        ctx.beginPath();
        for (var j = 0; j < n; j++) {
          var aIn = -Math.PI * 0.5 + (Math.PI * 2 * j) / n;
          var ix = cx + r * Math.cos(aIn);
          var iy = cy + r * Math.sin(aIn);
          if (j === 0) ctx.moveTo(ix, iy);
          else ctx.lineTo(ix, iy);
        }
        ctx.closePath();
        ctx.fillStyle = "rgba(56, 189, 248, 0.20)";
        ctx.fill();
        ctx.strokeStyle = PALETTE.cyan;
        ctx.lineWidth = 1.7;
        ctx.stroke();
        ctx.restore();

        // Center dot & radius spoke
        ctx.save();
        ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx, cy - r);
        ctx.stroke();
        ctx.fillStyle = PALETTE.white;
        ctx.beginPath();
        ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Right panel: live inequality & convergence bar
        var px = w * 0.54;
        var pw = w - 12 - px;

        ctx.save();
        roundRectPath(ctx, px, 16, pw, h - 32, 8);
        ctx.fillStyle = PALETTE.panelBg;
        ctx.fill();
        ctx.strokeStyle = PALETTE.panelStroke;
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = "700 12px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = PALETTE.white;
        ctx.fillText(lang === "ja" ? "正 " + n + " 角形による評価" : "Regular " + n + "-gon Bounds", px + 10, 36, pw - 18);

        ctx.font = "600 11.5px ui-monospace, SFMono-Regular, Consolas, monospace";
        ctx.fillStyle = PALETTE.cyan;
        ctx.fillText("n·sin(π/n) = " + lo.toFixed(5), px + 10, 64, pw - 18);

        ctx.fillStyle = PALETTE.white;
        ctx.fillText("π          = " + Math.PI.toFixed(5), px + 10, 88, pw - 18);

        ctx.fillStyle = PALETTE.gold;
        ctx.fillText("n·tan(π/n) = " + hi.toFixed(5), px + 10, 112, pw - 18);

        // Number-line pinch gauge [2.80 .. 4.05]
        var barX = px + 10;
        var barW = pw - 20;
        var barY = 142;
        var minV = 2.75;
        var maxV = 4.05;
        function mapX(val) {
          return barX + clamp((val - minV) / (maxV - minV), 0, 1) * barW;
        }

        ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(barX, barY);
        ctx.lineTo(barX + barW, barY);
        ctx.stroke();

        var xLo = mapX(lo);
        var xHi = mapX(hi);
        var xPi = mapX(Math.PI);

        ctx.fillStyle = "rgba(16, 185, 129, 0.32)";
        ctx.fillRect(xLo, barY - 5, Math.max(2, xHi - xLo), 10);

        ctx.strokeStyle = PALETTE.cyan;
        ctx.beginPath();
        ctx.moveTo(xLo, barY - 7);
        ctx.lineTo(xLo, barY + 7);
        ctx.stroke();

        ctx.strokeStyle = PALETTE.gold;
        ctx.beginPath();
        ctx.moveTo(xHi, barY - 7);
        ctx.lineTo(xHi, barY + 7);
        ctx.stroke();

        ctx.fillStyle = PALETTE.white;
        ctx.beginPath();
        ctx.arc(xPi, barY, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = "500 10.5px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.emerald;
        ctx.fillText(
          (lang === "ja" ? "誤差幅 Δ = " : "Gap Δ = ") + (hi - lo).toFixed(5),
          px + 10,
          166,
          pw - 18
        );
        ctx.restore();
      }
    },

    // =========================================================================
    // 10. COMPLEX PLANE & EULER'S FORMULA
    // =========================================================================
    viz_complex_euler: {
      targets: ["euler_identity", "num_complex", "num_imaginary_unit"],
      title: "Complex Plane & Euler's Formula e^(iθ)",
      title_ja: "複素平面とオイラーの公式 e^(iθ)",
      animated: false,
      controls: [
        { key: "thetaDeg", label: "Angle θ (deg)", label_ja: "回転角 θ (度)", min: 0, max: 360, step: 5, value: 180 }
      ],
      caption: function (params, lang) {
        var deg = Math.round(Number(params.thetaDeg !== undefined ? params.thetaDeg : 180));
        if (deg === 180) {
          return lang === "ja"
            ? "θ = 180° (π rad) のとき e^(iπ) は実軸上の −1 に到達し、オイラーの等式 e^(iπ) + 1 = 0 が成り立ちます。ピンクの折れ線はテイラー展開の部分和の収束軌道です。"
            : "At θ = 180° (π rad), e^(iπ) lands squarely on −1, yielding Euler's identity e^(iπ) + 1 = 0; the pink spiral traces partial Taylor series sums.";
        }
        return lang === "ja"
          ? "単位円上の点 e^(iθ) は実部 cos θ（水色）と虚部 i sin θ（緑色）に分解され、テイラー級数の部分和（ピンク）がそこへ渦を巻いて収束します。"
          : "The unit vector e^(iθ) decomposes into cos θ (cyan) + i sin θ (emerald), where the pink Taylor polynomial spiral converges.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var deg = clamp(Number(params.thetaDeg !== undefined ? params.thetaDeg : 180), 0, 360);
        var theta = (deg * Math.PI) / 180;
        var cosT = Math.cos(theta);
        var sinT = Math.sin(theta);

        var plotRight = w * 0.60;
        var cx = 12 + (plotRight - 12) * 0.52;
        var cy = h * 0.53;
        var r = Math.min((plotRight - 28) * 0.36, h * 0.33);

        // Clip plot viewport so Taylor excursions stay strictly inside [10..plotRight, 10..h-10]
        ctx.save();
        ctx.beginPath();
        ctx.rect(10, 10, plotRight - 10, h - 20);
        ctx.clip();

        // Axes
        ctx.strokeStyle = PALETTE.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(12, cy);
        ctx.lineTo(plotRight - 4, cy);
        ctx.moveTo(cx, 12);
        ctx.lineTo(cx, h - 12);
        ctx.stroke();

        // Unit circle
        ctx.strokeStyle = "rgba(248, 250, 252, 0.32)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        // Swept angle sector
        ctx.fillStyle = "rgba(251, 191, 36, 0.14)";
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r * 0.36, 0, -theta, true);
        ctx.closePath();
        ctx.fill();

        // Partial Taylor series spiral: sum_{m=0}^{16} (i*theta)^m / m!
        var sumRe = 1;
        var sumIm = 0;
        var termRe = 1;
        var termIm = 0;
        var taylorPts = [{ x: cx + r, y: cy }];
        for (var m = 1; m <= 16; m++) {
          // multiply term by (i * theta) / m
          var nextRe = (-termIm * theta) / m;
          var nextIm = (termRe * theta) / m;
          termRe = nextRe;
          termIm = nextIm;
          sumRe += termRe;
          sumIm += termIm;
          taylorPts.push({ x: cx + sumRe * r, y: cy - sumIm * r });
        }

        if (deg > 0) {
          ctx.strokeStyle = "rgba(236, 72, 153, 0.72)";
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          for (var ti = 0; ti < taylorPts.length; ti++) {
            if (ti === 0) ctx.moveTo(taylorPts[ti].x, taylorPts[ti].y);
            else ctx.lineTo(taylorPts[ti].x, taylorPts[ti].y);
          }
          ctx.stroke();

          ctx.fillStyle = PALETTE.pink;
          for (var td = 0; td < Math.min(10, taylorPts.length); td++) {
            ctx.beginPath();
            ctx.arc(taylorPts[td].x, taylorPts[td].y, 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        var px = cx + cosT * r;
        var py = cy - sinT * r;

        // cos theta horizontal projection
        ctx.strokeStyle = PALETTE.cyan;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(px, cy);
        ctx.stroke();

        // i sin theta vertical projection
        ctx.strokeStyle = PALETTE.emerald;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(px, cy);
        ctx.lineTo(px, py);
        ctx.stroke();

        // Radius vector e^(i theta)
        drawArrow(ctx, cx, cy, px, py, PALETTE.gold, 2.2, 7);

        ctx.fillStyle = PALETTE.gold;
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();

        // Axis labels
        ctx.font = "600 10.5px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.slate;
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillText("1", cx + r + 3, cy + 3);
        ctx.textAlign = "right";
        ctx.fillText("-1", cx - r - 3, cy + 3);
        ctx.textAlign = "left";
        ctx.textBaseline = "bottom";
        ctx.fillText("i", cx + 4, cy - r - 2);
        ctx.restore();

        // Right readout card
        var rx = w * 0.62;
        var rw = w - 12 - rx;
        ctx.save();
        roundRectPath(ctx, rx, 16, rw, h - 32, 8);
        ctx.fillStyle = PALETTE.panelBg;
        ctx.fill();
        ctx.strokeStyle = deg === 180 ? PALETTE.gold : PALETTE.panelStroke;
        ctx.lineWidth = deg === 180 ? 1.5 : 1;
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = "700 11.5px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.gold;
        ctx.fillText("e^(iθ)  (θ = " + Math.round(deg) + "°)", rx + 9, 36, rw - 16);

        ctx.font = "600 11px ui-monospace, SFMono-Regular, Consolas, monospace";
        ctx.fillStyle = PALETTE.cyan;
        ctx.fillText("cos θ = " + (cosT >= 0 ? "+" : "") + cosT.toFixed(3), rx + 9, 64, rw - 16);

        ctx.fillStyle = PALETTE.emerald;
        ctx.fillText("sin θ = " + (sinT >= 0 ? "+" : "") + sinT.toFixed(3), rx + 9, 88, rw - 16);

        ctx.fillStyle = PALETTE.pink;
        ctx.font = "500 10.5px system-ui, sans-serif";
        ctx.fillText(lang === "ja" ? "ピンク: テイラー級数軌道" : "Pink: Taylor series sum", rx + 9, 118, rw - 16);

        if (deg === 180) {
          roundRectPath(ctx, rx + 7, 138, rw - 14, 26, 5);
          ctx.fillStyle = "rgba(251, 191, 36, 0.20)";
          ctx.fill();
          ctx.font = "700 11.5px system-ui, sans-serif";
          ctx.fillStyle = PALETTE.gold;
          ctx.textAlign = "center";
          ctx.fillText("e^(iπ) + 1 = 0", rx + rw * 0.5, 151, rw - 18);
        } else {
          ctx.fillStyle = PALETTE.white;
          ctx.font = "600 11px system-ui, sans-serif";
          ctx.fillText("cos²θ + sin²θ = 1", rx + 9, 150, rw - 16);
        }
        ctx.restore();
      }
    },

    // =========================================================================
    // 11. GOLDEN RECTANGLES & PHYLLOTAXIS SPIRAL
    // =========================================================================
    viz_fibonacci_spiral: {
      targets: ["num_fibonacci"],
      title: "Golden Angle Phyllotaxis & Golden Spiral",
      title_ja: "黄金角の葉序パターンと黄金螺旋",
      animated: false,
      controls: [
        { key: "count", label: "Seed Count N", label_ja: "種の個数 N", min: 20, max: 180, step: 5, value: 120 },
        { key: "angle", label: "Divergence Angle (°)", label_ja: "発散角 (度)", min: 135.0, max: 140.0, step: 0.1, value: 137.5 }
      ],
      caption: function (params, lang) {
        var ang = Number(params.angle !== undefined ? params.angle : 137.5).toFixed(1);
        var isGolden = Math.abs(Number(ang) - 137.5) <= 0.15;
        if (isGolden) {
          return lang === "ja"
            ? "黄金角 137.5°（360°/φ²）のとき、種は隙間なく最密に並び、8本や13本といったフィボナッチ数の渦が自然に現れます。"
            : "At the golden angle 137.5° (360°/φ²), seeds pack uniformly with no wasted gaps, revealing 8- and 13-arm Fibonacci spirals.";
        }
        return lang === "ja"
          ? "角度を " + ang + "° にずらすと、種が放射状のスポークに偏って隙間が生じ、黄金角 137.5° の最適性が分かります。"
          : "Shifting the angle to " + ang + "° causes seeds to clump into radial spokes, showing why nature selects 137.5°.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var count = clamp(Math.round(Number(params.count) || 120), 20, 180);
        var angleDeg = clamp(Number(params.angle !== undefined ? params.angle : 137.5), 135.0, 140.0);
        var angleRad = (angleDeg * Math.PI) / 180;
        var isGolden = Math.abs(angleDeg - 137.5) < 0.22;

        // Left: Sunflower Phyllotaxis disc
        var cx = w * 0.31;
        var cy = h * 0.52;
        var maxR = Math.min(w * 0.27, h * 0.41);

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, maxR + 5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(15, 23, 42, 0.55)";
        ctx.fill();
        ctx.strokeStyle = isGolden ? "rgba(251, 191, 36, 0.45)" : "rgba(148, 163, 184, 0.2)";
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Highlight one 13-parastichy family arm and one 8-parastichy arm
        if (count >= 35) {
          ctx.strokeStyle = "rgba(251, 191, 36, 0.45)";
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          var started13 = false;
          for (var k13 = 1; k13 <= count; k13 += 13) {
            var r13 = maxR * Math.sqrt(k13 / count);
            var t13 = k13 * angleRad;
            var x13 = cx + r13 * Math.cos(t13);
            var y13 = cy + r13 * Math.sin(t13);
            if (!started13) {
              ctx.moveTo(x13, y13);
              started13 = true;
            } else {
              ctx.lineTo(x13, y13);
            }
          }
          ctx.stroke();

          ctx.strokeStyle = "rgba(56, 189, 248, 0.40)";
          ctx.beginPath();
          var started8 = false;
          for (var k8 = 2; k8 <= count; k8 += 8) {
            var r8 = maxR * Math.sqrt(k8 / count);
            var t8 = k8 * angleRad;
            var x8 = cx + r8 * Math.cos(t8);
            var y8 = cy + r8 * Math.sin(t8);
            if (!started8) {
              ctx.moveTo(x8, y8);
              started8 = true;
            } else {
              ctx.lineTo(x8, y8);
            }
          }
          ctx.stroke();
        }

        var baseSeedR = clamp(maxR / Math.sqrt(count) * 0.42, 1.6, 3.6);
        for (var k = 1; k <= count; k++) {
          var rad = maxR * Math.sqrt(k / count);
          var th = k * angleRad;
          var sx = cx + rad * Math.cos(th);
          var sy = cy + rad * Math.sin(th);
          var sr = baseSeedR * (0.72 + 0.42 * (k / count));

          var col = (k - 1) % 13 === 0
            ? PALETTE.gold
            : (k - 2) % 8 === 0
              ? PALETTE.cyan
              : k % 2 === 0
                ? PALETTE.emerald
                : PALETTE.violet;

          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Right panel: Mini 13x8 Golden Rectangle + Spiral + Readout
        var px = w * 0.61;
        var pw = w - 12 - px;

        ctx.save();
        roundRectPath(ctx, px, 14, pw, h - 28, 8);
        ctx.fillStyle = PALETTE.panelBg;
        ctx.fill();
        ctx.strokeStyle = PALETTE.panelStroke;
        ctx.stroke();

        // Draw 13x8 Fibonacci rectangle tiling at top of right card
        var grScale = Math.min((pw - 20) / 13, 66 / 8);
        var grW = 13 * grScale;
        var grH = 8 * grScale;
        var gx0 = px + (pw - grW) * 0.5;
        var gy0 = 24;

        // Squares: 8x8 left, 5x5 top-right, 3x3 bottom-right, 2x2 bottom-mid, 1x1, 1x1
        var fibRects = [
          { x: 0, y: 0, s: 8, c: PALETTE.cyan, ax: 8, ay: 8, a0: Math.PI, a1: Math.PI * 1.5 },
          { x: 8, y: 0, s: 5, c: PALETTE.gold, ax: 8, ay: 5, a0: Math.PI * 1.5, a1: Math.PI * 2 },
          { x: 10, y: 5, s: 3, c: PALETTE.emerald, ax: 10, ay: 5, a0: 0, a1: Math.PI * 0.5 },
          { x: 8, y: 6, s: 2, c: PALETTE.pink, ax: 10, ay: 6, a0: Math.PI * 0.5, a1: Math.PI },
          { x: 8, y: 5, s: 1, c: PALETTE.violet, ax: 9, ay: 6, a0: Math.PI, a1: Math.PI * 1.5 },
          { x: 9, y: 5, s: 1, c: PALETTE.orange, ax: 9, ay: 6, a0: Math.PI * 1.5, a1: Math.PI * 2 }
        ];

        for (var fi = 0; fi < fibRects.length; fi++) {
          var fr = fibRects[fi];
          ctx.fillStyle = fr.c;
          ctx.globalAlpha = 0.16;
          ctx.fillRect(gx0 + fr.x * grScale, gy0 + fr.y * grScale, fr.s * grScale, fr.s * grScale);
          ctx.globalAlpha = 0.65;
          ctx.strokeStyle = fr.c;
          ctx.lineWidth = 1;
          ctx.strokeRect(gx0 + fr.x * grScale, gy0 + fr.y * grScale, fr.s * grScale, fr.s * grScale);
        }

        // Quarter-circle golden spiral
        ctx.globalAlpha = 1;
        ctx.strokeStyle = PALETTE.gold;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (var ai = 0; ai < fibRects.length; ai++) {
          var fa = fibRects[ai];
          ctx.arc(gx0 + fa.ax * grScale, gy0 + fa.ay * grScale, fa.s * grScale, fa.a0, fa.a1);
        }
        ctx.stroke();

        var textTop = gy0 + grH + 16;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = "700 11px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.gold;
        ctx.fillText("φ = (1+√5)/2 ≈ 1.618", px + 9, textTop, pw - 16);

        ctx.font = "600 11px system-ui, sans-serif";
        ctx.fillStyle = isGolden ? PALETTE.emerald : PALETTE.orange;
        ctx.fillText(
          (lang === "ja" ? "角度: " : "Angle: ") + angleDeg.toFixed(1) + "°",
          px + 9,
          textTop + 21,
          pw - 16
        );

        ctx.font = "500 10.5px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.slate;
        ctx.fillText(
          isGolden
            ? (lang === "ja" ? "黄金角 360°/φ² (最密)" : "Golden 360°/φ² (Optimal)")
            : (lang === "ja" ? "137.5° でスポーク解消" : "Set 137.5° for uniform pack"),
          px + 9,
          textTop + 41,
          pw - 16
        );
        ctx.restore();
      }
    },

    // =========================================================================
    // 12. MODULAR MULTIPLICATION CLOCK & STAR ORBITS
    // =========================================================================
    viz_modular_clock: {
      targets: ["num_modular", "num_crt", "fermat_rsa"],
      title: "Modular Multiplication Clock & Power Orbits",
      title_ja: "剰余乗算クロックとべき乗軌道",
      animated: false,
      controls: [
        { key: "m", label: "Modulus m", label_ja: "法 m", min: 5, max: 23, step: 1, value: 17 },
        { key: "a", label: "Multiplier a", label_ja: "乗数 a", min: 2, max: 16, step: 1, value: 3 }
      ],
      caption: function (params, lang) {
        var m = clamp(Math.round(Number(params.m) || 17), 5, 23);
        var a = clamp(Math.round(Number(params.a) || 3), 2, 16);
        var g = gcd(a, m);
        return lang === "ja"
          ? "円周上の 0〜" + (m - 1) + " に対し x ↦ " + a + "x mod " + m + " の弦（水色）と 1 からのべき乗軌道 " + a + "ᵏ mod " + m + "（金色）を描きます（gcd=" + g + "）。"
          : "Draws chords x ↦ " + a + "x mod " + m + " (cyan) and highlights the multiplicative power orbit " + a + "ᵏ mod " + m + " in gold (gcd=" + g + ").";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var m = clamp(Math.round(Number(params.m) || 17), 5, 23);
        var aRaw = clamp(Math.round(Number(params.a) || 3), 2, 16);
        var a = aRaw % m;

        var cx = w * 0.31;
        var cy = h * 0.52;
        var r = Math.min(w * 0.195, h * 0.34);

        function nodePos(v) {
          var ang = -Math.PI * 0.5 + (Math.PI * 2 * v) / m;
          return {
            x: cx + r * Math.cos(ang),
            y: cy + r * Math.sin(ang),
            lx: cx + (r + 12) * Math.cos(ang),
            ly: cy + (r + 12) * Math.sin(ang)
          };
        }

        // Clock ring
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
        ctx.lineWidth = 1.3;
        ctx.stroke();

        // All multiplication chords x -> (a * x) mod m
        ctx.strokeStyle = "rgba(56, 189, 248, 0.32)";
        ctx.lineWidth = 1.1;
        for (var x = 1; x < m; x++) {
          var yVal = (aRaw * x) % m;
          if (yVal === x) continue;
          var p1 = nodePos(x);
          var p2 = nodePos(yVal);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }

        // Power orbit 1 -> a -> a^2 -> ... mod m
        var orbit = [1];
        var seen = { 1: true };
        var curr = 1;
        for (var step = 0; step < m + 2; step++) {
          var next = (curr * aRaw) % m;
          var pa = nodePos(curr);
          var pb = nodePos(next);
          if (next !== curr) {
            drawArrow(ctx, pa.x, pa.y, pb.x, pb.y, PALETTE.gold, 1.8, 6);
          }
          curr = next;
          if (seen[curr]) break;
          seen[curr] = true;
          orbit.push(curr);
        }

        // Clock vertices and residue labels
        for (var v = 0; v < m; v++) {
          var np = nodePos(v);
          var inOrb = seen[v] === true;
          ctx.fillStyle = v === 1 ? PALETTE.emerald : inOrb ? PALETTE.gold : PALETTE.cyan;
          ctx.beginPath();
          ctx.arc(np.x, np.y, v === 1 ? 3.8 : inOrb ? 3 : 2.3, 0, Math.PI * 2);
          ctx.fill();

          if (m <= 18 || v % 2 === 0 || v === 1) {
            ctx.font = (inOrb ? "700 " : "500 ") + "9.5px system-ui, sans-serif";
            ctx.fillStyle = inOrb ? PALETTE.white : PALETTE.slate;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(String(v), np.lx, np.ly);
          }
        }
        ctx.restore();

        // Right info panel
        var px = w * 0.60;
        var pw = w - 12 - px;
        var g = gcd(aRaw, m);
        var mPrime = isPrime(m);
        var isPrimitive = mPrime && orbit.length === m - 1;

        ctx.save();
        roundRectPath(ctx, px, 16, pw, h - 32, 8);
        ctx.fillStyle = PALETTE.panelBg;
        ctx.fill();
        ctx.strokeStyle = PALETTE.panelStroke;
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = "700 11.5px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.cyan;
        ctx.fillText("x ↦ " + aRaw + "x (mod " + m + ")", px + 9, 36, pw - 16);

        ctx.font = "600 11px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.gold;
        ctx.fillText(
          (lang === "ja" ? "べき乗周期: " : "Orbit size: ") + orbit.length,
          px + 9,
          62,
          pw - 16
        );

        var orbStr = orbit.slice(0, 6).join("→") + (orbit.length > 6 ? "→…" : "→1");
        ctx.font = "500 10.5px ui-monospace, SFMono-Regular, Consolas, monospace";
        ctx.fillStyle = PALETTE.white;
        ctx.fillText(orbStr, px + 9, 86, pw - 16);

        ctx.font = "600 11px system-ui, sans-serif";
        ctx.fillStyle = g === 1 ? PALETTE.emerald : PALETTE.pink;
        ctx.fillText("gcd(" + aRaw + ", " + m + ") = " + g, px + 9, 114, pw - 16);

        ctx.font = "500 10.5px system-ui, sans-serif";
        ctx.fillStyle = isPrimitive ? PALETTE.gold : PALETTE.slate;
        var note = isPrimitive
          ? (lang === "ja" ? "★ 原始根 (全非ゼロ巡回)" : "★ Primitive root mod " + m)
          : (mPrime && a !== 0)
            ? (lang === "ja" ? "フェルマー: a^" + (m - 1) + " ≡ 1" : "Fermat: a^" + (m - 1) + " ≡ 1")
            : (g > 1
              ? (lang === "ja" ? "互いに素でない (潰れる)" : "Not coprime (collapses)")
              : (lang === "ja" ? "既約剰余群の部分軌道" : "Subgroup orbit in (ℤ/mℤ)×"));
        ctx.fillText(note, px + 9, 144, pw - 16);
        ctx.restore();
      }
    },

    // =========================================================================
    // 13. EUCLIDEAN SQUARE TILING & CONTINUED FRACTIONS
    // =========================================================================
    viz_continued_fraction: {
      targets: ["num_continued_frac", "num_gcd_lcm", "num_divisor", "num_irrationals"],
      title: "Euclidean Square Tiling & Continued Fractions",
      title_ja: "ユークリッドの正方形分割と連分数",
      animated: false,
      controls: [
        { key: "a", label: "Width a", label_ja: "横の長さ a", min: 5, max: 34, step: 1, value: 21 },
        { key: "b", label: "Height b", label_ja: "縦の長さ b", min: 3, max: 21, step: 1, value: 13 }
      ],
      caption: function (params, lang) {
        var a = clamp(Math.round(Number(params.a) || 21), 5, 34);
        var b = clamp(Math.round(Number(params.b) || 13), 3, 21);
        var g = gcd(a, b);
        return lang === "ja"
          ? a + "×" + b + " の長方形から最大の正方形を次々に切り出すと、各段階の個数が連分数展開になり、最小の正方形の辺が最大公約数 gcd=" + g + " になります。"
          : "Recursively carving maximal squares from an " + a + "×" + b + " rectangle reveals the continued fraction quotients, ending with square side gcd(" + a + "," + b + ") = " + g + ".";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var a = clamp(Math.round(Number(params.a) || 21), 5, 34);
        var b = clamp(Math.round(Number(params.b) || 13), 3, 21);
        var g = gcd(a, b);

        // Compute exact continued fraction [q0; q1, q2, ...] of a / b
        var cf = [];
        var ca = a;
        var cb = b;
        while (cb > 0) {
          var q = Math.floor(ca / cb);
          cf.push(q);
          var rem = ca % cb;
          ca = cb;
          cb = rem;
        }
        var cfText = cf.length === 1 ? "[" + cf[0] + "]" : "[" + cf[0] + "; " + cf.slice(1).join(", ") + "]";

        // Top formula readout
        ctx.save();
        ctx.font = "700 11.5px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = PALETTE.gold;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(a + "/" + b + " = " + cfText, 14, 18, w * 0.63);

        ctx.fillStyle = PALETTE.emerald;
        ctx.textAlign = "right";
        ctx.fillText("gcd(" + a + ", " + b + ") = " + g, w - 14, 18, w * 0.34);
        ctx.restore();

        // Scale a x b rectangle inside [14, 32, w - 28, h - 46]
        var availW = w - 28;
        var availH = h - 46;
        var sc = Math.min(availW / a, availH / b);
        var rw = a * sc;
        var rh = b * sc;
        var rx0 = (w - rw) * 0.5;
        var ry0 = 32 + (availH - rh) * 0.5;

        var curX = rx0;
        var curY = ry0;
        var remA = a;
        var remB = b;
        var stepIdx = 0;

        while (remA > 0 && remB > 0 && stepIdx < 30) {
          var col = CLASS_COLORS[stepIdx % CLASS_COLORS.length];
          if (remA >= remB) {
            var countH = Math.floor(remA / remB);
            var sideH = remB * sc;
            for (var i = 0; i < countH; i++) {
              var sx = curX + i * sideH;
              ctx.save();
              ctx.fillStyle = col;
              ctx.globalAlpha = 0.24;
              ctx.fillRect(sx, curY, sideH, sideH);
              ctx.globalAlpha = 0.9;
              ctx.strokeStyle = col;
              ctx.lineWidth = 1.3;
              ctx.strokeRect(sx + 0.5, curY + 0.5, Math.max(1, sideH - 1), Math.max(1, sideH - 1));

              // Quarter arc inside square
              ctx.globalAlpha = 0.45;
              ctx.beginPath();
              ctx.arc(sx + sideH, curY + sideH, sideH, Math.PI, Math.PI * 1.5);
              ctx.stroke();

              if (sideH >= 19) {
                ctx.globalAlpha = 1;
                ctx.font = "700 10.5px system-ui, sans-serif";
                ctx.fillStyle = PALETTE.white;
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(String(remB), sx + sideH * 0.5, curY + sideH * 0.5, sideH - 4);
              }
              ctx.restore();
            }
            curX += countH * sideH;
            remA = remA % remB;
          } else {
            var countV = Math.floor(remB / remA);
            var sideV = remA * sc;
            for (var j = 0; j < countV; j++) {
              var sy = curY + j * sideV;
              ctx.save();
              ctx.fillStyle = col;
              ctx.globalAlpha = 0.24;
              ctx.fillRect(curX, sy, sideV, sideV);
              ctx.globalAlpha = 0.9;
              ctx.strokeStyle = col;
              ctx.lineWidth = 1.3;
              ctx.strokeRect(curX + 0.5, sy + 0.5, Math.max(1, sideV - 1), Math.max(1, sideV - 1));

              ctx.globalAlpha = 0.45;
              ctx.beginPath();
              ctx.arc(curX, sy + sideV, sideV, Math.PI * 1.5, Math.PI * 2);
              ctx.stroke();

              if (sideV >= 19) {
                ctx.globalAlpha = 1;
                ctx.font = "700 10.5px system-ui, sans-serif";
                ctx.fillStyle = PALETTE.white;
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(String(remA), curX + sideV * 0.5, sy + sideV * 0.5, sideV - 4);
              }
              ctx.restore();
            }
            curY += countV * sideV;
            remB = remB % remA;
          }
          stepIdx++;
        }

        // Crisp outer frame
        ctx.save();
        ctx.strokeStyle = "rgba(248, 250, 252, 0.75)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(rx0, ry0, rw, rh);
        ctx.restore();
      }
    },

    // =========================================================================
    // 14. DIHEDRAL SYMMETRY GROUP Dn OF A REGULAR POLYGON
    // =========================================================================
    viz_dihedral_symmetry: {
      targets: ["str_groups", "str_symmetry", "structure"],
      title: "Dihedral Symmetry Group Dₙ of a Regular Polygon",
      title_ja: "正多角形の二面体群 Dₙ（回転と鏡映）",
      animated: false,
      controls: [
        { key: "n", label: "Polygon Sides n", label_ja: "正 n 角形", min: 3, max: 8, step: 1, value: 5 },
        { key: "rot", label: "Rotation Step k", label_ja: "回転ステップ k", min: 0, max: 7, step: 1, value: 1 },
        { key: "reflect", label: "Reflection s (0/1)", label_ja: "鏡映反転 s (0/1)", min: 0, max: 1, step: 1, value: 0 }
      ],
      caption: function (params, lang) {
        var n = clamp(Math.round(Number(params.n) || 5), 3, 8);
        var k = ((Math.round(Number(params.rot) || 0) % n) + n) % n;
        var s = Math.round(Number(params.reflect) || 0) ? 1 : 0;
        return lang === "ja"
          ? "正 " + n + " 角形を保つ対称変換は回転 " + n + " 通りと鏡映 " + n + " 通りの計 " + (2 * n) + " 個（二面体群 D" + n + "）あり、現在は " + (s ? "鏡映変換 r^" + k + "s" : "回転変換 r^" + k) + " を表示しています。"
          : "The dihedral group D" + n + " has 2n = " + (2 * n) + " symmetries (" + n + " rotations, " + n + " reflections); currently applying " + (s ? "reflection r^" + k + "s" : "rotation r^" + k) + ".";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var n = clamp(Math.round(Number(params.n) || 5), 3, 8);
        var rotRaw = clamp(Math.round(Number(params.rot) !== undefined ? Number(params.rot) : 1), 0, 7);
        var k = rotRaw % n;
        var refl = Math.round(Number(params.reflect) || 0) ? 1 : 0;

        var cx = w * 0.30;
        var cy = h * 0.53;
        var r = Math.min(w * 0.21, h * 0.34);

        function slotPos(slotIdx, radScale) {
          var ang = -Math.PI * 0.5 + (Math.PI * 2 * slotIdx) / n;
          var rr = r * (radScale || 1);
          return { x: cx + rr * Math.cos(ang), y: cy + rr * Math.sin(ang) };
        }

        // All n symmetry axes (faint dashed), plus active reflection axis highlighted in pink
        ctx.save();
        for (var ax = 0; ax < n; ax++) {
          var axisAng = -Math.PI * 0.5 + (Math.PI * ax) / n;
          var isActiveAxis = refl === 1 && ax === k;
          ctx.strokeStyle = isActiveAxis ? PALETTE.pink : "rgba(148, 163, 184, 0.20)";
          ctx.lineWidth = isActiveAxis ? 2 : 1;
          ctx.setLineDash(isActiveAxis ? [5, 3] : [2, 3]);
          ctx.beginPath();
          ctx.moveTo(cx - (r + 16) * Math.cos(axisAng), cy - (r + 16) * Math.sin(axisAng));
          ctx.lineTo(cx + (r + 16) * Math.cos(axisAng), cy + (r + 16) * Math.sin(axisAng));
          ctx.stroke();
        }
        ctx.restore();

        // Group action r^k * s^refl: vertex j (0..n-1) lands at slot (((refl ? -j : j) + k) mod n)
        function vertexToSlot(j) {
          var base = refl ? -j : j;
          return ((base + k) % n + n) % n;
        }

        // Polygon body
        ctx.save();
        ctx.beginPath();
        for (var sIdx = 0; sIdx < n; sIdx++) {
          var sp = slotPos(sIdx, 1);
          if (sIdx === 0) ctx.moveTo(sp.x, sp.y);
          else ctx.lineTo(sp.x, sp.y);
        }
        ctx.closePath();
        ctx.fillStyle = refl ? "rgba(236, 72, 153, 0.14)" : "rgba(56, 189, 248, 0.15)";
        ctx.fill();
        ctx.strokeStyle = refl ? PALETTE.pink : PALETTE.cyan;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Highlight directed edge 1 -> 2 inside polygon so orientation flip is unmistakable
        var pV0 = slotPos(vertexToSlot(0), 0.78);
        var pV1 = slotPos(vertexToSlot(1), 0.78);
        drawArrow(ctx, pV0.x, pV0.y, pV1.x, pV1.y, PALETTE.gold, 1.8, 6);

        // Numbered colored vertices 1..n
        var slotToVertex = new Array(n);
        for (var v = 0; v < n; v++) {
          var sl = vertexToSlot(v);
          slotToVertex[sl] = v + 1;
          var vp = slotPos(sl, 1);
          var vCol = CLASS_COLORS[v % CLASS_COLORS.length];

          ctx.beginPath();
          ctx.arc(vp.x, vp.y, 9.5, 0, Math.PI * 2);
          ctx.fillStyle = "#0b132b";
          ctx.fill();
          ctx.strokeStyle = vCol;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.font = "700 10.5px system-ui, sans-serif";
          ctx.fillStyle = vCol;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(v + 1), vp.x, vp.y + 0.5);
        }
        ctx.restore();

        // Right panel: Element & Permutation readout
        var px = w * 0.56;
        var pw = w - 12 - px;

        ctx.save();
        roundRectPath(ctx, px, 16, pw, h - 32, 8);
        ctx.fillStyle = PALETTE.panelBg;
        ctx.fill();
        ctx.strokeStyle = PALETTE.panelStroke;
        ctx.stroke();

        var elemSym = refl
          ? (k === 0 ? "s" : "r^" + k + "·s")
          : (k === 0 ? "e (r⁰)" : "r^" + k);

        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = "700 12px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.white;
        ctx.fillText("D" + n + "  (|D" + n + "| = " + (2 * n) + ")", px + 10, 36, pw - 18);

        ctx.font = "700 11.5px system-ui, sans-serif";
        ctx.fillStyle = refl ? PALETTE.pink : PALETTE.cyan;
        ctx.fillText(
          (lang === "ja" ? "変換: " : "Element: ") + elemSym,
          px + 10,
          62,
          pw - 18
        );

        ctx.font = "500 10.5px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.slate;
        ctx.fillText(
          refl
            ? (lang === "ja" ? "鏡映（向きが反転）" : "Reflection (flips orientation)")
            : (lang === "ja" ? "回転 " + Math.round((360 * k) / n) + "°（向き保存）" : "Rotation " + Math.round((360 * k) / n) + "° (preserves)"),
          px + 10,
          84,
          pw - 18
        );

        // Two-line permutation matrix (1 2 ... n -> image slot+1)
        var cellW = (pw - 18) / n;
        var pyTop = 116;
        roundRectPath(ctx, px + 8, pyTop - 10, pw - 16, 46, 5);
        ctx.fillStyle = "rgba(5, 9, 24, 0.65)";
        ctx.fill();

        ctx.font = "700 10.5px ui-monospace, SFMono-Regular, Consolas, monospace";
        ctx.textAlign = "center";
        for (var idx = 0; idx < n; idx++) {
          var cxCell = px + 9 + (idx + 0.5) * cellW;
          ctx.fillStyle = PALETTE.slate;
          ctx.fillText(String(idx + 1), cxCell, pyTop + 2, cellW - 1);
          var destSlot = vertexToSlot(idx) + 1;
          ctx.fillStyle = CLASS_COLORS[idx % CLASS_COLORS.length];
          ctx.fillText(String(destSlot), cxCell, pyTop + 24, cellW - 1);
        }
        ctx.restore();
      }
    },

    // =========================================================================
    // 15. 2D LINEAR TRANSFORMATION, DETERMINANT AREA & EIGENVECTORS
    // =========================================================================
    viz_linear_eigen: {
      targets: ["str_linear", "str_linear_maps", "str_determinants", "str_vec_spaces", "str_vector_space", "spectral_svd"],
      title: "2D Linear Map, Determinant Area & Eigenvectors",
      title_ja: "2次元線形変換・行列式の面積・固有ベクトル",
      animated: false,
      controls: [
        { key: "shear", label: "Shear s", label_ja: "せん断成分 s", min: -1.5, max: 1.5, step: 0.1, value: 0.7 },
        { key: "scaleY", label: "Vertical Scale d", label_ja: "縦スケール d", min: -1.5, max: 2.0, step: 0.1, value: 1.2 }
      ],
      caption: function (params, lang) {
        var s = Number(params.shear !== undefined ? params.shear : 0.7);
        var d = Number(params.scaleY !== undefined ? params.scaleY : 1.2);
        var det = (d - 0.25 * s * s).toFixed(2);
        return lang === "ja"
          ? "単位正方形が平行四辺形に変形され、その符号付き面積が行列式 det(A) = " + det + " になります。金色・紫色の直線は向きが変わらない固有ベクトルの方向です。"
          : "The unit square morphs into a parallelogram of signed area det(A) = " + det + ", while gold and violet lines mark invariant eigenvector directions.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var s = clamp(Number(params.shear !== undefined ? params.shear : 0.7), -1.5, 1.5);
        var d = clamp(Number(params.scaleY !== undefined ? params.scaleY : 1.2), -1.5, 2.0);

        // Matrix A = [[a11, a12], [a21, a22]] with always-real eigenvalues
        var a11 = 1.0;
        var a12 = s;
        var a21 = 0.25 * s;
        var a22 = d;
        var det = a11 * a22 - a12 * a21;
        var tr = a11 + a22;
        var disc = Math.max(0, tr * tr - 4 * det);
        var sqrtDisc = Math.sqrt(disc);
        var lam1 = 0.5 * (tr + sqrtDisc);
        var lam2 = 0.5 * (tr - sqrtDisc);

        function eigenDir(lam) {
          if (Math.abs(a12) > 1e-4) {
            var vx = a12;
            var vy = lam - a11;
            var L = hypot2(vx, vy) || 1;
            return { x: vx / L, y: vy / L };
          }
          if (Math.abs(a21) > 1e-4) {
            var vx2 = lam - a22;
            var vy2 = a21;
            var L2 = hypot2(vx2, vy2) || 1;
            return { x: vx2 / L2, y: vy2 / L2 };
          }
          return Math.abs(lam - a11) < 1e-4 ? { x: 1, y: 0 } : { x: 0, y: 1 };
        }

        var ev1 = eigenDir(lam1);
        var ev2 = Math.abs(lam1 - lam2) < 1e-4 && Math.abs(s) < 1e-4 ? { x: 0, y: 1 } : eigenDir(lam2);

        var plotRight = w * 0.60;
        var ox = 12 + (plotRight - 12) * 0.43;
        var oy = h * 0.58;
        var u = Math.min((plotRight - 24) * 0.24, h * 0.22);

        function toCanvas(x, y) {
          return { x: ox + x * u, y: oy - y * u };
        }

        function mapA(x, y) {
          return toCanvas(a11 * x + a12 * y, a21 * x + a22 * y);
        }

        ctx.save();
        ctx.beginPath();
        ctx.rect(10, 10, plotRight - 10, h - 20);
        ctx.clip();

        // Transformed grid lines
        ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
        ctx.lineWidth = 1;
        for (var g = -3; g <= 3; g++) {
          var pA = mapA(g, -3);
          var pB = mapA(g, 3);
          ctx.beginPath();
          ctx.moveTo(pA.x, pA.y);
          ctx.lineTo(pB.x, pB.y);
          ctx.stroke();

          var pC = mapA(-3, g);
          var pD = mapA(3, g);
          ctx.beginPath();
          ctx.moveTo(pC.x, pC.y);
          ctx.lineTo(pD.x, pD.y);
          ctx.stroke();
        }

        // Axes
        ctx.strokeStyle = PALETTE.grid;
        ctx.beginPath();
        ctx.moveTo(10, oy);
        ctx.lineTo(plotRight, oy);
        ctx.moveTo(ox, 10);
        ctx.lineTo(ox, h - 10);
        ctx.stroke();

        // Invariant eigenvector lines
        function drawEigenLine(dir, col) {
          var p1 = toCanvas(-dir.x * 5, -dir.y * 5);
          var p2 = toCanvas(dir.x * 5, dir.y * 5);
          ctx.save();
          ctx.strokeStyle = col;
          ctx.globalAlpha = 0.65;
          ctx.lineWidth = 1.4;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
          ctx.restore();
        }

        drawEigenLine(ev1, PALETTE.gold);
        drawEigenLine(ev2, PALETTE.violet);

        // Reference ghost unit square
        var u00 = toCanvas(0, 0);
        var u10 = toCanvas(1, 0);
        var u11 = toCanvas(1, 1);
        var u01 = toCanvas(0, 1);
        ctx.save();
        ctx.strokeStyle = "rgba(248, 250, 252, 0.35)";
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(u00.x, u00.y);
        ctx.lineTo(u10.x, u10.y);
        ctx.lineTo(u11.x, u11.y);
        ctx.lineTo(u01.x, u01.y);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();

        // Transformed unit parallelogram
        var q00 = mapA(0, 0);
        var q10 = mapA(1, 0);
        var q11 = mapA(1, 1);
        var q01 = mapA(0, 1);

        var posArea = det >= 0;
        ctx.beginPath();
        ctx.moveTo(q00.x, q00.y);
        ctx.lineTo(q10.x, q10.y);
        ctx.lineTo(q11.x, q11.y);
        ctx.lineTo(q01.x, q01.y);
        ctx.closePath();
        ctx.fillStyle = posArea ? "rgba(16, 185, 129, 0.26)" : "rgba(236, 72, 153, 0.28)";
        ctx.fill();
        ctx.strokeStyle = posArea ? PALETTE.emerald : PALETTE.pink;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Transformed basis vectors Ae1, Ae2
        drawArrow(ctx, q00.x, q00.y, q10.x, q10.y, PALETTE.cyan, 2.2, 6);
        drawArrow(ctx, q00.x, q00.y, q01.x, q01.y, PALETTE.emerald, 2.2, 6);

        ctx.restore();

        // Right readout card
        var rx = w * 0.62;
        var rw = w - 12 - rx;
        ctx.save();
        roundRectPath(ctx, rx, 14, rw, h - 28, 8);
        ctx.fillStyle = PALETTE.panelBg;
        ctx.fill();
        ctx.strokeStyle = PALETTE.panelStroke;
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = "700 11px ui-monospace, SFMono-Regular, Consolas, monospace";
        ctx.fillStyle = PALETTE.white;
        ctx.fillText("A = [" + a11.toFixed(1) + "  " + (a12 >= 0 ? " " : "") + a12.toFixed(1) + "]", rx + 8, 34, rw - 14);
        ctx.fillText("    [" + (a21 >= 0 ? " " : "") + a21.toFixed(2) + " " + (a22 >= 0 ? " " : "") + a22.toFixed(1) + "]", rx + 8, 52, rw - 14);

        ctx.font = "700 11.5px system-ui, sans-serif";
        ctx.fillStyle = Math.abs(det) < 0.03 ? PALETTE.orange : (posArea ? PALETTE.emerald : PALETTE.pink);
        ctx.fillText("det(A) = " + det.toFixed(2), rx + 8, 82, rw - 14);

        ctx.font = "500 10px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.slate;
        ctx.fillText(
          Math.abs(det) < 0.03
            ? (lang === "ja" ? "面積 0 (直線に潰れる)" : "Zero area (singular)")
            : posArea
              ? (lang === "ja" ? "正の面積 (向き保存)" : "Positive area (oriented)")
              : (lang === "ja" ? "負の面積 (裏返し)" : "Negative (flipped)"),
          rx + 8,
          100,
          rw - 14
        );

        ctx.font = "600 11px ui-monospace, SFMono-Regular, Consolas, monospace";
        ctx.fillStyle = PALETTE.gold;
        ctx.fillText("λ₁ = " + lam1.toFixed(2), rx + 8, 130, rw - 14);
        ctx.fillStyle = PALETTE.violet;
        ctx.fillText("λ₂ = " + lam2.toFixed(2), rx + 8, 152, rw - 14);
        ctx.restore();
      }
    },

    // =========================================================================
    // 16. SINGULAR VALUE DECOMPOSITION A = U * SIGMA * V^T
    // =========================================================================
    viz_svd_stages: {
      targets: ["str_svd"],
      title: "Singular Value Decomposition A = U Σ Vᵀ",
      title_ja: "特異値分解 A = U Σ Vᵀ の3段階変形",
      animated: false,
      controls: [
        { key: "stage", label: "Stage (0 → 3)", label_ja: "変形段階 (0 → 3)", min: 0, max: 3, step: 0.05, value: 3.0 }
      ],
      caption: function (params, lang) {
        var st = Number(params.stage !== undefined ? params.stage : 3.0);
        var phaseJa = st < 1.0 ? "第1段階 Vᵀ: 直交ベクトルを座標軸へ回転しています。"
          : st < 2.0 ? "第2段階 Σ: 座標軸に沿って特異値 σ₁=1.75, σ₂=0.55 倍に伸縮し楕円を作ります。"
            : "第3段階 U: 楕円を最終方向へ回転させ、任意の線形変換 A = UΣVᵀ が完成します。";
        var phaseEn = st < 1.0 ? "Stage 1 (Vᵀ): Rotating orthogonal input vectors onto the coordinate axes."
          : st < 2.0 ? "Stage 2 (Σ): Scaling along the axes by singular values σ₁=1.75 and σ₂=0.55 into an ellipse."
            : "Stage 3 (U): Rotating the scaled ellipse to its final orientation, completing A = UΣVᵀ.";
        return lang === "ja" ? phaseJa : phaseEn;
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var stage = clamp(Number(params.stage !== undefined ? params.stage : 3.0), 0, 3);

        var t1 = smoothstep(clamp(stage, 0, 1));
        var t2 = smoothstep(clamp(stage - 1, 0, 1));
        var t3 = smoothstep(clamp(stage - 2, 0, 1));

        var angVt = -0.62; // V^T rotation
        var sig1 = 1.75;
        var sig2 = 0.55;
        var angU = 0.85;   // U rotation

        function applyStage(x, y, c1, c2, c3) {
          // 1. Rotate by c1 * angVt
          var a1 = c1 * angVt;
          var x1 = x * Math.cos(a1) - y * Math.sin(a1);
          var y1 = x * Math.sin(a1) + y * Math.cos(a1);
          // 2. Scale by (1 + c2*(sig - 1))
          var sx = 1 + c2 * (sig1 - 1);
          var sy = 1 + c2 * (sig2 - 1);
          var x2 = x1 * sx;
          var y2 = y1 * sy;
          // 3. Rotate by c3 * angU
          var a3 = c3 * angU;
          return {
            x: x2 * Math.cos(a3) - y2 * Math.sin(a3),
            y: x2 * Math.sin(a3) + y2 * Math.cos(a3)
          };
        }

        // Top 3-stage pipeline pills
        var pillGap = 6;
        var pillW = (w - 24 - pillGap * 2) / 3;
        var stageLabels = lang === "ja"
          ? ["1. Vᵀ (回転)", "2. Σ (軸伸縮)", "3. U (回転)"]
          : ["1. Vᵀ (Rotate)", "2. Σ (Scale)", "3. U (Rotate)"];
        var stageCols = [PALETTE.cyan, PALETTE.gold, PALETTE.emerald];

        for (var si = 0; si < 3; si++) {
          var prog = clamp(stage - si, 0, 1);
          var px0 = 12 + si * (pillW + pillGap);
          ctx.save();
          roundRectPath(ctx, px0, 11, pillW, 19, 5);
          ctx.fillStyle = "rgba(15, 23, 42, 0.8)";
          ctx.fill();
          if (prog > 0) {
            roundRectPath(ctx, px0, 11, pillW * prog, 19, 5);
            ctx.fillStyle = stageCols[si];
            ctx.globalAlpha = 0.25;
            ctx.fill();
          }
          ctx.globalAlpha = 1;
          ctx.strokeStyle = prog > 0 ? stageCols[si] : "rgba(148, 163, 184, 0.28)";
          ctx.lineWidth = prog > 0 && prog < 1 ? 1.6 : 1.1;
          roundRectPath(ctx, px0, 11, pillW, 19, 5);
          ctx.stroke();

          ctx.font = "700 10.5px system-ui, sans-serif";
          ctx.fillStyle = prog > 0 ? PALETTE.white : PALETTE.slate;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(stageLabels[si], px0 + pillW * 0.5, 20.5, pillW - 6);
          ctx.restore();
        }

        // Left/Center plot
        var cx = w * 0.33;
        var cy = h * 0.60;
        var r = Math.min(w * 0.16, (h - 46) * 0.25);

        function toScreen(pt) {
          return { x: cx + pt.x * r, y: cy - pt.y * r };
        }

        // Axes & reference unit circle
        ctx.save();
        ctx.strokeStyle = PALETTE.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(14, cy);
        ctx.lineTo(w * 0.60, cy);
        ctx.moveTo(cx, 36);
        ctx.lineTo(cx, h - 12);
        ctx.stroke();

        ctx.strokeStyle = "rgba(248, 250, 252, 0.25)";
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Final target ellipse ghost (stage = 3)
        ctx.strokeStyle = "rgba(16, 185, 129, 0.22)";
        ctx.beginPath();
        for (var gi = 0; gi <= 64; gi++) {
          var ga = (Math.PI * 2 * gi) / 64;
          var gp = toScreen(applyStage(Math.cos(ga), Math.sin(ga), 1, 1, 1));
          if (gi === 0) ctx.moveTo(gp.x, gp.y);
          else ctx.lineTo(gp.x, gp.y);
        }
        ctx.stroke();

        // Current morphed disk
        ctx.beginPath();
        for (var i = 0; i <= 64; i++) {
          var ang = (Math.PI * 2 * i) / 64;
          var pt = toScreen(applyStage(Math.cos(ang), Math.sin(ang), t1, t2, t3));
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
        ctx.fillStyle = "rgba(56, 189, 248, 0.20)";
        ctx.fill();
        ctx.strokeStyle = PALETTE.cyan;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Right singular vectors v1, v2 (initial angles -angVt and -angVt + pi/2 so V^T aligns them with x, y axes)
        var v1x = Math.cos(-angVt);
        var v1y = Math.sin(-angVt);
        var v2x = Math.cos(-angVt + Math.PI * 0.5);
        var v2y = Math.sin(-angVt + Math.PI * 0.5);

        var mv1 = toScreen(applyStage(v1x, v1y, t1, t2, t3));
        var mv2 = toScreen(applyStage(v2x, v2y, t1, t2, t3));

        drawArrow(ctx, cx, cy, mv1.x, mv1.y, PALETTE.gold, 2.2, 6);
        drawArrow(ctx, cx, cy, mv2.x, mv2.y, PALETTE.pink, 2.2, 6);
        ctx.restore();

        // Right info panel
        var rx = w * 0.62;
        var rw = w - 12 - rx;
        ctx.save();
        roundRectPath(ctx, rx, 36, rw, h - 48, 8);
        ctx.fillStyle = PALETTE.panelBg;
        ctx.fill();
        ctx.strokeStyle = PALETTE.panelStroke;
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = "700 12px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.white;
        ctx.fillText("A = U Σ Vᵀ", rx + 10, 56, rw - 16);

        var curS1 = 1 + t2 * (sig1 - 1);
        var curS2 = 1 + t2 * (sig2 - 1);

        ctx.font = "600 11px ui-monospace, SFMono-Regular, Consolas, monospace";
        ctx.fillStyle = PALETTE.gold;
        ctx.fillText("σ₁: " + curS1.toFixed(2) + " (→1.75)", rx + 10, 84, rw - 16);
        ctx.fillStyle = PALETTE.pink;
        ctx.fillText("σ₂: " + curS2.toFixed(2) + " (→0.55)", rx + 10, 108, rw - 16);

        ctx.font = "500 10.5px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.emerald;
        ctx.fillText(
          (lang === "ja" ? "面積比 σ₁σ₂ = " : "Area σ₁σ₂ = ") + (curS1 * curS2).toFixed(2),
          rx + 10,
          136,
          rw - 16
        );
        ctx.fillStyle = PALETTE.slate;
        ctx.fillText(
          lang === "ja" ? "直交軸が保たれる" : "Orthogonality preserved",
          rx + 10,
          160,
          rw - 16
        );
        ctx.restore();
      }
    },

    // =========================================================================
    // 17. ROOTS OF UNITY & GALOIS AUTOMORPHISM PERMUTATIONS
    // =========================================================================
    viz_roots_galois: {
      targets: ["str_galois", "str_field_ext", "galois_quintic", "fundamental_algebra"],
      title: "Roots of Unity & Galois Automorphisms",
      title_ja: "1のべき根とガロア自己同型写像",
      animated: false,
      controls: [
        { key: "n", label: "Root Degree n", label_ja: "1の n 乗根", min: 3, max: 13, step: 1, value: 7 },
        { key: "k", label: "Power Map ζ ↦ ζᵏ", label_ja: "べき指数 k (ζ ↦ ζᵏ)", min: 1, max: 12, step: 1, value: 2 }
      ],
      caption: function (params, lang) {
        var n = clamp(Math.round(Number(params.n) || 7), 3, 13);
        var k = clamp(Math.round(Number(params.k) || 2), 1, 12);
        var g = gcd(k, n);
        if (g === 1) {
          return lang === "ja"
            ? "gcd(" + k + ", " + n + ") = 1 のため、写像 ζ ↦ ζ^" + k + " は1の " + n + " 乗根を漏れなく入れ替える全単射となり、ガロア群 Gal(ℚ(ζₙ)/ℚ) の自己同型になります。"
            : "Because gcd(" + k + ", " + n + ") = 1, the power map ζ ↦ ζ^" + k + " permutes all " + n + "-th roots bijectively as a true Galois automorphism.";
        }
        return lang === "ja"
          ? "gcd(" + k + ", " + n + ") = " + g + " > 1 のため、複数の根が同じ点へ潰れて全単射にならず、体の自己同型にはなりません。"
          : "Because gcd(" + k + ", " + n + ") = " + g + " > 1, distinct roots collapse onto a smaller subgroup, failing to form a Galois bijection.";
      },
      draw: function (ctx, w, h, params, timeSec, lang) {
        var n = clamp(Math.round(Number(params.n) || 7), 3, 13);
        var kRaw = clamp(Math.round(Number(params.k) || 2), 1, 12);
        var k = kRaw % n;
        var g = gcd(kRaw, n);
        var isBijection = g === 1;

        var cx = w * 0.31;
        var cy = h * 0.53;
        var r = Math.min(w * 0.19, h * 0.34);

        function rootPos(j, radScale) {
          var ang = (Math.PI * 2 * j) / n;
          var rr = r * (radScale || 1);
          return { x: cx + rr * Math.cos(ang), y: cy - rr * Math.sin(ang) };
        }

        // Complex axes & unit circle
        ctx.save();
        ctx.strokeStyle = PALETTE.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(Math.max(12, cx - r - 14), cy);
        ctx.lineTo(cx + r + 14, cy);
        ctx.moveTo(cx, Math.max(12, cy - r - 14));
        ctx.lineTo(cx, Math.min(h - 12, cy + r + 14));
        ctx.stroke();

        ctx.strokeStyle = "rgba(248, 250, 252, 0.30)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        // Assign cycle colors when bijective
        var cycleColOf = new Array(n);
        var cycles = [];
        if (isBijection) {
          var visited = new Array(n);
          visited[0] = true;
          cycleColOf[0] = PALETTE.gold;
          var cIdx = 0;
          for (var s = 1; s < n; s++) {
            if (!visited[s]) {
              var cyc = [];
              var cur = s;
              var col = CLASS_COLORS[cIdx % CLASS_COLORS.length];
              while (!visited[cur]) {
                visited[cur] = true;
                cycleColOf[cur] = col;
                cyc.push(cur);
                cur = (cur * kRaw) % n;
              }
              cycles.push(cyc);
              cIdx++;
            }
          }
        }

        // Draw directed chords j -> (k * j) mod n
        var hitTarget = new Array(n);
        hitTarget[0] = true;

        for (var j = 1; j < n; j++) {
          var dest = (j * kRaw) % n;
          hitTarget[dest] = true;
          var p1 = rootPos(j, 1);
          var p2 = rootPos(dest, 1);
          var chordCol = isBijection ? (cycleColOf[j] || PALETTE.emerald) : PALETTE.orange;

          if (dest === j) {
            // Fixed root self-loop halo
            ctx.strokeStyle = PALETTE.emerald;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(p1.x, p1.y, 7.5, 0, Math.PI * 2);
            ctx.stroke();
          } else {
            // Gently curved directed chord so 2-cycles j <-> dest separate cleanly
            var mx = (p1.x + p2.x) * 0.5;
            var my = (p1.y + p2.y) * 0.5;
            var dx = p2.x - p1.x;
            var dy = p2.y - p1.y;
            var len = hypot2(dx, dy) || 1;
            var nx = -dy / len;
            var ny = dx / len;
            var ctrlX = mx + nx * 10;
            var ctrlY = my + ny * 10;

            // Pull endpoint back by 6px so arrowhead sits cleanly at node edge
            var tx = p2.x - ctrlX;
            var ty = p2.y - ctrlY;
            var tLen = hypot2(tx, ty) || 1;
            var endX = p2.x - (tx / tLen) * 6;
            var endY = p2.y - (ty / tLen) * 6;

            ctx.strokeStyle = chordCol;
            ctx.globalAlpha = 0.85;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
            ctx.stroke();

            var ang = Math.atan2(endY - ctrlY, endX - ctrlX);
            ctx.fillStyle = chordCol;
            ctx.beginPath();
            ctx.moveTo(endX, endY);
            ctx.lineTo(endX - 6 * Math.cos(ang - 0.42), endY - 6 * Math.sin(ang - 0.42));
            ctx.lineTo(endX - 6 * Math.cos(ang + 0.42), endY - 6 * Math.sin(ang + 0.42));
            ctx.closePath();
            ctx.fill();
            ctx.globalAlpha = 1;
          }
        }

        // Draw root nodes & labels
        for (var rIdx = 0; rIdx < n; rIdx++) {
          var rp = rootPos(rIdx, 1);
          var lp = rootPos(rIdx, 1.24);
          var inIm = hitTarget[rIdx] === true;

          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rIdx === 0 ? 4.8 : 4, 0, Math.PI * 2);
          ctx.fillStyle = rIdx === 0
            ? PALETTE.gold
            : isBijection
              ? (cycleColOf[rIdx] || PALETTE.cyan)
              : (inIm ? PALETTE.orange : "rgba(148, 163, 184, 0.35)");
          ctx.fill();
          ctx.strokeStyle = "#050918";
          ctx.lineWidth = 1;
          ctx.stroke();

          var lbl = rIdx === 0 ? "1" : (n <= 8 ? "ζ" + (rIdx === 1 ? "" : rIdx) : String(rIdx));
          ctx.font = "600 10px system-ui, sans-serif";
          ctx.fillStyle = rIdx === 0 ? PALETTE.gold : (inIm ? PALETTE.white : PALETTE.slate);
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(lbl, lp.x, lp.y);
        }
        ctx.restore();

        // Right panel: Galois status & cycle decomposition
        var px = w * 0.57;
        var pw = w - 12 - px;

        ctx.save();
        roundRectPath(ctx, px, 16, pw, h - 32, 8);
        ctx.fillStyle = PALETTE.panelBg;
        ctx.fill();
        ctx.strokeStyle = isBijection ? "rgba(16, 185, 129, 0.45)" : "rgba(249, 115, 22, 0.45)";
        ctx.lineWidth = 1.3;
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = "700 11.5px system-ui, sans-serif";
        ctx.fillStyle = PALETTE.white;
        ctx.fillText("σ_" + kRaw + " : ζʲ ↦ ζ^(" + kRaw + "j mod " + n + ")", px + 9, 36, pw - 16);

        ctx.font = "700 11px system-ui, sans-serif";
        ctx.fillStyle = isBijection ? PALETTE.emerald : PALETTE.orange;
        ctx.fillText("gcd(" + kRaw + ", " + n + ") = " + g, px + 9, 62, pw - 16);

        roundRectPath(ctx, px + 8, 78, pw - 16, 24, 5);
        ctx.fillStyle = isBijection ? "rgba(16, 185, 129, 0.20)" : "rgba(249, 115, 22, 0.20)";
        ctx.fill();
        ctx.font = "700 10.5px system-ui, sans-serif";
        ctx.fillStyle = isBijection ? PALETTE.emerald : PALETTE.orange;
        ctx.textAlign = "center";
        ctx.fillText(
          isBijection
            ? (lang === "ja" ? "★ ガロア自己同型 (全単射)" : "★ Galois Automorphism")
            : (lang === "ja" ? "非全単射 (部分群へ潰れる)" : "Not Bijective (Collapses)"),
          px + pw * 0.5,
          90.5,
          pw - 22
        );

        ctx.textAlign = "left";
        ctx.font = "600 10.5px ui-monospace, SFMono-Regular, Consolas, monospace";
        if (isBijection) {
          var cycParts = [];
          for (var ci = 0; ci < cycles.length; ci++) {
            cycParts.push("(" + cycles[ci].join(" ") + ")");
          }
          var cycStr = cycParts.length === 0 ? "id" : cycParts.join("");
          ctx.fillStyle = PALETTE.cyan;
          ctx.fillText(
            (lang === "ja" ? "巡回置換: " : "Cycles: ") + (cycStr || "(1)"),
            px + 9,
            124,
            pw - 16
          );
          ctx.font = "500 10.5px system-ui, sans-serif";
          ctx.fillStyle = PALETTE.slate;
          ctx.fillText("σ_" + kRaw + " ∈ Gal(ℚ(ζ" + n + ")/ℚ) ≅ (ℤ/" + n + "ℤ)×", px + 9, 150, pw - 16);
        } else {
          var imCount = Math.round(n / g);
          ctx.fillStyle = PALETTE.orange;
          ctx.fillText(
            (lang === "ja" ? "像の要素数: " : "Image size: ") + imCount + " / " + n,
            px + 9,
            124,
            pw - 16
          );
          ctx.font = "500 10.5px system-ui, sans-serif";
          ctx.fillStyle = PALETTE.slate;
          ctx.fillText(
            lang === "ja" ? "gcd(k, n)=1 のときのみ自己同型" : "Needs gcd(k, n) = 1 for bijection",
            px + 9,
            150,
            pw - 16
          );
        }
        ctx.restore();
      }
    }
  };
})();
