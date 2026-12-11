/**
 * Atlas of Mathematics — Master Dataset & Applications Assembler
 */
(function () {
  "use strict";

  const SECTION_LABELS = {
    0:  { ja: "特別枠：初等数学と未解決問題", en: "Special: Elementary Mathematics & Open Problems" },
    1:  { ja: "1. 数学基礎論・集合論・論理学", en: "1. Foundations, Set Theory & Logic" },
    2:  { ja: "2. 線形代数・多重線形代数", en: "2. Linear & Multilinear Algebra" },
    3:  { ja: "3. 代数学・群論", en: "3. Algebra & Group Theory" },
    4:  { ja: "4. 環論・体論・ガロア理論", en: "4. Rings, Fields & Galois Theory" },
    5:  { ja: "5. 整数論・初等数論", en: "5. Elementary & Classical Number Theory" },
    6:  { ja: "6. 実解析・測度論", en: "6. Real Analysis & Measure Theory" },
    7:  { ja: "7. 複素解析・フーリエ解析・調和解析", en: "7. Complex, Fourier & Harmonic Analysis" },
    8:  { ja: "8. 関数解析・作用素論", en: "8. Functional Analysis & Operator Theory" },
    9:  { ja: "9. 常微分方程式・偏微分方程式・力学系", en: "9. ODEs, PDEs & Dynamical Systems" },
    10: { ja: "10. 幾何学・微分幾何学", en: "10. Geometry & Differential Geometry" },
    11: { ja: "11. トポロジー・代数的トポロジー", en: "11. Topology & Algebraic Topology" },
    12: { ja: "12. 確率論・統計学", en: "12. Probability & Mathematical Statistics" },
    13: { ja: "13. 組合せ論・グラフ理論・離散数学", en: "13. Combinatorics, Graph Theory & Discrete Math" },
    14: { ja: "14. 最適化・数理計画・数理物理", en: "14. Optimization & Mathematical Physics" },
    16: { ja: "16. 数理論理・計算可能性・モデル理論", en: "16. Mathematical Logic, Computability & Model Theory" },
    17: { ja: "17. 集合論・順序理論", en: "17. Advanced Set Theory & Order Theory" },
    18: { ja: "18. 圏論・ホモロジー代数", en: "18. Category Theory & Homological Algebra" },
    19: { ja: "19. 可換環論・代数幾何", en: "19. Commutative Algebra & Algebraic Geometry" },
    20: { ja: "20. 群論・表現論の発展", en: "20. Advanced Group & Representation Theory" },
    21: { ja: "21. 代数的整数論・解析的整数論", en: "21. Algebraic & Analytic Number Theory" },
    22: { ja: "22. 実解析・関数空間・測度", en: "22. Advanced Real Analysis & Function Spaces" },
    23: { ja: "23. 複素解析・調和解析・フーリエ解析（発展）", en: "23. Advanced Complex & Harmonic Analysis" },
    24: { ja: "24. 関数解析・Banach空間・作用素", en: "24. Banach Spaces & Operator Algebras" },
    25: { ja: "25. 偏微分方程式・変分法", en: "25. Partial Differential Equations & Variations" },
    26: { ja: "26. 力学系・エルゴード理論", en: "26. Dynamical Systems & Ergodic Theory" },
    27: { ja: "27. 微分幾何・Lie群・幾何解析", en: "27. Differential Geometry, Lie Groups & Geometric Analysis" },
    28: { ja: "28. トポロジー・ホモトピー論", en: "28. Algebraic Topology & Homotopy Theory" },
    29: { ja: "29. 代数的トポロジー・幾何学的群論", en: "29. Geometric Group Theory & Topology" },
    30: { ja: "30. 確率論・確率過程", en: "30. Stochastic Processes & Stochastic Calculus" },
    31: { ja: "31. 統計学・情報理論", en: "31. Asymptotic Statistics & Information Theory" },
    32: { ja: "32. 組合せ論・グラフ理論の発展", en: "32. Advanced Combinatorics, Matroids & Graph Theory" },
    33: { ja: "33. 最適化・凸解析・ゲーム理論", en: "33. Convex Analysis, Optimization & Game Theory" },
    34: { ja: "34. 初等・古典幾何と組合せ数学", en: "34. Classical & Olympiad Geometry" },
    35: { ja: "35. 数理物理・量子力学・相対論・統計物理の定理", en: "35. Mathematical Physics, Quantum & Relativity Theorems" },
    36: { ja: "36. 量子計算・現代暗号・AI学習理論・因果推論", en: "36. Quantum Computing, Cryptography, AI & Causal Inference" },
    37: { ja: "37. 現代数学の到達点と未解決予想", en: "37. Contemporary Mathematics & Open Conjectures" }
  };

  // 16 Standardized Application Domains (6 Physics Subfields + 10 Science/Tech/Math Fields)
  const APP_DOMAINS = [
    {
      id: "phys_classical",
      group: "physics",
      icon: "⚛️",
      color: "#fb923c",
      title: "Classical Mechanics, Vibrations & Waves",
      title_ja: "古典力学・振動・音響・波動",
      summary: "Pendulums, normal modes, rigid-body motion, Lagrangian/Hamiltonian dynamics, and acoustic/mechanical waves.",
      summary_ja: "振り子・バネの単振動と連成振動、剛体回転、ラグランジュ／ハミルトン解析力学、音波の干渉・共鳴。"
    },
    {
      id: "phys_em",
      group: "physics",
      icon: "⚡",
      color: "#facc15",
      title: "Electromagnetism, Optics & Circuits",
      title_ja: "電磁気学・光学・電気回路",
      summary: "Maxwell's equations, AC circuit phasors & impedance, electromagnetic radiation, refraction, diffraction, and waveguides.",
      summary_ja: "マクスウェル方程式、交流回路の位相差とインピーダンス、電磁波の伝播、光の屈折・回折・偏光、アンテナ・導波管。"
    },
    {
      id: "phys_quantum",
      group: "physics",
      icon: "🔮",
      color: "#c084fc",
      title: "Quantum Mechanics, Atomic & Condensed Matter",
      title_ja: "量子力学・原子・物性物理",
      summary: "Schrödinger wavefunctions, Hilbert-space observables, spinors, entanglement, crystal bands, and topological insulators.",
      summary_ja: "シュレーディンガー波動関数、ヒルベルト空間の観測量と不確定性、スピノル、量子もつれ、結晶バンド理論とトポロジカル絶縁体。"
    },
    {
      id: "phys_relativity",
      group: "physics",
      icon: "🌌",
      color: "#818cf8",
      title: "Relativity, Cosmology & Particle Gauge Theory",
      title_ja: "相対性理論・宇宙・素粒子理論",
      summary: "Curved Riemannian spacetime, black holes, gravitational waves, Standard Model Lie gauge fields, and string theory.",
      summary_ja: "曲がった時空のリーマン幾何、ブラックホールと重力波、素粒子標準模型のゲージ対称性（ファイバー束・リー群）、超弦理論。"
    },
    {
      id: "phys_thermo",
      group: "physics",
      icon: "🔥",
      color: "#f87171",
      title: "Thermodynamics, Statistical Mechanics & Phase Transitions",
      title_ja: "熱力学・統計力学・相転移",
      summary: "Heat diffusion, Boltzmann-Gibbs entropy, ergodic equilibrium, Brownian motion, Ising criticality, and percolation.",
      summary_ja: "熱伝導、ボルツマン＝ギブス統計とエントロピー、エルゴード平衡、ブラウン運動、イジング模型や臨界相転移。"
    },
    {
      id: "phys_fluid",
      group: "physics",
      icon: "🌊",
      color: "#38bdf8",
      title: "Fluid Dynamics, Continuum & Plasma Physics",
      title_ja: "流体力学・連続体・プラズマ",
      summary: "Navier-Stokes aerodynamics and ocean turbulence, vortex circulation, elasticity stress tensors, shock waves, and solitons.",
      summary_ja: "ナビエ＝ストークス方程式による航空・海洋乱流、渦度保存、弾性体の応力テンソル、衝撃波・プラズマ・ソリトン。"
    },
    {
      id: "cs_ai",
      group: "science",
      icon: "🤖",
      color: "#2dd4bf",
      title: "AI, Machine Learning & Data Science",
      title_ja: "AI・機械学習・データ科学",
      summary: "Neural-network backpropagation, transformers, SVD/PCA embeddings, Bayesian inference, diffusion & optimal transport.",
      summary_ja: "深層学習の誤差逆伝播と勾配降下法、高次元埋め込みと特異値分解、ベイズ推論、拡散生成モデル（確率微分方程式・最適輸送）。"
    },
    {
      id: "cs_crypto",
      group: "science",
      icon: "🔐",
      color: "#a78bfa",
      title: "Cryptography, Error-Correction & 5G/Wi-Fi",
      title_ja: "暗号・誤り訂正符号・無線通信",
      summary: "RSA, elliptic-curve & post-quantum lattice cryptography, zero-knowledge proofs, QR Reed-Solomon codes, and OFDM.",
      summary_ja: "RSA・楕円曲線・耐量子格子暗号、ゼロ知識証明、傷ついたQRコードを復元する誤り訂正符号、Wi-Fi/5Gの直交変調（OFDM）。"
    },
    {
      id: "cs_algo",
      group: "science",
      icon: "💻",
      color: "#60a5fa",
      title: "Algorithms, Software, Compilers & Verification",
      title_ja: "アルゴリズム・ソフトウェア・形式検証",
      summary: "Fast search/routing, database logic, programming-language type systems, formal proof assistants, and quantum algorithms.",
      summary_ja: "高速アルゴリズムと計算量、データベース論理、プログラミング言語の型システムとコンパイラ、Lean/Coq形式検証、量子計算。"
    },
    {
      id: "eng_signal",
      group: "science",
      icon: "📡",
      color: "#34d399",
      title: "Signal/Image Processing, 3D CG & Control Robotics",
      title_ja: "信号・画像処理・3DCG・制御ロボ",
      summary: "JPEG/MP3 spectral compression, wavelets, 3D graphics quaternions & meshes, Kalman filtering, and feedback control.",
      summary_ja: "JPEG画像・MP3音声の周波数圧縮、ウェーブレット、3DCGの回転（四元数）と曲面メッシュ、カルマンフィルタとロボット制御。"
    },
    {
      id: "bio_med",
      group: "science",
      icon: "🧬",
      color: "#4ade80",
      title: "Medical Imaging (CT/MRI), Biology & Neuroscience",
      title_ja: "医療画像（CT/MRI）・生命・神経科学",
      summary: "CT/MRI tomographic reconstruction, DNA knot topology, epidemic & population ODEs, genomics, and neural spike dynamics.",
      summary_ja: "CTスキャン・MRIの断層画像再構成、DNA二重らせんの結び目トポロジー、感染症や生態系の微分方程式、ゲノム解析と脳神経モデル。"
    },
    {
      id: "econ_fin",
      group: "science",
      icon: "📈",
      color: "#fbbf24",
      title: "Economics, Quantitative Finance & Game Theory",
      title_ja: "経済学・金融工学・ゲーム理論",
      summary: "Black-Scholes stochastic option pricing, Nash strategic equilibria, auction design, general equilibrium, and LP logistics.",
      summary_ja: "ブラック＝ショールズ確率解析によるデリバティブ価格評価、ナッシュ均衡とオークション設計、市場均衡（不動点定理）、物流最適化。"
    },
    {
      id: "chem_mat",
      group: "science",
      icon: "🧪",
      color: "#f472b6",
      title: "Chemistry, Crystallography & Materials Science",
      title_ja: "量子化学・結晶学・マテリアル科学",
      summary: "Molecular symmetry point groups, spectroscopy selection rules, crystal space groups, quasicrystals, and polymer chains.",
      summary_ja: "分子軌道の点群対称性と分光選択則、結晶の空間群とX線回折、ペンローズ準結晶、高分子鎖のランダムウォーク。"
    },
    {
      id: "earth_astro",
      group: "science",
      icon: "🌍",
      color: "#22d3ee",
      title: "Earth Science, Meteorology, Geodesy & Astronomy",
      title_ja: "地球科学・気象・GPS測地・天文学",
      summary: "Celestial mechanics & Lagrange points, GPS relativistic geodesy, seismic wave inversion, weather chaos, and tidal harmonics.",
      summary_ja: "天体力学と軌道設計、GPS衛星測位と地図投影、地震波の逆問題、気象予測のカオス力学系、潮汐の調和解析。"
    },
    {
      id: "art_music",
      group: "science",
      icon: "🎵",
      color: "#e879f9",
      title: "Music Acoustics, Architecture, Art & Puzzles",
      title_ja: "音楽・建築・デザイン・パズル",
      summary: "Musical scales & synthesizer overtones, architectural minimal shells & catenaries, perspective geometry, and mathematical art.",
      summary_ja: "音律（平均律と純正律）とシンセサイザー倍音合成、建築の懸垂線・最小曲面ドーム、絵画の射影遠近法、タイリング芸術。"
    },
    {
      id: "math_bridge",
      group: "science",
      icon: "🏛️",
      color: "#94a3b8",
      title: "Internal Mathematical Foundations",
      title_ja: "数学諸分野への理論的応用",
      summary: "Core structural machinery connecting and supporting proofs across algebra, geometry, analysis, number theory, and logic.",
      summary_ja: "代数・幾何・解析・数論・論理の各分野にわたり、他の定理の証明や理論構築の中核として機能する数学内部での応用。"
    }
  ];

  const EXISTING_CATALOG_MAP = {
    godel_incompleteness: { refs: [6], sec: 1 },
    halting_problem:      { refs: [10], sec: 1 },
    cantor:               { refs: [12], sec: 1 },
    spectral_svd:         { refs: [29], sec: 2 },
    markov_pagerank:      { refs: [32], sec: 2 },
    fundamental_algebra:  { refs: [73], sec: 4 },
    galois_quintic:       { refs: [80], sec: 4 },
    fundamental_arith:    { refs: [81, 83], sec: 5 },
    fermat_rsa:           { refs: [84], sec: 5 },
    quadratic_reciprocity:{ refs: [89], sec: 5 },
    prime_number_theorem: { refs: [91, 534], sec: 5 },
    fermat_modularity:    { refs: [100], sec: 5 },
    cauchy_residue:       { refs: [138], sec: 7 },
    riemann_mapping:      { refs: [146], sec: 7 },
    fourier_theorem:      { refs: [150], sec: 7 },
    stokes_theorem:       { refs: [207], sec: 10 },
    gauss_bonnet:         { refs: [210], sec: 10 },
    brouwer_fixed_point:  { refs: [227], sec: 11 },
    law_large_numbers:    { refs: [250], sec: 12 },
    gaussian_clt:         { refs: [252], sec: 12 },
    ito_feynman_kac:      { refs: [266, 890], sec: 12 },
    euler_polyhedron:     { refs: [272], sec: 13 },
    four_color:           { refs: [290], sec: 13 },
    noether_theorem:      { refs: [299, 689], sec: 14 },
    atiyah_singer:        { refs: [305, 812], sec: 14 },
    cook_levin_pcp:       { refs: [340], sec: 16 },
    gelfand_stone_duality:{ refs: [376], sec: 17 },
    yoneda_lemma:         { refs: [378], sec: 18 },
    faltings_mordell:     { refs: [528], sec: 21 },
    green_tao:            { refs: [538], sec: 21 },
    poincare:             { refs: [782], sec: 27 },
    shannon_coding:       { refs: [923], sec: 31 }
  };

  const baseTheorems = (window.MATH_ATLAS_THEOREMS || []).map((t) => {
    const meta = EXISTING_CATALOG_MAP[t.id];
    const secNum = meta ? meta.sec : 0;
    const secInfo = SECTION_LABELS[secNum] || SECTION_LABELS[0];
    return {
      ...t,
      featured: true,
      ref_nums: meta ? meta.refs : [],
      sec_num: secNum,
      section: secInfo.en,
      section_ja: secInfo.ja
    };
  });

  const shardVars = [
    window.MATH_ATLAS_SHARD_01,
    window.MATH_ATLAS_SHARD_02,
    window.MATH_ATLAS_SHARD_03,
    window.MATH_ATLAS_SHARD_04,
    window.MATH_ATLAS_SHARD_05,
    window.MATH_ATLAS_SHARD_06,
    window.MATH_ATLAS_SHARD_07,
    window.MATH_ATLAS_SHARD_08,
    window.MATH_ATLAS_SHARD_09,
    window.MATH_ATLAS_SHARD_10,
    window.MATH_ATLAS_SHARD_11,
    window.MATH_ATLAS_SHARD_12,
    window.MATH_ATLAS_SHARD_13,
    window.MATH_ATLAS_SHARD_14,
    window.MATH_ATLAS_SHARD_15,
    window.MATH_ATLAS_SHARD_16,
    window.MATH_ATLAS_SHARD_17,
    window.MATH_ATLAS_SHARD_18,
    window.MATH_ATLAS_SHARD_19,
    window.MATH_ATLAS_SHARD_20
  ];

  const shardTheorems = [];
  shardVars.forEach((arr) => {
    if (Array.isArray(arr)) {
      arr.forEach((t) => {
        const secNum = t.sec_num ?? 1;
        const secInfo = SECTION_LABELS[secNum] || SECTION_LABELS[0];
        shardTheorems.push({
          ...t,
          featured: Boolean(t.featured),
          ref_nums: Array.isArray(t.ref_nums) ? t.ref_nums : [t.number],
          sec_num: secNum,
          section: secInfo.en,
          section_ja: secInfo.ja
        });
      });
    }
  });

  const allConcepts = [
    ...(window.MATH_ATLAS_PURE_CONCEPTS_01 || []),
    ...(window.MATH_ATLAS_PURE_CONCEPTS_02 || []),
    ...(window.MATH_ATLAS_PURE_CONCEPTS_03 || []),
    ...(window.MATH_ATLAS_PURE_CONCEPTS_04 || []),
    ...(window.MATH_ATLAS_PURE_CONCEPTS_05 || []),
    ...(window.MATH_ATLAS_PURE_CONCEPTS_06 || []),
    ...(window.MATH_ATLAS_PURE_CONCEPTS_07 || []),
    ...(window.MATH_ATLAS_PURE_CONCEPTS_08 || [])
  ];

  // Merge all 16 continent application catalogs (8 base + 8 atomic extensions) + 2 featured theorem catalogs
  const conceptApps = Object.assign(
    {},
    window.MATH_ATLAS_APPS_01 || {},
    window.MATH_ATLAS_APPS_02 || {},
    window.MATH_ATLAS_APPS_03 || {},
    window.MATH_ATLAS_APPS_04 || {},
    window.MATH_ATLAS_APPS_05 || {},
    window.MATH_ATLAS_APPS_06 || {},
    window.MATH_ATLAS_APPS_07 || {},
    window.MATH_ATLAS_APPS_08 || {},
    window.MATH_ATLAS_APPS_EXT_01 || {},
    window.MATH_ATLAS_APPS_EXT_02 || {},
    window.MATH_ATLAS_APPS_EXT_03 || {},
    window.MATH_ATLAS_APPS_EXT_04 || {},
    window.MATH_ATLAS_APPS_EXT_05 || {},
    window.MATH_ATLAS_APPS_EXT_06 || {},
    window.MATH_ATLAS_APPS_EXT_07 || {},
    window.MATH_ATLAS_APPS_EXT_08 || {}
  );

  const theoremApps = Object.assign(
    {},
    window.MATH_ATLAS_APPS_THM_01 || {},
    window.MATH_ATLAS_APPS_THM_02 || {}
  );

  function mergeHistoryMap(sources) {
    const out = {};
    sources.forEach((src) => {
      if (!src || typeof src !== "object") return;
      Object.entries(src).forEach(([id, entry]) => {
        if (!entry || typeof entry !== "object") return;
        out[id] = Object.assign({}, out[id] || {}, entry);
      });
    });
    return out;
  }

  const conceptHistory = mergeHistoryMap([
    window.MATH_ATLAS_HISTORY_C1,
    window.MATH_ATLAS_HISTORY_C2,
    window.MATH_ATLAS_HISTORY_C3,
    window.MATH_ATLAS_HISTORY_EXT_01,
    window.MATH_ATLAS_HISTORY_EXT_02,
    window.MATH_ATLAS_HISTORY_EXT_03,
    window.MATH_ATLAS_HISTORY_EXT_04,
    window.MATH_ATLAS_HISTORY_EXT_05,
    window.MATH_ATLAS_HISTORY_EXT_06,
    window.MATH_ATLAS_HISTORY_EXT_07,
    window.MATH_ATLAS_HISTORY_EXT_08
  ]);

  const theoremHistory = mergeHistoryMap([
    window.MATH_ATLAS_HISTORY_T1,
    window.MATH_ATLAS_HISTORY_T2,
    window.MATH_ATLAS_HISTORY_EXT_09
  ]);

  const allVisualizers = Object.assign(
    {},
    window.MATH_ATLAS_VISUALIZERS_01 || {},
    window.MATH_ATLAS_VISUALIZERS_02 || {},
    window.MATH_ATLAS_VISUALIZERS_03 || {}
  );
  const visualizerByTarget = {};
  Object.entries(allVisualizers).forEach(([vizId, spec]) => {
    if (!spec || !Array.isArray(spec.targets)) return;
    spec.id = vizId;
    spec.targets.forEach((tid) => {
      if (!visualizerByTarget[tid]) {
        visualizerByTarget[tid] = spec;
      }
    });
  });

  window.MATH_ATLAS_SECTIONS = SECTION_LABELS;
  window.MATH_ATLAS_APP_DOMAINS = APP_DOMAINS;
  window.MATH_ATLAS_CONCEPT_APPS = conceptApps;
  window.MATH_ATLAS_THEOREM_APPS = theoremApps;
  window.MATH_ATLAS_CONCEPT_HISTORY = conceptHistory;
  window.MATH_ATLAS_THEOREM_HISTORY = theoremHistory;
  window.MATH_ATLAS_VISUALIZERS = allVisualizers;
  window.MATH_ATLAS_VISUALIZER_BY_TARGET = visualizerByTarget;

  window.MATH_ATLAS_DATA = {
    continents: window.MATH_ATLAS_CONCEPTS.continents,
    concepts: allConcepts,
    axioms: window.MATH_ATLAS_CONCEPTS.axioms,
    theorems: [...baseTheorems, ...shardTheorems]
  };
})();
