/**
 * Atlas of Mathematics — Layer-1 Root Continents & Bedrock Axiomatic Switches
 *
 * Layer 2–8 pure atomic mathematical definitions live in pure-concepts-01.js .. pure-concepts-08.js.
 */

window.MATH_ATLAS_CONCEPTS = {
  continents: [
    {
      id: "logic",
      order: 0,
      title: "Logic & Sets",
      title_ja: "論理と集合",
      subtitle: "Propositions, Sets, Types & Axiomatic Systems",
      subtitle_ja: "命題・集合・型・公理系",
      symbol: "∀ ∈",
      color: "#a78bfa",
      definition: "The foundational domain of formal propositions, membership relations (x ∈ S), deductive proof systems (Σ ⊢ φ), semantic structures (ℳ ⊨ φ), and formal types upon which mathematical objects are defined.",
      definition_ja: "形式的な命題と演繹体系（Σ ⊢ φ）、要素の帰属関係（x ∈ S）が定める集合、モデル構造（ℳ ⊨ φ）、および形式的な型からなる、数学的対象の定義を支える基礎領域。",
      summary: "From 'if-then' propositions and grouping elements into sets to infinite cardinalities, formal axioms, forcing extensions, and univalent type universes.",
      summary_ja: "「もし〜なら」の命題やものの集まり（集合）から出発し、無限基数・順序数、公理系、強制法拡大、一価型宇宙までを扱う領域。"
    },
    {
      id: "numbers",
      order: 1,
      title: "Numbers",
      title_ja: "数",
      subtitle: "Natural Numbers, Primes, Fields & Adeles",
      subtitle_ja: "自然数・素数・複素数・p進数・アデール",
      symbol: "ℕ π ℂ",
      color: "#f59e0b",
      definition: "Quantitative and arithmetic number systems extending from natural numbers ℕ through ℤ, ℚ, ℝ, ℂ, and p-adic fields ℚ_p, together with divisibility, primes, algebraic integers, L-functions, and adelic rings.",
      definition_ja: "自然数 ℕ から整数 ℤ・有理数 ℚ・実数 ℝ・複素数 ℂ・p進体 ℚ_p へと拡張される数系と、整除性・素数・代数的整数・L関数・アデール環を扱う領域。",
      summary: "From natural numbers, divisors, and fractions to prime numbers, complex numbers, transcendental constants, p-adic fields, and perfectoid spaces.",
      summary_ja: "自然数や約数・分数から始まり、素数、複素数、円周率や超越数、p進数、イデアル類群、パーフェクトイド空間までを扱う領域。"
    },
    {
      id: "structure",
      order: 2,
      title: "Algebraic Structure & Symmetry",
      title_ja: "代数構造と対称性",
      subtitle: "Groups, Rings, Vector Spaces, Schemes & Categories",
      subtitle_ja: "群・環・体・ベクトル空間・スキーム・圏",
      symbol: "G ≅",
      color: "#ec4899",
      definition: "Sets endowed with axiomatically governed operations and structure-preserving morphisms—spanning semigroups, groups, rings, fields, modules, vector spaces, Lie algebras, schemes, and categories.",
      definition_ja: "集合の上に結合律・分配律・可換図式などの条件を満たす演算と準同型射を備えた構造——半群・群・環・体・加群・ベクトル空間・リー群・スキーム・圏からなる領域。",
      summary: "From symmetry transformations, matrices, and algebraic equations to groups, Galois extensions, Lie algebras, schemes, and adjoint functors.",
      summary_ja: "対称変換や行列、代数方程式から、群・環・体、ガロア群、リー代数、スキーム、圏と随伴関手までを扱う領域。"
    },
    {
      id: "space",
      order: 3,
      title: "Shape & Space",
      title_ja: "図形と空間",
      subtitle: "Euclidean Space, Topological Spaces, Manifolds & Bundles",
      subtitle_ja: "ユークリッド空間・位相空間・多様体・束",
      symbol: "△ ∂M",
      color: "#10b981",
      definition: "Sets equipped with metric, topological, differentiable, Riemannian, symplectic, or algebraic incidences—measuring distance, continuity, homology, homotopy, fiber bundles, and curvature.",
      definition_ja: "距離・開集合系（位相）・微分可能座標・リーマン計量・シンプレクティック形式などを備えた空間と、ホモロジー・基本群・ファイバー束・曲率テンソルなどの空間不変量を扱う領域。",
      summary: "From triangles, circles, and polyhedra to topological spaces, fundamental groups, smooth manifolds, fiber bundles, and Riemannian curvature.",
      summary_ja: "直線・円・三角形や正多面体から、位相空間、結び目と基本群、滑らかな多様体、ファイバー束、リーマン曲率テンソルまでを扱う領域。"
    },
    {
      id: "functions",
      order: 4,
      title: "Functions & Operators",
      title_ja: "関数と作用素",
      subtitle: "Mappings, Sinusoids, Holomorphic Functions & Hilbert Spaces",
      subtitle_ja: "写像・三角関数・正則関数・関数空間と作用素",
      symbol: "f(z) ζ",
      color: "#38bdf8",
      definition: "Deterministic correspondences f : X → Y, periodic and holomorphic functions, integral transforms, infinite-dimensional Banach/Hilbert function spaces, distributions, and linear/nonlinear operators.",
      definition_ja: "定義域から終域への写像 f : X → Y を起点に、周期関数・三角関数、複素正則関数・モジュラー形式、フーリエ変換、超関数、ヒルベルト／バナッハ空間と線形作用素を扱う領域。",
      summary: "From input-output functions and sinusoidal waves to holomorphic functions, Fourier transforms, Riemann's zeta function, modular forms, and C*-algebras.",
      summary_ja: "入力を出力へ写す関数や三角関数から、複素正則関数、フーリエ変換、ゼータ関数、モジュラー形式、ヒルベルト空間と作用素環までを扱う領域。"
    },
    {
      id: "change",
      order: 5,
      title: "Limits & Change",
      title_ja: "極限と変化",
      subtitle: "Sequences, Measures, Derivatives, Integrals, PDEs & Flows",
      subtitle_ja: "極限・測度・微積分・微分方程式・力学系",
      symbol: "∫ ∂t",
      color: "#f97316",
      definition: "Infinitesimal limits, σ-additive measures, derivatives, Riemann/Lebesgue integrals, variational functionals, ordinary and partial differential equations, and continuous/discrete dynamical flows.",
      definition_ja: "無限数列と極限、σ-加法的測度、導関数とリーマン／ルベーグ積分、変分汎関数、常微分・偏微分方程式、および時間発展する力学系とエルゴード変換からなる領域。",
      summary: "From limits, instantaneous slopes, and areas to Lebesgue measures, differential equations, Sobolev spaces, chaotic attractors, and Ricci flow.",
      summary_ja: "数列の極限や接線の傾き・面積から、ルベーグ測度と積分、偏微分方程式、ソボレフ空間、カオス・アトラクタ、リッチフローまでを扱う領域。"
    },
    {
      id: "chance",
      order: 6,
      title: "Probability & Information",
      title_ja: "確率と情報",
      subtitle: "Probability Spaces, Stochastic Processes, Entropy & Equilibria",
      subtitle_ja: "確率空間・確率過程・情報エントロピー・均衡",
      symbol: "ℙ H",
      color: "#2dd4bf",
      definition: "Normalized measure spaces (Ω, ℱ, ℙ) with ℙ(Ω) = 1, random variables, martingales, Brownian/Itô stochastic processes, statistical estimators, Shannon entropy, and strategic game equilibria.",
      definition_ja: "全測度 1 の確率空間 (Ω, ℱ, ℙ) 上の確率変数・確率分布、マルチンゲールとブラウン運動・伊藤積分、統計的推定量、シャノン・エントロピー、および戦略形ゲームの均衡からなる領域。",
      summary: "From sample spaces and conditional probability to Gaussian distributions, Brownian motion, Itô stochastic integrals, Shannon entropy, and Nash equilibria.",
      summary_ja: "標本空間や条件付き確率から、正規分布、ブラウン運動と伊藤確率積分、シャノン・エントロピー、最尤推定量、ナッシュ均衡までを扱う領域。"
    },
    {
      id: "computation",
      order: 7,
      title: "Computation & Discrete Structures",
      title_ja: "計算と離散構造",
      subtitle: "Graphs, Combinatorial Structures, Algorithms, Complexity & Convexity",
      subtitle_ja: "グラフ・組合せ構造・計算モデル・計算量・凸最適化",
      symbol: "λ P/NP",
      color: "#818cf8",
      definition: "Finite and countable combinatorial structures (graphs, hypergraphs, matroids, codes), formal models of computation (Boolean circuits, Turing machines, quantum circuits), complexity classes, and convex optimization.",
      definition_ja: "グラフ・ハイパーグラフ・マトロイド・誤り訂正符号などの離散構造、ブール回路・チューリングマシン・量子回路などの計算モデルと計算量クラス、および凸集合上の数理最適化からなる領域。",
      summary: "From graphs, permutations, and algorithms to matroids, error-correcting codes, Turing machines, NP-completeness, zero-knowledge proofs, quantum circuits, and convex optimization.",
      summary_ja: "グラフや順列、アルゴリズムから、マトロイド、誤り訂正符号、チューリングマシン、計算量クラスP・NP、ゼロ知識証明、量子回路、凸最適化問題までを扱う領域。"
    }
  ],

  axioms: [
    {
      id: "ax_parallel",
      title: "Parallel Postulate (Euclid V)",
      title_ja: "平行線公準（ユークリッド第5公準）",
      anchor_concept: "logic_parallel",
      summary: "Assuming a unique parallel line yields flat Euclidean geometry with 180° triangles; modifying it leads to spherical and hyperbolic spaces, Riemannian curvature, and 3-manifold geometrization.",
      summary_ja: "直線外の1点を通る平行線がただ1本であると仮定すれば三角形の内角の和が180°のユークリッド空間となり、これを変更することで球面・双曲空間、リーマン多様体の曲率解析、閉3次元多様体の幾何化が導かれる。",
      affected_concepts: ["logic_parallel", "spc_euclidean_space", "spc_euclidean_elem", "spc_non_euclidean", "spc_riemannian", "spc_curvature", "spc_ricci_curvature", "spc_3manifolds"],
      related_theorems: ["triangle_180", "pythagoras", "gauss_bonnet", "poincare"]
    },
    {
      id: "ax_choice",
      title: "Axiom of Choice (AC)",
      title_ja: "選択公理（Axiom of Choice）",
      anchor_concept: "logic_axiom_of_choice",
      summary: "Asserts the existence of a choice function for any family of nonempty sets—guaranteeing bases for arbitrary vector spaces, maximal ideals, and ultrafilters, while implying non-measurable sets and the Banach–Tarski decomposition.",
      summary_ja: "空でない集合の任意の族から各要素を同時に1つずつ選び出す選択関数の存在を主張する公理。一般のベクトル空間の基底や極大イデアル、超フィルターの存在を保証する一方、非可測集合やバナッハ＝タルスキーの球体分割を導く。",
      affected_concepts: ["logic_axiom_of_choice", "logic_well_order", "logic_ultrafilter", "str_basis", "str_maximal_ideal", "chg_lebesgue_measure", "str_free_groups", "logic_forcing"],
      related_theorems: ["banach_tarski", "cantor"]
    },
    {
      id: "ax_peano",
      title: "Peano Axioms & Induction Schema",
      title_ja: "ペアノ公理系と数学的帰納法図式",
      anchor_concept: "logic_peano",
      summary: "Axiomatizes natural-number arithmetic from 0, the successor function S(n), and induction; its expressive capacity for prime-power Gödel numbering enables formal self-reference and Gödel's incompleteness theorems.",
      summary_ja: "0 と後者関数 S(n) および帰納法図式から自然数の算術を公理化する体系。素因数分解を介したゲーデル数化によって体系自身の証明可能性述語が内部表現可能となり、不完全性定理が導かれる。",
      affected_concepts: ["logic_peano", "logic_math_induction", "num_natural", "num_factorization", "logic_formal", "logic_godel_num", "logic_provability_pred"],
      related_theorems: ["gauss_sum", "fundamental_arith", "godel_incompleteness", "halting_problem"]
    },
    {
      id: "ax_constructive",
      title: "Law of Excluded Middle (Classical vs. Intuitionistic)",
      title_ja: "排中律（古典演繹 vs 直観主義・依存型理論）",
      anchor_concept: "logic_constructive",
      summary: "Classical logic admits P ∨ ¬P and indirect existence proofs via contradiction; omitting excluded middle yields intuitionistic deduction, where constructive proofs correspond directly to typed programs via Curry–Howard.",
      summary_ja: "古典論理は任意の命題に対し P ∨ ¬P を認めて背理法による非構成的な存在証明を許す。排中律を仮定しない直観主義演繹では、存在証明が具体的な構成手順となり、カリー＝ハワード対応を通じて型付きプログラムと一致する。",
      affected_concepts: ["logic_contradiction", "logic_constructive", "logic_heyting_algebra", "logic_type_theory", "cmp_lambda_term", "cmp_formal_verify"],
      related_theorems: ["fundamental_arith", "curry_howard", "brouwer_fixed_point", "four_color"]
    },
    {
      id: "ax_completeness",
      title: "Dedekind–Cauchy Completeness of ℝ",
      title_ja: "実数の連続性公理（デデキント・コーシー完備性）",
      anchor_concept: "num_reals",
      summary: "Ensures that every nonempty bounded-above subset of ℝ has a least upper bound, sealing irrational gaps so Cauchy sequences converge, continuous functions attain extrema, and differential and integral calculus hold rigorously.",
      summary_ja: "上に有界な実数の空でない部分集合が常に上限を持つことを要請し、有理数の間の無理数の隙間を埋める公理。コーシー列の収束、連続関数の中間値・最大値の存在、微分積分学およびヒルベルト空間論の基盤をなす。",
      affected_concepts: ["num_reals", "num_irrationals", "logic_continuum_card", "chg_limits", "chg_real_compactness", "chg_continuous_fn", "chg_derivative", "fn_hilbert"],
      related_theorems: ["ftc", "cantor", "euler_identity", "riemann_mapping"]
    },
    {
      id: "ax_kolmogorov",
      title: "Kolmogorov's Probability Space Axioms",
      title_ja: "コルモゴロフの確率空間公理",
      anchor_concept: "chn_kolmogorov",
      summary: "Formulates probability as a countably additive measure ℙ(Ω) = 1 on a σ-algebra, providing the measure-theoretic foundation for conditional expectation, martingales, Brownian motion, Itô stochastic differential equations, and Shannon entropy.",
      summary_ja: "確率を σ-加法族上の全測度 1 の測度空間 (Ω, ℱ, ℙ) として定式化する公理系。条件付き期待値、マルチンゲール、ブラウン運動、伊藤確率微分方程式、および情報理論の厳密な基盤を与える。",
      affected_concepts: ["chn_sample_space", "chn_kolmogorov", "chg_measure", "chn_random_variable", "chn_martingale_doob", "chn_brownian", "chn_ito", "chn_sde", "chn_entropy"],
      related_theorems: ["law_large_numbers", "gaussian_clt", "ito_feynman_kac", "shannon_coding"]
    },
    {
      id: "ax_church_turing",
      title: "Church–Turing Computability Thesis",
      title_ja: "チャーチ＝チューリングの計算可能性テーゼ",
      anchor_concept: "cmp_turing",
      summary: "Identifies intuitive effective calculability with functions computable by Turing machines (or λ-calculus), establishing formal boundaries between decidable sets, the halting set, Kolmogorov complexity, P, NP, and BQP.",
      summary_ja: "有限の手順で実行可能な計算がチューリングマシン計算可能関数（およびラムダ計算）と一致するというテーゼ。決定可能集合と停止集合の境界、コルモゴロフ複雑性、計算量クラス P・NP・BQP の基準を与える。",
      affected_concepts: ["cmp_algorithms", "cmp_turing", "cmp_computable_fn", "cmp_decidable_set", "cmp_halting", "cmp_kolmogorov", "cmp_complexity", "cmp_quantum"],
      related_theorems: ["halting_problem", "cook_levin_pcp", "p_vs_np", "curry_howard"]
    },
    {
      id: "ax_univalence",
      title: "Voevodsky's Univalence Axiom",
      title_ja: "ヴォエヴォツキーの一価性公理（Univalence）",
      anchor_concept: "logic_hott",
      summary: "Postulates that the canonical map from the identity type (A =_𝒰 B) to the type of equivalences (A ≃ B) is itself an equivalence, identifying equivalent structures and linking type foundations directly to homotopy theory and ∞-categories.",
      summary_ja: "同一性型（A =_𝒰 B）から型の同値（A ≃ B）への標準写像がそれ自身同値であると定める公理。同型な構造を同一視する数学的推論を型理論の内部で正当化し、基礎論をホモトピー論および ∞-圏と結びつける。",
      affected_concepts: ["logic_type_theory", "logic_identity_type", "logic_hott", "spc_homotopy_rel", "spc_homotopy", "str_infty_cat", "cmp_formal_verify"],
      related_theorems: ["curry_howard", "yoneda_lemma"]
    }
  ]
};
