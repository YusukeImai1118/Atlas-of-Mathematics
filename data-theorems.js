window.MATH_ATLAS_THEOREMS = [
  {
    "id": "gauss_sum",
    "number": 1,
    "tier": 1,
    "tier_label": "Tier 1 · Elementary",
    "tier_label_ja": "Tier 1 · 算数・初等",
    "status": "proven",
    "title": "Arithmetic Progression Sum & Sum of Odd Numbers",
    "title_ja": "等差数列の和と奇数の平方和公式",
    "formula": "1+2+\\cdots+n = \\frac{n(n+1)}{2},\\quad 1+3+5+\\cdots+(2n-1) = n^2",
    "aha": "Placing an inverted staircase of blocks atop an identical staircase forms an n-by-(n+1) rectangle, turning sequential addition from 1 to n into elementary area geometry, while stacking L-shaped layers of consecutive odd numbers builds an n-by-n square.",
    "aha_ja": "階段状に並べたブロックにもう1つ同じ階段を逆向きに重ねると n×(n+1) の長方形になり、1から n までの和が面積の半分として直ちに求まる。同様に奇数を1から順に加えるとL字型の層が重なって常に正方形（平方数 n²）を形作る。",
    "connections": [
      { "concept_id": "num_figurate", "role": "Triangular & Square Figurate Numbers", "role_ja": "三角数と平方数の図形数構造" },
      { "concept_id": "num_arith_prog", "role": "Arithmetic Progression Sums", "role_ja": "自然数・奇数の等差数列の和" },
      { "concept_id": "spc_polygons", "role": "Rectangle Doubling Geometry", "role_ja": "長方形に貼り合わせる面積直感" },
      { "concept_id": "logic_math_induction", "role": "Proof by Mathematical Induction", "role_ja": "数学的帰納法による段階的証明" },
      { "concept_id": "cmp_combinatorics", "role": "Binomial Pair Count C(n, 2)", "role_ja": "二項係数 C(n,2) による2元組の数え上げ" }
    ]
  },
  {
    "id": "konigsberg_bridges",
    "number": 2,
    "tier": 1,
    "tier_label": "Tier 1 · Elementary",
    "tier_label_ja": "Tier 1 · 算数・初等",
    "status": "proven",
    "title": "Seven Bridges of Königsberg (Eulerian Trail Theorem)",
    "title_ja": "ケーニヒスベルクの7つの橋（オイラー路の定理）",
    "formula": "\\text{Eulerian Trail} \\iff |\\{v : \\deg(v) \\text{ is odd}\\}| \\in \\{0, 2\\}",
    "aha": "Setting aside bridge lengths and island shapes, Euler observed that each intermediate pass through a vertex uses one incoming and one outgoing edge, so a single-stroke trail exists if and only if at most two vertices have odd degree—an insight that initiated graph theory and topology.",
    "aha_ja": "橋の長さや陸地の形状を捨象し、各頂点に集まる辺の本数の偶奇のみに注目する。途中通過する頂点では「入る辺と出る辺」が2本ずつ消費されるため、一筆書きが可能であるための必要十分条件は奇数の次数をもつ頂点が0個または2個であることに帰着される。グラフ理論と位相幾何学の出発点となった定理である。",
    "connections": [
      { "concept_id": "cmp_euler_path", "role": "Eulerian Trail Criterion", "role_ja": "一筆書き（オイラー路）の存在判定" },
      { "concept_id": "cmp_vertex_degree", "role": "Odd vs. Even Vertex Degrees deg(v)", "role_ja": "各頂点に集まる頂点次数 deg(v)" },
      { "concept_id": "num_parity", "role": "In-and-Out Even/Odd Parity", "role_ja": "2本ずつ消費する偶奇性（パリティ）" },
      { "concept_id": "spc_topology_intro", "role": "Origin of Topological Invariance", "role_ja": "長さを捨象し接続関係のみを捉える位相的視点" }
    ]
  },
  {
    "id": "triangle_180",
    "number": 3,
    "tier": 1,
    "tier_label": "Tier 1 · Elementary",
    "tier_label_ja": "Tier 1 · 算数・初等",
    "status": "proven",
    "title": "Triangle Angle Sum and Spatial Curvature",
    "title_ja": "三角形の内角の和と空間の曲率",
    "formula": "\\alpha + \\beta + \\gamma = \\pi + \\frac{\\text{Area}}{R^2} \\quad (180^\\circ \\text{ when } R \\to \\infty)",
    "aha": "On a flat plane, the interior angles of any triangle sum to 180°. On a sphere, walking from the North Pole to the Equator, turning 90°, following the Equator a quarter-turn, and returning north traces a geodesic triangle with three 90° angles (270°), allowing curvature to be measured intrinsically from within the surface.",
    "aha_ja": "ユークリッド平面上の三角形の内角の和は常に180°である。一方、球面上で北極から赤道へ下り、赤道に沿って1/4周進んで再び北極へ戻ると、3つの内角がすべて90°（合計270°）の測地線三角形が得られる。内角の和と180°の差を測ることで、外部空間に出ることなく曲面の曲率を内在的に知ることができる。",
    "connections": [
      { "concept_id": "spc_euclidean_elem", "role": "180° Flat Euclidean Triangle", "role_ja": "錯角による平面三角形の内角和180°" },
      { "concept_id": "logic_parallel", "role": "Parallel Postulate Dependence", "role_ja": "平行線公準という隠れた前提" },
      { "concept_id": "spc_sphere", "role": "270° Great-Circle Triangle on Sphere", "role_ja": "球面上の大円三角形と角過剰（>180°）" },
      { "concept_id": "spc_non_euclidean", "role": "Angle Deficit (<180°) in Hyperbolic Space", "role_ja": "双曲空間における内角和の不足（<180°）" },
      { "concept_id": "spc_curvature", "role": "Gaussian Curvature Excess Area/R²", "role_ja": "ガウス曲率が決める角度のズレ Area/R²" }
    ]
  },
  {
    "id": "pythagoras",
    "number": 4,
    "tier": 1,
    "tier_label": "Tier 1 · Elementary",
    "tier_label_ja": "Tier 1 · 算数・初等",
    "status": "proven",
    "title": "Pythagorean Theorem",
    "title_ja": "ピタゴラスの定理（三平方の定理）",
    "formula": "a^2 + b^2 = c^2",
    "aha": "Rearranging four congruent right triangles inside a square establishes a² + b² = c² geometrically without algebraic manipulation. Setting a = b = 1 reveals the irrationality of √2, while the same orthogonal additivity defines Euclidean distance, relativistic spacetime intervals, and norms in infinite-dimensional Hilbert spaces.",
    "aha_ja": "4枚の合同な直角三角形を大正方形の内部で配置換えするだけで面積の関係 a² + b² = c² が幾何学的に示される。a = b = 1 の場合から有理数で表せない無理数 √2 の存在が導かれ、さらに直交座標系の距離から相対論的時空間隔、無限次元ヒルベルト空間のノルムに至る計量の基礎をなす。",
    "connections": [
      { "concept_id": "spc_polygons", "role": "Area Proof by Square Rearrangement", "role_ja": "正方形内の配置換えによる面積証明" },
      { "concept_id": "num_irrationals", "role": "Incommensurability and Irrationality of √2", "role_ja": "無理数 √2 の発見と通約不可能性" },
      { "concept_id": "fn_trig", "role": "Wave Identity sin²θ + cos²θ = 1", "role_ja": "三角関数の基本恒等式" },
      { "concept_id": "spc_coords", "role": "Cartesian Coordinate Distance", "role_ja": "直交座標系のユークリッド距離公式" },
      { "concept_id": "fn_inner_product_space", "role": "Orthogonal Norm in Inner Product Spaces", "role_ja": "内積空間・量子空間へ広がる直交ノルム" }
    ]
  },
  {
    "id": "five_platonic",
    "number": 5,
    "tier": 1,
    "tier_label": "Tier 1 · Elementary",
    "tier_label_ja": "Tier 1 · 算数・初等",
    "status": "proven",
    "title": "Classification of the Five Platonic Solids",
    "title_ja": "正多面体の5種分類定理",
    "formula": "\\text{Corner angles} < 360^\\circ \\implies \\{4, 6, 8, 12, 20\\}\\text{ faces only}",
    "aha": "Although regular polygons exist for arbitrarily many sides in the plane, forming a convex polyhedron corner in three dimensions requires at least three regular faces whose interior angles sum to strictly less than 360°, restricting regular convex solids to five types with 4, 6, 8, 12, or 20 faces.",
    "aha_ja": "平面上の正多角形は任意の辺数に対して存在するが、3次元空間で凸多面体の頂点をなすには1つの頂点に3枚以上の正多角形が集まり、かつその内角の和が360°未満でなければならない。この幾何学的制約により、正多面体は正四面体・正六面体・正八面体・正十二面体・正二十面体の5種類に限定される。",
    "connections": [
      { "concept_id": "spc_platonic", "role": "The 5 Regular Platonic Solids", "role_ja": "5種類の正多面体" },
      { "concept_id": "spc_planar_angle", "role": "Vertex Planar Angle Sum < 360° Limit", "role_ja": "頂点に集まる平面角の和＜360°の制約" },
      { "concept_id": "spc_euler_characteristic", "role": "Topological Bound V − E + F = 2", "role_ja": "オイラー標数 χ=2 による面・辺・頂点数の制限" },
      { "concept_id": "str_symmetry", "role": "Finite 3D Rotational Symmetries", "role_ja": "3次元空間の有限回転対称変換" }
    ]
  },
  {
    "id": "fundamental_arith",
    "number": 6,
    "tier": 1,
    "tier_label": "Tier 1 · Elementary",
    "tier_label_ja": "Tier 1 · 算数・初等",
    "status": "proven",
    "title": "Infinitude of Primes & Fundamental Theorem of Arithmetic",
    "title_ja": "素数の無限性と算術の基本定理",
    "formula": "n = p_1^{e_1}\\cdots p_k^{e_k},\\quad P = p_1 p_2 \\cdots p_m + 1",
    "aha": "Multiplying any finite list of primes together and adding 1 produces an integer leaving remainder 1 upon division by every prime in the list, guaranteeing at least one prime factor outside the list. Every integer greater than 1 decomposes uniquely, up to order, into a product of prime numbers.",
    "aha_ja": "任意の有限個の素数をすべて掛け合わせて1を加えた数は、元のリストのどの素数で割っても1余るため、リストに含まれない素因数を少なくとも1つもつ。したがって素数は無限に存在し、2以上のすべての自然数は順序を除いてただ一通りに素数の積へと分解される。",
    "connections": [
      { "concept_id": "num_primes", "role": "Infinitude of Prime Elements", "role_ja": "無限に存在する素数" },
      { "concept_id": "num_factorization", "role": "Unique Prime Factorization", "role_ja": "ただ一通りの素因数分解" },
      { "concept_id": "logic_contradiction", "role": "Euclid's Proof by Contradiction", "role_ja": "素数の積に1を加える構成法と背理法" },
      { "concept_id": "num_gcd_lcm", "role": "Euclidean GCD & Euclid's Lemma", "role_ja": "一意性を支える最大公約数と互除法" },
      { "concept_id": "str_ufd", "role": "Archetype of Unique Factorization Domains", "role_ja": "一意分解整域（UFD）の原型" }
    ]
  },
  {
    "id": "fibonacci_golden",
    "number": 7,
    "tier": 1,
    "tier_label": "Tier 1 · Elementary",
    "tier_label_ja": "Tier 1 · 算数・初等",
    "status": "proven",
    "title": "Fibonacci Sequence, Continued Fractions & Golden Ratio",
    "title_ja": "フィボナッチ数列・連分数と黄金比",
    "formula": "\\lim_{n\\to\\infty}\\frac{F_{n+1}}{F_n} = \\varphi = \\frac{1+\\sqrt{5}}{2} = 1 + \\cfrac{1}{1+\\cfrac{1}{1+\\cdots}}",
    "aha": "Ratios of consecutive Fibonacci numbers (1, 1, 2, 3, 5, 8, 13, ...) converge to the golden ratio φ = (1 + √5)/2. Because its continued fraction consists entirely of 1s, φ is the slowest irrational number to approximate by rationals, governing dense spiral packing in phyllotaxis and resonance-resistant orbits in KAM theory.",
    "aha_ja": "フィボナッチ数列 1, 1, 2, 3, 5, 8, 13… の隣接項の比は黄金比 φ = (1+√5)/2 に収束する。φ は連分数展開の係数がすべて1となるため有理数による近似が最も収束しにくい無理数であり、植物の種子配列（葉序）における効率的な空間充填やKAM理論における共鳴に強い準周期軌道と深く関わる。",
    "connections": [
      { "concept_id": "num_fibonacci", "role": "Adjacent Fibonacci Ratio Limit", "role_ja": "隣り合うフィボナッチ数の比の極限" },
      { "concept_id": "num_golden_ratio", "role": "Extremal Golden Ratio φ = (1+√5)/2", "role_ja": "最も有理近似しにくい黄金比 φ" },
      { "concept_id": "num_continued_frac", "role": "Slowest-Converging All-1s Continued Fraction", "role_ja": "すべて1が続く連分数展開" },
      { "concept_id": "str_equations", "role": "Self-Similar Algebraic Equation x² = x + 1", "role_ja": "自己相似な2次代数方程式 x²=x+1" },
      { "concept_id": "chg_kam", "role": "Chaos-Resistant KAM Invariant Tori", "role_ja": "共鳴カオスに最も強いKAM不変トーラス" }
    ]
  },
  {
    "id": "pigeonhole_thm",
    "number": 8,
    "tier": 1,
    "tier_label": "Tier 1 · Elementary",
    "tier_label_ja": "Tier 1 · 算数・初等",
    "status": "proven",
    "title": "Dirichlet's Pigeonhole Principle & Diophantine Approximation",
    "title_ja": "ディリクレの鳩の巣原理とディオファントス近似",
    "formula": "|\\alpha - p/q| < \\frac{1}{q^2} \\quad \\text{for infinitely many } p/q",
    "aha": "Whenever more objects are placed into fewer containers, at least one container must hold two or more objects. Applying this finite counting rule to fractional parts of multiples of an irrational number α proves that infinitely many rational fractions p/q approximate α with error smaller than 1/q².",
    "aha_ja": "容器の個数より多くの対象を配分すれば、少なくとも1つの容器には2つ以上の対象が入る。ディリクレはこの簡明な有限計数原理を無理数 α の整数倍の小数部分に適用し、任意の無理数に対して誤差 1/q² 未満で近似する既約分数 p/q が無限に存在することを証明した。",
    "connections": [
      { "concept_id": "logic_pigeonhole", "role": "Finite-Set Cardinality Comparison", "role_ja": "有限集合における鳩と箱の個数比較" },
      { "concept_id": "fn_injective", "role": "Impossibility of Collision-Free Injection", "role_ja": "単射が存在しないことによる必然的衝突" },
      { "concept_id": "num_dioph_approx", "role": "Dirichlet 1/q² Irrationality Approximation", "role_ja": "無理数度の出発点となる誤差 1/q² 近似" },
      { "concept_id": "cmp_ramsey", "role": "Threshold of Inevitable Ramsey Order", "role_ja": "ラムゼー数へと発展する必然的秩序" }
    ]
  },
  {
    "id": "birthday_bayes",
    "number": 9,
    "tier": 1,
    "tier_label": "Tier 1 · Elementary",
    "tier_label_ja": "Tier 1 · 算数・初等",
    "status": "proven",
    "title": "Birthday Problem & Bayes' Theorem",
    "title_ja": "誕生日問題とベイズの定理",
    "formula": "P(\\text{match in } 23) = 1 - \\prod_{k=0}^{22}\\frac{365-k}{365} \\approx 50.7\\%",
    "aha": "Among 23 people there are C(23, 2) = 253 distinct pairs, causing the probability of a shared birthday to exceed 50%. Similarly, Bayes' theorem weights test accuracy by prior prevalence, showing that even a 99%-accurate test for a 1-in-10,000 condition yields a low positive predictive value when the base rate is small.",
    "aha_ja": "23人の集団には C(23,2) = 253 組のペアが存在するため、少なくとも1組の誕生日が一致する確率は50%を超える。またベイズの定理は事前確率（有病率などの基準率）を組み込んで条件付き確率を反転させる公式であり、精度99%の検査であっても有病率1万分の1の疾患では陽性結果の大半が偽陽性となることを定量的に示す。",
    "connections": [
      { "concept_id": "chn_surprises", "role": "Quadratic Growth of Collision Probability", "role_ja": "ペア数の増加に伴う衝突確率の上昇" },
      { "concept_id": "chn_counting", "role": "Equiprobable Complement Counting", "role_ja": "等確率測度における余事象計算" },
      { "concept_id": "cmp_combinatorics", "role": "C(23, 2) = 253 Pairwise Combinations", "role_ja": "二項係数 C(23,2)＝253組のペア数" },
      { "concept_id": "chn_cond_prob", "role": "Conditioning on Positive Test Evidence", "role_ja": "陽性結果で絞り込む条件付き確率" },
      { "concept_id": "chn_bayes", "role": "Base-Rate Posterior Probability Update", "role_ja": "事前確率を組み込む事後確率への更新" }
    ]
  },
  {
    "id": "picks_theorem",
    "number": 10,
    "tier": 1,
    "tier_label": "Tier 1 · Elementary",
    "tier_label_ja": "Tier 1 · 算数・初等",
    "status": "proven",
    "title": "Pick's Lattice Polygon Area Theorem",
    "title_ja": "ピックの格子多角形面積定理",
    "formula": "\\text{Area} = I + \\frac{B}{2} - 1",
    "aha": "For any simple polygon whose vertices lie on the integer grid ℤ², its area is given by I + B/2 − 1, where I is the number of interior lattice points and B is the number of boundary lattice points. The formula follows from decomposing the polygon into elementary lattice triangles of area 1/2 via Euler's formula.",
    "aha_ja": "平面上の整数格子点を頂点とする任意の単純多角形の面積は、内部の格子点数 I と周上の格子点数 B を用いて I + B/2 − 1 と表される。オイラーの多面体公式を用いて多角形を面積 1/2 の基本格子三角形へ分割することで証明される。",
    "connections": [
      { "concept_id": "spc_polygons", "role": "Arbitrary Lattice-Vertex Polygon", "role_ja": "格子点を頂点とする任意の多角形" },
      { "concept_id": "spc_lattices", "role": "Euclidean Grid Lattice Points ℤ²", "role_ja": "ユークリッド格子 ℤ² の内部点と境界点" },
      { "concept_id": "num_integers", "role": "Pure Dot-Counting Arithmetic", "role_ja": "点の個数だけで面積を出す整数演算" },
      { "concept_id": "cmp_planar", "role": "Elementary Planar Graph Triangulation", "role_ja": "平面グラフの基本三角形分割" },
      { "concept_id": "spc_euler_characteristic", "role": "Additivity via Euler Characteristic V − E + F", "role_ja": "面積の加法性を支えるオイラー標数" }
    ]
  },
  {
    "id": "ftc",
    "number": 11,
    "tier": 2,
    "tier_label": "Tier 2 · Classical",
    "tier_label_ja": "Tier 2 · 古典数学",
    "status": "proven",
    "title": "Fundamental Theorem of Calculus",
    "title_ja": "微分積分学の基本定理",
    "formula": "\\int_a^b f'(x)\\,dx = f(b) - f(a)",
    "aha": "Tangent-line slopes (instantaneous rates of change) and areas under curves (limits of Riemann sums), studied separately since antiquity, are inverse operations: accumulating infinitesimal increments f'(x)dx across [a, b] telescopes interior terms and reduces definite integration to evaluating an antiderivative f(b) − f(a).",
    "aha_ja": "古代以来別個の問題として扱われてきた「曲線の接線の傾き（微分）」と「曲線が囲む面積（積分）」が互いに逆演算の関係にあることを示す定理である。微小変化 f'(x)dx の累積において内部の隣接項が相殺し、定積分の計算が原始関数の両端での差 f(b) − f(a) に帰着される。",
    "connections": [
      { "concept_id": "chg_derivative", "role": "Instantaneous Tangent Derivative", "role_ja": "局所的な瞬間の変化率（導関数）" },
      { "concept_id": "chg_integral", "role": "Global Riemann Ribbon Integral", "role_ja": "大域的な面積の蓄積（リーマン積分）" },
      { "concept_id": "chg_archimedes", "role": "Upper & Lower Darboux Ribbon Sums", "role_ja": "上下ダルブー和による面積の挟み撃ち" },
      { "concept_id": "chg_continuous_fn", "role": "Antiderivative of Continuous Function", "role_ja": "連続関数に対する原始関数の存在" },
      { "concept_id": "chg_limits", "role": "Telescoping Difference Limit", "role_ja": "極限による隣接微小区間の打ち消し合い" }
    ]
  },
  {
    "id": "euler_identity",
    "number": 12,
    "tier": 2,
    "tier_label": "Tier 2 · Classical",
    "tier_label_ja": "Tier 2 · 古典数学",
    "status": "proven",
    "title": "Euler's Formula & Euler's Identity",
    "title_ja": "オイラーの公式とオイラーの等式",
    "formula": "e^{i\\pi} + 1 = 0 \\qquad (e^{i\\theta} = \\cos\\theta + i\\sin\\theta)",
    "aha": "Extending the exponential function e^z to purely imaginary arguments iθ converts exponential growth into uniform rotation along the unit circle in the complex plane, e^(iθ) = cos θ + i sin θ. Evaluating at a half-turn θ = π links the fundamental constants e, i, π, 1, and 0 in the single relation e^(iπ) + 1 = 0.",
    "aha_ja": "指数関数を純虚数引数 iθ へ拡張すると、実軸上の増大・減衰は複素平面の単位円周上の回転運動 e^(iθ) = cos θ + i sin θ へと移り変わる。特に半回転 θ = π を代入すると、解析・幾何・代数の基本定数である e, i, π, 1, 0 を結ぶ関係式 e^(iπ) + 1 = 0 が得られる。",
    "connections": [
      { "concept_id": "num_imaginary_unit", "role": "90° Rotation via Imaginary Unit i", "role_ja": "成長を回転へ変える虚数単位 i" },
      { "concept_id": "num_pi", "role": "Half-Turn Circle Constant π", "role_ja": "単位円の半回転を刻む円周率 π" },
      { "concept_id": "fn_exp_log", "role": "Complex Exponential e^(iθ)", "role_ja": "複素指数関数 e^(iθ) の回転運動" },
      { "concept_id": "fn_trig", "role": "Cosine & Sine Harmonic Waves", "role_ja": "実部 cos θ と虚部 sin θ の三角関数" },
      { "concept_id": "chg_taylor", "role": "Term-by-Term Matching Taylor Series", "role_ja": "テイラー級数展開による完全一致" }
    ]
  },
  {
    "id": "basel_problem",
    "number": 13,
    "tier": 2,
    "tier_label": "Tier 2 · Classical",
    "tier_label_ja": "Tier 2 · 古典数学",
    "status": "proven",
    "title": "The Basel Problem (Reciprocal Sum of Squares)",
    "title_ja": "バーゼル問題（平方数の逆数和公式）",
    "formula": "1 + \\frac{1}{2^2} + \\frac{1}{3^2} + \\frac{1}{4^2} + \\cdots = \\frac{\\pi^2}{6}",
    "aha": "Summing the reciprocals of the squares of positive integers, 1 + 1/4 + 1/9 + 1/16 + ..., converges to π²/6. Euler established this link between integer arithmetic and circle geometry by comparing the Taylor series of sin(x)/x with its infinite product factorization over its roots at nonzero integer multiples of π.",
    "aha_ja": "自然数の平方の逆数和 1 + 1/4 + 1/9 + 1/16 + … が π²/6 に収束することを示す定理である。オイラーは sin(x)/x の零点が π の非零整数倍に並ぶことに着目し、その無限乗積展開とテイラー級数の x² の係数を比較することでこの値を導出した。",
    "connections": [
      { "concept_id": "num_figurate", "role": "Reciprocals of Square Numbers 1/n²", "role_ja": "平方数 1, 4, 9, 16… の逆数" },
      { "concept_id": "chg_series", "role": "Convergent Infinite Series ∑ 1/n²", "role_ja": "収束する無限級数 ∑ 1/n²" },
      { "concept_id": "num_pi", "role": "Emergence of π²/6 in Reciprocal Sums", "role_ja": "平方数の逆数和に現れる円周率 π" },
      { "concept_id": "fn_entire_products", "role": "Infinite Product Factorization of sin(x)/x", "role_ja": "sin x の無限積因数分解（ワイエルシュトラス積）" },
      { "concept_id": "fn_zeta", "role": "Special Value ζ(2) of Riemann Zeta", "role_ja": "リーマン・ゼータ関数 ζ(2) の原点" }
    ]
  },
  {
    "id": "euler_polyhedron",
    "number": 14,
    "tier": 2,
    "tier_label": "Tier 2 · Classical",
    "tier_label_ja": "Tier 2 · 古典数学",
    "status": "proven",
    "title": "Euler's Polyhedron Formula",
    "title_ja": "オイラーの多面体定理",
    "formula": "V - E + F = 2 \\quad (\\text{Torus with } g \\text{ holes: } 2 - 2g)",
    "aha": "Whether for a cube (8 − 12 + 6 = 2), a truncated icosahedron (60 − 90 + 32 = 2), or a pyramid (5 − 8 + 5 = 2), the alternating sum V − E + F of vertices, edges, and faces equals 2 for every convex polyhedron, and more generally 2 − 2g for any closed orientable surface with g handles.",
    "aha_ja": "立方体（8−12+6=2）、切頂二十面体（60−90+32=2）、四角錐（5−8+5=2）など、任意の凸多面体において頂点数 V・辺数 E・面数 F の交代和 V − E + F は常に 2 となる。一般の閉じた向き付け可能曲面では穴（種数）g のみに依存する位相不変量 2 − 2g となる。",
    "connections": [
      { "concept_id": "spc_convex_polyhedron", "role": "All Convex 3D Polyhedra", "role_ja": "あらゆる凸多面体に共通する不変式" },
      { "concept_id": "cmp_planar", "role": "Planar Graph Stereographic Projection", "role_ja": "平面グラフへの投影と全域木証明" },
      { "concept_id": "spc_topology_intro", "role": "Topological Invariance Under Homeomorphism", "role_ja": "同相写像の下で保たれる位相不変性" },
      { "concept_id": "spc_euler_characteristic", "role": "Genus Formula χ = 2 − 2g", "role_ja": "穴の数 g で決まるオイラー標数 χ" },
      { "concept_id": "spc_homology", "role": "Alternating Sum of Homology Betti Numbers", "role_ja": "特異ホモロジー群のベッチ数交代和への進化" }
    ]
  },
  {
    "id": "fundamental_algebra",
    "number": 15,
    "tier": 2,
    "tier_label": "Tier 2 · Classical",
    "tier_label_ja": "Tier 2 · 古典数学",
    "status": "proven",
    "title": "Fundamental Theorem of Algebra",
    "title_ja": "代数学の基本定理",
    "formula": "a_n z^n + \\cdots + a_1 z + a_0 = a_n(z - r_1)\\cdots(z - r_n),\\quad r_k \\in \\mathbb{C}",
    "aha": "Adjoining the single imaginary unit i = √(−1) to the real numbers suffices to solve all polynomial equations: every non-constant degree-n polynomial with complex coefficients factors completely into n linear factors over ℂ, a fact provable via complex analysis or topological winding numbers.",
    "aha_ja": "実数体に虚数単位 i を付加した複素数体 ℂ においては、それ以上数の体系を拡大することなく、任意の n 次複素係数多項式が重複度を含めてちょうど n 個の複素根をもち1次式の積に完全分解される。複素解析のリウヴィルの定理や閉曲線の回転数を用いて証明される。",
    "connections": [
      { "concept_id": "str_polynomials", "role": "Complete Linear Factorization of Polynomials", "role_ja": "n次多項式のn個の1次因子への完全分解" },
      { "concept_id": "num_complex", "role": "Algebraic Closure of Complex Numbers ℂ", "role_ja": "複素数体 ℂ の代数的閉性" },
      { "concept_id": "spc_winding", "role": "Topological Winding-Number Proof", "role_ja": "大円の像の回転数による位相的証明" },
      { "concept_id": "fn_entire", "role": "Liouville Proof via Entire Reciprocal 1/P(z)", "role_ja": "整関数 1/P(z) の有界性を使う複素解析証明" }
    ]
  },
  {
    "id": "gauss_17gon",
    "number": 16,
    "tier": 2,
    "tier_label": "Tier 2 · Classical",
    "tier_label_ja": "Tier 2 · 古典数学",
    "status": "proven",
    "title": "Compass-and-Straightedge Constructibility of the Regular 17-gon",
    "title_ja": "正17角形の定規とコンパスによる作図可能性",
    "formula": "\\cos\\frac{2\\pi}{17} = -\\frac{1}{16} + \\frac{\\sqrt{17}}{16} + \\cdots \\quad (F_k = 2^{2^k}+1 \\text{ prime})",
    "aha": "Two millennia after Euclid's constructions of the regular triangle and pentagon, Gauss showed at age 19 that the regular 17-gon is constructible with straightedge and compass: because 17 = 2⁴ + 1 is a Fermat prime, the Galois group of the 17th roots of unity has order 16 = 2⁴ and decomposes into a tower of quadratic square-root extensions.",
    "aha_ja": "古代ギリシャ以来、素数角形の定規とコンパスによる作図は正三角形と正五角形のみが知られていたが、ガウスは17 = 2⁴ + 1 がフェルマー素数であることから1の17乗根のガロア群が位数 16 = 2⁴ の巡回群となり、2次拡大の反復すなわち平方根の入れ子によって cos(2π/17) が表せることを証明した。",
    "connections": [
      { "concept_id": "spc_polygons", "role": "Constructible Regular 17-Sided Polygon", "role_ja": "作図可能な正17角形" },
      { "concept_id": "spc_circles", "role": "Compass Circle & Straightedge Intersections", "role_ja": "円と直線の交点による定規・コンパス作図" },
      { "concept_id": "num_roots_unity", "role": "Complex 17th Roots of Unity", "role_ja": "複素単位円を17等分する1のべき根" },
      { "concept_id": "str_galois_ext", "role": "Degree-2⁴ Quadratic Galois Extension Tower", "role_ja": "次数 16＝2⁴ の二次ガロア拡大の階段" },
      { "concept_id": "num_primes", "role": "Fermat Primes F_k = 2^(2^k) + 1", "role_ja": "フェルマー素数（3, 5, 17, 257, 65537）" }
    ]
  },
  {
    "id": "quadratic_reciprocity",
    "number": 17,
    "tier": 2,
    "tier_label": "Tier 2 · Classical",
    "tier_label_ja": "Tier 2 · 古典数学",
    "status": "proven",
    "title": "Law of Quadratic Reciprocity & Fermat's Two-Square Theorem",
    "title_ja": "平方剰余の相互法則と2平方和定理",
    "formula": "p = x^2 + y^2 \\iff p = 2 \\text{ or } p \\equiv 1 \\pmod 4",
    "aha": "Primes such as 5 = 1² + 2², 13 = 2² + 3², and 29 = 2² + 5² satisfy p ≡ 1 (mod 4) and split into conjugate factors in the Gaussian integers ℤ[i], whereas primes p ≡ 3 (mod 4) never equal a sum of two squares. More generally, Gauss's quadratic reciprocity law relates the solvability of x² ≡ p (mod q) directly to that of x² ≡ q (mod p).",
    "aha_ja": "4で割って1余る素数（5, 13, 17, 29など）は常に2つの平方数の和で表せる一方、4で割って3余る素数（3, 7, 11, 19など）は2平方和で表せない。これはガウス整数環 ℤ[i] における素数の分解法則に対応し、一般の2つの奇素数 p, q の間の平方剰余の可解性を結ぶガウスの相互法則へと体系化される。",
    "connections": [
      { "concept_id": "num_reciprocity", "role": "Quadratic Residue Solvability mod p", "role_ja": "素数法における平方剰余の可解性" },
      { "concept_id": "num_legendre_symbol", "role": "Legendre Symbol Mirror Law (p/q)(q/p)", "role_ja": "2素数間の鏡映対称を表すルジャンドル記号" },
      { "concept_id": "num_gaussian_int", "role": "Prime Splitting p = (a+bi)(a−bi) in ℤ[i]", "role_ja": "ガウス整数環 ℤ[i] での素数の分解" },
      { "concept_id": "num_modular", "role": "Remainder Criterion p ≡ 1 (mod 4)", "role_ja": "法 4 の合同条件による完全判定" },
      { "concept_id": "num_quad_forms", "role": "Binary Integral Quadratic Form x² + y²", "role_ja": "整数二次形式 x² + y² による素数表現" }
    ]
  },
  {
    "id": "fermat_rsa",
    "number": 18,
    "tier": 2,
    "tier_label": "Tier 2 · Classical",
    "tier_label_ja": "Tier 2 · 古典数学",
    "status": "proven",
    "title": "Fermat's Little Theorem & RSA Public-Key Cryptography",
    "title_ja": "フェルマーの小定理とRSA公開鍵暗号",
    "formula": "a^{p-1} \\equiv 1 \\pmod p \\implies (m^e)^d \\equiv m \\pmod{pq}",
    "aha": "Modular exponentiation resets periodically according to Fermat's congruence a^(p−1) ≡ 1 (mod p) and Euler's totient theorem. Multiplying two large primes N = pq allows anyone to encrypt messages forward with a public exponent e, while inverting the map requires the secret period (p−1)(q−1) protected by integer factorization.",
    "aha_ja": "素数 p を法とするべき乗はフェルマーの小定理 a^(p−1) ≡ 1 (mod p) に従って周期的に1へ戻る。2つの大きな素数の積 N = pq を法とすることで、公開指数 e による暗号化は誰にでも実行できる一方、復号に必要な周期 (p−1)(q−1) の算出は N の素因数分解の計算困難性に守られるというRSA公開鍵暗号の原理が成立する。",
    "connections": [
      { "concept_id": "num_fermat_little", "role": "Euler's Totient Period φ(pq) = (p−1)(q−1)", "role_ja": "復号鍵を生むオイラーの φ 関数周期" },
      { "concept_id": "num_unit_group_mod", "role": "Cyclic Power Reset in (ℤ/nℤ)^×", "role_ja": "既約剰余類群におけるべき乗の1への巡回" },
      { "concept_id": "num_factorization", "role": "Hardness of Factoring Semiprime N = pq", "role_ja": "巨大な素数の積 pq の素因数分解困難性" },
      { "concept_id": "cmp_one_way_fn", "role": "Trapdoor Modular Exponentiation", "role_ja": "落とし戸付き一方向性関数としてのべき乗剰余" },
      { "concept_id": "cmp_crypto", "role": "RSA Public-Key Cryptosystem", "role_ja": "現代通信を守る公開鍵暗号系" }
    ]
  },
  {
    "id": "kepler_conics",
    "number": 19,
    "tier": 2,
    "tier_label": "Tier 2 · Classical",
    "tier_label_ja": "Tier 2 · 古典数学",
    "status": "proven",
    "title": "Keplerian Conic Orbits & Inverse-Square Gravity",
    "title_ja": "ケプラーの惑星楕円軌道と逆二乗引力の微分方程式",
    "formula": "\\ddot{\\mathbf{r}} = -\\frac{\\mu}{r^3}\\mathbf{r} \\implies r(\\theta) = \\frac{p}{1 + e\\cos\\theta}",
    "aha": "Conic sections—ellipses, parabolas, and hyperbolas—were studied geometrically by Apollonius in antiquity; solving Newton's inverse-square gravitational differential equation via conservation of angular momentum and the Laplace–Runge–Lenz vector produces these exact conic curves as the trajectories of all two-body celestial orbits.",
    "aha_ja": "古代ギリシャで円錐の平面断面として幾何学的に研究された楕円・放物線・双曲線は、ニュートンの逆二乗引力に従う二体問題の運動方程式において角運動量とラプラス＝ルンゲ＝レンツベクトルが保存される結果、惑星や彗星の軌道曲線として厳密に導かれる。",
    "connections": [
      { "concept_id": "spc_conics", "role": "Elliptic, Parabolic & Hyperbolic Conics", "role_ja": "古代ギリシャの円錐曲線（楕円・放物線・双曲線）" },
      { "concept_id": "chg_ode", "role": "Inverse-Square Newtonian Gravity ODE", "role_ja": "逆2乗引力に従う常微分方程式" },
      { "concept_id": "str_vector", "role": "Angular Momentum & Runge–Lenz Vectors", "role_ja": "角運動量ベクトルとルンゲ＝レンツ保存ベクトル" },
      { "concept_id": "chg_hamiltonian", "role": "Integrable Two-Body Hamiltonian System", "role_ja": "完全可積分な二体問題のハミルトン力学系" }
    ]
  },
  {
    "id": "law_large_numbers",
    "number": 20,
    "tier": 2,
    "tier_label": "Tier 2 · Classical",
    "tier_label_ja": "Tier 2 · 古典数学",
    "status": "proven",
    "title": "Binomial Theorem & Law of Large Numbers",
    "title_ja": "二項定理と大数の法則",
    "formula": "(x+y)^n = \\sum_{k=0}^n \\binom{n}{k}x^{n-k}y^k,\\quad \\mathbb{P}\\!\\left(\\left|\\frac{S_n}{n}-p\\right|>\\varepsilon\\right) \\to 0",
    "aha": "The binomial coefficients C(n, k) simultaneously expand (x + y)^n in algebra, count lattice paths in combinatorics, and weight k successes in n independent trials. As n grows, probability mass concentrates tightly around np, proving Jacob Bernoulli's law that empirical sample averages converge to the expected value.",
    "aha_ja": "パスカルの三角形に並ぶ二項係数 C(n, k) は、代数式 (x+y)^n の展開係数、格子経路の数え上げ、および反復試行の二項分布を共通に記述する。試行回数 n を大きくすると二項分布の確率質量は期待値の近傍に集中し、標本平均 S_n/n が真の確率 p へ収束するという大数の法則が導かれる。",
    "connections": [
      { "concept_id": "cmp_combinatorics", "role": "Pascal Triangle Binomial Coefficients", "role_ja": "パスカルの三角形の二項係数 C(n,k)" },
      { "concept_id": "chn_pascal_binom", "role": "Repeated Coin-Toss Binomial Distribution", "role_ja": "反復試行を記述する二項分布" },
      { "concept_id": "chn_conv_prob", "role": "Weak Law Convergence in Probability", "role_ja": "標本平均 S_n/n が p へ近づく確率収束" },
      { "concept_id": "chn_as_conv", "role": "Strong Law Almost-Sure Convergence", "role_ja": "強大数の法則における概収束" },
      { "concept_id": "chn_rand_vars", "role": "Crystallization Around Expected Value", "role_ja": "長期平均が行き着く期待値" }
    ]
  },
  {
    "id": "gaussian_clt",
    "number": 21,
    "tier": 3,
    "tier_label": "Tier 3 · Core University",
    "tier_label_ja": "Tier 3 · 大学数学",
    "status": "proven",
    "title": "Gaussian Integral & Central Limit Theorem",
    "title_ja": "ガウス積分と中心極限定理",
    "formula": "\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi} = \\Gamma\\!\\left(\\tfrac{1}{2}\\right)",
    "aha": "Although e^(−x²) has no elementary antiderivative on the real line, squaring its integral over ℝ into a two-dimensional polar integral over concentric circles yields √π = Γ(1/2). By the Central Limit Theorem, normalized sums of independent random variables with finite variance converge universally to this Gaussian distribution.",
    "aha_ja": "関数 e^(−x²) の不定積分は初等関数で表せないが、広義積分を2乗して平面の極座標（同心円領域）で積分することにより値が √π = Γ(1/2) と求まる。さらに中心極限定理により、有限な分散をもつ独立同分布な確率変数の規格化された和は、元の分布の詳細によらずこのガウス分布（正規分布）へ法則収束する。",
    "connections": [
      { "concept_id": "chn_normal", "role": "Universal Attractor Gaussian Distribution", "role_ja": "あらゆる独立誤差の和が行き着く正規分布" },
      { "concept_id": "chn_weak_conv_prob", "role": "Central Limit Weak Convergence", "role_ja": "中心極限定理における確率測度の弱収束" },
      { "concept_id": "chg_improper_integral", "role": "Polar-Coordinate Evaluation of Improper Integral", "role_ja": "2次元極座標変換による広義積分の計算" },
      { "concept_id": "fn_gamma", "role": "Half-Integer Gamma Value Γ(1/2) = √π", "role_ja": "半整数の階乗を与えるガンマ関数" },
      { "concept_id": "num_pi", "role": "Emergence of √π Normalization", "role_ja": "釣鐘曲線の正規化定数に現れる円周率 π" }
    ]
  },
  {
    "id": "fourier_theorem",
    "number": 22,
    "tier": 3,
    "tier_label": "Tier 3 · Core University",
    "tier_label_ja": "Tier 3 · 大学数学",
    "status": "proven",
    "title": "Fourier Series, Fourier Transform & Plancherel's Theorem",
    "title_ja": "フーリエ変換とプランシュレルの定理",
    "formula": "f(x) = \\sum_{n=-\\infty}^{\\infty} c_n e^{inx},\\quad \\int |f(x)|^2 dx = \\sum |c_n|^2",
    "aha": "Arbitrary finite-energy waveforms, including functions with sharp discontinuities, decompose into superpositions of sinusoidal harmonics e^(inx). In L² Hilbert space, distinct frequencies form mutually orthogonal coordinate axes, so Plancherel's identity equates total signal energy to the sum of squared spectral amplitudes as an infinite-dimensional Pythagorean theorem.",
    "aha_ja": "不連続な跳びをもつ波形を含め、有限エネルギーをもつ任意の周期関数は正弦波・複素指数関数 e^(inx) の重ね合わせに展開できる。関数空間 L² において異なる周波数の波は互いに直交する基底をなすため、波形の総エネルギーが各周波数成分の2乗和に等しいという無限次元のピタゴラスの定理（パーセバル・プランシュレルの等式）が成り立つ。",
    "connections": [
      { "concept_id": "fn_fourier_series", "role": "Harmonic Superposition ∑ c_n e^(inx)", "role_ja": "不連続波も分解するフーリエ級数" },
      { "concept_id": "fn_fourier", "role": "Time ↔ Frequency Unitary Transform", "role_ja": "時間領域と周波数スペクトルを結ぶフーリエ変換" },
      { "concept_id": "fn_orthonormal_basis", "role": "Perpendicular Frequency Orthonormal Basis", "role_ja": "ヒルベルト空間の正規直交基底としての純粋波" },
      { "concept_id": "chg_heat_eq", "role": "Diagonalizing the Heat Equation", "role_ja": "フーリエの原点である熱伝導方程式の対角化解法" },
      { "concept_id": "num_roots_unity", "role": "Discrete FFT Roots of Unity", "role_ja": "高速フーリエ変換（FFT）を支える1のべき根" }
    ]
  },
  {
    "id": "cauchy_residue",
    "number": 23,
    "tier": 3,
    "tier_label": "Tier 3 · Core University",
    "tier_label_ja": "Tier 3 · 大学数学",
    "status": "proven",
    "title": "Cauchy's Residue Theorem",
    "title_ja": "コーシーの留数定理",
    "formula": "\\oint_\\gamma f(z)\\,dz = 2\\pi i \\sum_k \\text{Res}(f, a_k)",
    "aha": "Because holomorphic functions satisfy the Cauchy–Riemann equations, a closed contour integral in the complex plane remains invariant under continuous path deformation unless the contour crosses a singularity. The integral reduces to 2πi times the sum of local residues at enclosed poles, allowing intricate real definite integrals to be evaluated algebraically.",
    "aha_ja": "複素平面上の正則関数に対する閉曲線積分は、積分路が特異点を横切らない限り連続的に変形しても値が変化せず、内部に囲まれた孤立特異点における留数の和の 2πi 倍に等しい。この性質により、実軸上では原始関数を求めにくい定積分や無限級数の和を局所的な極の計算へと帰着させることができる。",
    "connections": [
      { "concept_id": "fn_residue", "role": "Local Residue Charge Res(f, a_k)", "role_ja": "特異点1点に凝縮された留数 Res(f, a_k)" },
      { "concept_id": "fn_isolated_singularity", "role": "Isolated Poles Puncturing Domain", "role_ja": "正則領域の内部に潜む孤立特異点" },
      { "concept_id": "spc_winding", "role": "Topological Contour Winding Number", "role_ja": "積分路が特異点のまわりを回る回転数" },
      { "concept_id": "chg_improper_integral", "role": "Algebraic Evaluation of Real Improper Integrals", "role_ja": "実軸上の広義積分の留数による計算" }
    ]
  },
  {
    "id": "stokes_theorem",
    "number": 24,
    "tier": 3,
    "tier_label": "Tier 3 · Core University",
    "tier_label_ja": "Tier 3 · 大学数学",
    "status": "proven",
    "title": "Generalized Stokes' Theorem & De Rham Duality",
    "title_ja": "一般化されたストークスの定理とド・ラーム双対性",
    "formula": "\\int_M d\\omega = \\int_{\\partial M} \\omega",
    "aha": "Integrating the exterior derivative dω of a differential form over an oriented manifold M cancels contributions across all shared interior sub-boundaries, leaving only the integral of ω over the outer boundary ∂M. This single formula unifies the Fundamental Theorem of Calculus, Green's theorem, Gauss's divergence theorem, and de Rham cohomology.",
    "aha_ja": "向き付けられた多様体 M の内部で微分形式の外微分 dω を積分すると、隣接する微小領域の共有境界上で寄与が互いに相殺し、外側の境界 ∂M 上での ω の積分のみが残る。微分積分学の基本定理・グリーンの定理・ガウスの発散定理・回転定理を任意の次元で単一の等式に統合し、解析と位相を結ぶド・ラーム双対性の基礎を与える。",
    "connections": [
      { "concept_id": "spc_differential_form", "role": "Differential k-Form Integrand ω", "role_ja": "高次元領域で積分される微分形式 ω" },
      { "concept_id": "chg_exterior_deriv", "role": "Exterior Derivative Operator dω", "role_ja": "勾配・回転・発散を統一する外微分 dω" },
      { "concept_id": "spc_manifolds", "role": "Smooth Manifold M & Boundary ∂M", "role_ja": "滑らかな多様体 M と境界 ∂M の双対" },
      { "concept_id": "spc_de_rham", "role": "De Rham Cohomology Detecting Topological Cycles", "role_ja": "閉形式と完全形式の商としてのド・ラーム・コホモロジー" }
    ]
  },
  {
    "id": "gauss_bonnet",
    "number": 25,
    "tier": 3,
    "tier_label": "Tier 3 · Core University",
    "tier_label_ja": "Tier 3 · 大学数学",
    "status": "proven",
    "title": "Gauss–Bonnet Theorem",
    "title_ja": "ガウス＝ボンネの定理",
    "formula": "\\int_M K\\,dA = 2\\pi\\,\\chi(M) = 4\\pi(1 - g)",
    "aha": "Deforming a smooth closed surface creates regions of positive hill-like curvature K > 0 and negative saddle-like curvature K < 0 that cancel in exact balance: the surface integral ∫_M K dA remains invariant under all smooth metric deformations and equals 2πχ(M) = 4π(1 − g) determined solely by the number of topological holes g.",
    "aha_ja": "閉曲面を滑らかに変形させると、正の曲率をもつ凸部と負の曲率をもつ鞍部の増減が相殺し、ガウス曲率 K の全面積積分 ∫_M K dA は計量の選び方によらず常に一定値 2πχ(M) = 4π(1 − g)（球面では 4π、トーラスでは 0）をとる。局所的な微分幾何の曲率と大域的な位相不変量である穴の数 g を直結する定理である。",
    "connections": [
      { "concept_id": "spc_curvature", "role": "Local Intrinsic Gaussian Curvature K", "role_ja": "各点での局所的なガウス曲率 K" },
      { "concept_id": "spc_euler_characteristic", "role": "Global Topological Invariant χ(M) = 2−2g", "role_ja": "穴の数だけで決まる大域的オイラー標数 χ(M)" },
      { "concept_id": "spc_riemannian", "role": "Deformation-Proof Riemannian Surface Metric", "role_ja": "計量変形の下でのリーマン多様体の大域不変性" },
      { "concept_id": "chg_integral", "role": "Exact Cancellation Over Surface Integral", "role_ja": "曲面全体の面積分における凹凸の完全相殺" }
    ]
  },
  {
    "id": "galois_quintic",
    "number": 26,
    "tier": 3,
    "tier_label": "Tier 3 · Core University",
    "tier_label_ja": "Tier 3 · 大学数学",
    "status": "proven",
    "title": "Galois Theory & Insolvability of the Quintic",
    "title_ja": "ガロア理論と5次方程式の代数的一般解の非存在",
    "formula": "\\text{Solvable by } \\sqrt[k]{\\phantom{x}} \\iff \\text{Gal}(P) \\text{ is solvable} \\quad (A_5 \\text{ is simple!})",
    "aha": "Galois established an exact order-reversing correspondence between field extensions and permutation groups of polynomial roots, proving that an equation is solvable by radicals if and only if its Galois group decomposes into abelian quotients. At degree 5, the alternating group A₅ (isomorphic to icosahedral rotations) is a non-abelian simple group, ruling out a general radical formula.",
    "aha_ja": "ガロアは代数方程式の根の置換対称性がなすガロア群と中間体の拡大構造との間に1対1の対応を確立し、方程式が四則演算とべき根で解けるための必要十分条件がガロア群の可解性であることを示した。5次以上では位数60の5次交代群 A₅（正二十面体回転群と同型）が非可換単純群となって分解できないため、一般の解の公式は存在しない。",
    "connections": [
      { "concept_id": "str_polynomials", "role": "General Quintic Polynomial Barrier", "role_ja": "5次以上の多項式における解の公式の壁" },
      { "concept_id": "str_galois", "role": "Galois Group Field ↔ Subgroup Dictionary", "role_ja": "体の拡大と部分群を鏡映対応させるガロア群" },
      { "concept_id": "str_solvable_groups", "role": "Solvable Group Criterion for Radicals", "role_ja": "べき根開法に対応する可解群の組成列" },
      { "concept_id": "str_simple_group", "role": "Indivisible Non-Abelian Simple Group A₅", "role_ja": "それ以上分解不可能な非可換単純群 A₅" },
      { "concept_id": "num_algebraic_trans", "role": "Algebraic Numbers Beyond Radical Formulas", "role_ja": "べき根で表せない代数的数の存在" }
    ]
  },
  {
    "id": "cantor",
    "number": 27,
    "tier": 3,
    "tier_label": "Tier 3 · Core University",
    "tier_label_ja": "Tier 3 · 大学数学",
    "status": "proven",
    "title": "Cantor's Theorem & Diagonal Argument",
    "title_ja": "カントールの定理と対角線論法",
    "formula": "|\\mathbb{N}| < |\\mathbb{R}| = 2^{\\aleph_0} < |\\mathcal{P}(\\mathbb{R})| < \\cdots",
    "aha": "Given any countable sequence of real numbers in [0, 1], altering the n-th decimal digit of the n-th listed number constructs a real number differing from every entry in the list. More generally, no set S admits a surjection onto its power set 𝒫(S), establishing an infinite hierarchy of distinct infinite cardinalities |ℕ| < |ℝ| < |𝒫(ℝ)| < ⋯.",
    "aha_ja": "区間 [0, 1] の実数を可算無限個の表に並べたと仮定しても、n 番目の数の小数第 n 位をすべて別の数字に置き換えた実数を構成すれば、表のどの行とも一致しない実数が得られる。一般に任意の集合 S とそのべき集合 𝒫(S) の間には全射が存在せず常に |S| < |𝒫(S)| が成り立つため、無限集合の濃度には上限のない階層が存在する。",
    "connections": [
      { "concept_id": "logic_powerset", "role": "Power-Set Cardinality Inequality |𝒫(S)| = 2^|S| > |S|", "role_ja": "べき集合が元の集合の濃度を上回る階層構造" },
      { "concept_id": "logic_countable", "role": "Countable List Hypothesis ℵ₀ = |ℕ|", "role_ja": "自然数と一対一に並ぶ可算集合 ℵ₀" },
      { "concept_id": "logic_continuum_card", "role": "Uncountable Continuum Cardinality 2^ℵ₀", "role_ja": "実数直線が持つ非可算な連続体濃度" },
      { "concept_id": "num_radix_expansion", "role": "Diagonal Digit Flipping of Decimal Expansions", "role_ja": "実数の小数（基数）展開の対角線書き換え" },
      { "concept_id": "fn_surjective", "role": "Impossibility of Surjection S → 𝒫(S)", "role_ja": "集合からそのべき集合への全射の不可能性" }
    ]
  },
  {
    "id": "spectral_svd",
    "number": 28,
    "tier": 3,
    "tier_label": "Tier 3 · Core University",
    "tier_label_ja": "Tier 3 · 大学数学",
    "status": "proven",
    "title": "Spectral Theorem & Singular Value Decomposition",
    "title_ja": "スペクトル定理と特異値分解",
    "formula": "A = Q\\Lambda Q^*,\\quad T = \\int_{\\sigma(T)} \\lambda\\,dE(\\lambda)",
    "aha": "Every Hermitian or normal operator admits an orthogonal basis (or spectral measure) in which coupled interactions decouple into independent scalar eigenvalues, while every rectangular matrix factors as A = UΣV* into orthonormal input and output axes scaled by non-negative singular values.",
    "aha_ja": "任意のエルミート行列（および自己随伴・正規作用素）は直交する固有基底によって対角化され、複雑に結合した振動系や量子ハミルトニアンを互いに独立な固有モードへと分離する。さらに特異値分解 A = UΣV* は任意の矩形行列を直交基底間の非負スケーリングへと分解し、線形代数と関数解析の基礎をなす。",
    "connections": [
      { "concept_id": "str_eigenvector", "role": "Mutually Orthogonal Eigenvector Axes", "role_ja": "互いに直交する固有ベクトル主軸" },
      { "concept_id": "str_svd", "role": "Universal Singular Value Decomposition", "role_ja": "あらゆる行列・データをほどく特異値分解" },
      { "concept_id": "fn_spectral_ops", "role": "Self-Adjoint Quantum & Vibration Operators", "role_ja": "実固有値を持つ自己随伴作用素" },
      { "concept_id": "fn_spectrum", "role": "Continuous & Discrete Operator Spectrum σ(T)", "role_ja": "無限次元作用素のスペクトル測度分解" },
      { "concept_id": "fn_hilbert", "role": "Hilbert Space Orthogonal Diagonalization", "role_ja": "ヒルベルト空間上での直交対角化" }
    ]
  },
  {
    "id": "riemann_mapping",
    "number": 29,
    "tier": 3,
    "tier_label": "Tier 3 · Core University",
    "tier_label_ja": "Tier 3 · 大学数学",
    "status": "proven",
    "title": "Riemann Mapping Theorem & Uniformization Theorem",
    "title_ja": "リーマンの写像定理と一意化定理",
    "formula": "\\Omega \\subsetneq \\mathbb{C} \\text{ simply connected} \\implies \\Omega \\xrightarrow{\\sim}_{\\text{conformal}} \\mathbb{D}",
    "aha": "Every non-empty simply connected proper open subset of the complex plane—no matter how intricate its boundary—maps bijectively and conformally (preserving all local angles) onto the open unit disk. More generally, the Uniformization Theorem equips every Riemann surface with a canonical geometry of constant curvature +1, 0, or −1.",
    "aha_ja": "複素平面全体ではない任意の空でない単連結開領域は、その境界がどれほど複雑な形状であっても、微小な角度をすべて保つ双正則写像（等角写像）によって開単位円板へと1対1に写される。さらに一意化定理は任意の単連結リーマン面をリーマン球面・複素平面・単位円板（双曲平面）の3種類へと分類する。",
    "connections": [
      { "concept_id": "fn_conformal", "role": "Angle-Preserving Conformal Equivalence", "role_ja": "微小角度を完全に保つ等角写像" },
      { "concept_id": "fn_univalent", "role": "Unique Bijective Univalent Holomorphic Map", "role_ja": "円盤へ単射正則に写す単葉関数" },
      { "concept_id": "spc_simply_connected", "role": "Hole-Free Simply Connected Domain Ω", "role_ja": "穴がない（単連結）という純粋位相条件" },
      { "concept_id": "fn_riemann_surf", "role": "Tri-Geometrization of All Riemann Surfaces", "role_ja": "全リーマン面の球面・平坦・双曲への一意化" },
      { "concept_id": "spc_non_euclidean", "role": "Poincaré Disk Hyperbolic Geometry", "role_ja": "単位円盤に宿るポアンカレ双曲空間モデル" }
    ]
  },
  {
    "id": "markov_pagerank",
    "number": 30,
    "tier": 3,
    "tier_label": "Tier 3 · Core University",
    "tier_label_ja": "Tier 3 · 大学数学",
    "status": "proven",
    "title": "Perron–Frobenius Theorem & Markov Stationary Distributions",
    "title_ja": "ペロン＝フロベニウスの定理とマルコフ連鎖の定常分布",
    "formula": "P^\\top \\pi = 1 \\cdot \\pi,\\quad \\pi_i > 0",
    "aha": "Every irreducible aperiodic stochastic transition matrix possesses a unique dominant eigenvalue λ = 1 whose left eigenvector π has strictly positive entries summing to 1. Consequently, long-run random walks across large directed networks converge to a unique stationary probability distribution measuring global node centrality, as in PageRank.",
    "aha_ja": "既約かつ非周期的な非負遷移確率行列は、最大固有値 1 に対応する成分がすべて正の定常分布ベクトル π をただ1つもつ。そのため大規模な有向ネットワーク上のランダムウォークは初期状態によらず一定の長期滞在確率へと収束し、Webグラフの重要度評価（PageRank）をはじめとする定常解析の根拠を与える。",
    "connections": [
      { "concept_id": "str_nonneg_matrices", "role": "Perron–Frobenius Nonnegative Matrix Theory", "role_ja": "非負行列の最大固有値を保証する理論" },
      { "concept_id": "str_eigenvector", "role": "Unique Strictly Positive Eigenvector π > 0", "role_ja": "固有値 λ=1 に属する一意な正固有ベクトル" },
      { "concept_id": "chn_stationary_dist", "role": "Long-Run Markov Stationary Distribution", "role_ja": "ランダム遷移が収束する定常分布 π" },
      { "concept_id": "chn_transition_matrix", "role": "Stochastic Link Transition Matrix P", "role_ja": "Webリンク遷移を表す遷移確率行列 P" },
      { "concept_id": "cmp_graph_walk", "role": "Random Walks Across Directed Networks", "role_ja": "巨大グラフ上の歩道による大域重要度解析" }
    ]
  },
  {
    "id": "shannon_coding",
    "number": 31,
    "tier": 3,
    "tier_label": "Tier 3 · Core University",
    "tier_label_ja": "Tier 3 · 大学数学",
    "status": "proven",
    "title": "Shannon's Noisy-Channel Coding Theorem & Error-Correcting Codes",
    "title_ja": "シャノンの通信路符号化定理と誤り訂正符号",
    "formula": "R < C = B\\log_2\\!\\left(1 + \\frac{S}{N}\\right) \\implies \\mathbb{P}(\\text{error}) \\to 0",
    "aha": "Contrary to the intuition that driving transmission errors toward zero requires slowing the data rate toward zero, Shannon proved via high-dimensional measure concentration that any noisy channel has a sharp capacity C: at every rate R < C, block error-correcting codes can make decoding failure probability arbitrarily small.",
    "aha_ja": "雑音のある通信路で誤りを減らすには伝送速度を限りなく0に近づけるほかないという従来の想定に反し、シャノンは高次元空間での測度集中を用いて通信路固有の限界速度（通信路容量 C）を定式化した。R < C を満たす任意の速度において、有限体上の誤り訂正符号などにより復号誤り率を限りなく0へ近づけることが可能である。",
    "connections": [
      { "concept_id": "chn_channel_capacity", "role": "Ultimate Reliable Transmission Limit C", "role_ja": "無誤り通信が可能な限界速度（通信路容量 C）" },
      { "concept_id": "chn_entropy", "role": "Shannon Information & Noise Entropy", "role_ja": "情報量と雑音の不確実性を測るシャノン・エントロピー" },
      { "concept_id": "cmp_error_codes", "role": "Self-Healing Error-Correcting Codes", "role_ja": "通信エラーを自動修復する誤り訂正符号" },
      { "concept_id": "str_finite_field", "role": "Algebraic Coding Over Finite Fields 𝔽_q", "role_ja": "リード＝ソロモン符号などを支える有限体 𝔽_q" },
      { "concept_id": "chn_concentration", "role": "High-Dimensional Sphere Concentration Proof", "role_ja": "高次元球の測度集中によるランダム符号化証明" }
    ]
  },
  {
    "id": "wallpaper_aperiodic",
    "number": 32,
    "tier": 3,
    "tier_label": "Tier 3 · Core University",
    "tier_label_ja": "Tier 3 · 大学数学",
    "status": "proven",
    "title": "Classification of the 17 Wallpaper Groups & Aperiodic Tilings",
    "title_ja": "平面の17文様群と非周期タイリング",
    "formula": "\\text{Periodic: } 17 \\text{ groups (no 5-fold!)} \\;\\longleftrightarrow\\; \\text{Quasicrystal 5-fold } \\varphi",
    "aha": "Group theory shows that two-dimensional periodic lattices admit only 2-, 3-, 4-, and 6-fold rotational symmetries, classifying all periodic planar patterns into 17 wallpaper groups. By contrast, Penrose tiles (governed by the golden ratio φ) and the 2023 aperiodic monotile tile the entire plane without any translational period, modeling quasicrystals.",
    "aha_ja": "平面上の周期格子と両立する回転対称性は2・3・4・6回対称に限られ、平面の周期的な繰り返し模様の対称性は群論によってちょうど17種類の文様群に分類される。一方、黄金比 φ に基づくペンローズ・タイリングや2023年に発見された単一非周期タイル（アインシュタイン・タイル）は、並進周期を一切もたずに平面全体を隙間なく敷き詰め、準結晶の数理モデルを与える。",
    "connections": [
      { "concept_id": "str_wallpaper", "role": "Complete Classification of 17 Wallpaper Groups", "role_ja": "平面周期模様が17種に尽きる文様群分類" },
      { "concept_id": "spc_tiling_penrose", "role": "Penrose & Monotile Aperiodic Tilings", "role_ja": "周期なしで無限平面を覆う非周期平面充填" },
      { "concept_id": "num_golden_ratio", "role": "5-Fold Quasicrystal Golden Ratio φ", "role_ja": "5回対称ペンローズ膨張縮小を支える黄金比 φ" },
      { "concept_id": "spc_lattices", "role": "Crystallographic Restriction on 2D Lattices", "role_ja": "ユークリッド格子が5回回転対称を禁じる幾何制約" }
    ]
  },
  {
    "id": "godel_incompleteness",
    "number": 33,
    "tier": 4,
    "tier_label": "Tier 4 · Foundations & Duality",
    "tier_label_ja": "Tier 4 · 基礎と双対性",
    "status": "proven",
    "title": "Gödel's First & Second Incompleteness Theorems",
    "title_ja": "ゲーデルの第一・第二不完全性定理",
    "formula": "T \\text{ consistent} \\implies T \\nvdash G_T \\;\\land\\; T \\nvdash \\text{Con}(T)",
    "aha": "By encoding logical formulas and proof sequences as integers via unique prime factorization, Gödel showed that any consistent, effectively axiomatized formal system T capable of expressing basic arithmetic constructs an arithmetic statement G_T equivalent to its own unprovability in T—so G_T is true in the standard integers yet unprovable in T, and T cannot prove its own consistency Con(T).",
    "aha_ja": "素因数分解の一意性を利用して論理式や証明列に自然数を割り当てるゲーデル数化により、自然数の初等算術を表現できる無矛盾で実効的に公理化された任意の形式体系 T の内部に「この命題は T で証明できない」と同値な算術命題 G_T が構成される。その結果、T が無矛盾ならば証明も反証もできない命題が存在し（第一定理）、また T 自身の無矛盾性 Con(T) を T の内部で証明することはできない（第二定理）。",
    "connections": [
      { "concept_id": "logic_formal", "role": "Truth Outruns Formal Deductive Systems", "role_ja": "形式体系における「真」と「証明可能性」の乖離" },
      { "concept_id": "logic_godel_num", "role": "Arithmetic Gödel Numbering of Formulas", "role_ja": "論理式に自然数を割り当てるゲーデル数化" },
      { "concept_id": "logic_provability_pred", "role": "Self-Referential Provability Predicate", "role_ja": "「証明できない」を算術化する証明可能性述語" },
      { "concept_id": "logic_consistency", "role": "Unprovability of Own Consistency Con(T)", "role_ja": "体系自身の無矛盾性 Con(T) の証明不可能性" },
      { "concept_id": "num_factorization", "role": "Unique Prime-Power Formula Barcode", "role_ja": "素因数分解の一意性による記号列の符号化" }
    ]
  },
  {
    "id": "halting_problem",
    "number": 34,
    "tier": 4,
    "tier_label": "Tier 4 · Foundations & Duality",
    "tier_label_ja": "Tier 4 · 基礎と双対性",
    "status": "proven",
    "title": "Undecidability of the Halting Problem",
    "title_ja": "チューリングの停止性問題の決定不能性",
    "formula": "\\nexists\\, \\text{Program } H(P, x) \\text{ deciding if } P(x) \\text{ halts}",
    "aha": "Treating programs as symbolic data readable by a universal Turing machine, Turing applied a diagonal construction—feeding a hypothetical universal termination checker a program that loops whenever predicted to halt—to prove that no general algorithm can decide for all program-input pairs (P, x) whether P(x) eventually halts.",
    "aha_ja": "プログラム自体を記号データとして読み込む万能チューリングマシンを定式化した上で、仮定した停止判定器に対し「停止と判定されれば無限ループに入る」自己参照的プログラムを入力する対角線論法を適用すると矛盾が生じる。これにより、任意のプログラム P と入力 x について計算が有限時間で停止するか否かを一様に判定するアルゴリズムは存在しないことが示される。",
    "connections": [
      { "concept_id": "cmp_turing", "role": "Stored-Program Universal Turing Machine", "role_ja": "プログラムをデータとして読む万能チューリングマシン" },
      { "concept_id": "cmp_halting", "role": "Self-Feeding Halting Set Diagonalization", "role_ja": "自己入力対角線論法と停止集合" },
      { "concept_id": "cmp_decidable_set", "role": "Boundary Beyond Decidable Sets", "role_ja": "決定可能集合になり得ない計算限界" },
      { "concept_id": "cmp_kolmogorov", "role": "Uncomputability of Kolmogorov Complexity", "role_ja": "最短圧縮（コルモゴロフ複雑性）の計算不能性" },
      { "concept_id": "logic_predicate", "role": "Negative Solution to First-Order Entscheidungsproblem", "role_ja": "一階述語論理の決定問題への否定的解決" }
    ]
  },
  {
    "id": "curry_howard",
    "number": 35,
    "tier": 4,
    "tier_label": "Tier 4 · Foundations & Duality",
    "tier_label_ja": "Tier 4 · 基礎と双対性",
    "status": "proven",
    "title": "Curry–Howard–Lambek Correspondence",
    "title_ja": "カリー＝ハワード＝ランベック対応",
    "formula": "\\text{Propositions} \\;\\Longleftrightarrow\\; \\text{Types} \\;\\Longleftrightarrow\\; \\text{Category Objects}",
    "aha": "Constructive natural-deduction logic, typed lambda calculus in functional programming, and Cartesian closed categories share an exact structural isomorphism: propositions correspond to types and objects, proofs correspond to programs and morphisms, and simplifying a proof corresponds directly to evaluating a program.",
    "aha_ja": "構成的論理における「命題と証明」、型付きラムダ計算における「型と関数プログラム」、およびデカルト閉圏における「対象と射」の間には構造的な1対1対応が成り立ち、証明の正規化（簡約）はそのままプログラムの計算実行に対応する。証明支援系 Lean や Coq などの型理論的基礎をなす対応原理である。",
    "connections": [
      { "concept_id": "logic_constructive", "role": "Intuitionistic Natural Deduction Proofs", "role_ja": "構成的・直観主義演繹における証明構造" },
      { "concept_id": "logic_type_theory", "role": "Propositions as Dependent Types", "role_ja": "命題を依存型として表現する型理論" },
      { "concept_id": "cmp_lambda_term", "role": "Proof Normalization = Lambda Term Reduction", "role_ja": "証明の簡約と一致するラムダ項の計算実行" },
      { "concept_id": "str_categories", "role": "Cartesian Closed Categories & Morphisms", "role_ja": "デカルト閉圏の対象と射による第三の翻訳" },
      { "concept_id": "cmp_formal_verify", "role": "Type-Theoretic Foundation of Lean & Coq", "role_ja": "形式的証明支援系（Lean / Coq）の型理論的基盤" }
    ]
  },
  {
    "id": "prime_number_theorem",
    "number": 36,
    "tier": 4,
    "tier_label": "Tier 4 · Foundations & Duality",
    "tier_label_ja": "Tier 4 · 基礎と双対性",
    "status": "proven",
    "title": "Euler Product & Prime Number Theorem",
    "title_ja": "オイラー積と素数定理",
    "formula": "\\zeta(s) = \\sum_{n=1}^\\infty \\frac{1}{n^s} = \\prod_{p\\text{ prime}}\\frac{1}{1-p^{-s}},\\quad \\pi(x) \\sim \\frac{x}{\\ln x}",
    "aha": "Although individual primes appear irregularly, the count π(x) of primes up to x satisfies the smooth asymptotic law π(x) ~ x / ln x. The proof bridges discrete arithmetic and complex analysis via Euler's product ζ(s) = ∏_p (1 − p^(−s))^(−1), reducing the asymptotic density of primes to the non-vanishing of ζ(s) along the line Re(s) = 1.",
    "aha_ja": "個々の素数の出現は不規則に見えるが、x 以下の素数の個数 π(x) は巨視的には滑らかな漸近法則 π(x) ~ x / ln x に従う。自然数のディリクレ級数と全素数にわたる無限積を結ぶオイラー積表示を複素平面へ解析接続し、リーマン・ゼータ関数 ζ(s) が直線 Re(s) = 1 上で零点をもたないことを示すことによって証明される。",
    "connections": [
      { "concept_id": "num_prime_counting", "role": "Prime-Counting Staircase π(x)", "role_ja": "x以下の素数の個数を数える素数計数関数 π(x)" },
      { "concept_id": "num_primes", "role": "Infinite Euler Product Over All Primes", "role_ja": "全素数をわたるオイラー無限積の因数分解" },
      { "concept_id": "fn_logarithm", "role": "Smooth Logarithmic Thinning 1/ln x", "role_ja": "対数関数 ln x が支配する滑らかな素数密度" },
      { "concept_id": "fn_zeta", "role": "Non-Vanishing ζ(1 + it) ≠ 0 on Boundary", "role_ja": "直線 Re(s)=1 上におけるゼータ関数の非零性" },
      { "concept_id": "chg_asymptotics", "role": "Asymptotic Equivalence π(x) ~ x / ln x", "role_ja": "漸近同値 π(x) ~ x/ln x の大域法則" }
    ]
  },
  {
    "id": "noether_theorem",
    "number": 37,
    "tier": 4,
    "tier_label": "Tier 4 · Foundations & Duality",
    "tier_label_ja": "Tier 4 · 基礎と双対性",
    "status": "proven",
    "title": "Noether's Theorem on Symmetries and Conservation Laws",
    "title_ja": "ネーターの定理（連続対称性と保存則）",
    "formula": "\\text{Continuous Lie Symmetry of } \\int L\\,dt \\;\\Longleftrightarrow\\; \\frac{dQ}{dt} = 0",
    "aha": "Every continuous differentiable symmetry of a physical system's Lagrangian action functional generates an exact conserved quantity along solutions of the Euler–Lagrange equations: time-translation invariance yields conservation of energy, spatial translation invariance yields conservation of momentum, rotational invariance yields angular momentum, and U(1) phase symmetry yields electric charge conservation.",
    "aha_ja": "物理系のラグランジュ作用積分を不変に保つ連続微分可能な変換群（リー群の対称性）が存在するとき、運動方程式の解に沿って対応する保存量が導かれる。時間並進対称性からエネルギー保存則、空間並進対称性から運動量保存則、回転対称性から角運動量保存則、U(1) 位相対称性から電荷保存則が統一的に得られる。",
    "connections": [
      { "concept_id": "str_lie", "role": "Continuous Lie Group Symmetry Action", "role_ja": "作用積分を不変に保つ連続リー群の対称性" },
      { "concept_id": "chg_variations", "role": "Lagrangian Action Variational Functional", "role_ja": "最小作用の原理を定める変分汎関数" },
      { "concept_id": "chg_euler_lagrange_op", "role": "Euler–Lagrange Equations of Motion", "role_ja": "保存電流を導くオイラー＝ラグランジュ作用素" },
      { "concept_id": "chg_hamiltonian", "role": "First Integrals of Hamiltonian Flow", "role_ja": "ハミルトン力学系における保存量（第一積分）" },
      { "concept_id": "spc_symplectic", "role": "Symplectic Geometry & Momentum Maps", "role_ja": "シンプレクティック多様体上の運動量写像" }
    ]
  },
  {
    "id": "brouwer_fixed_point",
    "number": 38,
    "tier": 4,
    "tier_label": "Tier 4 · Foundations & Duality",
    "tier_label_ja": "Tier 4 · 基礎と双対性",
    "status": "proven",
    "title": "Brouwer Fixed-Point Theorem & Nash Equilibrium",
    "title_ja": "ブラウワーの不動点定理とナッシュ均衡",
    "formula": "f: D^n \\to D^n \\text{ continuous} \\implies \\exists x^* \\in D^n:\\; f(x^*) = x^*",
    "aha": "Every continuous mapping f: D^n → D^n from a closed n-dimensional ball (or compact convex set) to itself leaves at least one point fixed, f(x*) = x*—just as a crumpled map placed entirely within the region it depicts has at least one point lying directly over its true location. Via Kakutani's generalization, John Nash proved that every finite game admits a mixed-strategy equilibrium.",
    "aha_ja": "n 次元閉球体（またはコンパクト凸集合）D^n からそれ自身への任意の連続写像 f は、少なくとも1つの不動点 f(x*) = x* をもつ。地図を丸めてその地域の内部に置いたとき地図上の点と実際の地点が重なる箇所が必ず存在することに対応し、角谷の不動点定理への拡張を通じて、ジョン・ナッシュによる有限戦略ゲームのナッシュ均衡存在証明の基盤となった。",
    "connections": [
      { "concept_id": "spc_fixed_point_top", "role": "Topological Fixed-Point Index & No-Retraction", "role_ja": "不動点指数と境界球面へのレトラクション不可能性" },
      { "concept_id": "chg_continuous_fn", "role": "Continuous Self-Map f: Dⁿ → Dⁿ", "role_ja": "不動点の存在を保証する連続関数" },
      { "concept_id": "spc_convex_set", "role": "Compact Convex Disk & Simplex Domain", "role_ja": "コンパクト凸体（円盤・単体）上の自己写像" },
      { "concept_id": "chn_mixed_strategy", "role": "Simplex of Probabilistic Mixed Strategies", "role_ja": "確率的な混合戦略がなす凸単体" },
      { "concept_id": "chn_game_eq", "role": "Existence of Nash Strategic Equilibrium", "role_ja": "あらゆる有限ゲームにおけるナッシュ均衡の存在" }
    ]
  },
  {
    "id": "four_color",
    "number": 39,
    "tier": 4,
    "tier_label": "Tier 4 · Foundations & Duality",
    "tier_label_ja": "Tier 4 · 基礎と双対性",
    "status": "proven",
    "title": "Four Color Theorem & Formal Machine Verification",
    "title_ja": "四色定理と形式的機械検証",
    "formula": "G \\text{ planar} \\implies \\chi(G) \\le 4",
    "aha": "Every planar map (or loop-free planar graph) can be colored with at most four colors so that no two adjacent regions share a color. After remaining open for more than a century, the theorem was proved in 1976 by Appel and Haken through computer verification of unavoidable reducible configurations, and formally verified down to logical axioms in Coq by Gonthier in 2005.",
    "aha_ja": "任意の平面地図（または平面グラフ）は、境界線を共有して隣接するどの2領域も異なる色になるよう高々4色で塗り分けることができる。19世紀の提起から1世紀以上未解決であったが、1976年にアッペルとハーケンが不可避配置集合の可約性を計算機で検証して証明を与え、2005年にはゴンティエが証明支援系 Coq による完全な形式検証を達成した。",
    "connections": [
      { "concept_id": "cmp_planar", "role": "Unavoidable Reducible Planar Graph Set", "role_ja": "平面グラフにおける不可避配置と可約性" },
      { "concept_id": "cmp_graph_coloring", "role": "Chromatic Number Bound χ(G) ≤ 4", "role_ja": "任意の平面地図の彩色数 χ(G) ≤ 4" },
      { "concept_id": "spc_topology_intro", "role": "Topological Dual Map Adjacency", "role_ja": "国の境界の変形に依存しない位相的双対グラフ" },
      { "concept_id": "cmp_formal_verify", "role": "100% Coq Kernel-Verified Machine Proof", "role_ja": "形式的証明支援系 Coq による完全機械検証" }
    ]
  },
  {
    "id": "banach_tarski",
    "number": 40,
    "tier": 4,
    "tier_label": "Tier 4 · Foundations & Duality",
    "tier_label_ja": "Tier 4 · 基礎と双対性",
    "status": "proven",
    "title": "Banach–Tarski Paradox",
    "title_ja": "バナッハ＝タルスキーのパラドックス",
    "formula": "B^3 = A_1 \\sqcup A_2 \\sqcup A_3 \\sqcup A_4 \\sqcup A_5 \\xrightarrow{\\text{rigid rotations}} B^3 \\sqcup B^3",
    "aha": "Because the three-dimensional rotation group SO(3) contains a non-abelian free subgroup F₂, applying the Axiom of Choice partitions a solid ball in ℝ³ into five disjoint point sets that can be reassembled using only rigid rotations and translations into two solid balls each identical in size to the original—demonstrating that Lebesgue volume cannot be defined on all subsets of ℝ³.",
    "aha_ja": "3次元回転群 SO(3) が非可換な階数2の自由群 F₂ を部分群として含むため、選択公理を用いると3次元球体を5個の互いに素な部分集合へ分割し、伸縮を伴わない回転と平行移動のみで元の球体と同じ大きさの2個の球体へ再構成できる。分割片はルベーグ非可測集合であり、ℝ³ のすべての部分集合に有限加法的な体積を定義することはできないことを示す定理である。",
    "connections": [
      { "concept_id": "logic_axiom_of_choice", "role": "Non-Constructive Orbit Picking via Choice", "role_ja": "選択公理による非構成的な軌道代表元の抽出" },
      { "concept_id": "str_free_groups", "role": "Non-Abelian Free Group F₂ Inside SO(3)", "role_ja": "3次元回転群 SO(3) に埋め込まれた自由群 F₂" },
      { "concept_id": "str_group_actions", "role": "Equidecomposability Under Rigid Group Action", "role_ja": "剛体変換の群作用による逆説的分割合同" },
      { "concept_id": "chg_lebesgue_measure", "role": "Pieces Escaping 3D Lebesgue Measure", "role_ja": "3次元ルベーグ測度（体積）を持たない非可測断片" },
      { "concept_id": "spc_sphere", "role": "Rigid Rotation Decomposition of Sphere S²", "role_ja": "球面 S² 上の回転軌道の貼り替え" }
    ]
  },
  {
    "id": "yoneda_lemma",
    "number": 41,
    "tier": 4,
    "tier_label": "Tier 4 · Foundations & Duality",
    "tier_label_ja": "Tier 4 · 基礎と双対性",
    "status": "proven",
    "title": "Yoneda Lemma",
    "title_ja": "米田の補題",
    "formula": "\\text{Nat}(\\text{Hom}_{\\mathcal{C}}(-, X), F) \\;\\cong\\; F(X)",
    "aha": "In any locally small category 𝒞, natural transformations from the representable functor Hom_𝒞(−, X) to any presheaf F correspond bijectively and naturally to elements of F(X). Consequently, the Yoneda embedding is full and faithful: an object X is determined up to unique isomorphism entirely by the morphisms mapping into X from all objects of 𝒞.",
    "aha_ja": "局所小圏 𝒞 において表現可能関手 Hom_𝒞(−, X) から任意の前層 F への自然変換の全体は集合 F(X) と自然同型をなす。この結果から米田埋め込みの充満忠実性が従い、圏の対象 X はその内部構造を参照せずとも、他のすべての対象から X へ向かう射（関係性）の総体によって同型を除き一意に特徴づけられる。",
    "connections": [
      { "concept_id": "str_categories", "role": "Universal Identity via Category Morphisms", "role_ja": "対象を射のネットワークで決定する圏の哲学" },
      { "concept_id": "str_functor", "role": "Representable Hom-Functor Hom(−, X)", "role_ja": "表現可能関手 Hom(−, X) による米田埋め込み" },
      { "concept_id": "str_nat_trans", "role": "Bijection of Natural Transformations Nat(Hom, F)", "role_ja": "自然変換の全体と F(X) の要素の完全一対一対応" },
      { "concept_id": "str_schemes", "role": "Grothendieck's Functor-of-Points Scheme View", "role_ja": "スキームを「点の関手」と捉える現代代数幾何の基礎" },
      { "concept_id": "logic_hott", "role": "Structural Identity in Univalent Type Theory", "role_ja": "一価型宇宙における構造的同一性と道帰納法" }
    ]
  },
  {
    "id": "gelfand_stone_duality",
    "number": 42,
    "tier": 4,
    "tier_label": "Tier 4 · Foundations & Duality",
    "tier_label_ja": "Tier 4 · 基礎と双対性",
    "status": "proven",
    "title": "Stone Duality & Gelfand–Naimark Theorem",
    "title_ja": "ストーン双対性とゲルファント＝ナイマルクの定理",
    "formula": "X \\text{ compact Hausdorff} \\;\\Longleftrightarrow\\; C(X) \\text{ commutative } C^*\\text{-algebra}",
    "aha": "Every commutative unital C*-algebra is isometrically *-isomorphic to the algebra C(X) of continuous complex-valued functions on a compact Hausdorff space X, reconstructed algebraically as its spectrum of maximal ideals. This equivalence between topological spaces and commutative algebras motivated both Grothendieck's affine schemes Spec(R) and Connes's noncommutative geometry.",
    "aha_ja": "単位元をもつ任意の可換C*環は、その極大イデアル空間として代数的に復元されるコンパクト・ハウスドルフ空間 X 上の連続関数環 C(X) と等距離 *-同型になる（ブール代数とストーン空間の間にも同様の双対性が成り立つ）。位相空間と可換代数のこの反変圏同値は、グロタンディークのスキーム論 Spec(R) やコンヌの非可換幾何学の原型となった。",
    "connections": [
      { "concept_id": "fn_cstar", "role": "Commutative & Noncommutative C*-Algebras", "role_ja": "連続関数環 C(X) と非可換 C*環への飛躍" },
      { "concept_id": "spc_compact_hausdorff", "role": "Compact Hausdorff Space X Reconstructed", "role_ja": "代数から完全復元されるコンパクト・ハウスドルフ空間" },
      { "concept_id": "str_maximal_ideal", "role": "Geometric Points as Maximal Ideals", "role_ja": "空間の各点と一対一に対応する極大イデアル" },
      { "concept_id": "logic_stone_bool", "role": "Stone Duality of Boolean Algebras & Stone Spaces", "role_ja": "ブール代数と完全不連結ストーン空間の双対" },
      { "concept_id": "str_schemes", "role": "Prototype for Spec(R) Scheme Geometry", "role_ja": "可換環を空間 Spec(R) と見るスキーム理論の源流" }
    ]
  },
  {
    "id": "ito_feynman_kac",
    "number": 43,
    "tier": 4,
    "tier_label": "Tier 4 · Foundations & Duality",
    "tier_label_ja": "Tier 4 · 基礎と双対性",
    "status": "proven",
    "title": "Itô's Formula & Feynman–Kac Theorem",
    "title_ja": "伊藤の公式とファインマン＝カッツの定理",
    "formula": "df(W_t) = f'(W_t)dW_t + \\tfrac{1}{2}f''(W_t)dt,\\quad u(t,x) = \\mathbb{E}^x[g(W_t)]",
    "aha": "Because standard Brownian motion W_t fluctuates on scale √dt, its quadratic variation (dW_t)² = dt does not vanish, adding the second-order term (1/2)f''(W_t)dt to Kiyosi Itô's stochastic chain rule. Through the Feynman–Kac formula, this second-order Laplacian term equates expectations over random Brownian paths with solutions of deterministic parabolic heat and Black–Scholes PDEs.",
    "aha_ja": "ブラウン運動 W_t の微小増分は √dt のオーダーで変動するため二次変分 (dW_t)² = dt が0にならず、伊藤清による確率微分の連鎖律（伊藤の公式）には2階微分の項 (1/2)f''(W_t)dt が現れる。この2階微分項がラプラシアンと対応することにより、ファインマン＝カッツの公式を通じてブラウン運動の経路期待値と熱伝導方程式・ブラック＝ショールズ偏微分方程式の解が一致する。",
    "connections": [
      { "concept_id": "chn_ito", "role": "Itô Stochastic Integral & 2nd-Order Chain Rule", "role_ja": "2階微分項 1/2 f'' dt を生む伊藤確率積分" },
      { "concept_id": "chn_brownian", "role": "Nowhere-Differentiable Brownian Paths", "role_ja": "至るところ微分不可能なブラウン運動の軌道" },
      { "concept_id": "chn_brownian_props", "role": "Non-Zero Quadratic Variation (dW_t)² = dt", "role_ja": "消えずに残る二次変分 (dW_t)² = dt" },
      { "concept_id": "chn_sde", "role": "Stochastic Differential Equations & Finance", "role_ja": "確率微分方程式（SDE）とブラック＝ショールズ理論" },
      { "concept_id": "chg_heat_eq", "role": "Feynman–Kac Expectation Dual to Heat PDE", "role_ja": "軌道期待値と完全双対をなす熱伝導方程式" }
    ]
  },
  {
    "id": "cook_levin_pcp",
    "number": 44,
    "tier": 4,
    "tier_label": "Tier 4 · Foundations & Duality",
    "tier_label_ja": "Tier 4 · 基礎と双対性",
    "status": "proven",
    "title": "Cook–Levin Theorem & PCP Theorem",
    "title_ja": "クック＝レビンの定理とPCP定理",
    "formula": "\\text{NP} = \\text{PCP}(O(\\log n), O(1))",
    "aha": "The Cook–Levin theorem shows that every problem verifiable in polynomial time (class NP) reduces in polynomial time to Boolean satisfiability (SAT), identifying a universal NP-complete problem. Strengthening this characterization, the PCP theorem proves that any NP witness can be encoded via algebraic error-correcting polynomials so a randomized verifier checks validity by reading only a constant number of bits.",
    "aha_ja": "クック＝レビンの定理は、解を多項式時間で検算できるクラス NP のすべての問題がブール論理式の充足可能性問題（SAT）へ多項式時間帰着することを示し、NP完全性の概念を確立した。さらにPCP定理は、任意のNP証明を誤り訂正的な代数的符号に変換することで、定数個のビットをランダムに検査するだけで高い信頼度で検証できることを示し、近似困難性理論と簡潔ゼロ知識証明の基礎を築いた。",
    "connections": [
      { "concept_id": "cmp_np_complete", "role": "Universal NP-Complete Bottleneck (SAT)", "role_ja": "全NP問題の難易度を束ねるNP完全問題" },
      { "concept_id": "cmp_poly_reduction", "role": "Polynomial-Time Reductions Across NP", "role_ja": "多様な組合せ問題を帰着させる多項式時間変換" },
      { "concept_id": "cmp_cnf", "role": "Conjunctive Normal Form Satisfiability", "role_ja": "連言標準形（CNF）ブール論理式の充足可能性" },
      { "concept_id": "cmp_pcp", "role": "Constant-Query Probabilistically Checkable Proofs", "role_ja": "定数ビットの抜き打ちで検算可能なPCP証明" }
    ]
  },
  {
    "id": "fermat_modularity",
    "number": 45,
    "tier": 5,
    "tier_label": "Tier 5 · Contemporary",
    "tier_label_ja": "Tier 5 · 現代数学",
    "status": "proven",
    "title": "Fermat's Last Theorem & Modularity Theorem",
    "title_ja": "フェルマーの最終定理とモジュラリティ定理",
    "formula": "x^n + y^n \\neq z^n \\; (n\\ge 3) \\;\\Longleftarrow\\; L(E, s) = L(f_{\\text{mod}}, s)",
    "aha": "Fermat's 1637 assertion that x^n + y^n = z^n has no nonzero integer solutions for n ≥ 3 remained open for 358 years until Frey and Ribet linked any hypothetical counterexample to a non-modular semistable elliptic curve, and Wiles (with Taylor) proved via p-adic Galois representation deformation rings (R = T) that every semistable elliptic curve over ℚ is modular.",
    "aha_ja": "n ≥ 3 のとき x^n + y^n = z^n は自明でない整数解をもたないというフェルマーの主張は358年間未解決であったが、反例から構成されるフライ楕円曲線がモジュラーになり得ないことがリベによって示されたのち、ワイルズ（およびテイラー）が p 進ガロア表現の変形環と同型定理（R = T）を用いて有理数体上の半安定楕円曲線に対する谷山＝志村＝ヴェイユ予想（モジュラリティ定理）を証明し解決された。",
    "connections": [
      { "concept_id": "num_diophantine", "role": "Fermat's 1637 Diophantine Equation", "role_ja": "xⁿ + yⁿ = zⁿ に自明でない整数解なし" },
      { "concept_id": "spc_elliptic_curves", "role": "Frey–Ribet Semistable Elliptic Curve", "role_ja": "反例から構成されるフライ楕円曲線" },
      { "concept_id": "fn_cusp_form", "role": "Weight-2 Modular Cusp Forms f_mod", "role_ja": "重さ2のモジュラー尖点形式との一致" },
      { "concept_id": "num_l_functions", "role": "Matching Hasse–Weil & Modular L-Functions", "role_ja": "L(E, s) と保型L関数の一致（谷山＝志村）" },
      { "concept_id": "str_galois", "role": "p-adic Galois Representation Lifting (R = T)", "role_ja": "ガロア群のp進表現と変形環同型 R=T" }
    ]
  },
  {
    "id": "poincare",
    "number": 46,
    "tier": 5,
    "tier_label": "Tier 5 · Contemporary",
    "tier_label_ja": "Tier 5 · 現代数学",
    "status": "proven",
    "title": "Poincaré Conjecture & Thurston's Geometrization",
    "title_ja": "ポアンカレ予想とサーストンの幾何化定理",
    "formula": "\\pi_1(M^3) = 0 \\;\\implies\\; M^3 \\cong S^3 \\quad (\\partial_t g_{ij} = -2\\,\\text{Ric}_{ij})",
    "aha": "Every closed simply connected three-dimensional manifold—one in which every closed loop can be continuously contracted to a point—is homeomorphic to the 3-sphere S³. Perelman proved this and Thurston's broader eight-geometry Geometrization Conjecture by evolving Riemannian metrics under Hamilton's Ricci flow ∂_t g_{ij} = −2 Ric_{ij} controlled by monotonic entropy functionals and neck-pinch surgery.",
    "aha_ja": "任意の閉曲線が1点に連続変形できる単連結な閉3次元多様体は3次元球面 S³ と同相であるというポアンカレ予想、および閉3次元多様体を8種の標準幾何へ分解するサーストンの幾何化予想は、ペレルマンによって解決された。空間の計量を熱拡散のように変形させるリッチフロー方程式に対し、統計力学に由来する単調エントロピー汎関数と特異点の外科手術を組み合わせることで証明が与えられた。",
    "connections": [
      { "concept_id": "spc_3manifolds", "role": "Closed 3-Manifold Geometrization", "role_ja": "閉3次元多様体の8つの標準幾何への分解" },
      { "concept_id": "spc_simply_connected", "role": "Simply Connected Loop Hypothesis π₁(M³) = 0", "role_ja": "あらゆる閉曲線が縮む単連結空間の条件" },
      { "concept_id": "spc_ricci_curvature", "role": "Ricci Curvature Tensor Driving Metric Evolution", "role_ja": "空間の曲がりを測るリッチ曲率テンソル Ric_ij" },
      { "concept_id": "chg_ricci", "role": "Hamilton–Perelman Ricci Flow with Surgery", "role_ja": "特異点を外科手術で切り離すリッチフロー方程式" },
      { "concept_id": "chn_perelman_w_entropy", "role": "Monotonic Perelman W-Entropy No-Collapsing", "role_ja": "局所崩壊を封じるペレルマンのWエントロピー汎関数" }
    ]
  },
  {
    "id": "atiyah_singer",
    "number": 47,
    "tier": 5,
    "tier_label": "Tier 5 · Contemporary",
    "tier_label_ja": "Tier 5 · 現代数学",
    "status": "proven",
    "title": "Atiyah–Singer Index Theorem",
    "title_ja": "アティヤ＝シンガーの指数定理",
    "formula": "\\dim \\ker D - \\dim \\text{coker}\\, D = \\int_M \\text{ch}(D)\\,\\text{Td}(M)",
    "aha": "For any elliptic differential operator D on a closed smooth manifold M, its analytic Fredholm index dim ker D − dim coker D—counting independent PDE solutions minus constraints—equals a topological integral of characteristic classes ch(D)Td(M) over M. The theorem unifies Gauss–Bonnet, Riemann–Roch–Hirzebruch, Dirac spinor index theory, and gauge anomaly formulas.",
    "aha_ja": "閉多様体 M 上の楕円型微分作用素 D に対し、偏微分方程式の解空間と余核の次元差として解析的に定義されるフレドホルム指数 dim ker D − dim coker D が、ベクトル束と多様体の特性類 ch(D)Td(M) の大域的な位相積分に常に一致することを示す。ガウス＝ボンネの定理やリーマン＝ロッホ＝ヒルツェブルフの定理を統合し、ゲージ理論における量子アノマリー解析とも深く結びつく。",
    "connections": [
      { "concept_id": "fn_fredholm_op", "role": "Analytic Fredholm Index dim ker D − dim coker D", "role_ja": "解空間と余核の次元差を与えるフレドホルム作用素指数" },
      { "concept_id": "chg_elliptic_op", "role": "Elliptic Differential Operator D on Manifold", "role_ja": "多様体上の楕円型微分作用素 D" },
      { "concept_id": "spc_chern_class", "role": "Chern Character & Todd Characteristic Classes", "role_ja": "ベクトル束のチャーン類 ch(D) とトッド類 Td(M)" },
      { "concept_id": "chg_wave_heat_fundamental", "role": "McKean–Singer Heat-Kernel Asymptotic Proof", "role_ja": "熱核の短時間トレース展開による局所化証明" },
      { "concept_id": "str_spinor", "role": "Dirac Spinor Operators & Gauge Anomalies", "role_ja": "スピノル束上のディラック作用素と量子物理への展開" }
    ]
  },
  {
    "id": "weil_conjectures",
    "number": 48,
    "tier": 5,
    "tier_label": "Tier 5 · Contemporary",
    "tier_label_ja": "Tier 5 · 現代数学",
    "status": "proven",
    "title": "Weil Conjectures & Étale Cohomology",
    "title_ja": "ヴェイユ予想とエタール・コホモロジー",
    "formula": "Z(X/\\mathbb{F}_q, T) = \\exp\\!\\left(\\sum_{m=1}^\\infty |X(\\mathbb{F}_{q^m})|\\frac{T^m}{m}\\right),\\quad |\\alpha_{i,j}| = q^{i/2}",
    "aha": "André Weil observed that generating functions counting discrete solutions of polynomial equations over finite fields 𝔽_(q^m) behave as if governed by topological Betti numbers and Lefschetz fixed-point traces of smooth complex manifolds. Grothendieck constructed schemes and ℓ-adic étale cohomology to realize this topology algebraically, and Deligne completed the proof by establishing the finite-field Riemann Hypothesis |α_(i,j)| = q^(i/2).",
    "aha_ja": "有限体 𝔽_(q^m) 上の代数多様体の有理点個数を束ねた合同ゼータ関数が、複素多様体のベッチ数やレフシェッツ不動点公式と同様の有理性・関数等式、さらにリーマン予想の類似を満たすという予想である。グロタンディークがスキーム論と ℓ 進エタール・コホモロジーを構築して代数的位相不変量を与え、ドリーニュがフロベニウス固有値の絶対値評価 |α_(i,j)| = q^(i/2) を証明して完結させた。",
    "connections": [
      { "concept_id": "str_finite_field", "role": "Point Counting Over Finite Fields 𝔽_(q^m)", "role_ja": "有限体 𝔽_(q^m) 上の方程式の解の個数評価" },
      { "concept_id": "spc_etale_hodge", "role": "Topological Betti Numbers via Étale Cohomology", "role_ja": "離散的な代数多様体の穴を測るエタール・コホモロジー" },
      { "concept_id": "str_schemes", "role": "Grothendieck's Scheme-Theoretic Foundation", "role_ja": "数論と幾何を単一言語に統合したスキーム" },
      { "concept_id": "num_frobenius_chebotarev", "role": "Lefschetz Trace of Frobenius Eigenvalues α_(i,j)", "role_ja": "フロベニウス元の固有値 |α_(i,j)| = q^(i/2)" },
      { "concept_id": "num_l_functions", "role": "Proven Finite-Field Hasse–Weil Riemann Hypothesis", "role_ja": "ハッセ・ヴェイユL関数における有限体リーマン予想の解決" }
    ]
  },
  {
    "id": "monstrous_moonshine",
    "number": 49,
    "tier": 5,
    "tier_label": "Tier 5 · Contemporary",
    "tier_label_ja": "Tier 5 · 現代数学",
    "status": "proven",
    "title": "Monstrous Moonshine Theorem",
    "title_ja": "モンストラス・ムーンシャイン定理",
    "formula": "j(\\tau) = q^{-1} + 744 + \\mathbf{196884}\\,q + \\mathbf{21493760}\\,q^2 + \\cdots \\quad (196884 = 196883 + 1)",
    "aha": "McKay and Thompson noticed that the Fourier coefficients of the classical elliptic modular invariant j(τ)—beginning 196,884 = 1 + 196,883 and 21,493,760 = 1 + 196,883 + 21,296,876—decompose into dimensions of irreducible representations of the sporadic Monster simple group. Conway and Norton formulated the Moonshine conjectures, which Borcherds proved by constructing the Monster vertex operator algebra on the 24-dimensional Leech lattice.",
    "aha_ja": "楕円モジュラー関数 j(τ) のフーリエ展開係数 196884 や 21493760 が、最大の散在型有限単純群であるモンスター群の既約表現次元の和（196884 = 1 + 196883 など）として表されるというマッカイとトンプソンの観察からコンウェイ＝ノートン予想が定式化された。ボーチャーズは24次元リーチ格子と弦理論に由来するムーンシャイン頂点作用素代数および一般カッツ＝ムーディ代数を用いてこの対応を証明した。",
    "connections": [
      { "concept_id": "str_monster", "role": "Colossal Sporadic Monster Simple Group", "role_ja": "最大の散在型単純群であるモンスター群" },
      { "concept_id": "fn_modular_j", "role": "Fourier q-Expansion of Modular j-Invariant", "role_ja": "モジュラー j 不変量 j(τ) のフーリエ展開係数" },
      { "concept_id": "str_voa", "role": "Moonshine Vertex Operator Algebra V^♮", "role_ja": "弦理論から構築されたムーンシャイン頂点作用素代数" },
      { "concept_id": "spc_lattices", "role": "24-Dimensional Leech Lattice String Compactification", "role_ja": "24次元リーチ格子（ユークリッド格子）上の弦コンパクト化" },
      { "concept_id": "str_rep_theory", "role": "196,883-D Irreducible Group Representations", "role_ja": "196884 = 196883 + 1 を説明する群の表現次元" }
    ]
  },
  {
    "id": "green_tao",
    "number": 50,
    "tier": 5,
    "tier_label": "Tier 5 · Contemporary",
    "tier_label_ja": "Tier 5 · 現代数学",
    "status": "proven",
    "title": "Green–Tao Theorem on Primes in Arithmetic Progression",
    "title_ja": "グリーン＝タオの定理（素数の等差数列）",
    "formula": "\\forall k,\\; \\exists\\, a, d > 0:\\quad a,\\; a+d,\\; a+2d,\\; \\dots,\\; a+(k-1)d \\text{ are all prime}",
    "aha": "Extending examples such as 3, 5, 7 (length 3) and 5, 11, 17, 23, 29 (length 5), Ben Green and Terence Tao proved that the prime numbers contain arithmetic progressions of every finite length k. Although primes have asymptotic density zero among integers, embedding them in a pseudorandom majorant measure transfers Szemerédi's ergodic-combinatorial theorem to the sparse set of primes.",
    "aha_ja": "3, 5, 7（長さ3）や 5, 11, 17, 23, 29（公差6・長さ5）のように、素数のみからなる等差数列は任意の有限の長さ k に対して存在することを示す定理である。素数全体の自然数における漸近密度は0であるが、グリーンとタオは素数を擬似乱数的な優関数測度の中に相対的に正密度で埋め込む転移原理を導入し、エルゴード理論と加法的組合せ論に基づくセメレディの定理を素数集合へ拡張した。",
    "connections": [
      { "concept_id": "num_primes", "role": "Zero-Density Prime Number Set", "role_ja": "密度 0 へと薄まっていく素数の集合" },
      { "concept_id": "num_arith_prog", "role": "Arbitrarily Long Arithmetic Progressions", "role_ja": "任意の長さ k を持つ素数の等差数列" },
      { "concept_id": "num_additive_comb", "role": "Pseudorandom Transference & Additive Combinatorics", "role_ja": "擬似乱数転移原理と加法的組合せ論（ミンコフスキー和）" },
      { "concept_id": "chg_ergodic", "role": "Furstenberg Multiple Ergodic Recurrence", "role_ja": "エルゴード変換の多重再帰による構造抽出" },
      { "concept_id": "cmp_van_der_waerden", "role": "Szemerédi & Van der Waerden Progression Order", "role_ja": "ファン・デル・ヴェルデン／セメレディ型の算術ラムゼー秩序" }
    ]
  },
  {
    "id": "faltings_mordell",
    "number": 51,
    "tier": 5,
    "tier_label": "Tier 5 · Contemporary",
    "tier_label_ja": "Tier 5 · 現代数学",
    "status": "proven",
    "title": "Faltings' Theorem (Mordell Conjecture)",
    "title_ja": "ファルティングスの定理（モーデル予想の解決）",
    "formula": "\\text{Topological Genus } g(C) \\ge 2 \\;\\implies\\; |C(\\mathbb{Q})| < \\infty",
    "aha": "Whether a smooth algebraic curve C over ℚ admits infinitely many rational points is governed by the topological genus g of its complex Riemann surface C(ℂ): genus 0 curves have either none or infinitely many, genus 1 elliptic curves form finitely generated abelian groups, and Faltings proved that every curve of genus g ≥ 2 possesses only finitely many rational points.",
    "aha_ja": "有理数体上の滑らかな代数曲線 C がもつ有理点（有理数解）の個数は、対応する複素リーマン面 C(ℂ) の位相的な穴の数（種数 g）に大きく規定される。種数 0 では空または無限個、種数 1（楕円曲線）では有限生成アーベル群となるのに対し、ファルティングスはアラケロフ高さ理論とアーベル多様体のモジュライ解析を用いて、種数 g ≥ 2 のあらゆる曲線上で有理点が有限個に限られることを証明した。",
    "connections": [
      { "concept_id": "num_arith_geom", "role": "Finiteness of Rational Points C(ℚ)", "role_ja": "曲線上の有理点集合 C(ℚ) の有限性" },
      { "concept_id": "spc_curve_genus", "role": "Curve Genus Threshold g(C) ≥ 2", "role_ja": "複素曲面の穴の数が2以上という曲線の種数条件" },
      { "concept_id": "num_height_func", "role": "Faltings–Arakelov Arithmetic Height Bounds", "role_ja": "有理点の複雑さを制御するファルティングス高さ関数" },
      { "concept_id": "num_diophantine", "role": "Finiteness of Solutions to Higher-Degree Equations", "role_ja": "高次ディオファントス方程式の有理数解の有限性" }
    ]
  },
  {
    "id": "viazovska_packing",
    "number": 52,
    "tier": 5,
    "tier_label": "Tier 5 · Contemporary",
    "tier_label_ja": "Tier 5 · 現代数学",
    "status": "proven",
    "title": "Optimal Sphere Packing in Dimensions 8 and 24",
    "title_ja": "8次元・24次元における最密球充填定理",
    "formula": "\\Delta_8 = \\frac{\\pi^4}{384}\\;(E_8),\\qquad \\Delta_{24} = \\frac{\\pi^{12}}{12!}\\;(\\Lambda_{24})",
    "aha": "While proving the optimal three-dimensional sphere packing density (Kepler's conjecture) required extensive computer verification and dimensions 4 through 7 remain open, Maryna Viazovska proved that the E₈ lattice in ℝ⁸ (and, with collaborators, the Leech lattice Λ₂₄ in ℝ²⁴) achieves maximum packing density by constructing radial Fourier eigenfunctions from quasi-modular forms that saturate the Cohn–Elkies linear programming bound.",
    "aha_ja": "3次元空間の最密球充填（ケプラー予想）の証明には大規模な計算機検証を要し、4〜7次元では最密配置がいまだ未解決であるのに対し、8次元と24次元ではそれぞれ E₈ 格子とリーチ格子 Λ₂₄ が最密球充填を与えることがヴィヤゾフスカらによって証明された。準モジュラー形式とラプラス変換から実空間とフーリエ空間の双方で適切な符号条件と格子点零点をもつ動径補助関数を構成し、コーン＝エルキース線形計画上界を等号で達成させる手法による。",
    "connections": [
      { "concept_id": "spc_sphere_packing", "role": "Optimal 8D & 24D Sphere Packing Density", "role_ja": "8次元・24次元における最密球充填の完全証明" },
      { "concept_id": "spc_lattices", "role": "Optimal E₈ and 24D Leech Euclidean Lattices", "role_ja": "最密充填を達成する E₈ 格子とリーチ格子" },
      { "concept_id": "fn_modular", "role": "Quasi-Modular Forms Constructing Auxiliary Function", "role_ja": "格子距離に零点を持つ補助関数を構成するモジュラー形式" },
      { "concept_id": "fn_fourier", "role": "Cohn–Elkies Radial Fourier Eigenfunction", "role_ja": "フーリエ変換の自己双対性と線形計画上界の一致" },
      { "concept_id": "num_octonion", "role": "Integral Octonions Generating E₈", "role_ja": "8次元 E₈ 格子の背後に潜む八元数の整数構造" }
    ]
  },
  {
    "id": "riemann_hypothesis",
    "number": 53,
    "tier": 5,
    "tier_label": "Open Conjecture",
    "tier_label_ja": "未解決予想",
    "status": "conjecture",
    "title": "Riemann Hypothesis",
    "title_ja": "リーマン予想",
    "formula": "\\zeta(s) = 0 \\text{ (non-trivial)} \\;\\stackrel{?}{\\implies}\\; \\text{Re}(s) = \\frac{1}{2}",
    "aha": "In Riemann's explicit formula, deviations of the prime-counting function π(x) from the logarithmic integral Li(x) are governed by oscillatory terms x^ρ / ρ indexed by the non-trivial complex zeros ρ of ζ(s). The Riemann Hypothesis conjectures that every non-trivial zero lies on the critical line Re(s) = 1/2—equivalent to square-root error O(√x ln x) in prime distribution, with zero spacings empirically matching random-matrix eigenvalue statistics.",
    "aha_ja": "リーマンの明示公式において素数計数関数 π(x) の主要項からの誤差は、ゼータ関数 ζ(s) の非自明な複素零点 ρ にわたる振動項の和として表される。リーマン予想はすべての非自明な零点が臨界線 Re(s) = 1/2 上に位置すると予想する未解決問題であり、素数分布の誤差評価を O(√x ln x) へ精密化するのみならず、零点間隔の統計が量子力学のランダム行列固有値相関と対応することからも数論と数理物理の双方で中心的な位置を占める。",
    "connections": [
      { "concept_id": "fn_zeta", "role": "Non-Trivial Zeros on Critical Line Re(s) = 1/2", "role_ja": "臨界線 Re(s)=1/2 上に並ぶリーマン・ゼータ零点" },
      { "concept_id": "fn_analytic_cont", "role": "Analytic Continuation Across Critical Strip", "role_ja": "臨界帯 0 < Re(s) < 1 への解析接続と関数等式" },
      { "concept_id": "num_prime_counting", "role": "Square-Root Error Bound O(√x ln x) for π(x)", "role_ja": "素数計数関数 π(x) の誤差項を最小化する調和波" },
      { "concept_id": "num_primes", "role": "Explicit Formula Spectrum of Prime Numbers", "role_ja": "素数の明示公式に刻まれた周波数スペクトル" },
      { "concept_id": "chn_rmt", "role": "Montgomery–Dyson Random Matrix Pair Correlation", "role_ja": "ランダム行列アンサンブルの固有値相関との対応" }
    ]
  },
  {
    "id": "bsd_conjecture",
    "number": 54,
    "tier": 5,
    "tier_label": "Open Conjecture",
    "tier_label_ja": "未解決予想",
    "status": "conjecture",
    "title": "Birch and Swinnerton-Dyer Conjecture",
    "title_ja": "バーチ・スウィンナートン＝ダイアー予想",
    "formula": "\\text{rank}\\, E(\\mathbb{Q}) \\;\\stackrel{?}{=}\\; \\text{ord}_{s=1}\\, L(E, s)",
    "aha": "For any elliptic curve E over ℚ, its rational points form a finitely generated abelian group E(ℚ) ≅ ℤ^r ⊕ E_tors of algebraic rank r. Guided by early computer experiments, Birch and Swinnerton-Dyer conjectured that packaging local mod-p solution counts across all primes into the complex Hasse–Weil L-function L(E, s) causes L(E, s) to vanish at s = 1 to exact order r.",
    "aha_ja": "有理数体上の楕円曲線 E の有理点群 E(ℚ) は有限生成アーベル群 ℤ^r ⊕ E_tors をなし、その自由階数（ランク）r は独立な無限位数の有理点の個数を表す。バーチとスウィンナートン＝ダイアーは計算機実験に基づき、各素数 p を法とする局所解の個数から構成されるハッセ・ヴェイユL関数 L(E, s) の s = 1 における零点の位数が代数的ランク r に一致すると予想した。",
    "connections": [
      { "concept_id": "spc_elliptic_curves", "role": "Arithmetic of Elliptic Curves E/ℚ", "role_ja": "有理数体上の楕円曲線 y² = x³ + ax + b" },
      { "concept_id": "num_mordell_weil", "role": "Algebraic Rank of Mordell–Weil Group E(ℚ)", "role_ja": "モーデル・ヴェイユ群 E(ℚ) の自由階数 rank" },
      { "concept_id": "num_l_functions", "role": "Order of Vanishing of Hasse–Weil L(E, s) at s = 1", "role_ja": "s = 1 におけるハッセ・ヴェイユL関数の零点位数" },
      { "concept_id": "num_tate_shafarevich", "role": "Finiteness of Tate–Shafarevich Group Ш(E)", "role_ja": "局所大域原理の障害を測るテイト・シャファレビッチ群 Ш" }
    ]
  },
  {
    "id": "langlands_program",
    "number": 55,
    "tier": 5,
    "tier_label": "Open Conjecture",
    "tier_label_ja": "未解決予想",
    "status": "conjecture",
    "title": "Langlands Program",
    "title_ja": "ラングランズ・プログラム",
    "formula": "\\text{Galois / Arithmetic } \\rho \\;\\stackrel{?}{\\longleftrightarrow}\\; \\text{Automorphic / Harmonic } \\pi",
    "aha": "Generalizing quadratic reciprocity, abelian class field theory, and elliptic-curve modularity, Robert Langlands proposed a broad network of conjectures linking discrete Galois representations of number fields and function fields to automorphic representations and harmonic spectra of reductive Lie groups via matching L-functions—a framework extending into p-adic geometry (perfectoid spaces) and ∞-categorical geometric Langlands theory.",
    "aha_ja": "平方剰余の相互法則、高木貞治らのアーベル類体論、および楕円曲線のモジュラリティ定理を非可換な一般次元へと統合・拡張する予想群である。代数体や関数体のガロア表現（数論・代数幾何）と簡約リー群・アデール群上の保型表現（調和解析・スペクトル理論）がL関数の一致を介して対応すると予言し、近年ではパーフェクトイド空間による局所p進幾何化や∞-圏を用いた幾何学的ラングランズ対応の証明など多様な進展が続いている。",
    "connections": [
      { "concept_id": "str_galois", "role": "Arithmetic Galois Representations ρ", "role_ja": "数論側のガロア群とガロア表現 ρ" },
      { "concept_id": "fn_automorphic", "role": "Automorphic Harmonic Spectra π on Lie Groups", "role_ja": "解析側の簡約リー群上の保型表現スペクトル π" },
      { "concept_id": "num_l_functions", "role": "Matching Galois and Automorphic L-Functions", "role_ja": "ガロア側と保型側を対応付けるL関数の一致" },
      { "concept_id": "num_perfectoid", "role": "Scholze's p-adic Perfectoid Geometrization", "role_ja": "パーフェクトイド空間による局所p進ラングランズ" },
      { "concept_id": "str_infty_cat", "role": "∞-Categorical Geometric Langlands Proof (2024)", "role_ja": "∞-圏と連接層・D加群による幾何学的ラングランズ" }
    ]
  },
  {
    "id": "p_vs_np",
    "number": 56,
    "tier": 5,
    "tier_label": "Open Conjecture",
    "tier_label_ja": "未解決予想",
    "status": "conjecture",
    "title": "P versus NP Problem",
    "title_ja": "P 対 NP 問題",
    "formula": "P \\;\\stackrel{?}{=}\\; NP",
    "aha": "Class NP consists of decision problems whose proposed solutions—such as a completed Sudoku grid, a circuit assignment, or a formal mathematical proof of bounded length—can be verified in polynomial time, whereas class P consists of problems solvable from scratch in polynomial time. Asking whether P = NP asks whether efficient verification always implies efficient algorithmic discovery.",
    "aha_ja": "提示された解や有限長の形式証明が正しいか否かを多項式時間で検算できる決定問題のクラス NP と、白紙から解そのものを多項式時間で発見できるクラス P が一致するかを問う未解決問題である。もし P = NP が成り立てば公開鍵暗号の安全性前提の多くが崩れ、組合せ最適化や証明探索が原理的に多項式時間で自動化可能となる一方、一般には P ≠ NP と予想されている。",
    "connections": [
      { "concept_id": "cmp_complexity", "role": "Efficient Polynomial-Time Discovery (Class P)", "role_ja": "白紙から多項式時間で解を発見できるクラス P" },
      { "concept_id": "cmp_class_np", "role": "Efficient Polynomial-Time Verification (Class NP)", "role_ja": "提示された解を多項式時間で検算できるクラス NP" },
      { "concept_id": "cmp_one_way_fn", "role": "Existence of One-Way Functions & Cryptography", "role_ja": "現代暗号の前提となる一方向性関数の存在可能性" },
      { "concept_id": "cmp_proof_comp", "role": "Algebraic Circuits & Geometric Complexity Barriers", "role_ja": "代数回路（VP vs VNP）と幾何学的計算量理論の挑戦" },
      { "concept_id": "logic_formal", "role": "Computational Complexity of Formal Proof Search", "role_ja": "形式体系における証明発見の自動化限界" }
    ]
  }
];
