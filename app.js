/**
 * Atlas of Mathematics — Bilingual (JA / EN) 6-Layer Stratum, Horizontal-Bridge & Application-Lens Engine
 */
(function () {
  "use strict";

  const DATA = window.MATH_ATLAS_DATA;
  const APP_DOMAINS = window.MATH_ATLAS_APP_DOMAINS || [];
  const CONCEPT_APPS = window.MATH_ATLAS_CONCEPT_APPS || {};
  const THEOREM_APPS = window.MATH_ATLAS_THEOREM_APPS || {};
  const CONCEPT_HISTORY = window.MATH_ATLAS_CONCEPT_HISTORY || {};
  const THEOREM_HISTORY = window.MATH_ATLAS_THEOREM_HISTORY || {};
  const ALL_VISUALIZERS = window.MATH_ATLAS_VISUALIZERS || {};
  const VIZ_BY_TARGET = window.MATH_ATLAS_VISUALIZER_BY_TARGET || {};
  const SVG_NS = "http://www.w3.org/2000/svg";

  const MAX_ATLAS_DEPTH = Math.max(
    8,
    (DATA.concepts || []).reduce((m, c) => Math.max(m, Number(c.depth) || 2), 8)
  );
  const RING_STEP = MAX_ATLAS_DEPTH > 9 ? 162 : 180;
  const RING_RADII = {};
  for (let d = 1; d <= MAX_ATLAS_DEPTH; d++) {
    RING_RADII[d] = 230 + (d - 1) * RING_STEP;
  }

  function getRingRadius(depth) {
    return RING_RADII[depth] || 230 + (depth - 1) * RING_STEP;
  }

  // =========================================================================
  // LOCALIZATION DICTIONARY
  // =========================================================================
  const UI_TEXT = {
    ja: {
      brandTitle: "数学の地図 — Atlas of Mathematics",
      brandTitleShort: "数学の地図",
      brandSubtitle: "定義の階層 × 定理の接続 × 物理・科学・工学への応用",
      searchPlaceholder: (cN, tN) =>
        `${cN}定義・${tN}定理・応用先を検索（例：量子力学, MRI, JPEG, 振り子, #100, 米田）...`,
      sidebarFilterPlaceholder: "定理一覧をキーワード・番号で絞り込み...",
      allSections: (n) => `すべての分野・章（全 ${n} 定理）`,
      showMore: (rem) => `さらに表示（残り ${rem} 件）`,
      catLabel: (nums) => `収録 #${nums.map((n) => String(n).padStart(3, "0")).join(", #")}`,
      btnRandom: "🎲 ランダム定理",
      btnRandomShort: "🎲 ランダム",
      btnNextRandom: "🎲 次のランダム",
      btnRandomInField: "🎲 この分野の定理をランダム表示",
      btnReset: "↺ 初期表示に戻す",
      btnResetShort: "↺",
      btnExpandStep: "＋ 1階層ひらく",
      btnExpandStepShort: "＋1",
      btnFit: "⊡ 全体表示",
      btnFitShort: "⊡",
      autoBridges: "代表定理を自動表示",
      mnavMap: "地図",
      mnavCatalog: "一覧・応用",
      mnavInspector: "解説",
      mobileCatalogTitle: "定理・応用・領域・公理",
      mobileInspectorTitle: "解説・詳細",
      mobileCloseSheet: "✕ 閉じる",
      mobilePreviewCta: "解説を見る ▴",
      tabTheorems: (n) => `★ 定理 (${n})`,
      tabApps: (n) => `🌍 応用 (${n})`,
      tabContinents: (n) => `◎ 領域 (${n})`,
      tabAxioms: (n) => `⊢ 公理 (${n})`,
      theoremsIntro:
        "定理を選ぶと<strong>関連する定義が展開</strong>され、分野間の接続が表示されます。<strong>🎲</strong> でランダムに表示できます。",
      appsIntro:
        "物理学の6分野やAI・医療・暗号などの<strong>応用分野から関連する定義と定理を探せます</strong>。",
      continentsIntro:
        `数学の定義を<strong>第1階層（8つの基本領域）</strong>から<strong>第${MAX_ATLAS_DEPTH}階層</strong>まで前提・特殊化順にたどれます。`,
      axiomsIntro:
        "公理は数学体系の<strong>前提条件を定める基盤</strong>です。選択すると依存する定義と定理が表示されます。",
      appGroupPhysics: "⚛️ 物理学の諸分野（6分野）",
      appGroupScience: "💻 情報・工学・自然科学・社会・数学内部（10分野）",
      tiers: [
        { key: "all", label: (n) => `すべて (${n})` },
        { key: "viz", label: () => "🎬 動く図解", vizFilter: true },
        { key: "1", label: () => "Tier 1 · 算数・初等" },
        { key: "2", label: () => "Tier 2 · 古典数学" },
        { key: "3", label: () => "Tier 3 · 大学数学" },
        { key: "4", label: () => "Tier 4 · 基礎と双対性" },
        { key: "5", label: () => "Tier 5 · 現代数学" },
        { key: "conjecture", label: () => "◈ 未解決予想", frontier: true }
      ],
      ringLabels: {
        1: "L1 · 8つの基本領域",
        2: "L2 · 第2階層",
        3: "L3 · 第3階層",
        4: "L4 · 第4階層",
        5: "L5 · 第5階層",
        6: "L6 · 第6階層",
        7: "L7 · 第7階層",
        8: "L8 · 第8階層",
        9: "L9 · 第9階層",
        10: "L10 · 第10階層",
        11: "L11 · 第11階層",
        12: "L12 · 第12階層",
        13: "L13 · 第13階層",
        14: "L14 · 第14階層"
      },
      depthBadge: {
        1: "第1階層 · 基本領域",
        2: "第2階層",
        3: "第3階層",
        4: "第4階層",
        5: "第5階層",
        6: "第6階層",
        7: "第7階層",
        8: "第8階層",
        9: "第9階層",
        10: "第10階層",
        11: "第11階層",
        12: "第12階層",
        13: "第13階層",
        14: "第14階層"
      },
      relSpecBadge: "▾ 特殊化（条件の追加）",
      relConstBadge: "◆ 構成（対象・不変量の定義）",
      relRootBadge: "◎ 基本領域",
      relShortSpec: "▾ 特殊化",
      relShortConst: "◆ 構成",
      defHeading: "📐 数学的定義",
      intuitionHeading: "💡 直感的意味",
      historyHeading: "📜 歴史的背景・誕生の経緯",
      triviaHeading: "💬 豆知識・語源",
      vizBadge: "🎬 動く図解",
      vizShortBadge: "🎬 図解",
      vizPause: "⏸ 停止",
      vizPlay: "▶ 再生",
      legendVertical: `定義の階層 (L1→L${MAX_ATLAS_DEPTH})`,
      legendProven: "★ 定理",
      legendFrontier: "◈ 未解決予想",
      hudStats: (vis, tot, maxD) =>
        `表示: ${vis} / ${tot} 定義 (最大L${maxD})`,
      provenBadge: "★ 定理",
      frontierBadge: "◈ 未解決",
      axiomBadge: "⊢ 公理",
      appLensBadge: "🌍 応用分野",
      unfolded: "▾ 展開中",
      collapsed: "▸ 折りたたみ",
      conceptsUnit: "定義",
      theoremsUnit: "定理",
      bridgesUnit: "件の定理",
      participatesIn: (n) =>
        `関連する定理・予想: <strong style="color:var(--text-primary);">${n}</strong> 件`,
      exitSpotlight: "選択解除 ✕",
      exitTrace: "選択解除 ✕",
      exitAppLens: "選択解除 ✕",
      spotlightBannerProven: "★ 定理",
      spotlightBannerFrontier: "◈ 未解決予想",
      spotlightBannerAxiom: "⊢ 公理",
      spotlightBannerApp: "🌍 応用分野",
      welcomeBadge: `第1〜${MAX_ATLAS_DEPTH}階層 · 定義と定理の地図`,
      welcomeTitle: "数学の定義・定理・応用分野のつながり",
      welcomeSummary: (cN, tN) =>
        `初期状態では第1階層の <strong>8つの基本領域</strong> を表示しています。<strong>${cN}個の定義（第1〜${MAX_ATLAS_DEPTH}階層）</strong> と <strong>${tN}個の定理・未解決予想</strong>、および物理学6分野を含む16の応用分野を収録しています。`,
      welcomeHowHeading: "地図の構成と操作方法",
      welcomeHowBody:
        `<strong>1. 定義の階層と動く図解：</strong> 基本領域をクリックして第2〜第${MAX_ATLAS_DEPTH}階層へ展開し、各概念の <strong>🎬 動く図解</strong>・<strong>📐 数学的定義</strong>・<strong>💡 直感的意味</strong>・<strong>📜 歴史と豆知識</strong>・<strong>🌍 他分野への応用</strong> を右パネルで確認できます。<br/><br/>` +
        "<strong>2. 定理の接続・🎲 ランダム表示：</strong> 左の定理一覧（<strong>🎬 動く図解</strong> フィルターあり）または上部の <strong>🎲 ランダム定理</strong> から、複数の定義を結ぶ定理を表示できます。<br/><br/>" +
        "<strong>3. 🌍 応用分野からの検索：</strong> 左の <strong>🌍 応用</strong> タブから『量子力学』『電磁気学』『古典力学』『AI』などを選ぶと、その分野で用いられる定義と定理が表示されます。",
      welcomeShowcaseHeading: "代表的な定義・定理・応用分野",
      unfoldBtn: (nextD, n) => `▸ 第${nextD}階層をひらく (${n}件)`,
      collapseBtn: (n) => `▾ この枝をたたむ (${n})`,
      unfoldSubtreeBtn: "配下をすべて展開",
      verticalChildrenHeading: (d) => `派生・特殊化する定義（第${d}階層）`,
      dagParentsHeading: "前提となる定義",
      dagCoChildrenHeading: "他の定義との組み合わせで定まる対象",
      unfoldAllParentsBtn: "前提となる定義をすべて地図で表示",
      appsSectionHeading: "🌍 他分野への応用",
      appsEssenceLabel: "用いられる数学的性質",
      appsViaConceptsHeading: "🌍 関連する定義を通じた主な応用先",
      appLensConceptsHeading: "この分野で用いられる定義と利用例",
      appLensTheoremsHeading: "この分野に関連する主な定理",
      directTheoremsHeading: "この定義に直接関わる定理・予想",
      subtreeTheoremsHeading: "下位階層に関わる定理・予想",
      noTheoremsHint: "隣接する枝を展開するか、左パネルから定理を選択してください。",
      roleHere: "役割",
      ahaProvenHeading: "定理の内容と分野間のつながり",
      ahaFrontierHeading: "未解決予想の背景と関連概念",
      unitedConceptsHeading: "関連する定義",
      nodesCount: (n) => `${n} 件`,
      axiomRippleHeading: "公理の位置づけと体系への影響",
      axiomBranchesHeading: "この公理に依存・関連する定義",
      axiomTheoremsHeading: "関連する主な定理",
      noSearchMatch: (q) => `「${q}」に一致する定義・定理・応用先は見つかりませんでした。`,
      theoremMeta: (tier) => `定理 · Tier ${tier}`,
      layerMeta: (cont, d) => `${cont} · 第${d}階層`,
      appLensMeta: "応用分野",
      showcases: [
        { kind: "node", id: "fn_trig", label: "🌊 三角関数（古典力学・電磁気・量子力学・JPEG・MRIへの応用一覧）" },
        { kind: "app", id: "phys_quantum", label: "🔮 【応用分野】量子力学・原子・物性物理で用いられる定義" },
        { kind: "thm", id: "konigsberg_bridges", label: "★ ケーニヒスベルクの橋の定理（オイラー路と偶奇性による判定）" },
        { kind: "thm", id: "euler_identity", label: "★ オイラーの等式 e^(iπ) + 1 = 0（指数関数・三角関数・複素数の接続）" },
        { kind: "thm", id: "noether_theorem", label: "★ ネーターの定理（連続対称性と物理的保存則の対応）" },
        { kind: "thm", id: "poincare", label: "★ ポアンカレ予想（単連結閉3次元多様体とリッチフロー解析）" },
        { kind: "thm", id: "langlands_program", label: "◈ ラングランズ・プログラム（ガロア表現と保型表現の対応予想）" }
      ]
    },
    en: {
      brandTitle: "Atlas of Mathematics",
      brandTitleShort: "Atlas of Mathematics",
      brandSubtitle: "Definition Hierarchy × Theorem Connections × Physics & Science Applications",
      searchPlaceholder: (cN, tN) =>
        `Search ${cN} definitions, ${tN} theorems, or applications (Quantum, MRI, JPEG, #100, Euler)...`,
      sidebarFilterPlaceholder: "Filter theorem list by keyword or #number...",
      allSections: (n) => `All Disciplines (${n} Theorems)`,
      showMore: (rem) => `Show More (${rem} remaining)`,
      catLabel: (nums) => `Cat #${nums.map((n) => String(n).padStart(3, "0")).join(", #")}`,
      btnRandom: "🎲 Random Theorem",
      btnRandomShort: "🎲 Random",
      btnNextRandom: "🎲 Next Random",
      btnRandomInField: "🎲 Random Theorem in This Field",
      btnReset: "↺ Reset View",
      btnResetShort: "↺",
      btnExpandStep: "＋ Unfold +1",
      btnExpandStepShort: "＋1",
      btnFit: "⊡ Fit View",
      btnFitShort: "⊡",
      autoBridges: "Auto Theorems",
      mnavMap: "Map",
      mnavCatalog: "Catalog",
      mnavInspector: "Details",
      mobileCatalogTitle: "Theorems, Apps & Domains",
      mobileInspectorTitle: "Details & Definitions",
      mobileCloseSheet: "✕ Close",
      mobilePreviewCta: "Details ▴",
      tabTheorems: (n) => `★ Theorems (${n})`,
      tabApps: (n) => `🌍 Apps (${n})`,
      tabContinents: (n) => `◎ Domains (${n})`,
      tabAxioms: (n) => `⊢ Axioms (${n})`,
      theoremsIntro:
        "Select any theorem to <strong>auto-unfold</strong> its connected definitions, or click <strong>🎲</strong> for random selection.",
      appsIntro:
        "Browse definitions and theorems used across <strong>16 physics, computing & science fields</strong>.",
      continentsIntro:
        `Unfold mathematical definitions from the 8 root domains (<strong>Layer 1</strong>) to <strong>Layer ${MAX_ATLAS_DEPTH}</strong>.`,
      axiomsIntro:
        "Axioms specify the <strong>foundational premises</strong> of a mathematical system. Select one to view dependent definitions and theorems.",
      appGroupPhysics: "⚛️ Branches of Physics (6 Fields)",
      appGroupScience: "💻 Computing, Engineering, Sciences & Mathematics (10 Fields)",
      tiers: [
        { key: "all", label: (n) => `All (${n})` },
        { key: "viz", label: () => "🎬 Interactive", vizFilter: true },
        { key: "1", label: () => "Tier 1 · Elementary" },
        { key: "2", label: () => "Tier 2 · Classical" },
        { key: "3", label: () => "Tier 3 · University" },
        { key: "4", label: () => "Tier 4 · Foundations" },
        { key: "5", label: () => "Tier 5 · Contemporary" },
        { key: "conjecture", label: () => "◈ Conjectures", frontier: true }
      ],
      ringLabels: {
        1: "L1 · 8 Root Domains",
        2: "L2 · Layer 2",
        3: "L3 · Layer 3",
        4: "L4 · Layer 4",
        5: "L5 · Layer 5",
        6: "L6 · Layer 6",
        7: "L7 · Layer 7",
        8: "L8 · Layer 8",
        9: "L9 · Layer 9",
        10: "L10 · Layer 10",
        11: "L11 · Layer 11",
        12: "L12 · Layer 12",
        13: "L13 · Layer 13",
        14: "L14 · Layer 14"
      },
      depthBadge: {
        1: "Layer 1 · Root Domain",
        2: "Layer 2",
        3: "Layer 3",
        4: "Layer 4",
        5: "Layer 5",
        6: "Layer 6",
        7: "Layer 7",
        8: "Layer 8",
        9: "Layer 9",
        10: "Layer 10",
        11: "Layer 11",
        12: "Layer 12",
        13: "Layer 13",
        14: "Layer 14"
      },
      relSpecBadge: "▾ Specialization (Added Condition)",
      relConstBadge: "◆ Construction (Derived Object / Invariant)",
      relRootBadge: "◎ Root Domain",
      relShortSpec: "▾ Specialization",
      relShortConst: "◆ Construction",
      defHeading: "📐 Mathematical Definition",
      intuitionHeading: "💡 Intuitive Meaning",
      historyHeading: "📜 Historical Context & Origins",
      triviaHeading: "💬 Trivia & Etymology",
      vizBadge: "🎬 Interactive Diagram",
      vizShortBadge: "🎬 Visual",
      vizPause: "⏸ Pause",
      vizPlay: "▶ Play",
      legendVertical: `Definitions (L1→L${MAX_ATLAS_DEPTH})`,
      legendProven: "★ Theorem",
      legendFrontier: "◈ Conjecture",
      hudStats: (vis, tot, maxD) =>
        `Showing: ${vis} / ${tot} definitions (L${maxD})`,
      provenBadge: "★ Proven",
      frontierBadge: "◈ Conjecture",
      axiomBadge: "⊢ Axiom",
      appLensBadge: "🌍 Application",
      unfolded: "▾ Unfolded",
      collapsed: "▸ Collapsed",
      conceptsUnit: "definitions",
      theoremsUnit: "theorems",
      bridgesUnit: "theorems",
      participatesIn: (n) =>
        `Connected to <strong style="color:var(--text-primary);">${n}</strong> theorems & conjectures`,
      exitSpotlight: "Clear ✕",
      exitTrace: "Clear ✕",
      exitAppLens: "Clear ✕",
      spotlightBannerProven: "★ Theorem",
      spotlightBannerFrontier: "◈ Open Conjecture",
      spotlightBannerAxiom: "⊢ Axiom",
      spotlightBannerApp: "🌍 Application",
      welcomeBadge: `Definitions & Theorems · Layers 1–${MAX_ATLAS_DEPTH}`,
      welcomeTitle: "Mathematical Definitions, Theorems & Applications",
      welcomeSummary: (cN, tN) =>
        `The initial view displays the <strong>8 root domains</strong>, with <strong>${cN} mathematical definitions (Layers 1–${MAX_ATLAS_DEPTH})</strong>, <strong>${tN} theorems & open conjectures</strong>, and 16 physics & science application fields.`,
      welcomeHowHeading: "Structure & Navigation",
      welcomeHowBody:
        `<strong>1. Definition Hierarchy & Interactive Diagrams:</strong> Click any root domain to unfold Layers 2–${MAX_ATLAS_DEPTH} and inspect each concept's <strong>🎬 Interactive Diagram</strong>, <strong>📐 Mathematical Definition</strong>, <strong>💡 Intuitive Meaning</strong>, <strong>📜 History & Trivia</strong>, and <strong>🌍 Applications</strong>.<br/><br/>` +
        "<strong>2. Theorem Connections & 🎲 Random:</strong> Select any theorem from the list (or filter by <strong>🎬 Interactive</strong>) or use <strong>🎲 Random Theorem</strong> to view connections across domains.<br/><br/>" +
        "<strong>3. 🌍 Applications:</strong> Open the <strong>🌍 Apps</strong> tab and select <em>Quantum Mechanics</em>, <em>Electromagnetism</em>, <em>Classical Mechanics</em>, or <em>AI</em> to highlight the definitions and theorems used in that field.",
      welcomeShowcaseHeading: "Representative Definitions, Theorems & Applications",
      unfoldBtn: (nextD, n) => `▸ Unfold Layer ${nextD} (${n})`,
      collapseBtn: (n) => `▾ Collapse Branch (${n})`,
      unfoldSubtreeBtn: "Unfold Full Subtree",
      verticalChildrenHeading: (d) => `Derived Definitions (Layer ${d})`,
      dagParentsHeading: "Prerequisite Definitions",
      dagCoChildrenHeading: "Definitions Derived with Additional Prerequisites",
      unfoldAllParentsBtn: "Show All Prerequisite Definitions on Map",
      appsSectionHeading: "🌍 Applications Across Physics, Science & Engineering",
      appsEssenceLabel: "Underlying Mathematical Property",
      appsViaConceptsHeading: "🌍 Applications via Connected Definitions",
      appLensConceptsHeading: "Definitions Used in This Field",
      appLensTheoremsHeading: "Theorems Related to This Field",
      directTheoremsHeading: "Direct Theorem Connections",
      subtreeTheoremsHeading: "Theorems in Deeper Subbranches",
      noTheoremsHint: "Unfold sibling branches or select a theorem on the left.",
      roleHere: "Role",
      ahaProvenHeading: "Overview & Cross-Domain Connections",
      ahaFrontierHeading: "Open Problem Context & Related Definitions",
      unitedConceptsHeading: "Connected Definitions",
      nodesCount: (n) => `${n} definitions`,
      axiomRippleHeading: "Axiomatic Role & Structural Consequences",
      axiomBranchesHeading: "Definitions Dependent on This Axiom",
      axiomTheoremsHeading: "Related Theorems",
      noSearchMatch: (q) => `No definitions, theorems, or applications matched "${q}".`,
      theoremMeta: (tier) => `Theorem · Tier ${tier}`,
      layerMeta: (cont, d) => `${cont} · Layer ${d}`,
      appLensMeta: "Application",
      showcases: [
        { kind: "node", id: "fn_trig", label: "🌊 Trigonometric Functions (Applications across Classical, EM, Quantum, JPEG & MRI)" },
        { kind: "app", id: "phys_quantum", label: "🔮 [Application] Mathematical Definitions in Quantum Mechanics" },
        { kind: "thm", id: "konigsberg_bridges", label: "★ Seven Bridges of Königsberg (Eulerian Trail & Degree Parity)" },
        { kind: "thm", id: "euler_identity", label: "★ Euler's Identity e^(iπ) + 1 = 0 (Exponentials, Trigonometry & Complex Plane)" },
        { kind: "thm", id: "noether_theorem", label: "★ Noether's Theorem (Continuous Symmetry & Conservation Laws)" },
        { kind: "thm", id: "poincare", label: "★ Poincaré Conjecture (Simply Connected Closed 3-Manifolds & Ricci Flow)" },
        { kind: "thm", id: "langlands_program", label: "◈ Langlands Program (Correspondence of Galois & Automorphic Representations)" }
      ]
    }
  };

  // =========================================================================
  // 1. INDEX GRAPH & APPLICATION DATA
  // =========================================================================
  const continentsById = new Map();
  const nodesById = new Map();
  const childrenById = new Map();
  const coChildrenById = new Map();
  const theoremsById = new Map();
  const axiomsById = new Map();
  const appDomainsById = new Map();
  const conceptsByAppDomain = new Map();
  const theoremsByAppDomain = new Map();
  const directTheoremsByNode = new Map();
  const subtreeTheoremsByNode = new Map();
  const descendantCountByNode = new Map();

  APP_DOMAINS.forEach((d) => {
    appDomainsById.set(d.id, d);
    conceptsByAppDomain.set(d.id, []);
    theoremsByAppDomain.set(d.id, []);
  });

  DATA.continents.forEach((c) => {
    continentsById.set(c.id, c);
    const rootNode = {
      ...c,
      continent_id: c.id,
      parent_id: null,
      co_parents: [],
      depth: 1,
      notation: c.symbol,
      isContinent: true,
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      angle: 0
    };
    nodesById.set(c.id, rootNode);
    childrenById.set(c.id, []);
    coChildrenById.set(c.id, []);
    directTheoremsByNode.set(c.id, []);
  });

  DATA.concepts.forEach((raw) => {
    const cont = continentsById.get(raw.continent_id);
    const rawCo = Array.isArray(raw.co_parents)
      ? raw.co_parents.filter((pid) => pid && pid !== raw.parent_id)
      : [];
    const node = {
      ...raw,
      co_parents: Array.from(new Set(rawCo)),
      color: cont ? cont.color : "#38bdf8",
      isContinent: false,
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      angle: 0
    };
    nodesById.set(node.id, node);
    if (!childrenById.has(node.id)) childrenById.set(node.id, []);
    if (!coChildrenById.has(node.id)) coChildrenById.set(node.id, []);
    directTheoremsByNode.set(node.id, []);
  });

  nodesById.forEach((node) => {
    if (node.parent_id && childrenById.has(node.parent_id)) {
      childrenById.get(node.parent_id).push(node);
    }
    if (Array.isArray(node.co_parents)) {
      node.co_parents = node.co_parents.filter((pid) => nodesById.has(pid));
      node.co_parents.forEach((pid) => {
        if (coChildrenById.has(pid)) {
          coChildrenById.get(pid).push(node);
        }
      });
    }
  });

  // Index Concept -> Application Domains
  nodesById.forEach((node) => {
    const app = CONCEPT_APPS[node.id];
    if (app && Array.isArray(app.items)) {
      app.items.forEach((it) => {
        const list = conceptsByAppDomain.get(it.domain);
        if (list) {
          list.push({ node, detail: it.detail, detail_ja: it.detail_ja });
        }
      });
    }
  });

  // Sort each domain's concepts shallow-to-deep for clean progressive display
  conceptsByAppDomain.forEach((list) => {
    list.sort((a, b) => a.node.depth - b.node.depth);
  });

  DATA.theorems.forEach((thm) => {
    theoremsById.set(thm.id, thm);
    thm.connections.forEach((conn) => {
      const list = directTheoremsByNode.get(conn.concept_id);
      if (list && !list.includes(thm)) {
        list.push(thm);
      }
    });

    // Index Theorem -> Application Domains (direct THEOREM_APPS first, plus bridged concepts' primary domains)
    const seenDomains = new Set();
    const directApp = THEOREM_APPS[thm.id];
    if (directApp && Array.isArray(directApp.items)) {
      directApp.items.forEach((it) => {
        if (theoremsByAppDomain.has(it.domain) && !seenDomains.has(it.domain)) {
          seenDomains.add(it.domain);
          theoremsByAppDomain.get(it.domain).push({ thm, direct: true, item: it });
        }
      });
    }
    thm.connections.forEach((conn) => {
      const cApp = CONCEPT_APPS[conn.concept_id];
      if (cApp && Array.isArray(cApp.items)) {
        cApp.items.forEach((it) => {
          if (theoremsByAppDomain.has(it.domain) && !seenDomains.has(it.domain)) {
            seenDomains.add(it.domain);
            theoremsByAppDomain.get(it.domain).push({ thm, direct: false, item: it });
          }
        });
      }
    });
  });

  theoremsByAppDomain.forEach((list) => {
    list.sort((a, b) => Number(b.direct) - Number(a.direct) || a.thm.tier - b.thm.tier);
  });

  DATA.axioms.forEach((ax) => axiomsById.set(ax.id, ax));

  function computeSubtreeMeta(nodeId) {
    const children = childrenById.get(nodeId) || [];
    let count = 0;
    const thmSet = new Set(directTheoremsByNode.get(nodeId) || []);
    children.forEach((ch) => {
      const sub = computeSubtreeMeta(ch.id);
      count += 1 + sub.count;
      sub.theorems.forEach((t) => thmSet.add(t));
    });
    descendantCountByNode.set(nodeId, count);
    subtreeTheoremsByNode.set(nodeId, Array.from(thmSet));
    return { count, theorems: thmSet };
  }
  DATA.continents.forEach((c) => computeSubtreeMeta(c.id));

  function getAncestors(nodeId) {
    const chain = [];
    const seen = new Set();
    let cur = nodesById.get(nodeId);
    while (cur && !seen.has(cur.id)) {
      seen.add(cur.id);
      chain.unshift(cur);
      cur = cur.parent_id ? nodesById.get(cur.parent_id) : null;
    }
    return chain;
  }

  function getSameContinentDagAncestors(nodeId) {
    const root = nodesById.get(nodeId);
    if (!root) return [];
    const targetCont = root.continent_id;
    const visited = new Set();
    const result = [];
    function dfs(cur) {
      if (!cur || visited.has(cur.id)) return;
      visited.add(cur.id);
      if (cur.parent_id) {
        const p = nodesById.get(cur.parent_id);
        if (p && p.continent_id === targetCont) dfs(p);
      }
      if (Array.isArray(cur.co_parents)) {
        cur.co_parents.forEach((cpId) => {
          const cp = nodesById.get(cpId);
          if (cp && cp.continent_id === targetCont) dfs(cp);
        });
      }
      result.push(cur);
    }
    dfs(root);
    return result;
  }

  function getAllDagAncestors(nodeId) {
    const root = nodesById.get(nodeId);
    if (!root) return [];
    const visited = new Set();
    const result = [];
    function dfs(cur) {
      if (!cur || visited.has(cur.id)) return;
      visited.add(cur.id);
      if (cur.parent_id) {
        dfs(nodesById.get(cur.parent_id));
      }
      if (Array.isArray(cur.co_parents)) {
        cur.co_parents.forEach((cpId) => dfs(nodesById.get(cpId)));
      }
      result.push(cur);
    }
    dfs(root);
    return result;
  }

  // =========================================================================
  // 2. APPLICATION STATE & HELPERS
  // =========================================================================
  const state = {
    lang: "ja",
    expandedIds: new Set(),
    selectedNodeId: null,
    spotlightTheoremId: null,
    activeAxiomId: null,
    activeAppDomainId: null,
    appLensCoreNodeIds: new Set(),
    tierFilter: "all",
    sectionFilter: "all",
    sidebarQuery: "",
    sidebarLimit: 80,
    autoBridges: true,
    camera: { x: 0, y: 0, scale: 1 },
    targetCamera: null,
    animating: false
  };

  function ui() {
    return UI_TEXT[state.lang];
  }

  function L(obj, field) {
    if (!obj) return "";
    if (state.lang === "ja") {
      return obj[`${field}_ja`] || obj[field] || "";
    }
    return obj[field] || "";
  }

  function shortContName(cont) {
    const full = L(cont, "title");
    return state.lang === "ja" ? full : full.split(" ")[0];
  }

  function approxSvgTextWidth(str, fontPx = 10) {
    let w = 0;
    for (const ch of str) {
      w += ch.charCodeAt(0) > 255 ? fontPx * 1.08 : fontPx * 0.65;
    }
    return w;
  }

  // =========================================================================
  // 3. DOM REFERENCES
  // =========================================================================
  const svg = document.getElementById("svg-canvas");
  const viewport = document.getElementById("map-viewport");
  const worldRoot = document.getElementById("world-root");
  const layerRings = document.getElementById("layer-rings");
  const layerBundled = document.getElementById("layer-bundled-gravity");
  const layerVertical = document.getElementById("layer-vertical-edges");
  const layerBridges = document.getElementById("layer-horizontal-bridges");
  const layerNodes = document.getElementById("layer-nodes");
  const layerTheoremHubs = document.getElementById("layer-theorem-hubs");

  const inspectorContent = document.getElementById("inspector-content");
  const theoremListEl = document.getElementById("theorem-list");
  const appsListEl = document.getElementById("apps-list");
  const continentListEl = document.getElementById("continent-list");
  const axiomListEl = document.getElementById("axiom-list");
  const tierFiltersEl = document.getElementById("tier-filters");
  const sectionFilterEl = document.getElementById("section-filter");
  const sidebarFilterInput = document.getElementById("sidebar-filter-input");
  const hudStats = document.getElementById("hud-stats");
  const modeBanner = document.getElementById("active-mode-banner");
  const modeBannerText = document.getElementById("mode-banner-text");
  const btnBannerRandom = document.getElementById("btn-banner-random");
  const btnClearMode = document.getElementById("btn-clear-mode");

  // =========================================================================
  // 4. FORMULA RENDERER
  // =========================================================================
  function fallbackLatexToHtml(tex) {
    if (!tex) return "";
    let s = tex
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    const replacements = [
      [/\\qquad/g, " &nbsp;&nbsp;&nbsp;&nbsp; "],
      [/\\quad/g, " &nbsp;&nbsp; "],
      [/\\,/g, " "],
      [/\\;/g, " "],
      [/\\!/g, ""],
      [/\\text\{([^}]*)\}/g, "$1"],
      [/\\operatorname\{([^}]*)\}/g, "$1"],
      [/\\mathrm\{([^}]*)\}/g, "$1"],
      [/\\mathit\{([^}]*)\}/g, "<i>$1</i>"],
      [/\\mathbf\{([^}]*)\}/g, "<b>$1</b>"],
      [/\\boldsymbol\{([^}]*)\}/g, "<b>$1</b>"],
      [/\\mathcal\{([^}]*)\}/g, "<i>$1</i>"],
      [/\\mathfrak\{([^}]*)\}/g, "<i>$1</i>"],
      [/\\mathscr\{([^}]*)\}/g, "<i>$1</i>"],
      [/\\overline\{([^}]*)\}/g, "$1&#772;"],
      [/\\widehat\{([^}]*)\}/g, "$1&#770;"],
      [/\\hat\{([^}]*)\}/g, "$1&#770;"],
      [/\\widetilde\{([^}]*)\}/g, "$1&#771;"],
      [/\\tilde\{([^}]*)\}/g, "$1&#771;"],
      [/\\vec\{([^}]*)\}/g, "$1&#8407;"],
      [/\\dot\{([^}]*)\}/g, "$1&#775;"],
      [/\\left\s*([()[\]|.])/g, "$1"],
      [/\\right\s*([()[\]|.])/g, "$1"],
      [/\\left\\\{/g, "{"],
      [/\\right\\\}/g, "}"],
      [/\\left\\\|/g, "‖"],
      [/\\right\\\|/g, "‖"],
      [/\\left\\langle/g, "⟨"],
      [/\\right\\rangle/g, "⟩"],
      [/\\bigl|\\bigr|\\Bigl|\\Bigr|\\big|\\Big/g, ""],
      [/\\(?:sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan|sinh|cosh|tanh|exp|log|ln|lim|limsup|liminf|sup|inf|max|min|det|dim|ker|hom|Hom|Aut|End|Gal|Spec|Res|Tr|tr|rank|deg|gcd|lcm|arg|Pr|Var|Cov)\b/g, (m) => m.slice(1)],
      [/\\binom\{([^}]*)\}\{([^}]*)\}/g, "C($1, $2)"],
      [/\\pmod\{([^}]*)\}/g, " (mod $1)"],
      [/\\bmod/g, " mod "],
      [/\\iint/g, "∬"],
      [/\\iiint/g, "∭"],
      [/\\mathbb\{N\}/g, "ℕ"],
      [/\\mathbb\{Z\}/g, "ℤ"],
      [/\\mathbb\{Q\}/g, "ℚ"],
      [/\\mathbb\{R\}/g, "ℝ"],
      [/\\mathbb\{C\}/g, "ℂ"],
      [/\\mathbb\{H\}/g, "ℍ"],
      [/\\mathbb\{P\}/g, "ℙ"],
      [/\\mathbb\{E\}/g, "𝔼"],
      [/\\mathbb\{M\}/g, "𝕄"],
      [/\\mathbb\{A\}/g, "𝔸"],
      [/\\mathbb\{F\}/g, "𝔽"],
      [/\\mathbb\{D\}/g, "𝔻"],
      [/\\mathbb\{V\}/g, "𝕍"],
      [/\\pi/g, "π"],
      [/\\theta/g, "θ"],
      [/\\tau/g, "τ"],
      [/\\sigma/g, "σ"],
      [/\\Sigma/g, "Σ"],
      [/\\omega/g, "ω"],
      [/\\Omega/g, "Ω"],
      [/\\lambda/g, "λ"],
      [/\\Lambda/g, "Λ"],
      [/\\mu/g, "μ"],
      [/\\nu/g, "ν"],
      [/\\eta/g, "η"],
      [/\\kappa/g, "κ"],
      [/\\chi/g, "χ"],
      [/\\zeta/g, "ζ"],
      [/\\alpha/g, "α"],
      [/\\beta/g, "β"],
      [/\\varphi/g, "φ"],
      [/\\phi/g, "ϕ"],
      [/\\gamma/g, "γ"],
      [/\\Gamma/g, "Γ"],
      [/\\delta/g, "δ"],
      [/\\Delta/g, "Δ"],
      [/\\varepsilon/g, "ε"],
      [/\\epsilon/g, "ε"],
      [/\\xi/g, "ξ"],
      [/\\rho/g, "ρ"],
      [/\\psi/g, "ψ"],
      [/\\aleph/g, "ℵ"],
      [/\\infty/g, "∞"],
      [/\\partial/g, "∂"],
      [/\\nabla/g, "∇"],
      [/\\bigoplus/g, "⨁"],
      [/\\bigwedge/g, "⋀"],
      [/\\int/g, "∫"],
      [/\\oint/g, "∮"],
      [/\\sum/g, "∑"],
      [/\\prod/g, "∏"],
      [/\\sqrt\{([^}]*)\}/g, "√($1)"],
      [/\\cfrac\{([^}]*)\}\{([^}]*)\}/g, "($1)/($2)"],
      [/\\tfrac\{([^}]*)\}\{([^}]*)\}/g, "($1/$2)"],
      [/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1)/($2)"],
      [/\\stackrel\{\?\}\{=\}/g, "≟"],
      [/\\stackrel\{\?\}\{\\implies\}/g, "⇒?"],
      [/\\stackrel\{\?\}\{\\longleftrightarrow\}/g, "⟷?"],
      [/\\Longleftrightarrow/g, "⟺"],
      [/\\Longleftarrow/g, "⟸"],
      [/\\longleftrightarrow/g, "⟷"],
      [/\\leftrightarrow/g, "↔"],
      [/\\twoheadrightarrow/g, "↠"],
      [/\\hookrightarrow/g, "↪"],
      [/\\implies/g, "⇒"],
      [/\\iff/g, "⇔"],
      [/\\to/g, "→"],
      [/\\xrightarrow\{([^}]*)\}/g, "→[$1]"],
      [/\\mapsto/g, "↦"],
      [/\\forall/g, "∀"],
      [/\\exists/g, "∃"],
      [/\\nexists/g, "∄"],
      [/\\in/g, "∈"],
      [/\\notin/g, "∉"],
      [/\\subsetneq/g, "⊊"],
      [/\\subseteq/g, "⊆"],
      [/\\subset/g, "⊂"],
      [/\\cup/g, "∪"],
      [/\\cap/g, "∩"],
      [/\\sqcup/g, "⊔"],
      [/\\vdash/g, "⊢"],
      [/\\nvdash/g, "⊬"],
      [/\\models/g, "⊨"],
      [/\\neg/g, "¬"],
      [/\\land/g, "∧"],
      [/\\lor/g, "∨"],
      [/\\bot/g, "⊥"],
      [/\\top/g, "⊤"],
      [/\\cong/g, "≅"],
      [/\\simeq/g, "≃"],
      [/\\equiv/g, "≡"],
      [/\\approx/g, "≈"],
      [/\\sim/g, "∼"],
      [/\\neq/g, "≠"],
      [/\\le/g, "≤"],
      [/\\ge/g, "≥"],
      [/\\pm/g, "±"],
      [/\\times/g, "×"],
      [/\\cdot/g, "·"],
      [/\\cdots/g, "⋯"],
      [/\\dots/g, "…"],
      [/\\circ/g, "∘"],
      [/\\otimes/g, "⊗"],
      [/\\oplus/g, "⊕"],
      [/\\odot/g, "⊙"],
      [/\\star/g, "⋆"],
      [/\\parallel/g, "∥"],
      [/\\mid/g, " | "],
      [/\\backslash/g, "\\"],
      [/\\angle/g, "∠"],
      [/\\ell/g, "ℓ"],
      [/\\ulcorner/g, "⌜"],
      [/\\urcorner/g, "⌝"],
      [/\\langle/g, "⟨"],
      [/\\rangle/g, "⟩"],
      [/\\\|/g, "‖"],
      [/\\\{/g, "{"],
      [/\\\}/g, "}"],
      [/\^\{([^}]*)\}/g, "<sup>$1</sup>"],
      [/\^([0-9a-zA-Z+\-*^\circ])/g, "<sup>$1</sup>"],
      [/_\{([^}]*)\}/g, "<sub>$1</sub>"],
      [/_([0-9a-zA-Z]+)/g, "<sub>$1</sub>"]
    ];

    replacements.forEach(([regex, rep]) => {
      s = s.replace(regex, rep);
    });
    return `<span style="font-family: 'Cambria Math', 'Times New Roman', serif; letter-spacing: 0.02em;">${s}</span>`;
  }

  function renderMath(tex, displayMode = true) {
    if (!tex) return "";
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(tex, {
          displayMode,
          throwOnError: false,
          strict: false
        });
      } catch (_) {
        return fallbackLatexToHtml(tex);
      }
    }
    return fallbackLatexToHtml(tex);
  }

  // =========================================================================
  // 5. VISIBILITY & 6-LAYER RADIAL STRATUM LAYOUT
  // =========================================================================
  function getVisibleNodes() {
    const visible = [];
    function walk(nodeId) {
      const node = nodesById.get(nodeId);
      if (!node) return;
      visible.push(node);
      if (state.expandedIds.has(nodeId)) {
        const children = childrenById.get(nodeId) || [];
        children.forEach((ch) => walk(ch.id));
      }
    }
    DATA.continents.forEach((c) => walk(c.id));
    return visible;
  }

  function computeLeafWeight(nodeId) {
    const isSpotlightEndpoint =
      (state.spotlightTheoremId &&
        theoremsById
          .get(state.spotlightTheoremId)
          ?.connections.some((c) => c.concept_id === nodeId)) ||
      (state.activeAxiomId &&
        axiomsById.get(state.activeAxiomId)?.affected_concepts.includes(nodeId));

    const selfWeight = isSpotlightEndpoint ? 2.8 : 1;

    if (!state.expandedIds.has(nodeId)) return selfWeight;
    const children = childrenById.get(nodeId) || [];
    if (children.length === 0) return selfWeight;
    let sum = 0;
    children.forEach((ch) => {
      sum += computeLeafWeight(ch.id);
    });
    return Math.max(1.35, selfWeight, sum);
  }

  function updateLayoutTargets(snapImmediately = false) {
    const contWeights = DATA.continents.map((c) => 1.85 + computeLeafWeight(c.id));
    const totalWeight = contWeights.reduce((a, b) => a + b, 0);

    let cursorAngle = -Math.PI / 2;
    const sectorGap = 0.052;

    function layoutSubtree(nodeId, aStart, aEnd) {
      const node = nodesById.get(nodeId);
      const midAngle = (aStart + aEnd) / 2;
      const r = getRingRadius(node.depth);

      node.angle = midAngle;
      node.tx = Math.cos(midAngle) * r;
      node.ty = Math.sin(midAngle) * r;

      if (snapImmediately) {
        node.x = node.tx;
        node.y = node.ty;
      }

      if (state.expandedIds.has(nodeId)) {
        const children = childrenById.get(nodeId) || [];
        if (children.length > 0) {
          const weights = children.map((ch) => computeLeafWeight(ch.id));
          const wSum = weights.reduce((a, b) => a + b, 0);
          let subCursor = aStart;
          children.forEach((ch, idx) => {
            const span = ((aEnd - aStart) * weights[idx]) / wSum;
            layoutSubtree(ch.id, subCursor, subCursor + span);
            subCursor += span;
          });
        }
      }
    }

    DATA.continents.forEach((c, idx) => {
      const fullSpan = (Math.PI * 2 * contWeights[idx]) / totalWeight;
      const innerStart = cursorAngle + sectorGap / 2;
      const innerEnd = cursorAngle + fullSpan - sectorGap / 2;
      layoutSubtree(c.id, innerStart, innerEnd);
      cursorAngle += fullSpan;
    });

    requestTick();
  }

  function expandNode(nodeId) {
    if (state.expandedIds.has(nodeId)) return;
    const parent = nodesById.get(nodeId);
    const children = childrenById.get(nodeId) || [];
    if (children.length === 0) return;

    children.forEach((ch) => {
      if (ch.x === 0 && ch.y === 0 && parent) {
        ch.x = parent.x;
        ch.y = parent.y;
      }
    });
    state.expandedIds.add(nodeId);
  }

  function collapseSubtree(nodeId) {
    state.expandedIds.delete(nodeId);
    const children = childrenById.get(nodeId) || [];
    children.forEach((ch) => collapseSubtree(ch.id));
  }

  function expandPrimaryAncestorsOf(nodeId) {
    const chain = getAncestors(nodeId);
    for (let i = 0; i < chain.length - 1; i++) {
      expandNode(chain[i].id);
    }
  }

  function expandAncestorsOf(nodeId) {
    const sameContDag = getSameContinentDagAncestors(nodeId);
    if (sameContDag.length === 0) {
      expandPrimaryAncestorsOf(nodeId);
      return;
    }
    sameContDag.forEach((anc) => {
      expandPrimaryAncestorsOf(anc.id);
    });
  }

  function expandAllDagParentsOf(nodeId) {
    const allDag = getAllDagAncestors(nodeId);
    allDag.forEach((anc) => {
      expandPrimaryAncestorsOf(anc.id);
    });
  }

  // =========================================================================
  // 6. SVG RENDERING
  // =========================================================================
  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, v);
    }
    return el;
  }

  function drawStaticStratumRings() {
    layerRings.innerHTML = "";
    const labels = ui().ringLabels;
    const nebulaCircle = worldRoot.querySelector('circle[fill="url(#core-nebula)"]');
    if (nebulaCircle) {
      nebulaCircle.setAttribute("r", String(getRingRadius(MAX_ATLAS_DEPTH) + 190));
    }

    Object.entries(RING_RADII).forEach(([depth, r]) => {
      const ring = createSvgEl("circle", {
        cx: 0,
        cy: 0,
        r,
        class: "stratum-ring",
        "data-depth": depth
      });
      layerRings.appendChild(ring);

      const label = createSvgEl("text", {
        x: 0,
        y: -r + 15,
        "text-anchor": "middle",
        class: "stratum-label",
        "data-depth": depth
      });
      label.textContent = labels[depth] || `L${depth}`;
      layerRings.appendChild(label);
    });
  }

  function getHighlightContext() {
    if (state.spotlightTheoremId) {
      const thm = theoremsById.get(state.spotlightTheoremId);
      const focalIds = new Set();
      thm.connections.forEach((conn) => {
        getSameContinentDagAncestors(conn.concept_id).forEach((anc) => focalIds.add(anc.id));
      });
      return { mode: "theorem", theorem: thm, focalNodeIds: focalIds };
    }

    if (state.activeAxiomId) {
      const ax = axiomsById.get(state.activeAxiomId);
      const focalIds = new Set();
      ax.affected_concepts.forEach((cid) => {
        getSameContinentDagAncestors(cid).forEach((anc) => focalIds.add(anc.id));
      });
      return { mode: "axiom", axiom: ax, focalNodeIds: focalIds };
    }

    if (state.activeAppDomainId) {
      const dom = appDomainsById.get(state.activeAppDomainId);
      const focalIds = new Set();
      const matchedNodeIds = new Set();
      (conceptsByAppDomain.get(dom.id) || []).forEach(({ node }) => {
        matchedNodeIds.add(node.id);
        getSameContinentDagAncestors(node.id).forEach((anc) => focalIds.add(anc.id));
      });
      return { mode: "app", domain: dom, focalNodeIds: focalIds, matchedNodeIds };
    }

    return { mode: "explore", focalNodeIds: null };
  }

  function getSpotlightZoomComp(scaleOverride = null) {
    if (scaleOverride === null && state.lockedSpotlightZc) {
      return state.lockedSpotlightZc;
    }
    const refScale = Math.max(
      0.14,
      scaleOverride !== null
        ? scaleOverride
        : state.targetCamera
        ? state.targetCamera.scale
        : state.camera.scale
    );
    const rect = viewport.getBoundingClientRect();
    const isCompactVp = rect.width > 0 && rect.width < 600;
    const maxZc = isCompactVp
      ? 2.45
      : rect.width > 0
      ? Math.min(3.2, Math.max(1.6, (rect.width - 60) / 390))
      : 3.1;
    return refScale < 0.96
      ? Math.min(maxZc, 0.96 / refScale)
      : Math.max(0.68, Math.pow(0.96 / refScale, 0.45));
  }

  function renderScene() {
    const visibleNodes = getVisibleNodes();
    const visibleIds = new Set(visibleNodes.map((n) => n.id));
    const maxVisibleDepth = visibleNodes.reduce((m, n) => Math.max(m, n.depth), 1);
    const ctx = getHighlightContext();
    const isFocalMode = ctx.mode === "theorem" || ctx.mode === "axiom";
    const zc = isFocalMode ? getSpotlightZoomComp() : 1;
    const spotlightWorldBoxes = [];
    const T = ui();

    layerRings.querySelectorAll("[data-depth]").forEach((el) => {
      const d = Number(el.getAttribute("data-depth"));
      el.style.opacity = d <= Math.max(2, maxVisibleDepth) ? "1" : "0.2";
    });

    // A. Bundled Inter-Continent Gravity Chords
    layerBundled.innerHTML = "";
    if (ctx.mode === "explore") {
      const pairMap = new Map();
      DATA.theorems.forEach((thm) => {
        const conts = Array.from(
          new Set(
            thm.connections
              .map((c) => nodesById.get(c.concept_id)?.continent_id)
              .filter(Boolean)
          )
        ).sort();

        for (let i = 0; i < conts.length; i++) {
          for (let j = i + 1; j < conts.length; j++) {
            const key = `${conts[i]}__${conts[j]}`;
            if (!pairMap.has(key)) {
              pairMap.set(key, { a: conts[i], b: conts[j], theorems: [] });
            }
            pairMap.get(key).theorems.push(thm);
          }
        }
      });

      pairMap.forEach((bundle) => {
        const na = nodesById.get(bundle.a);
        const nb = nodesById.get(bundle.b);
        if (!na || !nb) return;
        const cx = (na.x + nb.x) * 0.16;
        const cy = (na.y + nb.y) * 0.16;
        const path = createSvgEl("path", {
          d: `M ${na.x.toFixed(1)} ${na.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${nb.x.toFixed(1)} ${nb.y.toFixed(1)}`,
          class: "gravity-bundle",
          "stroke-width": Math.min(4.8, 0.9 + bundle.theorems.length * 0.05)
        });
        const title = createSvgEl("title");
        title.textContent = `${L(na, "title")} ↔ ${L(nb, "title")}: ${bundle.theorems.length} ${T.bridgesUnit} (${L(bundle.theorems[0], "title")})`;
        path.appendChild(title);
        path.addEventListener("click", (e) => {
          e.stopPropagation();
          activateTheoremSpotlight(bundle.theorems[0].id);
        });
        layerBundled.appendChild(path);
      });
    }

    // B. Vertical Hierarchy & Multi-Parent DAG Merge Edges
    layerVertical.innerHTML = "";
    visibleNodes.forEach((node) => {
      if (node.parent_id && visibleIds.has(node.parent_id)) {
        const parent = nodesById.get(node.parent_id);
        const dimmed =
          ctx.focalNodeIds &&
          !(ctx.focalNodeIds.has(node.id) && ctx.focalNodeIds.has(parent.id));

        const midR = (Math.hypot(parent.x, parent.y) + Math.hypot(node.x, node.y)) * 0.5;
        const ctrlX = Math.cos(node.angle) * midR;
        const ctrlY = Math.sin(node.angle) * midR;

        const edge = createSvgEl("path", {
          d: `M ${parent.x.toFixed(1)} ${parent.y.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${node.x.toFixed(1)} ${node.y.toFixed(1)}`,
          stroke: node.color,
          "stroke-width": dimmed ? "1.1" : node.depth <= 2 ? "2.4" : "1.75",
          "stroke-opacity": dimmed ? "0.16" : "0.62",
          class: `vertical-edge${dimmed ? " dimmed" : ""}`
        });
        layerVertical.appendChild(edge);
      }

      // Draw co_parents DAG derivation merges (2-tier: same-continent always when visible; cross-continent on focus/spotlight)
      if (Array.isArray(node.co_parents) && node.co_parents.length > 0) {
        node.co_parents.forEach((cpId) => {
          if (!visibleIds.has(cpId)) return;
          const cp = nodesById.get(cpId);
          if (!cp) return;
          const sameCont = cp.continent_id === node.continent_id;
          const isNodeOrParentSelected =
            state.selectedNodeId === node.id || state.selectedNodeId === cp.id;
          const bothFocal =
            ctx.focalNodeIds && ctx.focalNodeIds.has(node.id) && ctx.focalNodeIds.has(cp.id);

          if (!sameCont && !isNodeOrParentSelected) {
            return;
          }

          const dimmed = Boolean(ctx.focalNodeIds && !bothFocal && !isNodeOrParentSelected);
          let ctrlX;
          let ctrlY;

          if (sameCont) {
            let dAng = node.angle - cp.angle;
            while (dAng > Math.PI) dAng -= Math.PI * 2;
            while (dAng < -Math.PI) dAng += Math.PI * 2;
            const midR = (Math.hypot(cp.x, cp.y) + Math.hypot(node.x, node.y)) * 0.5;
            const ctrlAng = cp.angle + dAng * 0.55;
            ctrlX = Math.cos(ctrlAng) * midR;
            ctrlY = Math.sin(ctrlAng) * midR;
          } else {
            ctrlX = (cp.x + node.x) * 0.36;
            ctrlY = (cp.y + node.y) * 0.36;
          }

          const attrs = {
            d: `M ${cp.x.toFixed(1)} ${cp.y.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${node.x.toFixed(1)} ${node.y.toFixed(1)}`,
            stroke: sameCont ? node.color : cp.color,
            "stroke-width": dimmed ? "1.05" : isNodeOrParentSelected ? "2.05" : "1.65",
            "stroke-opacity": dimmed ? "0.14" : isNodeOrParentSelected ? "0.82" : sameCont ? "0.56" : "0.68",
            class: `vertical-edge co-parent-edge${dimmed ? " dimmed" : ""}`
          };
          if (!sameCont || cp.depth >= node.depth) {
            attrs["stroke-dasharray"] = sameCont ? "4.5 3.5" : "5.5 4";
          }
          const coEdge = createSvgEl("path", attrs);
          layerVertical.appendChild(coEdge);
        });
      }
    });

    function getNodeRadius(depth) {
      return depth === 1
        ? 34
        : depth === 2
        ? 17.5
        : depth === 3
        ? 13.8
        : depth === 4
        ? 11.4
        : depth === 5
        ? 10
        : depth === 6
        ? 9.2
        : depth === 7
        ? 8.6
        : 8.2;
    }

    // C. Concept & Continent Nodes
    layerNodes.innerHTML = "";
    const obstacles = [];
    const nodeLabelYMap = new Map();
    const spineLabelRecords = [];

    visibleNodes.forEach((node) => {
      const children = childrenById.get(node.id) || [];
      const isExpanded = state.expandedIds.has(node.id);
      const isSelected = state.selectedNodeId === node.id;
      const dimmed = Boolean(ctx.focalNodeIds && !ctx.focalNodeIds.has(node.id));

      const isBridgeEndpoint =
        (ctx.mode === "theorem" &&
          ctx.theorem.connections.some((c) => c.concept_id === node.id)) ||
        (ctx.mode === "axiom" &&
          ctx.axiom.affected_concepts.includes(node.id)) ||
        (ctx.mode === "app" && ctx.matchedNodeIds.has(node.id));

      const usesFocalCallout = isFocalMode && isBridgeEndpoint && !dimmed;
      const radius = getNodeRadius(node.depth);

      const g = createSvgEl("g", {
        class: `node-group${dimmed ? " dimmed" : ""}${usesFocalCallout ? " is-focal-endpoint" : ""}`,
        transform: `translate(${node.x.toFixed(1)}, ${node.y.toFixed(1)})`
      });

      if (isSelected || isBridgeEndpoint) {
        const haloColor =
          ctx.mode === "theorem"
            ? ctx.theorem.status === "proven"
              ? "#fbbf24"
              : "#e879f9"
            : ctx.mode === "axiom"
            ? "#34d399"
            : ctx.mode === "app"
            ? ctx.domain.color
            : "#ffffff";
        const haloBoost = usesFocalCallout ? Math.pow(zc, 0.36) : 1;
        const halo = createSvgEl("circle", {
          r: radius + 7.5 * haloBoost,
          fill: "none",
          stroke: haloColor,
          "stroke-width": (isBridgeEndpoint ? 2.8 : 2) * haloBoost,
          filter: "url(#glow-soft)"
        });
        g.appendChild(halo);
      }

      const circle = createSvgEl("circle", {
        r: radius,
        fill: node.depth === 1 ? "rgba(10, 16, 36, 0.94)" : "rgba(12, 20, 44, 0.94)",
        stroke: node.color,
        "stroke-width": node.depth === 1 ? "3.2" : "2.1",
        class: "node-core"
      });
      g.appendChild(circle);

      const innerFill = createSvgEl("circle", {
        r: radius - 2.8,
        fill: node.color,
        "fill-opacity": node.depth === 1 ? "0.22" : isExpanded ? "0.28" : "0.15"
      });
      g.appendChild(innerFill);

      if (node.depth === 1) {
        const sym = createSvgEl("text", {
          x: 0,
          y: 1,
          "text-anchor": "middle",
          "dominant-baseline": "central",
          fill: node.color,
          "font-size": "13.5px",
          "font-weight": "800",
          "pointer-events": "none"
        });
        sym.textContent = node.symbol;
        g.appendChild(sym);
      } else {
        const dTxt = createSvgEl("text", {
          x: 0,
          y: 0.5,
          "text-anchor": "middle",
          "dominant-baseline": "central",
          fill: node.color,
          "font-size": node.depth >= 10 ? "6.6px" : radius >= 14 ? "9.5px" : "7.8px",
          "font-weight": "700",
          "pointer-events": "none"
        });
        dTxt.textContent = `L${node.depth}`;
        g.appendChild(dTxt);
      }

      if (children.length > 0 && !isExpanded) {
        const bx = radius * 0.75;
        const by = -radius * 0.75;
        const badgeBg = createSvgEl("circle", {
          cx: bx,
          cy: by,
          r: 8.5,
          fill: node.color,
          stroke: "#020617",
          "stroke-width": "1.5"
        });
        const badgeTxt = createSvgEl("text", {
          x: bx,
          y: by,
          class: "expand-badge"
        });
        badgeTxt.textContent = `+${children.length}`;
        g.appendChild(badgeBg);
        g.appendChild(badgeTxt);
      }

      let fontPx = node.depth === 1 ? 13 : node.depth === 2 ? 11.2 : 10.2;
      if (isFocalMode && !dimmed && !usesFocalCallout) {
        fontPx =
          node.depth === 1
            ? 13.6 * Math.min(2.3, Math.pow(zc, 0.82))
            : 10.2 * Math.min(1.55, Math.pow(zc, 0.5));
      } else if (!isFocalMode && isSelected) {
        fontPx = Math.max(fontPx, 13.5);
      }

      const titleText = L(node, "title");
      let localLabelY = radius + (node.depth === 1 ? 17 * Math.pow(zc, 0.35) : 13);

      if (!dimmed) {
        const circlePad = isFocalMode
          ? (usesFocalCallout ? 21 : 14) * Math.pow(zc, 0.78)
          : isBridgeEndpoint
          ? 11
          : 6;
        obstacles.push({
          x: node.x,
          y: node.y,
          w: (radius + circlePad) * 2,
          h: (radius + circlePad) * 2,
          isCircle: true,
          isPrimaryCircle: Boolean(usesFocalCallout || node.depth === 1)
        });

        if (!usesFocalCallout) {
          const lblW = approxSvgTextWidth(titleText, fontPx) + 14;
          const lblH = fontPx + 7;
          let worldLblY = node.y + localLabelY - 3;

          if (isFocalMode) {
            for (let pass = 0; pass < 4; pass++) {
              let hit = false;
              for (const ob of obstacles) {
                if (
                  Math.abs(node.x - ob.x) < (lblW + ob.w) / 2 &&
                  Math.abs(worldLblY - ob.y) < (lblH + ob.h) / 2
                ) {
                  worldLblY = ob.y + (lblH + ob.h) / 2 + 2;
                  hit = true;
                }
              }
              if (!hit) break;
            }
            localLabelY = worldLblY - node.y + 3;
          }

          nodeLabelYMap.set(node.id, node.y + localLabelY);
          if (node.depth === 1 || !isFocalMode) {
            obstacles.push({
              x: node.x,
              y: worldLblY,
              w: lblW,
              h: lblH,
              isLabel: true
            });
          }
        }
      }

      if (!usesFocalCallout) {
        const isMutedSpine = isFocalMode && !dimmed && node.depth >= 2;
        const lbl = createSvgEl("text", {
          x: 0,
          y: localLabelY.toFixed(1),
          "font-size": `${fontPx.toFixed(1)}px`,
          class: `node-label${isMutedSpine ? " spine-muted" : ""}`
        });
        lbl.textContent = titleText;
        g.appendChild(lbl);

        if (isMutedSpine) {
          spineLabelRecords.push({
            el: lbl,
            x: node.x,
            y: node.y + localLabelY - fontPx * 0.35,
            w: approxSvgTextWidth(titleText, fontPx) + 10,
            h: fontPx + 6
          });
        }
      }

      if (node.depth === 1 && !isExpanded && !dimmed) {
        const sub = createSvgEl("text", {
          x: 0,
          y: (localLabelY + 14).toFixed(1),
          class: "node-sublabel"
        });
        const totalSub = descendantCountByNode.get(node.id) || 0;
        const thmCount = (subtreeTheoremsByNode.get(node.id) || []).length;
        sub.textContent = `${totalSub} ${T.conceptsUnit} · ${thmCount} ${T.bridgesUnit}`;
        g.appendChild(sub);
      }

      g.addEventListener("click", (e) => {
        e.stopPropagation();
        handleNodeClick(node.id);
      });

      layerNodes.appendChild(g);
    });

    // D. Horizontal Bridges, Theorem Hubs, Axiom Arcs & Application Lens Rays
    layerBridges.innerHTML = "";
    layerTheoremHubs.innerHTML = "";

    function solveFocalCards(cards) {
      const margin = 10 * zc;
      for (let iter = 0; iter < 165; iter++) {
        if (iter < 40) {
          for (const c of cards) {
            c.x += (c.initX - c.x) * 0.032;
            c.y += (c.initY - c.y) * 0.032;
          }
        }
        const softWeight = iter < 50 ? (1 - iter / 50) * 0.62 : 0;
        const labelWeight = iter < 115 ? 0.72 : 0;

        for (const c of cards) {
          // Detect vertical or horizontal sandwiching between 2+ circle obstacles (e.g. collinear radial spine dots)
          let hasAbove = false, hasBelow = false, hasLeft = false, hasRight = false;
          let sumCircleX = 0, sumCircleY = 0, hitCircles = 0;
          let maxCircleOx = 0, maxCircleOy = 0;

          for (const ob of obstacles) {
            if (!ob.isCircle) continue;
            const ox = (c.w + ob.w) * 0.5 + margin * 0.75 - Math.abs(c.x - ob.x);
            const oy = (c.h + ob.h) * 0.5 + margin * 0.75 - Math.abs(c.y - ob.y);
            if (ox > 0 && oy > 0) {
              hitCircles++;
              sumCircleX += ob.x;
              sumCircleY += ob.y;
              if (ox > maxCircleOx) maxCircleOx = ox;
              if (oy > maxCircleOy) maxCircleOy = oy;
              if (ob.y < c.y - 2) hasAbove = true;
              if (ob.y > c.y + 2) hasBelow = true;
              if (ob.x < c.x - 2) hasLeft = true;
              if (ob.x > c.x + 2) hasRight = true;
            }
          }

          if (hitCircles >= 2 && hasAbove && hasBelow) {
            const avgX = sumCircleX / hitCircles;
            const dirX = c.x >= avgX ? 1 : -1;
            c.x += dirX * Math.min(45 * zc, maxCircleOx * 0.45 + 6 * zc);
          } else if (hitCircles >= 2 && hasLeft && hasRight) {
            const avgY = sumCircleY / hitCircles;
            const dirY = c.y >= avgY ? 1 : -1;
            c.y += dirY * Math.min(45 * zc, maxCircleOy * 0.45 + 6 * zc);
          }

          for (const ob of obstacles) {
            let wFactor = 0.88;
            if (ob.soft) {
              if (softWeight <= 0) continue;
              wFactor = softWeight;
            } else if (ob.isLabel) {
              if (labelWeight <= 0) continue;
              wFactor = labelWeight;
            } else if (ob.isCircle && !ob.isPrimaryCircle && iter >= 120) {
              // In the final convergence phase, let cards slide freely over minor intermediate spine dots if needed to clear primary endpoints & other cards
              continue;
            }
            const overlapX = (c.w + ob.w) * 0.5 + margin - Math.abs(c.x - ob.x);
            const overlapY = (c.h + ob.h) * 0.5 + margin - Math.abs(c.y - ob.y);
            if (overlapX > 0 && overlapY > 0) {
              if (overlapY <= overlapX) {
                c.y += (c.y >= ob.y ? 1 : -1) * overlapY * wFactor;
              } else {
                c.x += (c.x >= ob.x ? 1 : -1) * overlapX * wFactor;
              }
            }
          }
        }

        for (let i = 0; i < cards.length; i++) {
          for (let j = i + 1; j < cards.length; j++) {
            const a = cards[i];
            const b = cards[j];
            const overlapX = (a.w + b.w) * 0.5 + margin - Math.abs(a.x - b.x);
            const overlapY = (a.h + b.h) * 0.5 + margin - Math.abs(a.y - b.y);
            if (overlapX > 0 && overlapY > 0) {
              if (overlapY <= overlapX) {
                const sign = a.y <= b.y ? -1 : 1;
                a.y += sign * (overlapY * 0.58);
                b.y -= sign * (overlapY * 0.58);
              } else {
                const sign = a.x <= b.x ? -1 : 1;
                a.x += sign * (overlapX * 0.58);
                b.x -= sign * (overlapX * 0.58);
              }
            }
          }
        }
      }

      // Final strict card-vs-card polish passes guaranteeing 0.0px card-card overlap even in dense 6-card single-sector clusters
      for (let polish = 0; polish < 18; polish++) {
        let movedAny = false;
        for (let i = 0; i < cards.length; i++) {
          for (let j = i + 1; j < cards.length; j++) {
            const a = cards[i];
            const b = cards[j];
            const overlapX = (a.w + b.w) * 0.5 + margin * 0.85 - Math.abs(a.x - b.x);
            const overlapY = (a.h + b.h) * 0.5 + margin * 0.85 - Math.abs(a.y - b.y);
            if (overlapX > 0 && overlapY > 0) {
              movedAny = true;
              if (overlapY <= overlapX) {
                const sign = a.y <= b.y ? -1 : 1;
                a.y += sign * (overlapY * 0.55);
                b.y -= sign * (overlapY * 0.55);
              } else {
                const sign = a.x <= b.x ? -1 : 1;
                a.x += sign * (overlapX * 0.55);
                b.x -= sign * (overlapX * 0.55);
              }
            }
          }
        }
        if (!movedAny) break;
      }
    }

    const activeTheoremsToRender = [];
    if (ctx.mode === "theorem") {
      activeTheoremsToRender.push({
        thm: ctx.theorem,
        isSpotlight: true,
        endpoints: ctx.theorem.connections.filter((c) => visibleIds.has(c.concept_id))
      });
    } else if (ctx.mode === "explore" && state.autoBridges) {
      DATA.theorems.forEach((thm) => {
        if (!thm.featured || activeTheoremsToRender.length >= 48) return;
        const visConns = thm.connections.filter((c) => visibleIds.has(c.concept_id));
        if (visConns.length >= 2) {
          activeTheoremsToRender.push({
            thm,
            isSpotlight: false,
            endpoints: visConns
          });
        }
      });
    }

    activeTheoremsToRender.forEach(({ thm, isSpotlight, endpoints }) => {
      if (endpoints.length === 0) return;

      let sx = 0;
      let sy = 0;
      endpoints.forEach((ep) => {
        const n = nodesById.get(ep.concept_id);
        sx += n.x;
        sy += n.y;
      });
      let hx = (sx / endpoints.length) * (isSpotlight ? 0.18 : 0.44);
      let hy = (sy / endpoints.length) * (isSpotlight ? 0.18 : 0.44);

      if (isSpotlight) {
        const maxHubR = 115;
        const hr = Math.hypot(hx, hy);
        if (hr > maxHubR) {
          hx = (hx / hr) * maxHubR;
          hy = (hy / hr) * maxHubR;
        }
      } else {
        const angleShift = (thm.number * 2.39996) % (Math.PI * 2);
        hx += Math.cos(angleShift) * 38;
        hy += Math.sin(angleShift) * 38;
      }

      const strokeColor = thm.status === "proven" ? "#fbbf24" : "#e879f9";
      const thmTitleStr = L(thm, "title");
      const starScale = isSpotlight ? Math.min(1.65, Math.pow(zc, 0.5)) : 1;
      const starR = (isSpotlight ? 24 : 12.5) * starScale;

      if (isSpotlight) {
        obstacles.push({ x: hx, y: hy, w: (starR + 10 * zc) * 2, h: (starR + 10 * zc) * 2, isCircle: true, isPrimaryCircle: true });
        // Register active vertical hierarchy segments so callout cards avoid vertical spine lines when space permits
        visibleNodes.forEach((vn) => {
          if (!vn.parent_id || !visibleIds.has(vn.parent_id)) return;
          if (ctx.focalNodeIds && !(ctx.focalNodeIds.has(vn.id) && ctx.focalNodeIds.has(vn.parent_id))) return;
          const vp = nodesById.get(vn.parent_id);
          obstacles.push({
            x: (vp.x + vn.x) * 0.5,
            y: (vp.y + vn.y) * 0.5,
            w: 18 * Math.min(1.6, zc),
            h: 18 * Math.min(1.6, zc),
            soft: true
          });
        });
      }

      // Group close-angle endpoints (e.g. parent-child L7 & L8 on the same radial ray) so their bridge arcs fan apart symmetrically
      const epMeta = endpoints.map((ep) => {
        const target = nodesById.get(ep.concept_id);
        return { ep, target, angle: target.angle, depth: target.depth };
      });
      if (isSpotlight) {
        epMeta.sort((a, b) => a.angle - b.angle || a.depth - b.depth);
      }

      const rayClusters = [];
      epMeta.forEach((item) => {
        const prev = rayClusters[rayClusters.length - 1];
        if (
          isSpotlight &&
          prev &&
          Math.min(
            Math.abs(item.angle - prev[0].angle),
            Math.PI * 2 - Math.abs(item.angle - prev[0].angle)
          ) < 0.34
        ) {
          prev.push(item);
        } else {
          rayClusters.push([item]);
        }
      });

      rayClusters.forEach((cluster, cIdx) => {
        cluster.forEach((item, idxInRay) => {
          if (!isSpotlight) {
            item.bendSign = 1;
            item.bendScale = 1;
            item.hasOuterRaySibling = false;
            return;
          }
          if (cluster.length === 1) {
            // Bow away from origin-ray collinearity, alternating across clusters
            const cross = hx * Math.sin(item.angle) - hy * Math.cos(item.angle);
            item.bendSign = Math.abs(cross) > 12 ? (cross >= 0 ? 1 : -1) : cIdx % 2 === 0 ? 1 : -1;
            item.bendScale = 1.0;
            item.hasOuterRaySibling = false;
          } else {
            // Alternate sides (+1, -1, +1.45, -1.45) so collinear L7/L8 arcs arch cleanly around the ancestor spine
            item.bendSign = idxInRay % 2 === 0 ? 1 : -1;
            item.bendScale = 1.05 + Math.floor(idxInRay / 2) * 0.42;
            item.hasOuterRaySibling = idxInRay < cluster.length - 1;
          }
        });
      });

      const calloutCards = [];

      epMeta.forEach(({ ep, target, bendSign, bendScale, hasOuterRaySibling }) => {
        const mx = (hx + target.x) / 2;
        const my = (hy + target.y) / 2;
        const dx = target.x - hx;
        const dy = target.y - hy;
        const norm = Math.hypot(dx, dy) || 1;
        const nx = -dy / norm;
        const ny = dx / norm;

        const bendMag = isSpotlight
          ? Math.min(310, Math.max(95, norm * 0.21)) * bendScale
          : 20;
        const bend = bendSign * bendMag;
        const cx = mx + nx * bend;
        const cy = my + ny * bend;

        const arc = createSvgEl("path", {
          d: `M ${hx.toFixed(1)} ${hy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${target.x.toFixed(1)} ${target.y.toFixed(1)}`,
          class: `bridge-arc ${thm.status}`,
          "stroke-width": isSpotlight ? (2.8 * Math.pow(zc, 0.25)).toFixed(2) : "1.6",
          "stroke-opacity": isSpotlight ? "0.92" : "0.5",
          filter: isSpotlight ? "url(#glow-gold)" : ""
        });
        layerBridges.appendChild(arc);

        if (isSpotlight) {
          // Sample interior points along the quadratic Bézier bridge curve as soft obstacles
          const arcObSize = 20 * Math.min(1.65, zc);
          for (let s = 2; s <= 14; s++) {
            const t = s / 16;
            const omt = 1 - t;
            const bx = omt * omt * hx + 2 * omt * t * cx + t * t * target.x;
            const by = omt * omt * hy + 2 * omt * t * cy + t * t * target.y;
            obstacles.push({ x: bx, y: by, w: arcObSize, h: arcObSize, soft: true });
          }

          const isCompactSpot = viewport.clientWidth > 0 && viewport.clientWidth < 600;
          const r = getNodeRadius(target.depth);
          const titleStr = L(target, "title");
          const roleStr = isCompactSpot ? "" : L(ep, "role");
          const layerStr = `L${target.depth}`;
          const titleFont = 16.8 * zc;
          const layerFont = 12.6 * zc;
          const roleFont = 12.2 * zc;

          const chipW = approxSvgTextWidth(layerStr, layerFont) + 13 * zc;
          const chipH = 19 * zc;
          const gap = 8 * zc;
          const titleW = approxSvgTextWidth(titleStr, titleFont);
          const line1W = chipW + gap + titleW;
          const line2W = roleStr ? approxSvgTextWidth(roleStr, roleFont) : 0;

          const cardW = Math.max(108 * zc, Math.max(line1W, line2W) + 30 * zc);
          const cardH = roleStr ? 52 * zc : 35 * zc;

          let initX;
          let initY;
          if (hasOuterRaySibling) {
            initX = target.x + nx * bendSign * (cardW * 0.54 + r + 18 * zc);
            initY = target.y + ny * bendSign * (28 * zc);
          } else {
            initX = target.x + Math.cos(target.angle) * (cardW * 0.34 + r + 20 * zc);
            initY = target.y + Math.sin(target.angle) * (cardH * 0.54 + r + 20 * zc);
          }

          calloutCards.push({
            isHubCard: false,
            target,
            anchorX: target.x,
            anchorY: target.y,
            anchorR: r + 7.5 * Math.pow(zc, 0.36),
            initX,
            initY,
            x: initX,
            y: initY,
            w: cardW,
            h: cardH,
            titleStr,
            roleStr,
            layerStr,
            titleFont,
            layerFont,
            roleFont,
            chipW,
            chipH,
            gap,
            titleW,
            line1W
          });
        }
      });

      if (isSpotlight) {
        const isCompactSpot = viewport.clientWidth > 0 && viewport.clientWidth < 600;
        const hubDisplayTitle =
          isCompactSpot && thmTitleStr.length > 20
            ? `${thmTitleStr.slice(0, 19)}…`
            : thmTitleStr;
        const hubFont = (isCompactSpot ? 16.5 : 18.0) * zc;
        const hubSym = thm.status === "proven" ? "★ " : "◈ ";
        const hubW = approxSvgTextWidth(hubSym + hubDisplayTitle, hubFont) + 34 * zc;
        const hubH = 38 * zc;
        const candOffsets = [
          [0, -(starR + hubH * 0.5 + 14 * zc)],
          [0, +(starR + hubH * 0.5 + 14 * zc)],
          [-(starR + hubW * 0.5 + 14 * zc), 0],
          [+(starR + hubW * 0.5 + 14 * zc), 0],
          [-(hubW * 0.38 + 16 * zc), -(starR + hubH * 0.5 + 16 * zc)],
          [+(hubW * 0.38 + 16 * zc), -(starR + hubH * 0.5 + 16 * zc)],
          [-(hubW * 0.38 + 16 * zc), +(starR + hubH * 0.5 + 16 * zc)],
          [+(hubW * 0.38 + 16 * zc), +(starR + hubH * 0.5 + 16 * zc)],
          [0, -(starR + hubH * 0.5 + 105 * zc)],
          [0, +(starR + hubH * 0.5 + 105 * zc)],
          [-(starR + hubW * 0.5 + 75 * zc), -40 * zc],
          [+(starR + hubW * 0.5 + 75 * zc), -40 * zc],
          [-(starR + hubW * 0.5 + 75 * zc), +40 * zc],
          [+(starR + hubW * 0.5 + 75 * zc), +40 * zc]
        ];

        let bestHubX = hx;
        let bestHubY = hy - starR - hubH * 0.5 - 14 * zc;
        let bestScore = Infinity;
        const testPad = 10 * zc;

        for (const [dx, dy] of candOffsets) {
          const cx = hx + dx;
          const cy = hy + dy;
          let score = Math.hypot(dx, dy) * 1.3;
          for (const ob of obstacles) {
            const ox = (hubW + ob.w) * 0.5 + testPad - Math.abs(cx - ob.x);
            const oy = (hubH + ob.h) * 0.5 + testPad - Math.abs(cy - ob.y);
            if (ox > 0 && oy > 0) {
              score += ox * oy * (ob.soft ? 3 : 24);
            }
          }
          for (const ec of calloutCards) {
            const ox = (hubW + ec.w) * 0.5 + testPad - Math.abs(cx - ec.x);
            const oy = (hubH + ec.h) * 0.5 + testPad - Math.abs(cy - ec.y);
            if (ox > 0 && oy > 0) {
              score += ox * oy * 22;
            }
          }
          if (score < bestScore) {
            bestScore = score;
            bestHubX = cx;
            bestHubY = cy;
          }
        }

        calloutCards.unshift({
          isHubCard: true,
          anchorX: hx,
          anchorY: hy,
          anchorR: starR,
          initX: bestHubX,
          initY: bestHubY,
          x: bestHubX,
          y: bestHubY,
          w: hubW,
          h: hubH,
          hubFont,
          hubSym,
          titleStr: hubDisplayTitle
        });
      }

      const hub = createSvgEl("g", {
        class: "theorem-hub",
        transform: `translate(${hx.toFixed(1)}, ${hy.toFixed(1)})`
      });

      const outerHalo = createSvgEl("circle", {
        r: starR.toFixed(1),
        fill: thm.status === "proven" ? "rgba(251, 191, 36, 0.22)" : "rgba(232, 121, 249, 0.22)",
        stroke: strokeColor,
        "stroke-width": isSpotlight ? (2.5 * Math.pow(zc, 0.3)).toFixed(2) : "1.4",
        filter: "url(#glow-gold)"
      });
      hub.appendChild(outerHalo);

      const starTxt = createSvgEl("text", {
        x: 0,
        y: isSpotlight ? 1 : 0.5,
        "text-anchor": "middle",
        "dominant-baseline": "central",
        fill: strokeColor,
        "font-size": `${(isSpotlight ? 17 * starScale : 11).toFixed(1)}px`,
        "font-weight": "800"
      });
      starTxt.textContent = thm.status === "proven" ? "★" : "◈";
      hub.appendChild(starTxt);

      if (!isSpotlight && endpoints.length >= 3) {
        const titleLbl = createSvgEl("text", {
          x: 0,
          y: 24,
          fill: strokeColor,
          class: "theorem-hub-label"
        });
        titleLbl.textContent = thmTitleStr;
        hub.appendChild(titleLbl);
      }

      const tip = createSvgEl("title");
      tip.textContent = `${thmTitleStr} (${endpoints.length}/${thm.connections.length})`;
      hub.appendChild(tip);

      hub.addEventListener("click", (e) => {
        e.stopPropagation();
        activateTheoremSpotlight(thm.id);
      });

      layerTheoremHubs.appendChild(hub);

      if (calloutCards.length > 0) {
        solveFocalCards(calloutCards);

        calloutCards.forEach((c) => {
          spotlightWorldBoxes.push({
            minX: c.x - c.w * 0.5,
            maxX: c.x + c.w * 0.5,
            minY: c.y - c.h * 0.5,
            maxY: c.y + c.h * 0.5
          });
        });

        // Hide any muted intermediate spine label that intersects an emphasized callout card
        spineLabelRecords.forEach((sp) => {
          for (const c of calloutCards) {
            if (
              Math.abs(sp.x - c.x) < (sp.w + c.w) / 2 + 4 * zc &&
              Math.abs(sp.y - c.y) < (sp.h + c.h) / 2 + 4 * zc
            ) {
              sp.el.setAttribute("opacity", "0");
              break;
            }
          }
        });

        calloutCards.forEach((c) => {
          const dx = c.x - c.anchorX;
          const dy = c.y - c.anchorY;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist > c.anchorR + 4 * zc) {
            const sx1 = c.anchorX + (dx / dist) * (c.anchorR + 2 * zc);
            const sy1 = c.anchorY + (dy / dist) * (c.anchorR + 2 * zc);
            const leader = createSvgEl("line", {
              x1: sx1.toFixed(1),
              y1: sy1.toFixed(1),
              x2: c.x.toFixed(1),
              y2: c.y.toFixed(1),
              stroke: c.isHubCard ? strokeColor : c.target.color,
              "stroke-width": (1.8 * Math.pow(zc, 0.35)).toFixed(2),
              "stroke-dasharray": `${(4.5 * Math.pow(zc, 0.4)).toFixed(1)} ${(3.5 * Math.pow(zc, 0.4)).toFixed(1)}`,
              "stroke-opacity": "0.85"
            });
            layerBridges.appendChild(leader);
          }

          if (c.isHubCard) {
            const hubCardG = createSvgEl("g", {
              class: "spotlight-callout-group spotlight-hub-card",
              transform: `translate(${c.x.toFixed(1)}, ${c.y.toFixed(1)})`
            });
            const rect = createSvgEl("rect", {
              x: (-c.w / 2).toFixed(1),
              y: (-c.h / 2).toFixed(1),
              width: c.w.toFixed(1),
              height: c.h.toFixed(1),
              rx: (11 * zc).toFixed(1),
              ry: (11 * zc).toFixed(1),
              class: "spotlight-hub-bg",
              stroke: strokeColor,
              "stroke-width": (2.3 * Math.pow(zc, 0.38)).toFixed(2),
              filter: "url(#glow-soft)"
            });
            const txt = createSvgEl("text", {
              x: 0,
              y: (0.5 * zc).toFixed(1),
              "text-anchor": "middle",
              "dominant-baseline": "central",
              "font-size": `${c.hubFont.toFixed(1)}px`,
              "font-weight": "800",
              "pointer-events": "none"
            });
            const spSym = createSvgEl("tspan", { fill: strokeColor });
            spSym.textContent = c.hubSym;
            const spTitle = createSvgEl("tspan", { fill: "#ffffff" });
            spTitle.textContent = c.titleStr;
            txt.appendChild(spSym);
            txt.appendChild(spTitle);

            hubCardG.appendChild(rect);
            hubCardG.appendChild(txt);
            hubCardG.addEventListener("click", (e) => {
              e.stopPropagation();
              state.selectedNodeId = null;
              renderInspectorTheorem(thm);
              updateMobilePreviewPill();
              if (isMobileViewport()) setMobileSheet("inspector");
            });
            layerTheoremHubs.appendChild(hubCardG);
          } else {
            const cardG = createSvgEl("g", {
              class: "spotlight-callout-group",
              transform: `translate(${c.x.toFixed(1)}, ${c.y.toFixed(1)})`
            });
            const rect = createSvgEl("rect", {
              x: (-c.w / 2).toFixed(1),
              y: (-c.h / 2).toFixed(1),
              width: c.w.toFixed(1),
              height: c.h.toFixed(1),
              rx: (10 * zc).toFixed(1),
              ry: (10 * zc).toFixed(1),
              class: "spotlight-callout-bg",
              stroke: c.target.color,
              "stroke-width": (2.0 * Math.pow(zc, 0.38)).toFixed(2)
            });
            cardG.appendChild(rect);

            const line1Y = c.roleStr ? -10.5 * zc : 0;
            const startX = -c.line1W / 2;

            const chipBg = createSvgEl("rect", {
              x: startX.toFixed(1),
              y: (line1Y - c.chipH / 2).toFixed(1),
              width: c.chipW.toFixed(1),
              height: c.chipH.toFixed(1),
              rx: (5 * zc).toFixed(1),
              ry: (5 * zc).toFixed(1),
              fill: "rgba(255, 255, 255, 0.13)",
              "pointer-events": "none"
            });
            const chipTxt = createSvgEl("text", {
              x: (startX + c.chipW / 2).toFixed(1),
              y: (line1Y + 0.5 * zc).toFixed(1),
              "text-anchor": "middle",
              "dominant-baseline": "central",
              fill: c.target.color,
              "font-size": `${c.layerFont.toFixed(1)}px`,
              "font-weight": "800",
              "pointer-events": "none"
            });
            chipTxt.textContent = c.layerStr;

            const titleTxt = createSvgEl("text", {
              x: (startX + c.chipW + c.gap + c.titleW / 2).toFixed(1),
              y: (line1Y + 0.5 * zc).toFixed(1),
              "text-anchor": "middle",
              "dominant-baseline": "central",
              fill: "#ffffff",
              "font-size": `${c.titleFont.toFixed(1)}px`,
              "font-weight": "800",
              "pointer-events": "none"
            });
            titleTxt.textContent = c.titleStr;

            cardG.appendChild(chipBg);
            cardG.appendChild(chipTxt);
            cardG.appendChild(titleTxt);

            if (c.roleStr) {
              const roleTxt = createSvgEl("text", {
                x: 0,
                y: (12.5 * zc).toFixed(1),
                "text-anchor": "middle",
                "dominant-baseline": "central",
                fill: thm.status === "proven" ? "#fde68a" : "#f5d0fe",
                "font-size": `${c.roleFont.toFixed(1)}px`,
                "font-weight": "650",
                "pointer-events": "none"
              });
              roleTxt.textContent = c.roleStr;
              cardG.appendChild(roleTxt);
            }

            cardG.addEventListener("click", (e) => {
              e.stopPropagation();
              handleNodeClick(c.target.id);
            });
            layerTheoremHubs.appendChild(cardG);
          }
        });
      }
    });

    // Axiom Root Tracing Arcs & Emphasized Endpoint Callout Cards
    if (ctx.mode === "axiom") {
      const anchor = nodesById.get(ctx.axiom.anchor_concept);
      const axCards = [];
      if (anchor && visibleIds.has(anchor.id)) {
        ctx.axiom.affected_concepts.forEach((cid) => {
          if (!visibleIds.has(cid)) return;
          const target = nodesById.get(cid);
          if (cid !== anchor.id) {
            const cx = (anchor.x + target.x) * 0.25;
            const cy = (anchor.y + target.y) * 0.25;
            const arc = createSvgEl("path", {
              d: `M ${anchor.x.toFixed(1)} ${anchor.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${target.x.toFixed(1)} ${target.y.toFixed(1)}`,
              fill: "none",
              stroke: "#34d399",
              "stroke-width": (2.5 * Math.pow(zc, 0.25)).toFixed(2),
              "stroke-dasharray": "6 4",
              filter: "url(#glow-soft)"
            });
            layerBridges.appendChild(arc);
          }

          const r = getNodeRadius(target.depth);
          const titleStr = L(target, "title");
          const layerStr = `L${target.depth}`;
          const titleFont = 16.2 * zc;
          const layerFont = 12.2 * zc;
          const chipW = approxSvgTextWidth(layerStr, layerFont) + 12 * zc;
          const chipH = 18.5 * zc;
          const gap = 8 * zc;
          const titleW = approxSvgTextWidth(titleStr, titleFont);
          const line1W = chipW + gap + titleW;
          const cardW = Math.max(100 * zc, line1W + 26 * zc);
          const cardH = 34 * zc;

          const initAxX = target.x + Math.cos(target.angle) * (cardW * 0.32 + r + 18 * zc);
          const initAxY = target.y + Math.sin(target.angle) * (cardH * 0.55 + r + 18 * zc);
          axCards.push({
            target,
            anchorX: target.x,
            anchorY: target.y,
            anchorR: r + 7.5 * Math.pow(zc, 0.36),
            initX: initAxX,
            initY: initAxY,
            x: initAxX,
            y: initAxY,
            w: cardW,
            h: cardH,
            titleStr,
            layerStr,
            titleFont,
            layerFont,
            chipW,
            chipH,
            gap,
            titleW,
            line1W,
            isRootAnchor: cid === anchor.id
          });
        });
      }

      if (axCards.length > 0) {
        solveFocalCards(axCards);

        spineLabelRecords.forEach((sp) => {
          for (const c of axCards) {
            if (
              Math.abs(sp.x - c.x) < (sp.w + c.w) / 2 + 4 * zc &&
              Math.abs(sp.y - c.y) < (sp.h + c.h) / 2 + 4 * zc
            ) {
              sp.el.setAttribute("opacity", "0");
              break;
            }
          }
        });

        axCards.forEach((c) => {
          spotlightWorldBoxes.push({
            minX: c.x - c.w * 0.5,
            maxX: c.x + c.w * 0.5,
            minY: c.y - c.h * 0.5,
            maxY: c.y + c.h * 0.5
          });
          const dx = c.x - c.anchorX;
          const dy = c.y - c.anchorY;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist > c.anchorR + 4 * zc) {
            const leader = createSvgEl("line", {
              x1: (c.anchorX + (dx / dist) * (c.anchorR + 2 * zc)).toFixed(1),
              y1: (c.anchorY + (dy / dist) * (c.anchorR + 2 * zc)).toFixed(1),
              x2: c.x.toFixed(1),
              y2: c.y.toFixed(1),
              stroke: "#34d399",
              "stroke-width": (1.7 * Math.pow(zc, 0.35)).toFixed(2),
              "stroke-dasharray": `${(4 * Math.pow(zc, 0.4)).toFixed(1)} ${(3 * Math.pow(zc, 0.4)).toFixed(1)}`,
              "stroke-opacity": "0.82"
            });
            layerBridges.appendChild(leader);
          }

          const cardG = createSvgEl("g", {
            class: "spotlight-callout-group",
            transform: `translate(${c.x.toFixed(1)}, ${c.y.toFixed(1)})`
          });
          const rect = createSvgEl("rect", {
            x: (-c.w / 2).toFixed(1),
            y: (-c.h / 2).toFixed(1),
            width: c.w.toFixed(1),
            height: c.h.toFixed(1),
            rx: (10 * zc).toFixed(1),
            ry: (10 * zc).toFixed(1),
            class: "spotlight-callout-bg",
            stroke: c.isRootAnchor ? "#34d399" : c.target.color,
            "stroke-width": ((c.isRootAnchor ? 2.5 : 1.9) * Math.pow(zc, 0.38)).toFixed(2)
          });
          const startX = -c.line1W / 2;
          const chipBg = createSvgEl("rect", {
            x: startX.toFixed(1),
            y: (-c.chipH / 2).toFixed(1),
            width: c.chipW.toFixed(1),
            height: c.chipH.toFixed(1),
            rx: (5 * zc).toFixed(1),
            ry: (5 * zc).toFixed(1),
            fill: "rgba(255, 255, 255, 0.13)",
            "pointer-events": "none"
          });
          const chipTxt = createSvgEl("text", {
            x: (startX + c.chipW / 2).toFixed(1),
            y: (0.5 * zc).toFixed(1),
            "text-anchor": "middle",
            "dominant-baseline": "central",
            fill: c.target.color,
            "font-size": `${c.layerFont.toFixed(1)}px`,
            "font-weight": "800",
            "pointer-events": "none"
          });
          chipTxt.textContent = c.layerStr;

          const titleTxt = createSvgEl("text", {
            x: (startX + c.chipW + c.gap + c.titleW / 2).toFixed(1),
            y: (0.5 * zc).toFixed(1),
            "text-anchor": "middle",
            "dominant-baseline": "central",
            fill: "#ffffff",
            "font-size": `${c.titleFont.toFixed(1)}px`,
            "font-weight": "800",
            "pointer-events": "none"
          });
          titleTxt.textContent = c.titleStr;

          cardG.appendChild(rect);
          cardG.appendChild(chipBg);
          cardG.appendChild(chipTxt);
          cardG.appendChild(titleTxt);
          cardG.addEventListener("click", (e) => {
            e.stopPropagation();
            handleNodeClick(c.target.id);
          });
          layerTheoremHubs.appendChild(cardG);
        });
      }
    }

    // Application Lens Central Beacon & Constellation Rays
    if (ctx.mode === "app") {
      const dom = ctx.domain;
      visibleNodes.forEach((node) => {
        if (!ctx.matchedNodeIds.has(node.id) || node.depth === 1) return;
        const cx = node.x * 0.3;
        const cy = node.y * 0.3 - 22;
        const ray = createSvgEl("path", {
          d: `M 0 0 Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${node.x.toFixed(1)} ${node.y.toFixed(1)}`,
          fill: "none",
          stroke: dom.color,
          "stroke-width": state.appLensCoreNodeIds.has(node.id) ? "2.1" : "1.2",
          "stroke-opacity": state.appLensCoreNodeIds.has(node.id) ? "0.62" : "0.28",
          "stroke-dasharray": "5 5"
        });
        layerBridges.appendChild(ray);
      });

      const appHub = createSvgEl("g", {
        class: "theorem-hub",
        transform: "translate(0, 0)"
      });
      const halo = createSvgEl("circle", {
        r: 28,
        fill: "rgba(10, 16, 36, 0.92)",
        stroke: dom.color,
        "stroke-width": "2.6",
        filter: "url(#glow-gold)"
      });
      const iconTxt = createSvgEl("text", {
        x: 0,
        y: 1,
        "text-anchor": "middle",
        "dominant-baseline": "central",
        "font-size": "20px"
      });
      iconTxt.textContent = dom.icon;
      const lbl = createSvgEl("text", {
        x: 0,
        y: 44,
        fill: dom.color,
        class: "theorem-hub-label"
      });
      lbl.textContent = L(dom, "title");
      appHub.appendChild(halo);
      appHub.appendChild(iconTxt);
      appHub.appendChild(lbl);
      appHub.addEventListener("click", (e) => {
        e.stopPropagation();
        renderInspectorAppDomain(dom);
      });
      layerTheoremHubs.appendChild(appHub);
    }

    if (isFocalMode) {
      obstacles.forEach((ob) => {
        if (ob.soft) return;
        spotlightWorldBoxes.push({
          minX: ob.x - ob.w * 0.5,
          maxX: ob.x + ob.w * 0.5,
          minY: ob.y - ob.h * 0.5,
          maxY: ob.y + ob.h * 0.5
        });
      });
      if (spotlightWorldBoxes.length > 0) {
        let bMinX = Infinity, bMaxX = -Infinity, bMinY = Infinity, bMaxY = -Infinity;
        spotlightWorldBoxes.forEach((b) => {
          if (b.minX < bMinX) bMinX = b.minX;
          if (b.maxX > bMaxX) bMaxX = b.maxX;
          if (b.minY < bMinY) bMinY = b.minY;
          if (b.maxY > bMaxY) bMaxY = b.maxY;
        });
        state.lastSpotlightWorldBounds = { minX: bMinX, maxX: bMaxX, minY: bMinY, maxY: bMaxY };
      } else {
        state.lastSpotlightWorldBounds = null;
      }
    } else {
      state.lastSpotlightWorldBounds = null;
    }

    hudStats.textContent = T.hudStats(visibleNodes.length, nodesById.size, maxVisibleDepth);
  }

  // =========================================================================
  // 7. ANIMATION LOOP & CAMERA
  // =========================================================================
  function requestTick() {
    if (!state.animating) {
      state.animating = true;
      requestAnimationFrame(tick);
    }
  }

  function applyCameraTransform() {
    const rect = viewport.getBoundingClientRect();
    const cx = rect.width / 2 + state.camera.x;
    const cy = rect.height / 2 + state.camera.y;
    worldRoot.setAttribute(
      "transform",
      `translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${state.camera.scale.toFixed(4)})`
    );
  }

  function tick() {
    let stillMoving = false;
    const ease = 0.2;

    nodesById.forEach((node) => {
      const dx = node.tx - node.x;
      const dy = node.ty - node.y;
      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        node.x += dx * ease;
        node.y += dy * ease;
        stillMoving = true;
      } else {
        node.x = node.tx;
        node.y = node.ty;
      }
    });

    if (state.targetCamera) {
      const dx = state.targetCamera.x - state.camera.x;
      const dy = state.targetCamera.y - state.camera.y;
      const ds = state.targetCamera.scale - state.camera.scale;
      if (Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4 || Math.abs(ds) > 0.002) {
        state.camera.x += dx * 0.18;
        state.camera.y += dy * 0.18;
        state.camera.scale += ds * 0.18;
        stillMoving = true;
      } else {
        state.camera = { ...state.targetCamera };
        state.targetCamera = null;
      }
    }

    applyCameraTransform();
    renderScene();

    if (stillMoving) {
      requestAnimationFrame(tick);
    } else {
      state.animating = false;
    }
  }

  function getSafeViewportInsets(rect) {
    let topSafe = 24;
    if (modeBanner && !modeBanner.classList.contains("hidden")) {
      const br = modeBanner.getBoundingClientRect();
      topSafe = br.height > 0 ? Math.max(66, br.bottom - rect.top + 14) : 70;
    } else if (state.spotlightTheoremId || state.activeAxiomId || state.activeAppDomainId) {
      topSafe = 70;
    }

    let bottomSafe = 48;
    const hudLegendEl = document.querySelector(".hud-legend");
    if (hudLegendEl) {
      const lr = hudLegendEl.getBoundingClientRect();
      if (lr.height > 0 && lr.top < rect.bottom) {
        bottomSafe = Math.max(bottomSafe, rect.bottom - lr.top + 12);
      } else {
        bottomSafe = Math.max(bottomSafe, 54);
      }
    }
    const hudZoomEl = document.querySelector(".hud-zoom");
    if (hudZoomEl) {
      const zr = hudZoomEl.getBoundingClientRect();
      if (zr.height > 0 && zr.top < rect.bottom) {
        bottomSafe = Math.max(bottomSafe, rect.bottom - zr.top + 12);
      }
    }
    const mobilePreviewEl = document.getElementById("mobile-preview-pill");
    if (mobilePreviewEl && !mobilePreviewEl.classList.contains("hidden")) {
      const pr = mobilePreviewEl.getBoundingClientRect();
      if (pr.height > 0 && pr.top < rect.bottom) {
        bottomSafe = Math.max(bottomSafe, rect.bottom - pr.top + 10);
      }
    }

    return { topSafe, bottomSafe, sideSafe: rect.width < 600 ? 14 : 26 };
  }

  function fitCameraToPoints(points, padding = 140) {
    if (!points || points.length === 0) return;
    const rect = viewport.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    points.forEach((p) => {
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y);
      maxY = Math.max(maxY, p.y);
    });

    const { topSafe, bottomSafe, sideSafe } = getSafeViewportInsets(rect);
    const usableW = Math.max(240, rect.width - sideSafe * 2);
    const usableH = Math.max(180, rect.height - topSafe - bottomSafe);

    const spanX = Math.max(360, maxX - minX + padding * 2);
    const spanY = Math.max(360, maxY - minY + padding * 2);
    const scale = Math.min(1.32, Math.max(0.13, Math.min(usableW / spanX, usableH / spanY)));
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    const safeCenterOffsetY = (topSafe - bottomSafe) * 0.5;

    state.targetCamera = {
      x: -midX * scale,
      y: safeCenterOffsetY - midY * scale,
      scale
    };
    requestTick();
  }

  // Fits the EXACT post-repulsion world bounding box of all spotlight callout cards & nodes cleanly between top banner and bottom HUD
  function fitSpotlightCameraExact() {
    const rect = viewport.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const savedPos = [];
    nodesById.forEach((n) => {
      savedPos.push({ n, x: n.x, y: n.y });
      n.x = n.tx;
      n.y = n.ty;
    });

    const rawInsets = getSafeViewportInsets(rect);
    const topSafe = rawInsets.topSafe + 8;
    const bottomSafe = rawInsets.bottomSafe + 8;
    const sideSafe = rect.width < 600 ? 24 : 40;
    const usableW = Math.max(220, rect.width - sideSafe * 2);
    const usableH = Math.max(170, rect.height - topSafe - bottomSafe);
    const safeCenterOffsetY = (topSafe - bottomSafe) * 0.5;

    state.lockedSpotlightZc = null;
    let nextCam = { x: 0, y: 0, scale: 0.72 };
    for (let pass = 0; pass < 4; pass++) {
      state.targetCamera = nextCam;
      renderScene();
      const b = state.lastSpotlightWorldBounds;
      if (!b) break;
      const spanX = Math.max(240, b.maxX - b.minX);
      const spanY = Math.max(200, b.maxY - b.minY);
      const targetScale = Math.min(1.24, Math.max(0.11, Math.min(usableW / spanX, usableH / spanY)));
      const nextScale = pass >= 1 ? nextCam.scale * 0.35 + targetScale * 0.65 : targetScale;
      const midX = (b.minX + b.maxX) * 0.5;
      const midY = (b.minY + b.maxY) * 0.5;
      nextCam = {
        x: -midX * nextScale,
        y: safeCenterOffsetY - midY * nextScale,
        scale: nextScale
      };
    }

    // Freeze `zc` at the converged scale, render once at frozen `zc`, and fit the exact frozen world box into `usableW × usableH`!
    state.targetCamera = nextCam;
    state.lockedSpotlightZc = getSpotlightZoomComp(nextCam.scale);
    renderScene();
    if (state.lastSpotlightWorldBounds) {
      const b = state.lastSpotlightWorldBounds;
      const spanX = Math.max(240, b.maxX - b.minX);
      const spanY = Math.max(200, b.maxY - b.minY);
      const exactScale = Math.min(1.24, Math.max(0.10, Math.min(usableW / spanX, usableH / spanY) * 0.985));
      const midX = (b.minX + b.maxX) * 0.5;
      const midY = (b.minY + b.maxY) * 0.5;
      nextCam = {
        x: -midX * exactScale,
        y: safeCenterOffsetY - midY * exactScale,
        scale: exactScale
      };
    }

    savedPos.forEach(({ n, x, y }) => {
      n.x = x;
      n.y = y;
    });

    state.targetCamera = nextCam;
    renderScene();
    requestTick();
  }

  function fitVisibleMap() {
    if (state.spotlightTheoremId || state.activeAxiomId) {
      fitSpotlightCameraExact();
      return;
    }
    const pts = getVisibleNodes().map((n) => ({ x: n.tx, y: n.ty }));
    fitCameraToPoints(pts, 150);
  }

  // =========================================================================
  // 8. FILTERING, RANDOM THEOREM, APPLICATION LENS & MODES
  // =========================================================================
  function matchesBilingual(obj, fields, q) {
    for (const f of fields) {
      if (obj[f] && String(obj[f]).toLowerCase().includes(q)) return true;
      if (obj[`${f}_ja`] && String(obj[`${f}_ja`]).toLowerCase().includes(q)) return true;
    }
    return false;
  }

  function matchesConceptApps(nodeId, q) {
    const hist = CONCEPT_HISTORY[nodeId];
    if (hist) {
      if (matchesBilingual(hist, ["era", "origins", "trivia"], q)) return true;
      const ctxs = [...(hist.contexts || []), ...(hist.contexts_ja || [])];
      if (ctxs.some((c) => String(c).toLowerCase().includes(q))) return true;
    }
    const app = CONCEPT_APPS[nodeId];
    if (!app) return false;
    if (matchesBilingual(app, ["essence"], q)) return true;
    if (Array.isArray(app.items)) {
      for (const it of app.items) {
        if (matchesBilingual(it, ["detail"], q)) return true;
        const dom = appDomainsById.get(it.domain);
        if (dom && matchesBilingual(dom, ["title"], q)) return true;
      }
    }
    return false;
  }

  function matchesTheoremApps(thm, q) {
    const hist = THEOREM_HISTORY[thm.id];
    if (hist) {
      if (matchesBilingual(hist, ["era", "origins", "trivia"], q)) return true;
      const ctxs = [...(hist.contexts || []), ...(hist.contexts_ja || [])];
      if (ctxs.some((c) => String(c).toLowerCase().includes(q))) return true;
    }
    const app = THEOREM_APPS[thm.id];
    if (app) {
      if (matchesBilingual(app, ["essence"], q)) return true;
      if (Array.isArray(app.items)) {
        for (const it of app.items) {
          if (matchesBilingual(it, ["detail"], q)) return true;
        }
      }
    }
    return false;
  }

  function getFilteredTheorems() {
    const q = state.sidebarQuery.trim().toLowerCase();
    const numMatch = q ? q.match(/^#?0*(\d{1,4})$/) : null;
    const targetNum = numMatch ? Number(numMatch[1]) : null;

    return DATA.theorems.filter((t) => {
      if (state.sectionFilter !== "all" && String(t.sec_num ?? 0) !== state.sectionFilter) {
        return false;
      }
      if (state.tierFilter !== "all") {
        if (state.tierFilter === "conjecture") {
          if (t.status !== "conjecture") return false;
        } else if (state.tierFilter === "viz") {
          if (!VIZ_BY_TARGET[t.id]) return false;
        } else if (String(t.tier) !== state.tierFilter) {
          return false;
        }
      }
      if (q) {
        const hitNum =
          targetNum !== null &&
          ((Array.isArray(t.ref_nums) && t.ref_nums.includes(targetNum)) ||
            t.number === targetNum);
        if (!hitNum && !matchesBilingual(t, ["title", "aha", "section"], q) && !matchesTheoremApps(t, q)) {
          return false;
        }
      }
      return true;
    });
  }

  function pickRandomTheorem(customPool = null) {
    let pool = customPool;
    if (!pool || pool.length === 0) {
      if (state.activeAppDomainId) {
        pool = (theoremsByAppDomain.get(state.activeAppDomainId) || []).map((x) => x.thm);
      } else {
        pool = getFilteredTheorems();
      }
    }
    if (!pool || pool.length === 0) {
      pool = DATA.theorems;
    }
    const candidates =
      pool.length > 1
        ? pool.filter((t) => t.id !== state.spotlightTheoremId)
        : pool;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    if (chosen) {
      activateTheoremSpotlight(chosen.id);
    }
  }

  function isMobileViewport() {
    return window.innerWidth <= 900;
  }

  function setMobileSheet(view = "map") {
    const ws = document.getElementById("workspace-root");
    const backdrop = document.getElementById("mobile-sheet-backdrop");
    if (!ws) return;

    ws.classList.remove("mobile-sheet-catalog", "mobile-sheet-inspector");
    const activeView = isMobileViewport() ? view : "map";

    if (activeView === "catalog") {
      ws.classList.add("mobile-sheet-catalog");
    } else if (activeView === "inspector") {
      ws.classList.add("mobile-sheet-inspector");
      requestAnimationFrame(() => refreshActiveVisualizerSize());
    }

    if (backdrop) {
      backdrop.classList.toggle("hidden", activeView === "map");
    }

    document.querySelectorAll(".mobile-nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mobileView === activeView);
    });
  }

  function updateMobilePreviewPill() {
    const pill = document.getElementById("mobile-preview-pill");
    const badgeEl = document.getElementById("mobile-preview-badge");
    const titleEl = document.getElementById("mobile-preview-title");
    const ctaEl = document.getElementById("mobile-preview-cta");
    if (!pill || !badgeEl || !titleEl || !ctaEl) return;

    const T = ui();
    ctaEl.textContent = T.mobilePreviewCta;

    if (state.selectedNodeId) {
      const node = nodesById.get(state.selectedNodeId);
      if (node) {
        const cont = continentsById.get(node.continent_id);
        const color = cont ? cont.color : node.color;
        pill.style.borderColor = `${color}99`;
        badgeEl.style.background = `${color}26`;
        badgeEl.style.color = color;
        badgeEl.textContent = `L${node.depth}`;
        titleEl.textContent = L(node, "title");
        pill.classList.remove("hidden");
        return;
      }
    }

    if (state.spotlightTheoremId) {
      const thm = theoremsById.get(state.spotlightTheoremId);
      if (thm) {
        const isFront = thm.status === "conjecture";
        const color = isFront ? "#e879f9" : "#fbbf24";
        pill.style.borderColor = `${color}99`;
        badgeEl.style.background = `${color}26`;
        badgeEl.style.color = color;
        badgeEl.textContent = isFront ? T.frontierBadge : T.provenBadge;
        titleEl.textContent = L(thm, "title");
        pill.classList.remove("hidden");
        return;
      }
    }

    if (state.activeAxiomId) {
      const ax = axiomsById.get(state.activeAxiomId);
      if (ax) {
        const color = "#34d399";
        pill.style.borderColor = `${color}99`;
        badgeEl.style.background = `${color}26`;
        badgeEl.style.color = color;
        badgeEl.textContent = T.axiomBadge;
        titleEl.textContent = L(ax, "title");
        pill.classList.remove("hidden");
        return;
      }
    }

    if (state.activeAppDomainId) {
      const dom = appDomainsById.get(state.activeAppDomainId);
      if (dom) {
        pill.style.borderColor = `${dom.color}99`;
        badgeEl.style.background = `${dom.color}26`;
        badgeEl.style.color = dom.color;
        badgeEl.textContent = `${dom.icon} ${T.appLensMeta}`;
        titleEl.textContent = L(dom, "title");
        pill.classList.remove("hidden");
        return;
      }
    }

    pill.classList.add("hidden");
  }

  function applyToolbarButtonLabels() {
    const T = ui();
    const compact = isMobileViewport();
    document.getElementById("ui-brand-title").textContent = compact
      ? T.brandTitleShort || T.brandTitle
      : T.brandTitle;
    document.getElementById("btn-random").textContent = compact ? T.btnRandomShort : T.btnRandom;
    document.getElementById("btn-reset").textContent = compact ? T.btnResetShort : T.btnReset;
    document.getElementById("btn-expand-step").textContent = compact ? T.btnExpandStepShort : T.btnExpandStep;
    document.getElementById("btn-fit").textContent = compact ? T.btnFitShort : T.btnFit;
  }

  function updateModeBannerText() {
    const T = ui();
    modeBanner.style.borderColor = "";
    btnBannerRandom.classList.add("hidden");
    btnBannerRandom.textContent = T.btnNextRandom;

    if (state.spotlightTheoremId) {
      const thm = theoremsById.get(state.spotlightTheoremId);
      modeBanner.classList.remove("hidden", "banner-frontier", "banner-axiom");
      if (thm.status === "conjecture") modeBanner.classList.add("banner-frontier");
      modeBannerText.textContent = `${
        thm.status === "proven" ? T.spotlightBannerProven : T.spotlightBannerFrontier
      }: ${L(thm, "title")}`;
      btnBannerRandom.classList.remove("hidden");
      btnClearMode.textContent = T.exitSpotlight;
    } else if (state.activeAxiomId) {
      const ax = axiomsById.get(state.activeAxiomId);
      modeBanner.classList.remove("hidden", "banner-frontier");
      modeBanner.classList.add("banner-axiom");
      modeBannerText.textContent = `${T.spotlightBannerAxiom}: ${L(ax, "title")}`;
      btnClearMode.textContent = T.exitTrace;
    } else if (state.activeAppDomainId) {
      const dom = appDomainsById.get(state.activeAppDomainId);
      modeBanner.classList.remove("hidden", "banner-frontier", "banner-axiom");
      modeBanner.style.borderColor = dom.color;
      modeBannerText.textContent = `${T.spotlightBannerApp}: ${dom.icon} ${L(dom, "title")}`;
      btnClearMode.textContent = T.exitAppLens;
    } else {
      modeBanner.classList.add("hidden");
    }
  }

  function applyLanguageToChrome() {
    const T = ui();
    document.documentElement.lang = state.lang;
    document.getElementById("ui-brand-title").textContent = T.brandTitle;
    document.getElementById("ui-brand-subtitle").textContent = T.brandSubtitle;
    document.getElementById("global-search").placeholder = T.searchPlaceholder(
      nodesById.size,
      DATA.theorems.length
    );
    if (sidebarFilterInput) {
      sidebarFilterInput.placeholder = T.sidebarFilterPlaceholder;
    }
    applyToolbarButtonLabels();
    document.getElementById("ui-auto-bridges").textContent = T.autoBridges;

    const mMap = document.getElementById("ui-mnav-map");
    const mCat = document.getElementById("ui-mnav-catalog");
    const mIns = document.getElementById("ui-mnav-inspector");
    const mCatTitle = document.getElementById("ui-mobile-catalog-title");
    const mInsTitle = document.getElementById("ui-mobile-inspector-title");
    const mCloseLeft = document.getElementById("btn-close-left-sheet");
    const mCloseRight = document.getElementById("btn-close-right-sheet");
    if (mMap) mMap.textContent = T.mnavMap;
    if (mCat) mCat.textContent = T.mnavCatalog;
    if (mIns) mIns.textContent = T.mnavInspector;
    if (mCatTitle) mCatTitle.textContent = T.mobileCatalogTitle;
    if (mInsTitle) mInsTitle.textContent = T.mobileInspectorTitle;
    if (mCloseLeft) mCloseLeft.textContent = T.mobileCloseSheet;
    if (mCloseRight) mCloseRight.textContent = T.mobileCloseSheet;

    document.getElementById("tab-btn-theorems").textContent = T.tabTheorems(DATA.theorems.length);
    document.getElementById("tab-btn-apps").textContent = T.tabApps(APP_DOMAINS.length);
    document.getElementById("tab-btn-continents").textContent = T.tabContinents(DATA.continents.length);
    document.getElementById("tab-btn-axioms").textContent = T.tabAxioms(DATA.axioms.length);

    document.getElementById("ui-pane-theorems-intro").innerHTML = T.theoremsIntro;
    document.getElementById("ui-pane-apps-intro").innerHTML = T.appsIntro;
    document.getElementById("ui-pane-continents-intro").innerHTML = T.continentsIntro;
    document.getElementById("ui-pane-axioms-intro").innerHTML = T.axiomsIntro;

    document.getElementById("ui-legend-vertical").textContent = T.legendVertical;
    document.getElementById("ui-legend-proven").textContent = T.legendProven;
    document.getElementById("ui-legend-frontier").textContent = T.legendFrontier;

    if (sectionFilterEl && window.MATH_ATLAS_SECTIONS) {
      const secCounts = new Map();
      DATA.theorems.forEach((t) => {
        const k = String(t.sec_num ?? 0);
        secCounts.set(k, (secCounts.get(k) || 0) + 1);
      });

      sectionFilterEl.innerHTML = "";
      const allOpt = document.createElement("option");
      allOpt.value = "all";
      allOpt.textContent = T.allSections(DATA.theorems.length);
      sectionFilterEl.appendChild(allOpt);

      Object.keys(window.MATH_ATLAS_SECTIONS)
        .map(Number)
        .sort((a, b) => a - b)
        .forEach((secNum) => {
          const cnt = secCounts.get(String(secNum)) || 0;
          if (cnt === 0) return;
          const opt = document.createElement("option");
          opt.value = String(secNum);
          const lbl =
            window.MATH_ATLAS_SECTIONS[secNum][state.lang] ||
            window.MATH_ATLAS_SECTIONS[secNum].en;
          opt.textContent = `${lbl} (${cnt})`;
          sectionFilterEl.appendChild(opt);
        });
      sectionFilterEl.value = state.sectionFilter;
    }

    tierFiltersEl.innerHTML = "";
    T.tiers.forEach((tierDef) => {
      const btn = document.createElement("button");
      btn.className = `pill${tierDef.frontier ? " pill-frontier" : ""}${
        tierDef.vizFilter ? " pill-viz" : ""
      }${state.tierFilter === tierDef.key ? " active" : ""}`;
      btn.dataset.tier = tierDef.key;
      btn.textContent = tierDef.label(DATA.theorems.length);
      btn.addEventListener("click", () => {
        state.tierFilter = tierDef.key;
        state.sidebarLimit = 80;
        tierFiltersEl.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        renderTheoremSidebar();
      });
      tierFiltersEl.appendChild(btn);
    });

    drawStaticStratumRings();
    updateModeBannerText();
    updateMobilePreviewPill();
    renderTheoremSidebar();
    renderAppsSidebar();
    renderContinentSidebar();
    renderAxiomSidebar();

    if (state.spotlightTheoremId) {
      renderInspectorTheorem(theoremsById.get(state.spotlightTheoremId));
    } else if (state.activeAxiomId) {
      renderInspectorAxiom(axiomsById.get(state.activeAxiomId));
    } else if (state.activeAppDomainId && !state.selectedNodeId) {
      renderInspectorAppDomain(appDomainsById.get(state.activeAppDomainId));
    } else if (state.selectedNodeId) {
      renderInspectorNode(state.selectedNodeId);
    } else {
      renderInspectorWelcome();
    }

    renderScene();
  }

  function setLanguage(lang) {
    if (lang !== "ja" && lang !== "en") return;
    state.lang = lang;
    document.querySelectorAll(".lang-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    applyLanguageToChrome();
    if (state.spotlightTheoremId || state.activeAxiomId) {
      fitSpotlightCameraExact();
    }
  }

  function handleNodeClick(nodeId) {
    const children = childrenById.get(nodeId) || [];
    const wasSelected = state.selectedNodeId === nodeId;
    const isExpanded = state.expandedIds.has(nodeId);

    if (!wasSelected || !isExpanded) {
      expandAncestorsOf(nodeId);
    }

    if (children.length > 0) {
      if (!isExpanded) {
        expandNode(nodeId);
      } else if (wasSelected) {
        collapseSubtree(nodeId);
      }
    }

    state.selectedNodeId = nodeId;
    updateLayoutTargets(false);
    renderInspectorNode(nodeId);
    renderContinentSidebar();
    updateMobilePreviewPill();
  }

  function activateTheoremSpotlight(theoremId) {
    const thm = theoremsById.get(theoremId);
    if (!thm) return;

    state.activeAxiomId = null;
    state.activeAppDomainId = null;
    state.spotlightTheoremId = theoremId;
    state.selectedNodeId = null;

    // Keep only the active theorem's ancestor lineages unfolded so background stays serene & clutter-free
    state.expandedIds.clear();
    thm.connections.forEach((conn) => {
      expandAncestorsOf(conn.concept_id);
    });

    if (isMobileViewport()) setMobileSheet("map");
    updateLayoutTargets(false);
    updateModeBannerText();
    updateMobilePreviewPill();
    fitSpotlightCameraExact();

    renderTheoremSidebar();
    renderAppsSidebar();
    renderAxiomSidebar();
    renderContinentSidebar();
    renderInspectorTheorem(thm);
  }

  function activateAxiomTrace(axiomId) {
    const ax = axiomsById.get(axiomId);
    if (!ax) return;

    state.spotlightTheoremId = null;
    state.activeAppDomainId = null;
    state.activeAxiomId = axiomId;
    state.selectedNodeId = ax.anchor_concept;

    ax.affected_concepts.forEach((cid) => expandAncestorsOf(cid));
    if (isMobileViewport()) setMobileSheet("map");
    updateLayoutTargets(false);
    updateModeBannerText();
    updateMobilePreviewPill();
    fitSpotlightCameraExact();

    renderTheoremSidebar();
    renderAppsSidebar();
    renderAxiomSidebar();
    renderContinentSidebar();
    renderInspectorAxiom(ax);
  }

  function activateAppLens(domainId) {
    const dom = appDomainsById.get(domainId);
    if (!dom) return;

    state.spotlightTheoremId = null;
    state.activeAxiomId = null;
    state.activeAppDomainId = domainId;
    state.selectedNodeId = null;

    // Auto-unfold balanced core concepts across continents (up to 24 shallow-to-mid nodes so map stays airy!)
    const allMatches = conceptsByAppDomain.get(domainId) || [];
    const core = allMatches.filter((x) => x.node.depth >= 2 && x.node.depth <= 4).slice(0, 22);
    if (core.length < 12) {
      allMatches.slice(0, 20).forEach((x) => {
        if (!core.includes(x)) core.push(x);
      });
    }

    state.appLensCoreNodeIds = new Set(core.map((x) => x.node.id));
    core.forEach(({ node }) => expandAncestorsOf(node.id));

    if (isMobileViewport()) setMobileSheet("map");
    updateModeBannerText();
    updateMobilePreviewPill();
    updateLayoutTargets(false);
    const pts = core.map(({ node }) => ({ x: node.tx, y: node.ty }));
    pts.push({ x: 0, y: 0 });
    fitCameraToPoints(pts, 175);

    renderTheoremSidebar();
    renderAppsSidebar();
    renderAxiomSidebar();
    renderContinentSidebar();
    renderInspectorAppDomain(dom);
  }

  function clearSpotlightMode() {
    state.spotlightTheoremId = null;
    state.activeAxiomId = null;
    state.activeAppDomainId = null;
    updateModeBannerText();
    updateMobilePreviewPill();
    renderTheoremSidebar();
    renderAppsSidebar();
    renderAxiomSidebar();
    if (state.selectedNodeId) {
      renderInspectorNode(state.selectedNodeId);
    } else {
      renderInspectorWelcome();
    }
    updateLayoutTargets(false);
  }

  function resetToEightContinents() {
    state.expandedIds.clear();
    state.spotlightTheoremId = null;
    state.activeAxiomId = null;
    state.activeAppDomainId = null;
    state.selectedNodeId = null;
    if (isMobileViewport()) setMobileSheet("map");
    updateModeBannerText();
    updateMobilePreviewPill();
    updateLayoutTargets(false);
    fitVisibleMap();
    renderTheoremSidebar();
    renderAppsSidebar();
    renderAxiomSidebar();
    renderContinentSidebar();
    renderInspectorWelcome();
  }

  function expandOneMoreLayer() {
    const currentlyVisible = getVisibleNodes();
    let added = 0;
    currentlyVisible.forEach((n) => {
      const children = childrenById.get(n.id) || [];
      if (children.length > 0 && !state.expandedIds.has(n.id)) {
        expandNode(n.id);
        added++;
      }
    });
    if (added > 0) {
      updateLayoutTargets(false);
      fitVisibleMap();
      renderContinentSidebar();
      if (state.selectedNodeId) renderInspectorNode(state.selectedNodeId);
    }
  }

  // =========================================================================
  // 9. SIDEBAR & RIGHT INSPECTOR RENDERERS (VISUALIZERS, HISTORY/TRIVIA & APPS)
  // =========================================================================
  let activeVizState = null;

  function stopActiveVisualizer() {
    if (activeVizState) {
      if (activeVizState.rafId) {
        cancelAnimationFrame(activeVizState.rafId);
      }
      if (activeVizState.ro) {
        activeVizState.ro.disconnect();
      }
      activeVizState = null;
    }
  }

  function refreshActiveVisualizerSize() {
    if (activeVizState && typeof activeVizState.drawFrame === "function") {
      activeVizState.drawFrame();
    }
  }

  function setActiveVisualizerTime(timeSec) {
    if (activeVizState) {
      activeVizState.playing = false;
      if (activeVizState.rafId) {
        cancelAnimationFrame(activeVizState.rafId);
        activeVizState.rafId = null;
      }
      activeVizState.timeSec = timeSec;
      activeVizState.drawFrame();
    }
  }

  function buildVisualizerHtml(targetId) {
    const spec = VIZ_BY_TARGET[targetId];
    if (!spec) return "";
    const T = ui();
    const titleStr = L(spec, "title");
    const controls = Array.isArray(spec.controls) ? spec.controls : [];
    const controlsHtml = controls
      .map((ctrl) => {
        const lbl = state.lang === "ja" && ctrl.label_ja ? ctrl.label_ja : ctrl.label;
        return `
          <label class="viz-control-row">
            <span class="viz-ctrl-label">${lbl}</span>
            <input
              type="range"
              class="viz-slider"
              data-viz-key="${ctrl.key}"
              min="${ctrl.min}"
              max="${ctrl.max}"
              step="${ctrl.step}"
              value="${ctrl.value}"
            />
            <span class="viz-ctrl-val" data-viz-val="${ctrl.key}">${ctrl.value}</span>
          </label>
        `;
      })
      .join("");

    return `
      <div class="viz-box" id="active-viz-box">
        <div class="viz-header">
          <div class="viz-header-left">
            <span class="viz-tag">${T.vizBadge}</span>
            <span class="viz-title">${titleStr}</span>
          </div>
          ${
            spec.animated
              ? `<button class="viz-play-btn" id="active-viz-play-btn" type="button">${T.vizPause}</button>`
              : ""
          }
        </div>
        <div class="viz-canvas-wrap">
          <canvas class="viz-canvas" id="active-viz-canvas"></canvas>
        </div>
        ${controlsHtml ? `<div class="viz-controls">${controlsHtml}</div>` : ""}
        <div class="viz-caption" id="active-viz-caption"></div>
      </div>
    `;
  }

  function mountVisualizer(targetId) {
    stopActiveVisualizer();
    const spec = VIZ_BY_TARGET[targetId];
    if (!spec) return;

    const box = document.getElementById("active-viz-box");
    const canvas = document.getElementById("active-viz-canvas");
    const captionEl = document.getElementById("active-viz-caption");
    const playBtn = document.getElementById("active-viz-play-btn");
    if (!box || !canvas) return;

    const params = {};
    (spec.controls || []).forEach((c) => {
      params[c.key] = Number(c.value);
    });

    const vizCtx = {
      spec,
      canvas,
      params,
      playing: Boolean(spec.animated),
      timeSec: 0,
      lastTs: null,
      rafId: null,
      ro: null,
      drawFrame: null
    };

    function updateCaption() {
      if (!captionEl) return;
      if (typeof spec.caption === "function") {
        try {
          captionEl.textContent = spec.caption(params, state.lang) || "";
        } catch (_e) {
          captionEl.textContent = "";
        }
      } else {
        captionEl.textContent = L(spec, "caption") || "";
      }
    }

    function drawFrame() {
      const rect = canvas.getBoundingClientRect();
      const cssW = Math.max(280, Math.round(rect.width || 316));
      const cssH = 196;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const pxW = Math.round(cssW * dpr);
      const pxH = Math.round(cssH * dpr);
      if (canvas.width !== pxW || canvas.height !== pxH) {
        canvas.width = pxW;
        canvas.height = pxH;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#050918";
      ctx.fillRect(0, 0, cssW, cssH);
      try {
        spec.draw(ctx, cssW, cssH, params, vizCtx.timeSec, state.lang);
      } catch (err) {
        console.error("Visualizer draw error [" + spec.id + "]:", err);
      }
      ctx.restore();
    }

    vizCtx.drawFrame = drawFrame;

    box.querySelectorAll(".viz-slider").forEach((inp) => {
      const stopTouch = (ev) => ev.stopPropagation();
      inp.addEventListener("pointerdown", stopTouch);
      inp.addEventListener("pointermove", stopTouch);
      inp.addEventListener("input", () => {
        const k = inp.getAttribute("data-viz-key");
        const v = Number(inp.value);
        params[k] = v;
        const valSpan = box.querySelector(`[data-viz-val="${k}"]`);
        if (valSpan) valSpan.textContent = inp.value;
        updateCaption();
        drawFrame();
      });
    });

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        const T = ui();
        vizCtx.playing = !vizCtx.playing;
        playBtn.textContent = vizCtx.playing ? T.vizPause : T.vizPlay;
        if (vizCtx.playing) {
          vizCtx.lastTs = null;
          vizCtx.rafId = requestAnimationFrame(loop);
        } else if (vizCtx.rafId) {
          cancelAnimationFrame(vizCtx.rafId);
          vizCtx.rafId = null;
        }
      });
    }

    function loop(ts) {
      if (activeVizState !== vizCtx || !vizCtx.playing) return;
      if (vizCtx.lastTs !== null) {
        const dt = Math.min(0.08, Math.max(0, (ts - vizCtx.lastTs) / 1000));
        vizCtx.timeSec += dt;
      }
      vizCtx.lastTs = ts;
      drawFrame();
      vizCtx.rafId = requestAnimationFrame(loop);
    }

    if (typeof ResizeObserver !== "undefined") {
      vizCtx.ro = new ResizeObserver(() => {
        if (activeVizState === vizCtx) drawFrame();
      });
      vizCtx.ro.observe(canvas);
    }

    activeVizState = vizCtx;
    updateCaption();
    drawFrame();
    if (vizCtx.playing) {
      vizCtx.rafId = requestAnimationFrame(loop);
    }
  }

  function buildHistoryHtml(histEntry) {
    if (!histEntry) return "";
    const T = ui();
    const eraStr = L(histEntry, "era");
    const originsStr = L(histEntry, "origins");
    const triviaStr = L(histEntry, "trivia");
    if (!originsStr && !triviaStr) return "";
    const rawContexts =
      state.lang === "ja" && Array.isArray(histEntry.contexts_ja)
        ? histEntry.contexts_ja
        : Array.isArray(histEntry.contexts)
        ? histEntry.contexts
        : [];
    const pillsHtml =
      rawContexts.length > 0
        ? `<div class="history-contexts-row">${rawContexts
            .map((c) => `<span class="history-context-pill">✦ ${c}</span>`)
            .join("")}</div>`
        : "";
    const triviaHtml = triviaStr
      ? `<div class="history-trivia">
          <div class="history-trivia-label">${T.triviaHeading}</div>
          <div class="history-trivia-body">${triviaStr}</div>
        </div>`
      : "";

    return `
      <div class="history-box">
        <div class="history-header">
          <span class="history-label">${T.historyHeading}</span>
          ${eraStr ? `<span class="history-era">${eraStr}</span>` : ""}
        </div>
        ${pillsHtml}
        ${originsStr ? `<div class="history-body">${originsStr}</div>` : ""}
        ${triviaHtml}
      </div>
    `;
  }

  function buildApplicationsHtml(appEntry, headingText) {
    const T = ui();
    if (!appEntry || !Array.isArray(appEntry.items) || appEntry.items.length === 0) {
      return "";
    }
    const essenceStr = L(appEntry, "essence");
    const itemsHtml = appEntry.items
      .map((it) => {
        const dom = appDomainsById.get(it.domain);
        if (!dom) return "";
        return `
          <div class="app-domain-item">
            <button class="app-domain-pill" data-open-app="${dom.id}" style="color:${dom.color}; border-color:${dom.color}55;">
              <span>${dom.icon}</span>
              <span>${L(dom, "title")}</span>
              <span style="opacity:0.65;">↗</span>
            </button>
            <div class="app-domain-detail">${L(it, "detail")}</div>
          </div>
        `;
      })
      .join("");

    return `
      <div class="section-block">
        <div class="section-heading">
          <span>${headingText}</span>
          <span>${appEntry.items.length}</span>
        </div>
        ${
          essenceStr
            ? `<div class="app-essence-box">
                <div class="app-essence-label">${T.appsEssenceLabel}</div>
                <div>${essenceStr}</div>
              </div>`
            : ""
        }
        <div class="mini-list">${itemsHtml}</div>
      </div>
    `;
  }

  function wireAppDomainPills(rootEl) {
    rootEl.querySelectorAll("[data-open-app]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const domId = btn.getAttribute("data-open-app");
        // Switch left tab to Apps and activate lens
        document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === "apps"));
        document.querySelectorAll(".tab-pane").forEach((p) => p.classList.toggle("active", p.id === "pane-apps"));
        activateAppLens(domId);
      });
    });
  }

  function renderTheoremSidebar() {
    const T = ui();
    theoremListEl.innerHTML = "";
    const filtered = getFilteredTheorems();
    const slice = filtered.slice(0, state.sidebarLimit);

    slice.forEach((thm) => {
      const isActive = state.spotlightTheoremId === thm.id;
      const card = document.createElement("div");
      card.className = `nav-card${
        isActive ? (thm.status === "proven" ? " active-gold" : " active-frontier") : ""
      }`;

      const bridgedContIds = Array.from(
        new Set(thm.connections.map((c) => nodesById.get(c.concept_id)?.continent_id).filter(Boolean))
      );
      const maxDepth = thm.connections.reduce(
        (m, c) => Math.max(m, nodesById.get(c.concept_id)?.depth || 2),
        2
      );

      const contPills = bridgedContIds
        .map((cid) => {
          const cont = continentsById.get(cid);
          return `<span class="c-dot" style="color:${cont.color}; border-color:${cont.color}44;">● ${shortContName(cont)}</span>`;
        })
        .join("");

      const catTag =
        thm.ref_nums && thm.ref_nums.length > 0
          ? T.catLabel(thm.ref_nums)
          : `★ #${thm.number}`;

      const hasViz = Boolean(VIZ_BY_TARGET[thm.id]);
      card.innerHTML = `
        <div class="nav-card-top">
          <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
            <span class="badge ${thm.status === "proven" ? "badge-proven" : "badge-frontier"}">
              ${thm.status === "proven" ? T.provenBadge : T.frontierBadge} · Tier ${thm.tier}
            </span>
            ${hasViz ? `<span class="badge badge-viz">${T.vizShortBadge}</span>` : ""}
          </div>
          <span style="font-size:10.5px; color:var(--text-muted);">${catTag} · L${maxDepth}</span>
        </div>
        <div class="nav-card-title">${L(thm, "title")}</div>
        <div class="nav-card-sub">${L(thm, "aha")}</div>
        <div class="continent-dots">${contPills}</div>
      `;

      card.addEventListener("click", () => activateTheoremSpotlight(thm.id));
      theoremListEl.appendChild(card);
    });

    if (filtered.length === 0) {
      theoremListEl.innerHTML = `<div style="padding:14px 6px; color:var(--text-muted); font-size:12px;">${T.noSearchMatch(state.sidebarQuery)}</div>`;
    } else if (filtered.length > slice.length) {
      const moreBtn = document.createElement("button");
      moreBtn.className = "btn btn-ghost";
      moreBtn.style.width = "100%";
      moreBtn.style.marginTop = "4px";
      moreBtn.textContent = T.showMore(filtered.length - slice.length);
      moreBtn.addEventListener("click", () => {
        state.sidebarLimit += 100;
        renderTheoremSidebar();
      });
      theoremListEl.appendChild(moreBtn);
    }
  }

  function renderAppsSidebar() {
    if (!appsListEl) return;
    const T = ui();
    appsListEl.innerHTML = "";

    const renderGroup = (groupKey, headingLabel) => {
      const hdr = document.createElement("div");
      hdr.className = "app-group-header";
      hdr.textContent = headingLabel;
      appsListEl.appendChild(hdr);

      APP_DOMAINS.filter((d) => d.group === groupKey).forEach((dom) => {
        const cCount = (conceptsByAppDomain.get(dom.id) || []).length;
        const tCount = (theoremsByAppDomain.get(dom.id) || []).length;
        const isActive = state.activeAppDomainId === dom.id;

        const card = document.createElement("div");
        card.className = "nav-card";
        if (isActive) {
          card.style.borderColor = dom.color;
          card.style.background = `linear-gradient(135deg, ${dom.color}24, rgba(19, 28, 54, 0.88))`;
        }

        card.innerHTML = `
          <div class="nav-card-top">
            <span class="badge" style="background:${dom.color}22; color:${dom.color}; border:1px solid ${dom.color}66;">
              ${dom.icon} ${T.appLensBadge}
            </span>
            <span style="font-size:10.3px; color:var(--text-secondary);">
              ${cCount} ${T.conceptsUnit} · ${tCount} ${T.theoremsUnit}
            </span>
          </div>
          <div class="nav-card-title" style="color:${dom.color};">${L(dom, "title")}</div>
          <div class="nav-card-sub">${L(dom, "summary")}</div>
        `;
        card.addEventListener("click", () => activateAppLens(dom.id));
        appsListEl.appendChild(card);
      });
    };

    renderGroup("physics", T.appGroupPhysics);
    renderGroup("science", T.appGroupScience);
  }

  function renderContinentSidebar() {
    const T = ui();
    continentListEl.innerHTML = "";
    DATA.continents.forEach((c) => {
      const total = descendantCountByNode.get(c.id) || 0;
      const isOpen = state.expandedIds.has(c.id);
      const thmCount = (subtreeTheoremsByNode.get(c.id) || []).length;

      const card = document.createElement("div");
      card.className = "nav-card";
      if (state.selectedNodeId === c.id) {
        card.style.borderColor = c.color;
      }

      card.innerHTML = `
        <div class="nav-card-top">
          <span class="badge" style="background:${c.color}22; color:${c.color}; border:1px solid ${c.color}66;">
            ${c.symbol}
          </span>
          <span style="font-size:10.5px; color:var(--text-secondary);">
            ${isOpen ? T.unfolded : T.collapsed} · ${total} ${T.conceptsUnit}
          </span>
        </div>
        <div class="nav-card-title" style="color:${c.color};">${L(c, "title")}</div>
        <div class="nav-card-sub">${L(c, "summary")}</div>
        <div style="margin-top:6px; font-size:10.5px; color:var(--text-muted);">
          ${T.participatesIn(thmCount)}
        </div>
      `;

      card.addEventListener("click", () => {
        if (!state.expandedIds.has(c.id)) expandNode(c.id);
        state.selectedNodeId = c.id;
        if (isMobileViewport()) setMobileSheet("map");
        updateMobilePreviewPill();
        updateLayoutTargets(false);
        const node = nodesById.get(c.id);
        const children = childrenById.get(c.id) || [];
        fitCameraToPoints([node, ...children].map((n) => ({ x: n.tx, y: n.ty })), 185);
        renderInspectorNode(c.id);
        renderContinentSidebar();
      });

      continentListEl.appendChild(card);
    });
  }

  function renderAxiomSidebar() {
    const T = ui();
    axiomListEl.innerHTML = "";
    DATA.axioms.forEach((ax) => {
      const isActive = state.activeAxiomId === ax.id;
      const card = document.createElement("div");
      card.className = `nav-card${isActive ? " active-axiom" : ""}`;
      card.innerHTML = `
        <div class="nav-card-top">
          <span class="badge badge-axiom">${T.axiomBadge}</span>
          <span style="font-size:10.5px; color:var(--text-muted);">${ax.affected_concepts.length}</span>
        </div>
        <div class="nav-card-title">${L(ax, "title")}</div>
        <div class="nav-card-sub">${L(ax, "summary")}</div>
      `;
      card.addEventListener("click", () => activateAxiomTrace(ax.id));
      axiomListEl.appendChild(card);
    });
  }

  function renderInspectorWelcome() {
    stopActiveVisualizer();
    const T = ui();
    inspectorContent.innerHTML = `
      <div>
        <span class="badge badge-proven">${T.welcomeBadge}</span>
        <h2 class="inspector-title" style="margin-top:8px;">${T.welcomeTitle}</h2>
      </div>
      <p class="inspector-summary">${
        typeof T.welcomeSummary === "function"
          ? T.welcomeSummary(nodesById.size, DATA.theorems.length)
          : T.welcomeSummary
      }</p>
      <div class="action-row">
        <button class="btn btn-random" id="welcome-btn-random" style="width:100%; padding:9px 14px; font-size:13px;">
          ${T.btnRandom} (${DATA.theorems.length})
        </button>
      </div>
      <div class="aha-callout">
        <div class="aha-heading">${T.welcomeHowHeading}</div>
        <div class="inspector-summary" style="font-size:12.3px;">${T.welcomeHowBody}</div>
      </div>
      <div class="section-block">
        <div class="section-heading">${T.welcomeShowcaseHeading}</div>
        <div class="showcase-grid" id="welcome-showcases"></div>
      </div>
    `;

    document.getElementById("welcome-btn-random").addEventListener("click", () => pickRandomTheorem(DATA.theorems));

    const container = document.getElementById("welcome-showcases");
    T.showcases.forEach((sc) => {
      const btn = document.createElement("div");
      btn.className = "mini-item";
      if (sc.kind === "node") {
        const node = nodesById.get(sc.id);
        if (!node) return;
        btn.innerHTML = `
          <div class="mini-item-header"><span style="color:${node.color};">${sc.label}</span></div>
        `;
        btn.addEventListener("click", () => {
          expandAncestorsOf(node.id);
          expandNode(node.id);
          state.selectedNodeId = node.id;
          if (isMobileViewport()) setMobileSheet("map");
          updateMobilePreviewPill();
          updateLayoutTargets(false);
          fitCameraToPoints([{ x: node.tx, y: node.ty }, { x: 0, y: 0 }], 220);
          renderInspectorNode(node.id);
        });
      } else if (sc.kind === "app") {
        const dom = appDomainsById.get(sc.id);
        if (!dom) return;
        btn.innerHTML = `
          <div class="mini-item-header"><span style="color:${dom.color};">${sc.label}</span></div>
        `;
        btn.addEventListener("click", () => activateAppLens(dom.id));
      } else {
        const thm = theoremsById.get(sc.id);
        if (!thm) return;
        btn.innerHTML = `
          <div class="mini-item-header">
            <span style="color:${thm.status === "proven" ? "var(--gold)" : "var(--frontier)"};">${sc.label}</span>
          </div>
          <div class="mini-item-role">${L(thm, "tier_label")}</div>
        `;
        btn.addEventListener("click", () => activateTheoremSpotlight(sc.id));
      }
      container.appendChild(btn);
    });
  }

  function renderInspectorNode(nodeId) {
    const node = nodesById.get(nodeId);
    if (!node) return;
    const T = ui();

    const ancestors = getAncestors(nodeId);
    const children = childrenById.get(nodeId) || [];
    const coChildren = coChildrenById.get(nodeId) || [];
    const coParentNodes = (node.co_parents || []).map((id) => nodesById.get(id)).filter(Boolean);
    const primaryParent = node.parent_id ? nodesById.get(node.parent_id) : null;
    const isExpanded = state.expandedIds.has(nodeId);
    const directThms = directTheoremsByNode.get(nodeId) || [];
    const subtreeThms = subtreeTheoremsByNode.get(nodeId) || [];
    const cont = continentsById.get(node.continent_id);
    const appData = CONCEPT_APPS[nodeId];

    const crumbsHtml = ancestors
      .map(
        (anc) =>
          `<button class="crumb" data-jump="${anc.id}" style="${
            anc.id === node.id ? `border-color:${node.color}; color:${node.color};` : ""
          }">${L(anc, "title")}</button>`
      )
      .join(`<span>›</span>`);

    let dagParentsHtml = "";
    if (coParentNodes.length > 0) {
      const visibleSet = new Set(getVisibleNodes().map((n) => n.id));
      const hasHiddenParent = coParentNodes.some((cp) => !visibleSet.has(cp.id));
      const allParents = [
        ...(primaryParent && !primaryParent.isContinent
          ? [{ p: primaryParent, isPrimary: true }]
          : []),
        ...coParentNodes.map((cp) => ({ p: cp, isPrimary: false }))
      ];
      const pillsHtml = allParents
        .map(({ p }) => {
          const pCont = continentsById.get(p.continent_id);
          const pColor = pCont ? pCont.color : p.color;
          return `
            <button class="dag-parent-chip" data-jump="${p.id}" style="border-color:${pColor}66;">
              <span class="dag-parent-name">${L(p, "title")}</span>
              <span class="dag-parent-layer" style="color:${pColor};">L${p.depth}</span>
            </button>
          `;
        })
        .join("");

      dagParentsHtml = `
        <div class="dag-parents-box">
          <div class="dag-parents-header">
            <span>${T.dagParentsHeading}</span>
            ${
              hasHiddenParent
                ? `<button class="btn-unfold-parents" id="btn-unfold-dag-parents">${T.unfoldAllParentsBtn}</button>`
                : ""
            }
          </div>
          <div class="dag-parents-chips">${pillsHtml}</div>
        </div>
      `;
    }

    const defStr = L(node, "definition");
    const sumStr = L(node, "summary");
    const relBadgeHtml =
      node.depth === 1
        ? `<span class="badge badge-relation-spec">${T.relRootBadge}</span>`
        : node.relation === "specialization"
        ? `<span class="badge badge-relation-spec">${T.relSpecBadge}</span>`
        : node.relation === "construction"
        ? `<span class="badge badge-relation-const">${T.relConstBadge}</span>`
        : "";

    stopActiveVisualizer();
    const hasViz = Boolean(VIZ_BY_TARGET[nodeId]);
    inspectorContent.innerHTML = `
      <div class="breadcrumbs">${crumbsHtml}</div>
      <div>
        <div class="inspector-badges-row">
          <span class="badge" style="background:${cont.color}22; color:${cont.color}; border:1px solid ${cont.color}66;">
            ${T.depthBadge[node.depth] || `Layer ${node.depth}`}
          </span>
          ${relBadgeHtml}
          ${hasViz ? `<span class="badge badge-viz">${T.vizShortBadge}</span>` : ""}
        </div>
        <h2 class="inspector-title" style="margin-top:8px;">${L(node, "title")}</h2>
      </div>
      ${dagParentsHtml}
      ${
        node.notation
          ? `<div class="formula-box">${renderMath(node.notation, true)}</div>`
          : ""
      }
      ${buildVisualizerHtml(nodeId)}
      ${
        defStr
          ? `<div class="definition-box">
              <div class="definition-label">${T.defHeading}</div>
              <div class="definition-body">${defStr}</div>
            </div>`
          : ""
      }
      ${
        sumStr
          ? `<div class="intuition-box">
              <div class="intuition-label">${T.intuitionHeading}</div>
              <p class="inspector-summary">${sumStr}</p>
            </div>`
          : ""
      }

      ${buildHistoryHtml(CONCEPT_HISTORY[nodeId])}

      <div class="action-row" id="node-actions"></div>

      ${buildApplicationsHtml(appData, T.appsSectionHeading)}

      ${
        children.length > 0
          ? `<div class="section-block">
              <div class="section-heading">
                <span>${T.verticalChildrenHeading(node.depth + 1)}</span>
                <span>${children.length}</span>
              </div>
              <div class="mini-list" id="node-children-list"></div>
            </div>`
          : ""
      }

      ${
        coChildren.length > 0
          ? `<div class="section-block">
              <div class="section-heading">
                <span>${T.dagCoChildrenHeading}</span>
                <span>${coChildren.length}</span>
              </div>
              <div class="mini-list" id="node-cochildren-list"></div>
            </div>`
          : ""
      }

      <div class="section-block">
        <div class="section-heading">
          <span>${directThms.length > 0 ? T.directTheoremsHeading : T.subtreeTheoremsHeading}</span>
          <span>${(directThms.length > 0 ? directThms : subtreeThms).length}</span>
        </div>
        <div class="mini-list" id="node-theorems-list"></div>
      </div>
    `;

    wireAppDomainPills(inspectorContent);
    mountVisualizer(nodeId);

    const btnUnfoldParents = document.getElementById("btn-unfold-dag-parents");
    if (btnUnfoldParents) {
      btnUnfoldParents.addEventListener("click", () => {
        expandAllDagParentsOf(node.id);
        if (isMobileViewport()) setMobileSheet("map");
        updateMobilePreviewPill();
        updateLayoutTargets(false);
        const focusPts = [node, ...(primaryParent ? [primaryParent] : []), ...coParentNodes].map(
          (n) => ({ x: n.tx, y: n.ty })
        );
        focusPts.push({ x: 0, y: 0 });
        fitCameraToPoints(focusPts, 185);
        renderInspectorNode(node.id);
        renderContinentSidebar();
      });
    }

    inspectorContent.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-jump");
        expandAncestorsOf(id);
        state.selectedNodeId = id;
        updateMobilePreviewPill();
        updateLayoutTargets(false);
        renderInspectorNode(id);
        renderContinentSidebar();
      });
    });

    const actionsEl = document.getElementById("node-actions");
    if (children.length > 0) {
      const toggleBtn = document.createElement("button");
      toggleBtn.className = "btn btn-primary";
      toggleBtn.textContent = isExpanded
        ? T.collapseBtn(children.length)
        : T.unfoldBtn(node.depth + 1, children.length);
      toggleBtn.addEventListener("click", () => {
        if (state.expandedIds.has(node.id)) {
          collapseSubtree(node.id);
        } else {
          expandNode(node.id);
        }
        if (isMobileViewport()) setMobileSheet("map");
        updateLayoutTargets(false);
        renderInspectorNode(node.id);
        renderContinentSidebar();
      });
      actionsEl.appendChild(toggleBtn);

      const deepBtn = document.createElement("button");
      deepBtn.className = "btn btn-ghost";
      deepBtn.textContent = T.unfoldSubtreeBtn;
      deepBtn.addEventListener("click", () => {
        function openAll(id) {
          expandNode(id);
          (childrenById.get(id) || []).forEach((c) => openAll(c.id));
        }
        openAll(node.id);
        if (isMobileViewport()) setMobileSheet("map");
        updateLayoutTargets(false);
        fitVisibleMap();
        renderInspectorNode(node.id);
        renderContinentSidebar();
      });
      actionsEl.appendChild(deepBtn);
    }

    const childrenListEl = document.getElementById("node-children-list");
    if (childrenListEl) {
      children.forEach((ch) => {
        const subKids = (childrenById.get(ch.id) || []).length;
        const relTag =
          ch.relation === "specialization"
            ? `<span style="color:#7dd3fc;">${T.relShortSpec}</span> · `
            : ch.relation === "construction"
            ? `<span style="color:#d8b4fe;">${T.relShortConst}</span> · `
            : "";
        const item = document.createElement("div");
        item.className = "mini-item";
        item.innerHTML = `
          <div class="mini-item-header">
            <span>${L(ch, "title")}</span>
            <span style="font-size:10.5px; color:${ch.color};">${relTag}L${ch.depth}${subKids ? ` (+${subKids})` : ""}</span>
          </div>
          <div class="mini-item-role">${L(ch, "definition") || L(ch, "summary")}</div>
        `;
        item.addEventListener("click", () => {
          expandNode(node.id);
          expandAncestorsOf(ch.id);
          if (subKids > 0) expandNode(ch.id);
          state.selectedNodeId = ch.id;
          updateLayoutTargets(false);
          renderInspectorNode(ch.id);
        });
        childrenListEl.appendChild(item);
      });
    }

    const coChildrenListEl = document.getElementById("node-cochildren-list");
    if (coChildrenListEl) {
      coChildren.forEach((ch) => {
        const otherParents = [ch.parent_id, ...(ch.co_parents || [])]
          .filter((pid) => pid && pid !== node.id)
          .map((pid) => nodesById.get(pid))
          .filter((p) => p && !p.isContinent)
          .map((p) => L(p, "title"));
        const mergeNote =
          otherParents.length > 0 ? `＋ ${otherParents.join(" ＋ ")}` : "";
        const item = document.createElement("div");
        item.className = "mini-item";
        item.innerHTML = `
          <div class="mini-item-header">
            <span>⑂ ${L(ch, "title")}</span>
            <span style="font-size:10.5px; color:${ch.color};">L${ch.depth}</span>
          </div>
          ${
            mergeNote
              ? `<div class="mini-item-role" style="color:#7dd3fc; font-weight:600;">${mergeNote}</div>`
              : ""
          }
          <div class="mini-item-role">${L(ch, "definition") || L(ch, "summary")}</div>
        `;
        item.addEventListener("click", () => {
          expandAncestorsOf(ch.id);
          state.selectedNodeId = ch.id;
          updateLayoutTargets(false);
          renderInspectorNode(ch.id);
          renderContinentSidebar();
        });
        coChildrenListEl.appendChild(item);
      });
    }

    const thmsToShow = directThms.length > 0 ? directThms : subtreeThms;
    const thmListContainer = document.getElementById("node-theorems-list");
    if (thmsToShow.length === 0) {
      thmListContainer.innerHTML = `<div style="font-size:12px; color:var(--text-muted);">${T.noTheoremsHint}</div>`;
    } else {
      let inspectorLimit = 40;
      const drawNodeTheorems = () => {
        thmListContainer.innerHTML = "";
        thmsToShow.slice(0, inspectorLimit).forEach((thm) => {
          const myConn = thm.connections.find((c) => c.concept_id === node.id);
          const item = document.createElement("div");
          item.className = "mini-item";
          item.innerHTML = `
            <div class="mini-item-header">
              <span style="color:${thm.status === "proven" ? "var(--gold)" : "var(--frontier)"};">
                ${thm.status === "proven" ? "★" : "◈"} ${L(thm, "title")}
              </span>
              <span style="font-size:10px; color:var(--text-muted);">Tier ${thm.tier}</span>
            </div>
            <div class="mini-item-role">
              ${myConn ? `${T.roleHere}: <strong>${L(myConn, "role")}</strong>` : L(thm, "aha")}
            </div>
          `;
          item.addEventListener("click", () => activateTheoremSpotlight(thm.id));
          thmListContainer.appendChild(item);
        });

        if (thmsToShow.length > inspectorLimit) {
          const btnMore = document.createElement("button");
          btnMore.className = "btn btn-ghost";
          btnMore.style.width = "100%";
          btnMore.textContent = T.showMore(thmsToShow.length - inspectorLimit);
          btnMore.addEventListener("click", () => {
            inspectorLimit += 80;
            drawNodeTheorems();
          });
          thmListContainer.appendChild(btnMore);
        }
      };
      drawNodeTheorems();
    }
  }

  function synthesizeTheoremAppsFromConcepts(thm) {
    if (THEOREM_APPS[thm.id]) {
      return { entry: THEOREM_APPS[thm.id], isDirect: true };
    }
    const mergedMap = new Map();
    thm.connections.forEach((conn) => {
      const cNode = nodesById.get(conn.concept_id);
      const cApp = CONCEPT_APPS[conn.concept_id];
      if (!cNode || !cApp || !Array.isArray(cApp.items)) return;
      cApp.items.forEach((it) => {
        if (!mergedMap.has(it.domain) && mergedMap.size < 6) {
          mergedMap.set(it.domain, {
            domain: it.domain,
            detail: `[Via ${cNode.title}] ${it.detail}`,
            detail_ja: `【${cNode.title_ja || cNode.title}】${it.detail_ja || it.detail}`
          });
        }
      });
    });
    if (mergedMap.size === 0) return null;
    return {
      entry: { essence: "", essence_ja: "", items: Array.from(mergedMap.values()) },
      isDirect: false
    };
  }

  function renderInspectorTheorem(thm) {
    stopActiveVisualizer();
    const T = ui();
    const isFrontier = thm.status === "conjecture";
    const hasViz = Boolean(VIZ_BY_TARGET[thm.id]);
    const catRefStr =
      thm.ref_nums && thm.ref_nums.length > 0
        ? T.catLabel(thm.ref_nums)
        : `#${thm.number}`;
    const secStr = L(thm, "section");
    const appInfo = synthesizeTheoremAppsFromConcepts(thm);

    inspectorContent.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <span class="badge ${isFrontier ? "badge-frontier" : "badge-proven"}">
            ${L(thm, "tier_label")} · ${catRefStr}
          </span>
          ${hasViz ? `<span class="badge badge-viz">${T.vizShortBadge}</span>` : ""}
        </div>
        <button class="btn btn-ghost" id="inspector-exit-spotlight" style="padding:4px 9px; font-size:11px;">
          ${T.exitSpotlight}
        </button>
      </div>
      ${secStr ? `<div style="font-size:11px; color:var(--text-secondary); margin-bottom:-6px;">${secStr}</div>` : ""}
      <h2 class="inspector-title">${L(thm, "title")}</h2>
      <div class="formula-box">${renderMath(thm.formula, true)}</div>
      ${buildVisualizerHtml(thm.id)}
      <div class="aha-callout ${isFrontier ? "aha-frontier" : ""}">
        <div class="aha-heading">${isFrontier ? T.ahaFrontierHeading : T.ahaProvenHeading}</div>
        <div class="inspector-summary" style="font-size:12.6px; color:#f8fafc;">${L(thm, "aha")}</div>
      </div>

      ${buildHistoryHtml(THEOREM_HISTORY[thm.id])}

      <div class="section-block">
        <div class="section-heading">
          <span>${T.unitedConceptsHeading}</span>
          <span>${T.nodesCount(thm.connections.length)}</span>
        </div>
        <div class="mini-list" id="thm-connected-nodes"></div>
      </div>

      ${
        appInfo
          ? buildApplicationsHtml(
              appInfo.entry,
              appInfo.isDirect ? T.appsSectionHeading : T.appsViaConceptsHeading
            )
          : ""
      }
    `;

    wireAppDomainPills(inspectorContent);
    mountVisualizer(thm.id);

    document
      .getElementById("inspector-exit-spotlight")
      .addEventListener("click", clearSpotlightMode);

    const listEl = document.getElementById("thm-connected-nodes");
    thm.connections.forEach((conn) => {
      const concept = nodesById.get(conn.concept_id);
      if (!concept) return;
      const cont = continentsById.get(concept.continent_id);
      const chain = getAncestors(concept.id).map((a) => L(a, "title")).join(" › ");

      const item = document.createElement("div");
      item.className = "mini-item";
      item.innerHTML = `
        <div class="mini-item-header">
          <span>${L(concept, "title")}</span>
          <span class="c-dot" style="color:${cont.color}; border-color:${cont.color}55;">
            ${shortContName(cont)} · L${concept.depth}
          </span>
        </div>
        <div class="mini-item-role" style="color:${isFrontier ? "var(--frontier)" : "var(--gold)"}; font-weight:600;">
          ${T.roleHere}: ${L(conn, "role")}
        </div>
        <div class="mini-item-role" style="font-size:10.3px; color:var(--text-muted); margin-top:3px;">
          ${chain}
        </div>
      `;
      item.addEventListener("click", () => {
        state.selectedNodeId = concept.id;
        renderInspectorNode(concept.id);
        requestTick();
      });
      listEl.appendChild(item);
    });
  }

  function renderInspectorAppDomain(dom) {
    if (!dom) return;
    stopActiveVisualizer();
    const T = ui();
    const cEntries = conceptsByAppDomain.get(dom.id) || [];
    const tEntries = theoremsByAppDomain.get(dom.id) || [];

    inspectorContent.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
        <span class="badge" style="background:${dom.color}22; color:${dom.color}; border:1px solid ${dom.color}66;">
          ${dom.icon} ${T.appLensBadge}
        </span>
        <button class="btn btn-ghost" id="inspector-exit-app" style="padding:4px 9px; font-size:11px;">
          ${T.exitAppLens}
        </button>
      </div>
      <h2 class="inspector-title" style="color:${dom.color};">${dom.icon} ${L(dom, "title")}</h2>
      <p class="inspector-summary">${L(dom, "summary")}</p>
      <div class="action-row">
        <button class="btn btn-random" id="btn-app-random-thm" style="width:100%;">
          ${T.btnRandomInField} (${tEntries.length})
        </button>
      </div>

      <div class="section-block">
        <div class="section-heading">
          <span>${T.appLensConceptsHeading}</span>
          <span>${cEntries.length}</span>
        </div>
        <div class="mini-list" id="app-domain-concepts"></div>
      </div>

      <div class="section-block">
        <div class="section-heading">
          <span>${T.appLensTheoremsHeading}</span>
          <span>${tEntries.length}</span>
        </div>
        <div class="mini-list" id="app-domain-theorems"></div>
      </div>
    `;

    document.getElementById("inspector-exit-app").addEventListener("click", clearSpotlightMode);
    document.getElementById("btn-app-random-thm").addEventListener("click", () => {
      pickRandomTheorem(tEntries.map((x) => x.thm));
    });

    const cContainer = document.getElementById("app-domain-concepts");
    let cLimit = 35;
    const drawAppConcepts = () => {
      cContainer.innerHTML = "";
      cEntries.slice(0, cLimit).forEach((entry) => {
        const node = entry.node;
        const cont = continentsById.get(node.continent_id);
        const item = document.createElement("div");
        item.className = "mini-item";
        item.innerHTML = `
          <div class="mini-item-header">
            <span>${L(node, "title")}</span>
            <span class="c-dot" style="color:${cont.color}; border-color:${cont.color}55;">
              ${shortContName(cont)} · L${node.depth}
            </span>
          </div>
          <div class="mini-item-role" style="color:#e2e8f0; margin-top:3px;">${L(entry, "detail")}</div>
        `;
        item.addEventListener("click", () => {
          expandAncestorsOf(node.id);
          state.selectedNodeId = node.id;
          updateLayoutTargets(false);
          fitCameraToPoints([{ x: node.tx, y: node.ty }, { x: 0, y: 0 }], 220);
          renderInspectorNode(node.id);
        });
        cContainer.appendChild(item);
      });
      if (cEntries.length > cLimit) {
        const more = document.createElement("button");
        more.className = "btn btn-ghost";
        more.style.width = "100%";
        more.textContent = T.showMore(cEntries.length - cLimit);
        more.addEventListener("click", () => {
          cLimit += 60;
          drawAppConcepts();
        });
        cContainer.appendChild(more);
      }
    };
    drawAppConcepts();

    const tContainer = document.getElementById("app-domain-theorems");
    let tLimit = 35;
    const drawAppTheorems = () => {
      tContainer.innerHTML = "";
      tEntries.slice(0, tLimit).forEach(({ thm, direct, item: appIt }) => {
        const row = document.createElement("div");
        row.className = "mini-item";
        row.innerHTML = `
          <div class="mini-item-header">
            <span style="color:${thm.status === "proven" ? "var(--gold)" : "var(--frontier)"};">
              ${thm.status === "proven" ? "★" : "◈"} ${L(thm, "title")}
            </span>
            <span style="font-size:10px; color:var(--text-muted);">Tier ${thm.tier}</span>
          </div>
          <div class="mini-item-role">${direct ? L(appIt, "detail") : L(thm, "aha")}</div>
        `;
        row.addEventListener("click", () => activateTheoremSpotlight(thm.id));
        tContainer.appendChild(row);
      });
      if (tEntries.length > tLimit) {
        const more = document.createElement("button");
        more.className = "btn btn-ghost";
        more.style.width = "100%";
        more.textContent = T.showMore(tEntries.length - tLimit);
        more.addEventListener("click", () => {
          tLimit += 60;
          drawAppTheorems();
        });
        tContainer.appendChild(more);
      }
    };
    drawAppTheorems();
  }

  function renderInspectorAxiom(ax) {
    stopActiveVisualizer();
    const T = ui();
    inspectorContent.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between;">
        <span class="badge badge-axiom">${T.axiomBadge}</span>
        <button class="btn btn-ghost" id="inspector-exit-axiom" style="padding:4px 9px; font-size:11px;">
          ${T.exitTrace}
        </button>
      </div>
      <h2 class="inspector-title">${L(ax, "title")}</h2>
      <div class="aha-callout aha-axiom">
        <div class="aha-heading">${T.axiomRippleHeading}</div>
        <div class="inspector-summary" style="font-size:12.6px; color:#f8fafc;">${L(ax, "summary")}</div>
      </div>
      <div class="section-block">
        <div class="section-heading">
          <span>${T.axiomBranchesHeading}</span>
          <span>${ax.affected_concepts.length}</span>
        </div>
        <div class="mini-list" id="ax-concepts-list"></div>
      </div>
      <div class="section-block">
        <div class="section-heading">
          <span>${T.axiomTheoremsHeading}</span>
          <span>${ax.related_theorems.length}</span>
        </div>
        <div class="mini-list" id="ax-theorems-list"></div>
      </div>
    `;

    document
      .getElementById("inspector-exit-axiom")
      .addEventListener("click", clearSpotlightMode);

    const cList = document.getElementById("ax-concepts-list");
    ax.affected_concepts.forEach((cid) => {
      const node = nodesById.get(cid);
      if (!node) return;
      const cont = continentsById.get(node.continent_id);
      const item = document.createElement("div");
      item.className = "mini-item";
      item.innerHTML = `
        <div class="mini-item-header">
          <span>${L(node, "title")}</span>
          <span class="c-dot" style="color:${cont.color};">${shortContName(cont)} · L${node.depth}</span>
        </div>
        <div class="mini-item-role">${L(node, "summary")}</div>
      `;
      item.addEventListener("click", () => {
        state.selectedNodeId = node.id;
        renderInspectorNode(node.id);
        requestTick();
      });
      cList.appendChild(item);
    });

    const tList = document.getElementById("ax-theorems-list");
    ax.related_theorems.forEach((tid) => {
      const thm = theoremsById.get(tid);
      if (!thm) return;
      const item = document.createElement("div");
      item.className = "mini-item";
      item.innerHTML = `
        <div class="mini-item-header">
          <span style="color:${thm.status === "proven" ? "var(--gold)" : "var(--frontier)"};">
            ${thm.status === "proven" ? "★" : "◈"} ${L(thm, "title")}
          </span>
          <span style="font-size:10px; color:var(--text-muted);">Tier ${thm.tier}</span>
        </div>
        <div class="mini-item-role">${L(thm, "aha")}</div>
      `;
      item.addEventListener("click", () => activateTheoremSpotlight(thm.id));
      tList.appendChild(item);
    });
  }

  // =========================================================================
  // 10. PAN, MULTI-TOUCH PINCH ZOOM, SEARCH & MOBILE SHEET EVENTS
  // =========================================================================
  function setupPanAndZoom() {
    const activePointers = new Map();
    let startX = 0;
    let startY = 0;
    let moved = false;
    let hadMultiTouch = false;
    let suppressClickAfterGesture = false;
    let prevPinchDist = 0;
    let prevPinchMidX = 0;
    let prevPinchMidY = 0;

    function getTwoPointerMetrics() {
      const pts = Array.from(activePointers.values());
      const p1 = pts[0];
      const p2 = pts[1];
      const rect = viewport.getBoundingClientRect();
      const midX = (p1.x + p2.x) * 0.5 - rect.left - rect.width * 0.5;
      const midY = (p1.y + p2.y) * 0.5 - rect.top - rect.height * 0.5;
      const dist = Math.max(8, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      return { midX, midY, dist };
    }

    viewport.addEventListener("pointerdown", (e) => {
      if (
        e.target.closest("button") ||
        e.target.closest(".mode-banner") ||
        e.target.closest(".mobile-preview-pill")
      ) {
        return;
      }
      if (e.pointerType === "mouse" && e.button !== 0) return;

      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY, type: e.pointerType });
      state.targetCamera = null;
      viewport.classList.add("dragging");

      if (activePointers.size === 1) {
        moved = false;
        hadMultiTouch = false;
        startX = e.clientX - state.camera.x;
        startY = e.clientY - state.camera.y;
      } else if (activePointers.size === 2) {
        hadMultiTouch = true;
        moved = true;
        const m = getTwoPointerMetrics();
        prevPinchDist = m.dist;
        prevPinchMidX = m.midX;
        prevPinchMidY = m.midY;
      }
    });

    window.addEventListener("pointermove", (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY, type: e.pointerType });

      if (activePointers.size === 1 && !hadMultiTouch) {
        const nx = e.clientX - startX;
        const ny = e.clientY - startY;
        const moveThreshold = e.pointerType === "touch" ? 7 : 4;
        if (!moved && Math.hypot(nx - state.camera.x, ny - state.camera.y) > moveThreshold) {
          moved = true;
        }
        if (moved) {
          state.camera.x = nx;
          state.camera.y = ny;
          applyCameraTransform();
        }
      } else if (activePointers.size >= 2) {
        const m = getTwoPointerMetrics();
        const factor = prevPinchDist > 0 ? m.dist / prevPinchDist : 1;
        const nextScale = Math.min(2.7, Math.max(0.11, state.camera.scale * factor));
        const wx = (prevPinchMidX - state.camera.x) / state.camera.scale;
        const wy = (prevPinchMidY - state.camera.y) / state.camera.scale;

        state.camera.scale = nextScale;
        state.camera.x = m.midX - wx * nextScale;
        state.camera.y = m.midY - wy * nextScale;
        state.lockedSpotlightZc = null;

        prevPinchDist = m.dist;
        prevPinchMidX = m.midX;
        prevPinchMidY = m.midY;

        applyCameraTransform();
        if (state.spotlightTheoremId || state.activeAxiomId) {
          renderScene();
        }
      }
    });

    function onPointerEnd(e) {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.delete(e.pointerId);

      if (activePointers.size === 1) {
        const rem = Array.from(activePointers.values())[0];
        startX = rem.x - state.camera.x;
        startY = rem.y - state.camera.y;
        hadMultiTouch = false;
      } else if (activePointers.size === 0) {
        viewport.classList.remove("dragging");
        if (moved || hadMultiTouch) {
          suppressClickAfterGesture = true;
          setTimeout(() => {
            suppressClickAfterGesture = false;
          }, 80);
        }
      }
    }

    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);

    viewport.addEventListener(
      "click",
      (e) => {
        if (suppressClickAfterGesture) {
          e.stopPropagation();
          e.preventDefault();
          suppressClickAfterGesture = false;
        }
      },
      true
    );

    svg.addEventListener("click", () => {
      if (moved) return;
      if (!state.spotlightTheoremId && !state.activeAxiomId && !state.activeAppDomainId && state.selectedNodeId) {
        state.selectedNodeId = null;
        updateMobilePreviewPill();
        renderInspectorWelcome();
        requestTick();
      }
    });

    viewport.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        state.targetCamera = null;
        const rect = viewport.getBoundingClientRect();
        const mx = e.clientX - rect.left - rect.width / 2;
        const my = e.clientY - rect.top - rect.height / 2;

        const factor = e.deltaY < 0 ? 1.13 : 0.88;
        const nextScale = Math.min(2.7, Math.max(0.11, state.camera.scale * factor));
        const ratio = nextScale / state.camera.scale;

        state.camera.x = mx - (mx - state.camera.x) * ratio;
        state.camera.y = my - (my - state.camera.y) * ratio;
        state.camera.scale = nextScale;
        state.lockedSpotlightZc = null;
        applyCameraTransform();
        if (state.spotlightTheoremId || state.activeAxiomId) {
          renderScene();
        }
      },
      { passive: false }
    );

    document.getElementById("btn-zoom-in").addEventListener("click", () => {
      state.targetCamera = null;
      state.lockedSpotlightZc = null;
      state.camera.scale = Math.min(2.7, state.camera.scale * 1.22);
      applyCameraTransform();
      if (state.spotlightTheoremId || state.activeAxiomId) {
        renderScene();
      }
    });
    document.getElementById("btn-zoom-out").addEventListener("click", () => {
      state.targetCamera = null;
      state.lockedSpotlightZc = null;
      state.camera.scale = Math.max(0.11, state.camera.scale / 1.22);
      applyCameraTransform();
      if (state.spotlightTheoremId || state.activeAxiomId) {
        renderScene();
      }
    });
  }

  function setupControlsAndSearch() {
    document.querySelectorAll(".lang-tab").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    document.querySelectorAll(".tab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
        tabBtn.classList.add("active");
        document.getElementById(`pane-${tabBtn.dataset.tab}`).classList.add("active");
      });
    });

    document.getElementById("btn-random").addEventListener("click", () => pickRandomTheorem());
    document.getElementById("btn-sidebar-random").addEventListener("click", () => pickRandomTheorem(getFilteredTheorems()));
    btnBannerRandom.addEventListener("click", () => pickRandomTheorem());

    document.getElementById("btn-reset").addEventListener("click", resetToEightContinents);
    document.getElementById("btn-expand-step").addEventListener("click", expandOneMoreLayer);
    document.getElementById("btn-fit").addEventListener("click", fitVisibleMap);
    document.getElementById("btn-clear-mode").addEventListener("click", clearSpotlightMode);

    document.getElementById("chk-auto-bridges").addEventListener("change", (e) => {
      state.autoBridges = e.target.checked;
      renderScene();
    });

    if (sectionFilterEl) {
      sectionFilterEl.addEventListener("change", () => {
        state.sectionFilter = sectionFilterEl.value;
        state.sidebarLimit = 80;
        renderTheoremSidebar();
      });
    }

    if (sidebarFilterInput) {
      sidebarFilterInput.addEventListener("input", () => {
        state.sidebarQuery = sidebarFilterInput.value;
        state.sidebarLimit = 80;
        renderTheoremSidebar();
      });
    }

    // Global Search across Application Lenses, Concepts (+ Applications), and Theorems (+ #001..#1000)
    const searchInput = document.getElementById("global-search");
    const searchDropdown = document.getElementById("search-results");

    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) {
        searchDropdown.classList.add("hidden");
        return;
      }

      const numMatch = q.match(/^#?0*(\d{1,4})$/);
      const targetNum = numMatch ? Number(numMatch[1]) : null;

      const T = ui();
      const matches = [];

      // 1. Application Domains
      APP_DOMAINS.forEach((dom) => {
        if (matchesBilingual(dom, ["title", "summary"], q)) {
          matches.push({ kind: "app", item: dom, priority: 0 });
        }
      });

      // 2. Concepts (title/definition/summary priority 1, application detail reverse-lookup priority 2)
      nodesById.forEach((n) => {
        if (matchesBilingual(n, ["title", "definition", "summary"], q)) {
          matches.push({ kind: "node", item: n, priority: 1 });
        } else if (matchesConceptApps(n.id, q)) {
          matches.push({ kind: "node", item: n, priority: 2, viaApp: true });
        }
      });

      // 3. Theorems (#number priority 0, title/aha priority 1, application detail priority 2)
      DATA.theorems.forEach((t) => {
        const hitNum =
          targetNum !== null &&
          ((Array.isArray(t.ref_nums) && t.ref_nums.includes(targetNum)) ||
            t.number === targetNum);
        if (hitNum) {
          matches.push({ kind: "theorem", item: t, priority: -1 });
        } else if (matchesBilingual(t, ["title", "aha", "section"], q)) {
          matches.push({ kind: "theorem", item: t, priority: 1 });
        } else if (matchesTheoremApps(t, q)) {
          matches.push({ kind: "theorem", item: t, priority: 2, viaApp: true });
        }
      });

      matches.sort((a, b) => a.priority - b.priority);

      searchDropdown.innerHTML = "";
      if (matches.length === 0) {
        searchDropdown.innerHTML = `<div style="padding:10px; color:var(--text-muted); font-size:12px;">${T.noSearchMatch(searchInput.value)}</div>`;
      } else {
        matches.slice(0, 18).forEach((m) => {
          const row = document.createElement("div");
          row.className = "search-item";
          if (m.kind === "app") {
            const dom = m.item;
            row.innerHTML = `
              <span class="search-item-title" style="color:${dom.color};">
                ${dom.icon} ${L(dom, "title")}
              </span>
              <span class="search-item-meta">${T.appLensMeta}</span>
            `;
            row.addEventListener("click", () => {
              searchDropdown.classList.add("hidden");
              searchInput.value = "";
              activateAppLens(dom.id);
            });
          } else if (m.kind === "theorem") {
            const t = m.item;
            row.innerHTML = `
              <span class="search-item-title" style="color:${t.status === "proven" ? "var(--gold)" : "var(--frontier)"};">
                ${t.status === "proven" ? "★" : "◈"} ${L(t, "title")}
              </span>
              <span class="search-item-meta">${m.viaApp ? "🌍 " : ""}${T.theoremMeta(t.tier)}</span>
            `;
            row.addEventListener("click", () => {
              searchDropdown.classList.add("hidden");
              searchInput.value = "";
              activateTheoremSpotlight(t.id);
            });
          } else {
            const n = m.item;
            const cont = continentsById.get(n.continent_id);
            row.innerHTML = `
              <span class="search-item-title">${L(n, "title")}</span>
              <span class="search-item-meta" style="color:${cont.color};">${m.viaApp ? "🌍 " : ""}${T.layerMeta(shortContName(cont), n.depth)}</span>
            `;
            row.addEventListener("click", () => {
              searchDropdown.classList.add("hidden");
              searchInput.value = "";
              state.spotlightTheoremId = null;
              state.activeAxiomId = null;
              state.activeAppDomainId = null;
              if (isMobileViewport()) setMobileSheet("map");
              updateModeBannerText();
              expandAncestorsOf(n.id);
              expandNode(n.id);
              state.selectedNodeId = n.id;
              updateMobilePreviewPill();
              updateLayoutTargets(false);
              fitCameraToPoints([{ x: n.tx, y: n.ty }, { x: 0, y: 0 }], 240);
              renderInspectorNode(n.id);
            });
          }
          searchDropdown.appendChild(row);
        });
      }
      searchDropdown.classList.remove("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) {
        searchDropdown.classList.add("hidden");
      }
    });

    // Mobile Bottom Navigation, Sheet Backdrop, Preview Pill & Swipe-Down Dismiss
    document.querySelectorAll(".mobile-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetView = btn.dataset.mobileView;
        const ws = document.getElementById("workspace-root");
        const isAlreadyOpen =
          (targetView === "catalog" && ws?.classList.contains("mobile-sheet-catalog")) ||
          (targetView === "inspector" && ws?.classList.contains("mobile-sheet-inspector"));
        setMobileSheet(isAlreadyOpen ? "map" : targetView);
      });
    });

    const backdropEl = document.getElementById("mobile-sheet-backdrop");
    if (backdropEl) {
      backdropEl.addEventListener("click", () => setMobileSheet("map"));
    }
    const closeLeftBtn = document.getElementById("btn-close-left-sheet");
    if (closeLeftBtn) {
      closeLeftBtn.addEventListener("click", () => setMobileSheet("map"));
    }
    const closeRightBtn = document.getElementById("btn-close-right-sheet");
    if (closeRightBtn) {
      closeRightBtn.addEventListener("click", () => setMobileSheet("map"));
    }
    const previewPillEl = document.getElementById("mobile-preview-pill");
    if (previewPillEl) {
      previewPillEl.addEventListener("click", () => setMobileSheet("inspector"));
    }

    ["mobile-left-sheet-header", "mobile-right-sheet-header"].forEach((hdrId) => {
      const hdr = document.getElementById(hdrId);
      if (!hdr) return;
      let dragStartY = null;
      hdr.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button")) return;
        dragStartY = e.clientY;
      });
      hdr.addEventListener("pointermove", (e) => {
        if (dragStartY !== null && e.clientY - dragStartY > 44) {
          dragStartY = null;
          setMobileSheet("map");
        }
      });
      hdr.addEventListener("pointerup", () => {
        dragStartY = null;
      });
      hdr.addEventListener("pointercancel", () => {
        dragStartY = null;
      });
    });

    window.addEventListener("resize", () => {
      applyToolbarButtonLabels();
      if (!isMobileViewport()) {
        setMobileSheet("map");
      }
      if (state.spotlightTheoremId || state.activeAxiomId) {
        fitSpotlightCameraExact();
      } else {
        applyCameraTransform();
      }
    });
  }

  // =========================================================================
  // 11. BOOTSTRAP
  // =========================================================================
  function init() {
    setupPanAndZoom();
    setupControlsAndSearch();

    updateLayoutTargets(true);
    applyCameraTransform();
    applyLanguageToChrome();
    fitVisibleMap();

    window.addEventListener("load", () => {
      if (state.spotlightTheoremId) {
        renderInspectorTheorem(theoremsById.get(state.spotlightTheoremId));
      } else if (state.selectedNodeId) {
        renderInspectorNode(state.selectedNodeId);
      }
    });
  }

  init();

  // Programmatic inspection & camera control hook (used for automated tours / testing)
  window.MATH_ATLAS = {
    state,
    nodesById,
    childrenById,
    coChildrenById,
    theoremsById,
    continentsById,
    appDomainsById,
    allVisualizers: ALL_VISUALIZERS,
    visualizersByTarget: VIZ_BY_TARGET,
    setActiveVisualizerTime,
    expandNode,
    expandAncestorsOf,
    expandAllDagParentsOf,
    collapseSubtree,
    handleNodeClick,
    activateTheoremSpotlight,
    activateAppLens,
    activateAxiomTrace,
    clearSpotlightMode,
    resetToEightContinents,
    expandOneMoreLayer,
    setLanguage,
    isMobileViewport,
    setMobileSheet,
    updateLayoutTargets,
    applyCameraTransform,
    renderScene,
    fitCameraToPoints,
    fitVisibleMap,
    renderInspectorNode,
    renderInspectorTheorem,
    renderInspectorAppDomain,
    renderInspectorWelcome,
    snapNodesToTargets() {
      nodesById.forEach((n) => {
        n.x = n.tx;
        n.y = n.ty;
      });
      renderScene();
    },
    stepPhysics(alpha = 0.22) {
      nodesById.forEach((n) => {
        n.x += (n.tx - n.x) * alpha;
        n.y += (n.ty - n.y) * alpha;
      });
      renderScene();
    },
    setCameraWorldCenter(wx, wy, scale) {
      state.targetCamera = null;
      state.camera.scale = scale;
      state.camera.x = -wx * scale;
      state.camera.y = -wy * scale;
      applyCameraTransform();
    }
  };
})();
