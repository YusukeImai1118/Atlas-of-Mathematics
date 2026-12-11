window.MATH_ATLAS_SHARD_17 = [
    {
        "id":  "thm_1341",
        "number":  1341,
        "ref_nums":  [
                         1341
                     ],
        "sec_num":  7,
        "section_ja":  "複素解析・フーリエ解析・調和解析",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Partial fraction decomposition theorem",
        "title_ja":  "有理関数の部分分数分解定理",
        "formula":  "\\frac{P(z)}{Q(z)} = E(z) + \\sum_{j=1}^{m} \\sum_{k=1}^{\\nu_j} \\frac{c_{j,k}}{(z - \\alpha_j)^k}",
        "aha":  "Every complex rational function splits uniquely into a polynomial plus elementary polar building blocks centered at each root of its denominator, reducing rational integration and Laplace inversion to elementary terms.",
        "aha_ja":  "任意の複素有理関数は多項式と分母の零点ごとの極の主要部の和へ一意に分解され、有理関数の不定積分やラプラス逆変換を初等関数の計算へと帰着させる。",
        "connections":  [
                            {
                                "concept_id":  "fn_rational_fn",
                                "role":  "Unique polar decomposition of rational maps",
                                "role_ja":  "極の主要部へ一意分解される有理関数"
                            },
                            {
                                "concept_id":  "fn_poly",
                                "role":  "Polynomial quotient and factored denominator",
                                "role_ja":  "商の多項式部分と分母多項式の因数分解"
                            },
                            {
                                "concept_id":  "num_complex",
                                "role":  "Linear root splitting over complex numbers",
                                "role_ja":  "複素数体上での一次因子への完全分解"
                            },
                            {
                                "concept_id":  "fn_residue",
                                "role":  "Simple-pole coefficients given by residues",
                                "role_ja":  "1位の極の係数を与える留数"
                            }
                        ]
    },
    {
        "id":  "thm_1342",
        "number":  1342,
        "ref_nums":  [
                         1342
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Runge\u0027s rational approximation theorem",
        "title_ja":  "Rungeの有理近似定理",
        "formula":  "K \\subset \\mathbb{C}\\text{ compact},\\; f \\in \\mathcal{O}(K) \\implies \\inf_{R \\in \\mathcal{R}_A} \\sup_{z \\in K} |f(z) - R(z)| = 0",
        "aha":  "Any function holomorphic on a neighborhood of a compact set K ⊂ ℂ can be approximated uniformly on K by rational functions whose poles lie solely in a prescribed set containing one point from each bounded connected component of ℂ \\ K, and by polynomials whenever ℂ \\ K is connected.",
        "aha_ja":  "コンパクト集合 K の近傍で正則な関数は、補集合 ℂ \\ K の各連結成分（穴）に1点ずつ極の候補を指定した有理関数で一様近似でき、補集合が連結であれば多項式のみで一様近似できる。",
        "connections":  [
                            {
                                "concept_id":  "fn_rational_fn",
                                "role":  "Approximants with prescribed pole locations",
                                "role_ja":  "指定された穴の中にのみ極をもつ近似有理関数"
                            },
                            {
                                "concept_id":  "fn_complex",
                                "role":  "Holomorphic target on neighborhood of K",
                                "role_ja":  "コンパクト集合の近傍で定義された正則関数"
                            },
                            {
                                "concept_id":  "spc_compact_hausdorff",
                                "role":  "Topology of holes in compact complement",
                                "role_ja":  "補集合の穴の位相を決めるコンパクト集合"
                            },
                            {
                                "concept_id":  "chg_uniform_conv",
                                "role":  "Uniform convergence across compact domain",
                                "role_ja":  "コンパクト集合上での一様収束"
                            }
                        ]
    },
    {
        "id":  "thm_1343",
        "number":  1343,
        "ref_nums":  [
                         1343
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Montessus de Ballore Padé convergence theorem",
        "title_ja":  "Montessus de Balloreのパデ近似収束定理",
        "formula":  "f(z) - \\frac{P_L(z)}{Q_M(z)} = O\\big(z^{L+M+1}\\big) \\implies [L/M]_f(z) \\xrightarrow{L\\to\\infty} f(z) \\text{ on } D_R \\setminus \\{\\text{poles}\\}",
        "aha":  "Whereas a Taylor series diverges beyond the nearest singularity, [L/M] Padé rational approximants matched to power-series coefficients place their M denominator zeros at the true poles inside a disk of meromorphicity and converge uniformly on compact subsets away from those poles.",
        "aha_ja":  "テイラー級数は最も近い極で収束が阻まれるが、べき級数係数を一致させた [L/M] 型パデ有理近似では分母の零点が円板内の M 個の極を捕捉し、極を除くコンパクト集合上で有理型関数へ一様収束する。",
        "connections":  [
                            {
                                "concept_id":  "fn_rational_fn",
                                "role":  "Padé rational approximant matching series",
                                "role_ja":  "べき級数を高次まで一致させるパデ有理関数"
                            },
                            {
                                "concept_id":  "fn_meromorphic",
                                "role":  "Meromorphic target with M poles in disk",
                                "role_ja":  "円板内にM個の極をもつ有理型関数"
                            },
                            {
                                "concept_id":  "chg_power_series",
                                "role":  "Local Taylor coefficients driving Padé table",
                                "role_ja":  "パデ近似を決定する局所べき級数展開"
                            },
                            {
                                "concept_id":  "chg_uniform_conv",
                                "role":  "Uniform convergence away from M poles",
                                "role_ja":  "極を除いたコンパクト集合上の一様収束"
                            }
                        ]
    },
    {
        "id":  "thm_1344",
        "number":  1344,
        "ref_nums":  [
                         1344
                     ],
        "sec_num":  9,
        "section_ja":  "常微分方程式・偏微分方程式・力学系",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Euler–Bernoulli catenary variational theorem",
        "title_ja":  "懸垂線（カテナリー）の変分定理",
        "formula":  "\\delta \\int_{x_1}^{x_2} y\\sqrt{1+(y\u0027)^2}\\,dx = 0 \\;\\;(\\text{fixed length}) \\implies y(x) = a\\cosh\\!\\left(\\frac{x-x_0}{a}\\right) + c",
        "aha":  "Minimizing the gravitational potential energy of a uniform hanging chain of fixed arc length yields not a parabola, as Galileo conjectured, but a hyperbolic cosine catenary; inverted, the same curve forms an arch supporting its own weight under pure compression with zero bending moment.",
        "aha_ja":  "両端から吊るされた一定長の一様な鎖が重力位置エネルギーを最小化する平衡曲線は放物線ではなく双曲線余弦（カテナリー）であり、上下を反転させると曲げモーメントを生じない純圧縮アーチとなる。",
        "connections":  [
                            {
                                "concept_id":  "fn_hyperbolic",
                                "role":  "Equilibrium profile given by cosh(x/a)",
                                "role_ja":  "平衡曲線を与える双曲線余弦関数 cosh"
                            },
                            {
                                "concept_id":  "chg_variations",
                                "role":  "Minimizes gravitational energy at fixed length",
                                "role_ja":  "弧長一定の下での重力位置エネルギー変分汎関数"
                            },
                            {
                                "concept_id":  "chg_euler_lagrange_op",
                                "role":  "Beltrami identity solves autonomous ODE",
                                "role_ja":  "ベルトラミ恒等式に帰着するオイラー＝ラグランジュ方程式"
                            }
                        ]
    },
    {
        "id":  "thm_1345",
        "number":  1345,
        "ref_nums":  [
                         1345
                     ],
        "sec_num":  7,
        "section_ja":  "複素解析・フーリエ解析・調和解析",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Hyperbolic sector-area parametrization theorem",
        "title_ja":  "双曲線関数の双曲扇形面積定理",
        "formula":  "x^2 - y^2 = 1,\\quad \\mathrm{Area}(OAP) = \\frac{t}{2} \\iff (x, y) = (\\cosh t,\\, \\sinh t)",
        "aha":  "Just as (cos θ, sin θ) sweeps a circular sector of area θ/2 on the unit circle x² + y² = 1, the point (cosh t, sinh t) sweeps a hyperbolic sector of area t/2 on the right branch of the unit hyperbola x² − y² = 1.",
        "aha_ja":  "単位円 x² + y² = 1 上で (cos θ, sin θ) が面積 θ/2 の円扇形を定めるのと同様に、単位双曲線 x² − y² = 1 上では (cosh t, sinh t) が面積 t/2 の双曲扇形を定める。",
        "connections":  [
                            {
                                "concept_id":  "fn_hyperbolic",
                                "role":  "Natural area parametrization (cosh t, sinh t)",
                                "role_ja":  "双曲角 t による双曲線関数パラメータ表示"
                            },
                            {
                                "concept_id":  "spc_conics",
                                "role":  "Right branch of unit rectangular hyperbola",
                                "role_ja":  "単位直角双曲線 x² − y² = 1"
                            },
                            {
                                "concept_id":  "chg_integral",
                                "role":  "Sector area integral yielding inverse sinh",
                                "role_ja":  "双曲扇形の面積を与える定積分"
                            }
                        ]
    },
    {
        "id":  "thm_1346",
        "number":  1346,
        "ref_nums":  [
                         1346
                     ],
        "sec_num":  6,
        "section_ja":  "実解析・測度論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Cauchy\u0027s logarithmic functional equation theorem",
        "title_ja":  "対数関数のCauchy関数方程式による特徴づけ定理",
        "formula":  "f:(0,\\infty)\\to\\mathbb{R}\\text{ continuous (or monotone)},\\; f(xy) = f(x) + f(y) \\iff f(x) = c\\ln x",
        "aha":  "Any continuous or monotone function on (0, ∞) that converts multiplication into addition must be a constant multiple of the natural logarithm, characterizing logarithms as the continuous group homomorphisms from ((0, ∞), ×) to (ℝ, +).",
        "aha_ja":  "正の実数の積を和へ移す連続（または単調）な関数は自然対数の定数倍に限られ、対数関数が乗法群 ((0, ∞), ×) から加法群 (ℝ, +) への連続な群準同型として特徴づけられることを示す。",
        "connections":  [
                            {
                                "concept_id":  "fn_logarithm",
                                "role":  "Unique continuous multiplication-to-addition map",
                                "role_ja":  "積を和に変える唯一の連続解としての対数関数"
                            },
                            {
                                "concept_id":  "fn_mappings",
                                "role":  "Solution to Cauchy\u0027s functional equation",
                                "role_ja":  "コーシーの乗法的関数方程式を満たす写像"
                            },
                            {
                                "concept_id":  "chg_continuous_fn",
                                "role":  "Continuity rules out pathological Hamel bases",
                                "role_ja":  "ハメル基底の病的解を排除する連続性条件"
                            },
                            {
                                "concept_id":  "str_groups",
                                "role":  "Continuous isomorphism ((0,∞),×) → (ℝ,+)",
                                "role_ja":  "正実数の乗法群と実数加法群の準同型"
                            }
                        ]
    },
    {
        "id":  "thm_1347",
        "number":  1347,
        "ref_nums":  [
                         1347
                     ],
        "sec_num":  6,
        "section_ja":  "実解析・測度論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Canonical epi-mono factorization of functions",
        "title_ja":  "写像の全射・全単射・単射への標準分解定理",
        "formula":  "f : X \\to Y \\implies f = i \\circ \\bar{f} \\circ \\pi,\\quad X \\twoheadrightarrow X/{\\sim_f} \\xrightarrow{\\sim} \\operatorname{Im}(f) \\hookrightarrow Y",
        "aha":  "Every function between sets decomposes canonically into three steps: a surjective projection onto the quotient by fiber equivalence x ~ x\u0027 (f(x) = f(x\u0027)), a bijection onto the image, and an injective inclusion into the codomain, providing the set-theoretic prototype of the algebraic isomorphism theorems.",
        "aha_ja":  "任意の集合間の写像は、等位集合（ファイバー）へ移す全射商写像、像との全単射、終域への単射包含写像の3段階へ標準的に分解され、群や環の準同型定理の集合論的原型を与える。",
        "connections":  [
                            {
                                "concept_id":  "fn_mappings",
                                "role":  "Arbitrary set map factored canonically",
                                "role_ja":  "3段階に標準分解される任意の関数"
                            },
                            {
                                "concept_id":  "fn_surjective",
                                "role":  "Canonical quotient projection onto fibers",
                                "role_ja":  "等位集合（ファイバー）へ射影する標準全射"
                            },
                            {
                                "concept_id":  "fn_injective",
                                "role":  "Inclusion of image subset into codomain",
                                "role_ja":  "像集合を終域へと埋め込む包含単射"
                            },
                            {
                                "concept_id":  "logic_quotient_set",
                                "role":  "Domain modulo kernel equivalence relation",
                                "role_ja":  "関数の核同値関係による定義域の商集合"
                            }
                        ]
    },
    {
        "id":  "thm_1348",
        "number":  1348,
        "ref_nums":  [
                         1348
                     ],
        "sec_num":  6,
        "section_ja":  "実解析・測度論",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Right-inverse section characterization of surjective maps",
        "title_ja":  "全射の右逆写像（切断）存在と選択公理の同値定理",
        "formula":  "\\big(\\forall f : X \\twoheadrightarrow Y,\\; \\exists s : Y \\to X \\text{ with } f \\circ s = \\mathrm{id}_Y\\big) \\iff \\mathrm{AC}",
        "aha":  "In ZF set theory, the statement that every surjective map admits a right-inverse section selecting one preimage from each fiber is logically equivalent to the Axiom of Choice.",
        "aha_ja":  "すべての全射が右逆写像（各ファイバーから逆像を1つずつ選ぶ切断）をもつという命題は、ZF集合論において選択公理と論理的に同値である。",
        "connections":  [
                            {
                                "concept_id":  "fn_surjective",
                                "role":  "Surjection admitting a right-inverse section",
                                "role_ja":  "すべてのファイバーが非空となる全射"
                            },
                            {
                                "concept_id":  "fn_mappings",
                                "role":  "Right-inverse section s satisfying f ∘ s = id",
                                "role_ja":  "合成が恒等写像となる右逆関数（切断）"
                            },
                            {
                                "concept_id":  "logic_axiom_of_choice",
                                "role":  "Equivalent categorical formulation of Choice",
                                "role_ja":  "全射の分裂性と同値になる選択公理"
                            }
                        ]
    },
    {
        "id":  "thm_1349",
        "number":  1349,
        "ref_nums":  [
                         1349
                     ],
        "sec_num":  7,
        "section_ja":  "複素解析・フーリエ解析・調和解析",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Bohr–Mollerup theorem",
        "title_ja":  "Bohr–Mollerupのガンマ関数一意性定理",
        "formula":  "f:(0,\\infty)\\to(0,\\infty),\\; f(1)=1,\\; f(x+1)=xf(x),\\; \\ln f\\text{ convex} \\iff f(x)=\\Gamma(x)",
        "aha":  "Although infinitely many smooth functions on (0, ∞) interpolate the factorials n! via f(x + 1) = x f(x) and f(1) = 1, requiring ln f(x) to be convex uniquely determines Euler\u0027s Gamma function.",
        "aha_ja":  "漸化式 f(x+1) = x f(x) と f(1) = 1 により階乗 n! を補間する滑らかな正値関数は無数に存在するが、対数 ln f(x) が凸関数である（対数凸性）という条件を課すとオイラーのガンマ関数に一意に定まる。",
        "connections":  [
                            {
                                "concept_id":  "fn_gamma",
                                "role":  "Unique log-convex interpolation of factorials",
                                "role_ja":  "階乗を補間する唯一の対数凸解としてのガンマ関数"
                            },
                            {
                                "concept_id":  "fn_logarithm",
                                "role":  "Logarithmic composition testing log-convexity",
                                "role_ja":  "対数凸性を定義する対数関数との合成"
                            },
                            {
                                "concept_id":  "cmp_convex_fn",
                                "role":  "Convexity of ln f pins down values uniquely",
                                "role_ja":  "補間の自由度を完全に消去する凸関数性"
                            }
                        ]
    },
    {
        "id":  "thm_1350",
        "number":  1350,
        "ref_nums":  [
                         1350
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "M. Riesz conjugate-function and Hilbert transform Lp theorem",
        "title_ja":  "M. Rieszの共役調和関数・ヒルベルト変換Lp有界性定理",
        "formula":  "\\|\\mathcal{H}f\\|_{L^p} \\le C_p \\|f\\|_{L^p} \\quad (1 \u003c p \u003c \\infty),\\qquad \\mathcal{H}f(x) = \\mathrm{p.v.}\\frac{1}{\\pi}\\int \\frac{f(t)}{x-t}\\,dt",
        "aha":  "Although passing from a boundary function to its harmonic conjugate via the Hilbert transform is unbounded at the endpoints p = 1 and p = ∞, M. Riesz proved that it is a bounded linear operator on Lp for every 1 \u003c p \u003c ∞, ensuring Lp norm convergence of Fourier partial sums.",
        "aha_ja":  "関数をその共役調和関数へ移すヒルベルト変換は端点 p = 1 および p = ∞ では有界とならないが、1 \u003c p \u003c ∞ のすべての Lp 空間上では有界作用素となり、フーリエ級数部分和の Lp ノルム収束を保証する。",
        "connections":  [
                            {
                                "concept_id":  "fn_hilbert_transform",
                                "role":  "Principal-value singular integral operator H",
                                "role_ja":  "コーシー主値で定義されるヒルベルト変換"
                            },
                            {
                                "concept_id":  "fn_harmonic_poisson",
                                "role":  "Boundary operator mapping u to conjugate ũ",
                                "role_ja":  "調和関数を共役調和関数へ移す境界作用素"
                            },
                            {
                                "concept_id":  "fn_lp_spaces",
                                "role":  "Boundedness across reflexive range 1 \u003c p \u003c ∞",
                                "role_ja":  "1 \u003c p \u003c ∞ における Lp ノルム有界性"
                            },
                            {
                                "concept_id":  "fn_periodic",
                                "role":  "Implies Lp convergence of periodic Fourier sums",
                                "role_ja":  "周期関数のフーリエ級数部分和の Lp 収束"
                            }
                        ]
    },
    {
        "id":  "thm_1351",
        "number":  1351,
        "ref_nums":  [
                         1351
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Kolmogorov\u0027s weak-type (1,1) inequality for the Hilbert transform",
        "title_ja":  "ヒルベルト変換に対するKolmogorovの弱(1,1)型不等式",
        "formula":  "\\big|\\{x \\in \\mathbb{R} : |\\mathcal{H}f(x)| \u003e \\lambda\\}\\big| \\le \\frac{C}{\\lambda}\\|f\\|_{L^1(\\mathbb{R})} \\quad (\\forall \\lambda \u003e 0)",
        "aha":  "Although the Hilbert transform of an L¹ function behaves like 1/x at infinity and need not belong to L¹, the Lebesgue measure of the set where |Hf(x)| \u003e λ decays at least as fast as C‖f‖_{L¹}/λ, providing the prototype endpoint estimate of Calderón–Zygmund singular integral theory.",
        "aha_ja":  "L¹ 関数のヒルベルト変換は無限遠で 1/x 型の減衰を示すため一般には L¹ に属さないが、絶対値が閾値 λ を超える集合のルベーグ測度は C‖f‖₁/λ 以下に抑えられ、特異積分論における弱 (1,1) 評価の原型を与える。",
        "connections":  [
                            {
                                "concept_id":  "fn_hilbert_transform",
                                "role":  "Endpoint L¹ → L^{1,∞} singular integral bound",
                                "role_ja":  "端点 p=1 で弱有界となるヒルベルト変換"
                            },
                            {
                                "concept_id":  "fn_singular_integrals",
                                "role":  "Prototype of Calderón–Zygmund weak-(1,1) theory",
                                "role_ja":  "カルデロン＝ジグムント特異積分作用素の原型"
                            },
                            {
                                "concept_id":  "chg_lebesgue_measure",
                                "role":  "1/λ decay of superlevel-set Lebesgue measure",
                                "role_ja":  "優水準集合のルベーグ測度の 1/λ 減衰"
                            }
                        ]
    },
    {
        "id":  "thm_1352",
        "number":  1352,
        "ref_nums":  [
                         1352
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Privalov\u0027s theorem on Hölder continuity of harmonic conjugates",
        "title_ja":  "共役調和関数のHölder連続性に関するPrivalovの定理",
        "formula":  "u \\in C^{0,\\alpha}(\\mathbb{T}),\\; 0 \u003c \\alpha \u003c 1 \\implies \\tilde{u} = \\mathcal{H}u \\in C^{0,\\alpha}(\\mathbb{T}),\\quad \\|\\tilde{u}\\|_{C^{0,\\alpha}} \\le C_\\alpha \\|u\\|_{C^{0,\\alpha}}",
        "aha":  "A continuous periodic function can have a discontinuous harmonic conjugate, and a Lipschitz (α = 1) function can acquire logarithmic singularities, yet for every fractional Hölder exponent 0 \u003c α \u003c 1 harmonic conjugation maps C^{0,α}(𝕋) boundedly into itself.",
        "aha_ja":  "連続関数やリプシッツ関数（α = 1）の共役調和関数はそれぞれ連続性やリプシッツ性を失いうるが、0 \u003c α \u003c 1 のヘルダー連続関数空間 C^{0,α}(𝕋) はヒルベルト変換のもとで有界に保たれる。",
        "connections":  [
                            {
                                "concept_id":  "fn_harmonic_poisson",
                                "role":  "Harmonic conjugate preserves fractional Hölder",
                                "role_ja":  "ヘルダー指数 0\u003cα\u003c1 を保つ共役調和関数"
                            },
                            {
                                "concept_id":  "fn_hilbert_transform",
                                "role":  "Boundedness of circular Hilbert transform",
                                "role_ja":  "単位円周上のヒルベルト変換の有界性"
                            },
                            {
                                "concept_id":  "chg_holder_fn",
                                "role":  "Invariant fractional smoothness space C^{0,α}",
                                "role_ja":  "特異積分で不変となるヘルダー連続関数空間"
                            },
                            {
                                "concept_id":  "fn_periodic",
                                "role":  "2π-periodic boundary values on unit circle",
                                "role_ja":  "単位円周上の2π周期境界関数"
                            }
                        ]
    },
    {
        "id":  "thm_1353",
        "number":  1353,
        "ref_nums":  [
                         1353
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Bedrosian\u0027s product theorem for the Hilbert transform",
        "title_ja":  "ヒルベルト変換のBedrosian積定理",
        "formula":  "\\operatorname{supp}\\hat{f} \\subset [-\\Omega, \\Omega],\\; \\operatorname{supp}\\hat{g} \\subset \\mathbb{R}\\setminus(-\\Omega, \\Omega) \\implies \\mathcal{H}(f g) = f\\,\\mathcal{H}g",
        "aha":  "Although the nonlocal Hilbert transform does not commute with multiplication in general, when a low-frequency bandlimited envelope f modulates a high-frequency signal g with disjoint spectral support outside (−Ω, Ω), the low-pass factor pulls directly out: H(fg) = f · Hg.",
        "aha_ja":  "非局所作用素であるヒルベルト変換は一般には積を保たないが、帯域 [−Ω, Ω] に制限された低周波関数 f とその外部にスペクトル台をもつ高周波関数 g の積に対しては H(fg) = f・Hg が成り立つ。",
        "connections":  [
                            {
                                "concept_id":  "fn_hilbert_transform",
                                "role":  "Low-pass factor pulls outside Hilbert transform",
                                "role_ja":  "低周波因子をそのまま外へ出すヒルベルト変換"
                            },
                            {
                                "concept_id":  "fn_bandlimited",
                                "role":  "Low-frequency bandlimited modulating envelope",
                                "role_ja":  "帯域 [-Ω, Ω] に制限された低周波包絡関数"
                            },
                            {
                                "concept_id":  "fn_fourier",
                                "role":  "Disjoint spectral supports in frequency domain",
                                "role_ja":  "フーリエ変換の台（周波数帯域）の分離条件"
                            }
                        ]
    },
    {
        "id":  "thm_1354",
        "number":  1354,
        "ref_nums":  [
                         1354
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Titchmarsh\u0027s causal analytic-signal theorem",
        "title_ja":  "Titchmarshの因果律・解析信号定理（Kramers–Kronig関係の数学的基礎）",
        "formula":  "F \\in L^2(\\mathbb{R},\\mathbb{C}),\\quad \\operatorname{supp}\\hat{F} \\subset [0,\\infty) \\iff F \\in H^2(\\mathbb{C}_+) \\iff \\operatorname{Im}F = \\mathcal{H}(\\operatorname{Re}F)",
        "aha":  "For a complex L² signal, having a one-sided Fourier spectrum supported on [0, ∞) is equivalent to extending holomorphically to the upper-half-plane Hardy space H²(ℂ₊), and equivalent to its real and imaginary parts forming a Hilbert-transform pair—providing the mathematical foundation for analytic signals and Kramers–Kronig dispersion relations.",
        "aha_ja":  "複素 L² 信号のフーリエ変換の台が非負周波数 [0, ∞) に含まれることは、上半平面のハーディ空間 H²(ℂ₊) の境界値であること、および実部と虚部がヒルベルト変換で結ばれることと同値であり、解析信号やクラマース＝クローニッヒ分散関係の基礎を与える。",
        "connections":  [
                            {
                                "concept_id":  "fn_hardy_space",
                                "role":  "Boundary values of upper-half-plane H²(C_+)",
                                "role_ja":  "上半平面ハーディ空間 H²(ℂ₊) の境界値"
                            },
                            {
                                "concept_id":  "fn_hilbert_transform",
                                "role":  "Locks real and imaginary parts via Im F = H(Re F)",
                                "role_ja":  "実部と虚部を拘束するヒルベルト変換（分散関係）"
                            },
                            {
                                "concept_id":  "fn_complex_fn",
                                "role":  "Complex-valued causal analytic signal F(t)",
                                "role_ja":  "実信号から構成される複素数値の解析信号"
                            },
                            {
                                "concept_id":  "fn_fourier",
                                "role":  "Vanishing of negative-frequency spectrum",
                                "role_ja":  "負の周波数スペクトルが恒等的に消えるフーリエ条件"
                            }
                        ]
    },
    {
        "id":  "thm_1355",
        "number":  1355,
        "ref_nums":  [
                         1355
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "F. and M. Riesz theorem on analytic measures",
        "title_ja":  "解析的測度に関するF. \u0026 M. Rieszの定理",
        "formula":  "\\mu \\in M(\\mathbb{T}),\\quad \\hat{\\mu}(n) = \\int_{\\mathbb{T}} e^{-in\\theta}\\,d\\mu(\\theta) = 0 \\;\\;(\\forall n \u003c 0) \\implies \\mu \\ll d\\theta",
        "aha":  "Any finite complex Borel measure on the unit circle whose negative Fourier coefficients all vanish cannot contain a Dirac delta or singular continuous component; it is necessarily absolutely continuous with respect to Lebesgue measure with density in the Hardy space H¹.",
        "aha_ja":  "単位円周上の複素ボレル測度の負のフーリエ係数がすべて 0 であるならば、その測度は特異成分をもたずルベーグ測度に関して絶対連続となり、密度関数はハーディ空間 H¹ に属する。",
        "connections":  [
                            {
                                "concept_id":  "fn_hardy_space",
                                "role":  "Identifies analytic measures with H¹(D) densities",
                                "role_ja":  "解析的測度がハーディ空間 H¹ の境界関数と一致"
                            },
                            {
                                "concept_id":  "chg_abs_cont_measure",
                                "role":  "Forces absolute continuity μ ≪ dθ",
                                "role_ja":  "特異成分を排除しルベーグ絶対連続測度を強制"
                            },
                            {
                                "concept_id":  "fn_fourier_series",
                                "role":  "Vanishing of all negative Fourier modes",
                                "role_ja":  "負の番号のフーリエ＝スティルチェス係数の消滅"
                            },
                            {
                                "concept_id":  "chg_radon_measure",
                                "role":  "Finite complex Radon measure on unit circle",
                                "role_ja":  "単位円周上の複素ラドン測度"
                            }
                        ]
    },
    {
        "id":  "thm_1356",
        "number":  1356,
        "ref_nums":  [
                         1356
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Beurling\u0027s inner-outer factorization and shift-invariant subspace theorem",
        "title_ja":  "Beurlingの内関数・外関数分解とシフト不変部分空間定理",
        "formula":  "S\\mathcal{M} \\subset \\mathcal{M} \\subset H^2(\\mathbb{D}) \\;(\\mathcal{M}\\neq 0) \\iff \\mathcal{M} = \\Theta H^2(\\mathbb{D}) \\quad (|\\Theta(e^{i\\theta})|=1\\text{ a.e.})",
        "aha":  "Every nonzero closed subspace of the Hardy space H²(𝔻) that is invariant under multiplication by z has the form Θ H²(𝔻) for an essentially unique unimodular inner function Θ, reducing the invariant-subspace lattice of the unilateral shift operator to inner-outer function factorization.",
        "aha_ja":  "ハーディ空間 H²(𝔻) においてシフト作用素（z 倍）で不変な非零閉部分空間はすべて、境界上のほとんど至るところで絶対値 1 をとる内関数 Θ によって Θ H²(𝔻) と定数倍を除き一意に表される。",
        "connections":  [
                            {
                                "concept_id":  "fn_hardy_space",
                                "role":  "Inner-outer factorization f = Θ·F in H²(D)",
                                "role_ja":  "内関数と外関数の積に一意分解されるハーディ空間 H²"
                            },
                            {
                                "concept_id":  "fn_operators",
                                "role":  "Unilateral shift operator (Sf)(z) = zf(z)",
                                "role_ja":  "座標 z を掛ける片側シフト線形作用素"
                            },
                            {
                                "concept_id":  "fn_hilbert",
                                "role":  "Lattice of closed invariant Hilbert subspaces",
                                "role_ja":  "シフト不変なヒルベルト閉部分空間の完全分類"
                            },
                            {
                                "concept_id":  "fn_max_modulus_schwarz",
                                "role":  "Unimodular inner function |Θ| ≤ 1 on disk",
                                "role_ja":  "境界で絶対値1をもつ有界正則な内関数"
                            }
                        ]
    },
    {
        "id":  "thm_1357",
        "number":  1357,
        "ref_nums":  [
                         1357
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Fefferman–Stein H¹–BMO duality theorem",
        "title_ja":  "Fefferman–SteinのH¹–BMO双対定理",
        "formula":  "\\big(H^1(\\mathbb{R}^n)\\big)^* \\cong \\mathrm{BMO}(\\mathbb{R}^n),\\qquad \\|f\\|_{\\mathrm{BMO}} = \\sup_Q \\frac{1}{|Q|}\\int_Q |f(x)-f_Q|\\,dx",
        "aha":  "At the harmonic-analysis endpoints p = 1 and p = ∞ where singular integrals fail on L¹ and L^∞, replacing L¹ by the real Hardy space H¹(ℝⁿ) and L^∞ by the space BMO(ℝⁿ) of functions of bounded mean oscillation restores Banach-space duality via (H¹)* ≅ BMO.",
        "aha_ja":  "特異積分作用素の有界性が成り立たない端点 L¹ と L^∞ をそれぞれ実ハーディ空間 H¹(ℝⁿ) と有界平均振動空間 BMO(ℝⁿ) に置き換えることで、(H¹)* ≅ BMO というバナッハ空間の双対性が成り立つ。",
        "connections":  [
                            {
                                "concept_id":  "fn_hardy_space",
                                "role":  "Real Hardy space H¹ replacing L¹ at p = 1",
                                "role_ja":  "L¹ に代わる端点空間としての実ハーディ空間 H¹"
                            },
                            {
                                "concept_id":  "fn_dual_space",
                                "role":  "Isomorphic continuous dual (H¹)* ≅ BMO",
                                "role_ja":  "H¹ の連続双対空間と BMO 空間の線形同型"
                            },
                            {
                                "concept_id":  "fn_function_space",
                                "role":  "Bounded Mean Oscillation space BMO(R^n)",
                                "role_ja":  "平均振動が有界な関数空間 BMO"
                            },
                            {
                                "concept_id":  "fn_harmonic_poisson",
                                "role":  "Riesz/conjugate-harmonic characterization of H¹",
                                "role_ja":  "共役調和関数（リース変換）による H¹ と BMO の特徴づけ"
                            }
                        ]
    },
    {
        "id":  "thm_1358",
        "number":  1358,
        "ref_nums":  [
                         1358
                     ],
        "sec_num":  22,
        "section_ja":  "実解析・関数空間・測度",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "John–Nirenberg inequality for BMO functions",
        "title_ja":  "BMO関数に対するJohn–Nirenbergの指数減衰不等式",
        "formula":  "\\big|\\{x \\in Q : |f(x) - f_Q| \u003e \\lambda\\}\\big| \\le C_1 |Q| \\exp\\!\\left(-\\frac{C_2 \\lambda}{\\|f\\|_{\\mathrm{BMO}}}\\right)",
        "aha":  "Uniformly bounding only the L¹ mean oscillation |f − f_Q| over all cubes Q automatically entails exponential decay of the distribution of |f − f_Q| on every cube—a behavior exemplified by ln|x|, and implying equivalence of all Lp mean-oscillation norms for 1 ≤ p \u003c ∞.",
        "aha_ja":  "すべての立方体 Q 上で平均値からの L¹ 平均振動が一様有界（BMO）であれば、各立方体上で平均からの偏差が λ を超える集合の測度は指数関数的に減衰し、任意の 1 ≤ p \u003c ∞ に対する局所 Lp 可積分性が従う。",
        "connections":  [
                            {
                                "concept_id":  "fn_function_space",
                                "role":  "Self-improving exponential integrability of BMO",
                                "role_ja":  "L¹振動条件から指数可積分性が導かれるBMO関数空間"
                            },
                            {
                                "concept_id":  "chg_lebesgue_measure",
                                "role":  "Calderón–Zygmund stopping-cube measure decay",
                                "role_ja":  "立方体分割による優水準集合のルベーグ測度評価"
                            },
                            {
                                "concept_id":  "fn_lp_spaces",
                                "role":  "Equivalence of L¹ and Lp mean oscillations",
                                "role_ja":  "任意の 1≤p\u003c∞ における Lp 平均振動ノルムの同値性"
                            }
                        ]
    },
    {
        "id":  "thm_1359",
        "number":  1359,
        "ref_nums":  [
                         1359
                     ],
        "sec_num":  7,
        "section_ja":  "複素解析・フーリエ解析・調和解析",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  true,
        "title":  "Whittaker–Kotelnikov–Shannon sampling theorem",
        "title_ja":  "Whittaker–Kotelnikov–Shannonの標本化定理",
        "formula":  "\\operatorname{supp}\\hat{f} \\subset [-\\pi W,\\, \\pi W] \\implies f(t) = \\sum_{n=-\\infty}^{\\infty} f\\!\\left(\\frac{n}{W}\\right) \\frac{\\sin\\pi(Wt - n)}{\\pi(Wt - n)}",
        "aha":  "Any finite-energy continuous signal bandlimited to frequencies within [−W/2, W/2] Hz is uniquely determined and reconstructed without information loss from its discrete values sampled every 1/W seconds via cardinal sinc interpolation, linking continuous Fourier analysis to discrete digital signal representation.",
        "aha_ja":  "最高周波数が W/2 以下に帯域制限された L² 連続信号は、時間間隔 1/W ごとの離散標本値から sinc 関数系による補間級数として完全に復元され、連続信号解析と離散表現を厳密に結びつける。",
        "connections":  [
                            {
                                "concept_id":  "fn_bandlimited",
                                "role":  "Bandlimited signal determined by Nyquist samples",
                                "role_ja":  "ナイキスト間隔の標本値で一意決定される帯域制限関数"
                            },
                            {
                                "concept_id":  "fn_fourier",
                                "role":  "Fourier series on [-πW, πW] dualizes to sinc sum",
                                "role_ja":  "周波数領域での周期展開と時間領域 sinc 補間の双対"
                            },
                            {
                                "concept_id":  "fn_orthonormal_basis",
                                "role":  "Shifted sinc functions form orthogonal L² basis",
                                "role_ja":  "シフトされた sinc 関数系が張る直交基底"
                            },
                            {
                                "concept_id":  "chg_uniform_conv",
                                "role":  "Uniform and L² convergence of cardinal series",
                                "role_ja":  "実軸全体での標本化級数の一様かつ L² 収束"
                            }
                        ]
    },
    {
        "id":  "thm_1360",
        "number":  1360,
        "ref_nums":  [
                         1360
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Slepian–Pollak–Landau time-bandwidth concentration theorem",
        "title_ja":  "Slepian–Pollak–Landauの時間・帯域集中定理（偏長回転楕円体波動関数）",
        "formula":  "(P_T B_\\Omega f_n)(t) = \\int_{-T}^{T} \\frac{\\sin \\Omega(t-s)}{\\pi(t-s)} f_n(s)\\,ds = \\lambda_n f_n(t),\\qquad N_{\\mathrm{dof}} \\approx \\frac{2\\Omega T}{\\pi}",
        "aha":  "No nonzero signal can be simultaneously time-limited and bandlimited, yet the sinc integral operator maximizing energy concentration on [−T, T] among Ω-bandlimited signals commutes with a second-order prolate spheroidal Sturm–Liouville differential operator and exhibits roughly 2ΩT/π eigenvalues near 1 before decaying rapidly toward 0.",
        "aha_ja":  "厳密に時間制限かつ帯域制限された非零関数は存在しないが、帯域制限関数の時間区間 [−T, T] へのエネルギー集中比を最大化する積分作用素は2階の偏長回転楕円体微分作用素と可換になり、固有値分布から時間・帯域積の有効自由度 2ΩT/π が定まる。",
        "connections":  [
                            {
                                "concept_id":  "fn_bandlimited",
                                "role":  "Maximally time-concentrated bandlimited modes",
                                "role_ja":  "時間区間へ最大集中する帯域制限固有関数"
                            },
                            {
                                "concept_id":  "fn_compact_fredholm",
                                "role":  "Sinc integral operator with step-like spectrum",
                                "role_ja":  "固有値が1から0へ急落するsinc核コンパクト積分作用素"
                            },
                            {
                                "concept_id":  "chg_sturm_liouville",
                                "role":  "Commuting prolate spheroidal differential operator",
                                "role_ja":  "積分作用素と可換になる偏長回転楕円体微分作用素"
                            },
                            {
                                "concept_id":  "fn_fourier",
                                "role":  "Quantifies degrees of freedom in time-frequency",
                                "role_ja":  "時間・周波数平面の自由度 2ΩT/π の定量化"
                            }
                        ]
    },
    {
        "id":  "thm_1361",
        "number":  1361,
        "ref_nums":  [
                         1361
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Mallat–Meyer multiresolution analysis (MRA) wavelet theorem",
        "title_ja":  "Mallat–Meyerの多重解像度解析（MRA）直交ウェーブレット構成定理",
        "formula":  "V_j \\subset V_{j+1},\\; V_{j+1} = V_j \\oplus W_j \\implies L^2(\\mathbb{R}) = \\bigoplus_{j \\in \\mathbb{Z}} W_j,\\quad \\psi_{j,k}(x)=2^{j/2}\\psi(2^j x - k)",
        "aha":  "From any nested dyadic sequence of closed approximation subspaces V_j ⊂ L²(ℝ) generated by integer translates of a scaling function φ, orthogonal complements W_j systematically construct a mother wavelet ψ whose dyadic dilations and translations form an orthonormal basis of L²(ℝ) associated with O(N) filter-bank decomposition.",
        "aha_ja":  "スケーリング関数 φ の整数平行移動が張る二進近似空間の入れ子列 V_j から直交補空間 W_j を構成することで、二進伸縮と平行移動により L²(ℝ) の正規直交基底をなすマザー・ウェーブレット ψ と O(N) 高速ウェーブレット変換が導かれる。",
        "connections":  [
                            {
                                "concept_id":  "fn_wavelets",
                                "role":  "Dyadic mother wavelet ψ built from scaling φ",
                                "role_ja":  "多重解像度梯子から構成される直交ウェーブレット"
                            },
                            {
                                "concept_id":  "fn_orthonormal_basis",
                                "role":  "Complete orthonormal basis {2^{j/2}ψ(2^j x − k)}",
                                "role_ja":  "二進伸縮と平行移動からなる L²(ℝ) の正規直交基底"
                            },
                            {
                                "concept_id":  "fn_hilbert",
                                "role":  "Orthogonal direct-sum decomposition of L²(R)",
                                "role_ja":  "詳細部分空間 W_j の直交直和へのヒルベルト空間分解"
                            },
                            {
                                "concept_id":  "cmp_algorithms",
                                "role":  "Underpins Mallat\u0027s O(N) fast filter-bank FWT",
                                "role_ja":  "O(N)ピラミッド型フィルタバンク高速アルゴリズムの基礎"
                            }
                        ]
    },
    {
        "id":  "thm_1362",
        "number":  1362,
        "ref_nums":  [
                         1362
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Daubechies compactly supported orthonormal wavelet theorem",
        "title_ja":  "Daubechiesのコンパクト台正規直交ウェーブレット存在定理",
        "formula":  "\\operatorname{supp}\\psi_N = [0, 2N-1],\\quad \\int_{\\mathbb{R}} x^k \\psi_N(x)\\,dx = 0 \\;\\;(0 \\le k \u003c N),\\quad |m_0(\\omega)|^2 + |m_0(\\omega+\\pi)|^2 = 1",
        "aha":  "By solving a trigonometric Bézout polynomial identity and applying Riesz spectral factorization, Daubechies constructed orthonormal wavelets of prescribed regularity C^r with compact support [0, 2N − 1] and N vanishing moments, establishing finite-length orthogonal filter banks for multiscale analysis and compression.",
        "aha_ja":  "三角多項式に対するベズー恒等式とリースのスペクトル因数分解を用いることで、有界閉区間 [0, 2N − 1] にコンパクトな台をもち N 次の消失モーメントと任意の有限階滑らかさを備えた L²(ℝ) の正規直交ウェーブレットが構成される。",
        "connections":  [
                            {
                                "concept_id":  "fn_wavelets",
                                "role":  "Compactly supported wavelet with N vanishing moments",
                                "role_ja":  "コンパクト台とN次の消失モーメントをもつウェーブレット"
                            },
                            {
                                "concept_id":  "fn_orthonormal_basis",
                                "role":  "Exact orthonormal basis via quadrature mirror filter",
                                "role_ja":  "直交ミラーフィルタ条件から生まれる正規直交基底"
                            },
                            {
                                "concept_id":  "fn_trig",
                                "role":  "Trigonometric polynomial Riesz spectral factorization",
                                "role_ja":  "三角多項式のリース補題によるスペクトル因数分解"
                            },
                            {
                                "concept_id":  "fn_periodic",
                                "role":  "2π-periodic conjugate mirror filter m_0(ω)",
                                "role_ja":  "周波数領域の2π周期フィルタ関数 m₀(ω)"
                            }
                        ]
    },
    {
        "id":  "thm_1363",
        "number":  1363,
        "ref_nums":  [
                         1363
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Calderón\u0027s continuous wavelet reproducing identity",
        "title_ja":  "Calderónの連続ウェーブレット再生公式（Grossmann–Morlet等長性）",
        "formula":  "C_\\psi = \\int_0^\\infty \\frac{|\\hat{\\psi}(\\xi)|^2}{\\xi}\\,d\\xi \u003c \\infty \\implies \\|f\\|_{L^2}^2 = \\frac{1}{C_\\psi}\\int_0^\\infty\\!\\!\\int_{\\mathbb{R}} |\\langle f, \\psi_{a,b}\\rangle|^2 \\,\\frac{db\\,da}{a^2}",
        "aha":  "Any zero-mean analyzing function ψ satisfying the admissibility condition C_ψ \u003c ∞ defines an isometric transform from L²(ℝ) into the affine scale-position half-plane with measure db da / a², allowing exact reconstruction of every L² function as a superposition of scaled and translated wavelets.",
        "aha_ja":  "許容条件 C_ψ \u003c ∞ を満たす関数 ψ の伸縮と平行移動による連続ウェーブレット変換は、アフィン群の不変測度 db da / a² に関して L² ノルムを定数倍で保ち、積分再生公式によって元の関数を復元する。",
        "connections":  [
                            {
                                "concept_id":  "fn_wavelets",
                                "role":  "Continuous scale-position wavelet transform W_ψ f",
                                "role_ja":  "連続スケール・位置パラメータによるウェーブレット変換"
                            },
                            {
                                "concept_id":  "fn_hilbert",
                                "role":  "Isometric resolution of identity on L²(R)",
                                "role_ja":  "L²(ℝ) 上の恒等作用素の連続分解と等長性"
                            },
                            {
                                "concept_id":  "fn_complex_fn",
                                "role":  "Complex analytic Morlet/admissible wavelet packet",
                                "role_ja":  "複素数値の許容アナライジング・ウェーブレット"
                            },
                            {
                                "concept_id":  "str_lie",
                                "role":  "Square-integrable representation of ax+b affine group",
                                "role_ja":  "アフィン・リー群（ax+b群）の二乗可積分表現"
                            }
                        ]
    },
    {
        "id":  "thm_1364",
        "number":  1364,
        "ref_nums":  [
                         1364
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Littlewood–Paley dyadic square-function theorem",
        "title_ja":  "Littlewood–Paleyの二進周波数分解・平方関数Lp同値定理",
        "formula":  "c_p \\|f\\|_{L^p(\\mathbb{R}^n)} \\le \\left\\| \\Big(\\sum_{j \\in \\mathbb{Z}} |\\Delta_j f|^2\\Big)^{1/2} \\right\\|_{L^p(\\mathbb{R}^n)} \\le C_p \\|f\\|_{L^p(\\mathbb{R}^n)} \\quad (1 \u003c p \u003c \\infty)",
        "aha":  "Although Plancherel\u0027s L² identity fails on Lp for p ≠ 2, decomposing a function into smooth dyadic frequency shells |ξ| ~ 2^j and forming the quadratic square function (∑_j |Δ_j f|²)^{1/2} yields two-sided Lp norm equivalence for every 1 \u003c p \u003c ∞, providing a fundamental tool for multiplier theorems and nonlinear PDEs.",
        "aha_ja":  "p ≠ 2 の Lp 空間ではプランシュレルの等式は成り立たないが、フーリエ空間を 2^j ごとの二進周波数殻に滑らかに分解して二乗和の平方根（平方関数）をとると、任意の 1 \u003c p \u003c ∞ において元の Lp ノルムと同値になる。",
        "connections":  [
                            {
                                "concept_id":  "fn_singular_integrals",
                                "role":  "Vector-valued Calderón–Zygmund kernel estimate",
                                "role_ja":  "ベクトル値カルデロン＝ジグムント特異積分による証明"
                            },
                            {
                                "concept_id":  "fn_lp_spaces",
                                "role":  "Restores Plancherel-type equivalence on Lp (1\u003cp\u003c∞)",
                                "role_ja":  "p≠2 の Lp ノルムを周波数分解で捉える同値評価"
                            },
                            {
                                "concept_id":  "fn_fourier",
                                "role":  "Smooth dyadic frequency projections Δ_j f",
                                "role_ja":  "二進周波数環領域への滑らかなフーリエ射影 Δ_j"
                            },
                            {
                                "concept_id":  "fn_wavelets",
                                "role":  "Continuous-frequency ancestor of wavelet frames",
                                "role_ja":  "多重スケール・ウェーブレット解析の調和解析的源流"
                            }
                        ]
    },
    {
        "id":  "thm_1365",
        "number":  1365,
        "ref_nums":  [
                         1365
                     ],
        "sec_num":  24,
        "section_ja":  "関数解析・Banach空間・作用素",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Calderón–Vaillancourt L²-boundedness theorem",
        "title_ja":  "Calderón–Vaillancourtの擬微分作用素L²有界性定理",
        "formula":  "a \\in S^0_{0,0}(\\mathbb{R}^n \\times \\mathbb{R}^n) \\implies \\|\\operatorname{Op}(a)u\\|_{L^2} \\le C \\!\\sum_{|\\alpha|,|\\beta|\\le M}\\! \\|\\partial_x^\\alpha \\partial_\\xi^\\beta a\\|_{L^\\infty} \\|u\\|_{L^2}",
        "aha":  "Even in the critical symbol class S^0_{0,0}, where differentiating a phase-space symbol a(x, ξ) in frequency ξ yields no additional decay, uniform boundedness of finitely many partial derivatives suffices—via Cotlar–Stein almost-orthogonality—to guarantee that the pseudodifferential operator Op(a) is bounded on L²(ℝⁿ).",
        "aha_ja":  "相空間上のシンボル a(x, ξ) が周波数微分で減衰利得をもたない臨界クラス S⁰_{0,0} に属する場合でも、有限階の偏導関数が一様有界であれば、量子化された擬微分作用素 Op(a) は L²(ℝⁿ) 上の有界線形作用素となる。",
        "connections":  [
                            {
                                "concept_id":  "fn_elliptic_op",
                                "role":  "Critical S^0_{0,0} pseudodifferential quantization",
                                "role_ja":  "臨界シンボルクラス S⁰_{0,0} の擬微分作用素"
                            },
                            {
                                "concept_id":  "fn_operators",
                                "role":  "Phase-space quantization Op(a) via Cotlar–Stein",
                                "role_ja":  "コトラー＝スタイン概直交性による線形作用素評価"
                            },
                            {
                                "concept_id":  "fn_banach_pillars",
                                "role":  "Bounded operator norm controlled by C^M seminorms",
                                "role_ja":  "シンボルの有界微分ノルムで抑えられる有界線形作用素"
                            },
                            {
                                "concept_id":  "fn_hilbert",
                                "role":  "L²(R^n) Hilbert-space boundedness",
                                "role_ja":  "ヒルベルト空間 L²(ℝⁿ) 上の作用素ノルム有界性"
                            }
                        ]
    },
    {
        "id":  "thm_1366",
        "number":  1366,
        "ref_nums":  [
                         1366
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Sharp Gårding inequality for pseudodifferential operators",
        "title_ja":  "擬微分作用素に対する強Gårding不等式（Hörmander–Lax–Nirenberg）",
        "formula":  "a(x,\\xi) \\ge 0 \\;\\;\\text{in } S^m_{1,0}(\\mathbb{R}^n \\times \\mathbb{R}^n) \\implies \\operatorname{Re}\\langle \\operatorname{Op}(a)u, u \\rangle_{L^2} \\ge -C\\|u\\|_{H^{(m-1)/2}}^2",
        "aha":  "Quantizing a nonnegative classical symbol a(x, ξ) ≥ 0 of order m need not yield a nonnegative operator because position and momentum operators do not commute, yet the real part of ⟨Op(a)u, u⟩ is bounded from below by −C‖u‖²_{H^{(m−1)/2}}, controlling the quantum positivity defect at half an order lower.",
        "aha_ja":  "相空間上で非負な m 階シンボル a(x, ξ) ≥ 0 を量子化した擬微分作用素は非可換性のため必ずしも非負にならないが、二次形式の実部 Re⟨Op(a)u, u⟩ の負へのずれは低階のソボレフノルム −C‖u‖²_{H^{(m-1)/2}} で下から評価される。",
        "connections":  [
                            {
                                "concept_id":  "fn_elliptic_op",
                                "role":  "Quantization of nonnegative symbol a(x,ξ) ≥ 0",
                                "role_ja":  "非負シンボルをもつ m 階擬微分作用素"
                            },
                            {
                                "concept_id":  "chg_sobolev",
                                "role":  "Lower-order H^{(m-1)/2} error bound from commutators",
                                "role_ja":  "交換子誤差を制御する低階ソボレフ空間ノルム"
                            },
                            {
                                "concept_id":  "fn_operators",
                                "role":  "Semi-boundedness of quadratic form Re⟨Op(a)u, u⟩",
                                "role_ja":  "作用素の二次形式の実部に対する下からの半有界性"
                            }
                        ]
    },
    {
        "id":  "thm_1367",
        "number":  1367,
        "ref_nums":  [
                         1367
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Egorov\u0027s theorem on canonical transformations of pseudodifferential operators",
        "title_ja":  "擬微分作用素の正準変換に関するEgorovの定理（量子・古典対応）",
        "formula":  "U(t) = e^{-itP},\\quad U(t)^* \\operatorname{Op}(a)\\, U(t) \\equiv \\operatorname{Op}(a \\circ \\Phi_t) \\pmod{\\Psi^{m-1}}",
        "aha":  "Conjugating a pseudodifferential operator Op(a) by a unitary Fourier-integral or Schrödinger propagator U(t) = e^{−itP} yields another pseudodifferential operator whose principal symbol is transported along the classical Hamiltonian flow of P on cotangent space, giving a rigorous microlocal formulation of quantum-classical correspondence.",
        "aha_ja":  "擬微分作用素 Op(a) をユニタリ時間発展作用素 U(t) = e^{-itP} で共役変換した作用素は再び擬微分作用素となり、その主シンボルは余接束上の古典ハミルトン流に沿って運ばれる。",
        "connections":  [
                            {
                                "concept_id":  "fn_elliptic_op",
                                "role":  "Principal symbol transported modulo Ψ^{m-1}",
                                "role_ja":  "ユニタリ共役で保たれる擬微分作用素の主シンボル"
                            },
                            {
                                "concept_id":  "chg_hamiltonian",
                                "role":  "Classical Hamiltonian symplectomorphism flow Φ_t",
                                "role_ja":  "主シンボルを運ぶ余接相空間上のハミルトン流"
                            },
                            {
                                "concept_id":  "fn_unitary_op",
                                "role":  "Quantum unitary propagator U(t) = exp(-itP)",
                                "role_ja":  "ハイゼンベルク描像を与えるユニタリ時間発展作用素"
                            },
                            {
                                "concept_id":  "spc_symplectic",
                                "role":  "Canonical transformation on cotangent bundle T*M",
                                "role_ja":  "余接シンプレクティック多様体上の正準変換"
                            }
                        ]
    },
    {
        "id":  "thm_1368",
        "number":  1368,
        "ref_nums":  [
                         1368
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  true,
        "title":  "Duistermaat–Hörmander propagation of singularities theorem",
        "title_ja":  "波面集合の特異性伝播に関するDuistermaat–Hörmanderの定理",
        "formula":  "\\mathrm{WF}(u) \\setminus \\mathrm{WF}(Pu) \\subset p_m^{-1}(0),\\qquad \\Phi_t^{H_{p_m}}\\big(\\mathrm{WF}(u) \\setminus \\mathrm{WF}(Pu)\\big) = \\mathrm{WF}(u) \\setminus \\mathrm{WF}(Pu)",
        "aha":  "For any linear partial differential operator P of real principal type, the microlocal singularities of a solution u to Pu = f—recorded in the cotangent wavefront set WF(u) away from WF(f)—lie inside the characteristic set p_m(x, ξ) = 0 and are invariant under the null Hamiltonian bicharacteristic flow, explaining geometrically why high-frequency singularities propagate along classical rays.",
        "aha_ja":  "実主型の線形偏微分方程式 Pu = f の解 u の特異点の位置と周波数方向を表す波面集合 WF(u) は、外力項の特異点 WF(f) の外では主シンボル零集合 p_m(x, ξ) = 0 内に含まれ、余接束上のハミルトン双特性曲線（光線）に沿って不変に伝播する。",
        "connections":  [
                            {
                                "concept_id":  "fn_wavefront_set",
                                "role":  "Cotangent phase-space locus WF(u) of singularities",
                                "role_ja":  "特異点の位置と方向を同時に捉える波面集合 WF(u)"
                            },
                            {
                                "concept_id":  "fn_diff_operator",
                                "role":  "Real-principal-type differential operator P",
                                "role_ja":  "実主シンボル p_m(x,ξ) をもつ線形微分作用素"
                            },
                            {
                                "concept_id":  "chg_hamiltonian",
                                "role":  "Null bicharacteristic flow of Hamiltonian H_{p_m}",
                                "role_ja":  "特異性がその上を伝播するハミルトン双特性流"
                            },
                            {
                                "concept_id":  "spc_symplectic",
                                "role":  "Symplectic geometry of cotangent bundle T*M \\ 0",
                                "role_ja":  "光線幾何を支配する余接束のシンプレクティック構造"
                            }
                        ]
    },
    {
        "id":  "thm_1369",
        "number":  1369,
        "ref_nums":  [
                         1369
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Hörmander\u0027s sum-of-squares hypoellipticity theorem",
        "title_ja":  "二乗和作用素の準楕円性に関するHörmanderのブラケット定理",
        "formula":  "\\operatorname{Lie}(X_0, X_1, \\dots, X_r)\\big|_x = T_x M \\;(\\forall x) \\implies L = X_0 + \\sum_{j=1}^{r} X_j^2 \\text{ is } C^\\infty\\text{-hypoelliptic}",
        "aha":  "Even when a second-order operator L = X_0 + ∑_{j=1}^r X_j² diffuses directly along fewer vector fields than the manifold dimension, if the vector fields together with their iterated Lie brackets [X_i, X_j] span the tangent space at every point, noncommutativity spreads regularity in all directions and forces every distributional solution of Lu ∈ C^∞ to be C^∞.",
        "aha_ja":  "拡散方向を与えるベクトル場の個数 r が多様体の次元より少ない退化2階微分作用素 L = X₀ + ∑ X_j² であっても、ベクトル場とその反復リー括弧積が各点で接空間全体を張るならば準楕円性が成り立ち、Lu ∈ C^∞ なるすべての超関数解 u は C^∞ 級となる。",
        "connections":  [
                            {
                                "concept_id":  "fn_diff_operator",
                                "role":  "Degenerate sum-of-squares operator X_0 + ∑ X_j²",
                                "role_ja":  "二乗和型の退化2階線形微分作用素"
                            },
                            {
                                "concept_id":  "str_lie_algebra",
                                "role":  "Iterated Lie brackets [X_i, X_j] span T_x M",
                                "role_ja":  "ベクトル場の反復リー括弧が接空間全体を張る条件"
                            },
                            {
                                "concept_id":  "chg_smooth_fn",
                                "role":  "Forces Lu ∈ C^∞ ⇒ u ∈ C^∞ (hypoellipticity)",
                                "role_ja":  "超関数解を C^∞ 滑らかな関数へと引き上げる準楕円性"
                            },
                            {
                                "concept_id":  "chn_girsanov_diffusion",
                                "role":  "Governs Malliavin smoothness of degenerate SDEs",
                                "role_ja":  "退化確率拡散過程の滑らかな密度存在を導く基盤"
                            }
                        ]
    },
    {
        "id":  "thm_1370",
        "number":  1370,
        "ref_nums":  [
                         1370
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Malgrange–Ehrenpreis fundamental solution theorem",
        "title_ja":  "定数係数線形偏微分作用素に関するMalgrange–Ehrenpreisの基本解定理",
        "formula":  "P(D) = \\sum_{|\\alpha|\\le m} c_\\alpha D^\\alpha \\neq 0 \\implies \\exists E \\in \\mathcal{D}\u0027(\\mathbb{R}^n),\\quad P(D)E = \\delta_0",
        "aha":  "Unlike variable-coefficient linear PDEs—which can fail to admit any local solutions, as in Lewy\u0027s example—every nonzero linear partial differential operator P(D) with constant coefficients on ℝⁿ possesses a distributional fundamental solution E ∈ D\u0027(ℝⁿ) satisfying P(D)E = δ_0, solving P(D)u = f via convolution E * f for all compactly supported f.",
        "aha_ja":  "変数係数の線形偏微分方程式には局所解が存在しない例（レヴィの反例）があるのに対し、ℝⁿ 上の任意の非零な定数係数線形偏微分作用素 P(D) には P(D)E = δ₀ を満たす超関数の基本解 E が存在し、コンパクト台をもつ任意の f に対し畳み込み E * f で解を与える。",
        "connections":  [
                            {
                                "concept_id":  "fn_diff_operator",
                                "role":  "Arbitrary nonzero constant-coefficient P(D)",
                                "role_ja":  "任意の非零定数係数線形微分作用素 P(D)"
                            },
                            {
                                "concept_id":  "fn_dirac_delta",
                                "role":  "Point-source impulse right-hand side δ_0",
                                "role_ja":  "点源インパルスを与えるディラックのデルタ超関数"
                            },
                            {
                                "concept_id":  "fn_distributions",
                                "role":  "Fundamental solution E ∈ D\u0027(R^n) via Hahn–Banach",
                                "role_ja":  "ハーン＝バナッハ拡張で構成される超関数基本解"
                            },
                            {
                                "concept_id":  "fn_convolution_poisson",
                                "role":  "Solves P(D)(E * f) = f by convolution",
                                "role_ja":  "畳み込み E * f によってコンパクト台ソースの解を構成"
                            }
                        ]
    },
    {
        "id":  "thm_1371",
        "number":  1371,
        "ref_nums":  [
                         1371
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Sato\u0027s hyperfunction boundary-value and microlocal exact sequence theorem",
        "title_ja":  "佐藤超関数の正則境界値表現とミクロ関数基本完全系列定理",
        "formula":  "\\mathcal{B}(I) = \\mathcal{O}(\\mathbb{C}\\setminus I)/\\mathcal{O}(\\mathbb{C}),\\qquad 0 \\to \\mathcal{A}_M \\to \\mathcal{B}_M \\xrightarrow{\\operatorname{sp}} \\pi_*\\mathcal{C}_M \\to 0",
        "aha":  "Sato defined hyperfunctions on a real-analytic manifold without topological vector space norms as relative sheaf-cohomology classes (boundary-value jumps of holomorphic functions) and decomposed their analytic singularities on the cosphere bundle S*M via the flabby sheaf of microfunctions, founding algebraic analysis and microlocal theory.",
        "aha_ja":  "佐藤幹夫は線形位相空間のノルムを用いず複素化多様体上の正則関数の境界値（相対層コホモロジー）として佐藤超関数を定式化し、余接球面束 S*M 上の脆（フラビー）層であるミクロ関数の完全系列によって実解析的特異性を超局所的に分解した。",
        "connections":  [
                            {
                                "concept_id":  "fn_microlocal",
                                "role":  "Hyperfunctions B_M and cosphere microfunctions C_M",
                                "role_ja":  "正則関数の境界値としての佐藤超関数とミクロ関数"
                            },
                            {
                                "concept_id":  "fn_wavefront_set",
                                "role":  "Singular spectrum SS(u) = supp(sp(u)) ⊂ S*M",
                                "role_ja":  "余接球面束上の特異スペクトル（解析的波面集合）"
                            },
                            {
                                "concept_id":  "spc_sheaf",
                                "role":  "Flabby sheaf exact sequence on real-analytic M",
                                "role_ja":  "任意の開集合へ切断が伸びる脆（フラビー）層の完全系列"
                            },
                            {
                                "concept_id":  "fn_complex",
                                "role":  "Boundary values of holomorphic wedges in complexification",
                                "role_ja":  "複素化多様体上の楔領域における正則関数の境界値"
                            }
                        ]
    },
    {
        "id":  "thm_1372",
        "number":  1372,
        "ref_nums":  [
                         1372
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Kashiwara\u0027s constructibility theorem for holonomic D-modules",
        "title_ja":  "ホロノミックD加群の解複体構成可能性に関する柏原の定理",
        "formula":  "\\dim \\operatorname{Char}(\\mathcal{M}) = \\dim_{\\mathbb{C}} X \\implies \\mathbb{R}\\mathcal{H}om_{\\mathcal{D}_X}(\\mathcal{M}, \\mathcal{O}_X) \\in D^b_c(\\mathbb{C}_X)",
        "aha":  "When a coherent system of linear PDEs (a D_X-module) on a complex manifold X is holonomic—meaning its characteristic variety in T*X has the minimal dimension dim X permitted by Bernstein\u0027s inequality—Kashiwara proved that its derived holomorphic solution complex is constructible with finite-dimensional stalks along an analytic stratification, providing a pillar of the Riemann–Hilbert correspondence.",
        "aha_ja":  "複素多様体 X 上の線形偏微分方程式系を表す連接 D_X 加群がホロノミック（余接束内の特性多様体が最小次元 dim X をもつ）であるとき、その正則関数解の導来複体は解析的層化に沿って有限次元茎をもつ構成可能層となる。",
        "connections":  [
                            {
                                "concept_id":  "fn_microlocal",
                                "role":  "Algebraic analysis of PDE systems on T*X",
                                "role_ja":  "余接束上の特性多様体による代数解析・超局所理論"
                            },
                            {
                                "concept_id":  "fn_diff_operator",
                                "role":  "Coherent left module over ring D_X of PDEs",
                                "role_ja":  "線形微分作用素の非可換環 D_X 上のホロノミック加群"
                            },
                            {
                                "concept_id":  "str_derived_cat",
                                "role":  "Derived solution complex in bounded D^b_c(C_X)",
                                "role_ja":  "構成可能層の有界導来圏に属する解複体 RHom"
                            },
                            {
                                "concept_id":  "spc_sheaf_cohomology",
                                "role":  "Finite-dimensional stalk cohomology on strata",
                                "role_ja":  "各層（ストラタ）上で有限次元となる層コホモロジー"
                            }
                        ]
    },
    {
        "id":  "thm_1373",
        "number":  1373,
        "ref_nums":  [
                         1373
                     ],
        "sec_num":  8,
        "section_ja":  "関数解析・作用素論",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Hellinger–Toeplitz theorem",
        "title_ja":  "Hellinger–Toeplitzの定理（全域定義対称作用素の自動有界性）",
        "formula":  "\\operatorname{Dom}(T) = \\mathcal{H},\\quad \\langle Tx, y \\rangle = \\langle x, Ty \\rangle \\;\\;(\\forall x,y \\in \\mathcal{H}) \\implies T \\in \\mathcal{B}(\\mathcal{H})",
        "aha":  "Every symmetric linear operator defined on the entire Hilbert space H is automatically closed and therefore bounded by the Closed Graph Theorem. Consequently, unbounded quantum observables such as position and momentum cannot be defined on all vectors in L², making dense proper domains an essential feature of unbounded operator theory.",
        "aha_ja":  "ヒルベルト空間全体で定義された対称線形作用素は閉グラフをもち、閉グラフ定理により自動的に有界作用素となる。したがって、量子力学の位置や運動量のような非有界自己随伴作用素は空間全体では定義できず、稠密な固有定義域の設定が不可欠となる。",
        "connections":  [
                            {
                                "concept_id":  "fn_closed_operator",
                                "role":  "Symmetry everywhere automatically closes graph",
                                "role_ja":  "内積の対称性からグラフが自動的に閉じる閉線形作用素"
                            },
                            {
                                "concept_id":  "fn_spectral_ops",
                                "role":  "Everywhere-defined symmetric ⇒ bounded self-adjoint",
                                "role_ja":  "全域定義の対称性から有界自己随伴作用素へ昇格"
                            },
                            {
                                "concept_id":  "fn_hilbert",
                                "role":  "Completeness of Hilbert space triggers Closed Graph",
                                "role_ja":  "閉グラフ定理を発動させるヒルベルト空間の完備性"
                            },
                            {
                                "concept_id":  "fn_operators",
                                "role":  "Explains domain subtlety of unbounded operators",
                                "role_ja":  "非有界線形作用素における定義域制限の必然性"
                            }
                        ]
    },
    {
        "id":  "thm_1374",
        "number":  1374,
        "ref_nums":  [
                         1374
                     ],
        "sec_num":  24,
        "section_ja":  "関数解析・Banach空間・作用素",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Von Neumann\u0027s T*T self-adjointness theorem for closed operators",
        "title_ja":  "閉作用素に対するvon NeumannのT*T自己随伴性定理",
        "formula":  "T\\text{ closed, densely defined on }\\mathcal{H} \\implies T^*T \\ge 0\\text{ is self-adjoint},\\quad \\|(I + T^*T)^{-1}\\| \\le 1",
        "aha":  "For any densely defined closed linear operator T between Hilbert spaces, orthogonal decomposition with respect to its closed graph in H₁ ⊕ H₂ proves that T*T is densely defined, nonnegative, and strictly self-adjoint with bounded contractive resolvent (I + T*T)^{−1}, underpinning the polar decomposition of unbounded closed operators.",
        "aha_ja":  "稠密に定義された任意の閉線形作用素 T に対し、直和空間内の閉グラフへの直交射影を用いることで T*T が常に非負の自己随伴作用素となり有界なリゾルベント (I + T*T)⁻¹ をもつことが示され、非有界閉作用素の極分解の基礎を与える。",
        "connections":  [
                            {
                                "concept_id":  "fn_closed_operator",
                                "role":  "Closed graph G(T) ⊂ H ⊕ H ensures orthogonal split",
                                "role_ja":  "直和空間内で閉部分空間をなす閉線形作用素のグラフ"
                            },
                            {
                                "concept_id":  "fn_adjoint_op",
                                "role":  "Densely defined Hilbert adjoint operator T*",
                                "role_ja":  "稠密な定義域をもつヒルベルト随伴作用素 T*"
                            },
                            {
                                "concept_id":  "fn_spectral_ops",
                                "role":  "Constructs canonical self-adjoint operator T*T ≥ 0",
                                "role_ja":  "任意の閉作用素から構成される非負自己随伴作用素 T*T"
                            },
                            {
                                "concept_id":  "fn_resolvent",
                                "role":  "Contractive bounded resolvent (I + T*T)^{-1}",
                                "role_ja":  "ノルム1以下の全域有界リゾルベント (I+T*T)⁻¹"
                            }
                        ]
    },
    {
        "id":  "thm_1375",
        "number":  1375,
        "ref_nums":  [
                         1375
                     ],
        "sec_num":  8,
        "section_ja":  "関数解析・作用素論",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Moore–Aronszajn reproducing kernel theorem",
        "title_ja":  "Moore–Aronszajnの再生核ヒルベルト空間一意存在定理",
        "formula":  "\\sum_{i,j=1}^{n} c_i \\bar{c}_j K(x_i, x_j) \\ge 0 \\iff \\exists!\\, \\mathcal{H}_K \\subset \\mathbb{C}^X,\\quad f(x) = \\langle f,\\, K(\\cdot, x) \\rangle_{\\mathcal{H}_K}",
        "aha":  "Every positive-semidefinite kernel K(x, y) on an arbitrary set X corresponds bijectively to a unique reproducing kernel Hilbert space H_K of functions on X in which point evaluation at x is given by the inner product f(x) = ⟨f, K(·, x)⟩, providing the functional-analytic foundation for kernel methods and Gaussian processes.",
        "aha_ja":  "任意の集合 X 上の正定値カーネル K(x, y) に対して、それを再生核にもち各点評価が内積 f(x) = ⟨f, K(·, x)⟩ で表される再生核ヒルベルト空間 ℋ_K が一意に存在し、統計学や機械学習におけるカーネル法の関数解析的基礎を与える。",
        "connections":  [
                            {
                                "concept_id":  "fn_rkhs",
                                "role":  "Unique RKHS H_K with reproducing property",
                                "role_ja":  "各点評価が内積で再生される一意な再生核ヒルベルト空間"
                            },
                            {
                                "concept_id":  "fn_pos_def_func",
                                "role":  "Positive-semidefinite Gram matrix kernel K(x,y)",
                                "role_ja":  "すべてのグラム行列が半正定値となる正定値核関数"
                            },
                            {
                                "concept_id":  "fn_hilbert",
                                "role":  "Implicit feature-map inner product K(x,y)=⟨Φ(x),Φ(y)⟩",
                                "role_ja":  "特徴写像の内積を実現するヒルベルト空間完備化"
                            },
                            {
                                "concept_id":  "fn_function_space",
                                "role":  "Function space with continuous pointwise evaluation",
                                "role_ja":  "各点収束がノルム収束から従う正則な関数空間"
                            }
                        ]
    },
    {
        "id":  "thm_1376",
        "number":  1376,
        "ref_nums":  [
                         1376
                     ],
        "sec_num":  8,
        "section_ja":  "関数解析・作用素論",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Mercer\u0027s kernel spectral expansion theorem",
        "title_ja":  "Mercerの連続正定値核スペクトル展開定理",
        "formula":  "K(x,y) = \\sum_{n=1}^{\\infty} \\lambda_n \\phi_n(x)\\overline{\\phi_n(y)} \\quad (\\lambda_n \\ge 0,\\; \\text{absolute \\\u0026 uniform on } X \\times X)",
        "aha":  "Whereas the eigenfunction expansion of a general symmetric L² integral kernel converges only in L² norm, continuity and positive-semidefiniteness of K(x, y) on a compact measure space upgrade the spectral series ∑ λ_n φ_n(x) φ̄_n(y) to converge absolutely and uniformly, diagonalizing RKHS norms and Karhunen–Loève expansions.",
        "aha_ja":  "一般の対称二乗可積分核の固有関数展開は L² 平均収束にとどまるが、コンパクト空間上の連続な正定値核 K(x, y) では非負固有値に対する固有関数級数が X × X 上で絶対かつ一様に収束し、再生核ヒルベルト空間や確率過程の直交展開を与える。",
        "connections":  [
                            {
                                "concept_id":  "fn_rkhs",
                                "role":  "Diagonalizes RKHS norm as ∑ |⟨f,φ_n⟩|² / λ_n",
                                "role_ja":  "再生核ヒルベルト空間のノルムを固有基底で対角化"
                            },
                            {
                                "concept_id":  "fn_compact_fredholm",
                                "role":  "Positive trace-class integral operator T_K",
                                "role_ja":  "連続核が定める非負コンパクト積分作用素"
                            },
                            {
                                "concept_id":  "fn_orthonormal_basis",
                                "role":  "Continuous orthonormal eigenfunctions φ_n",
                                "role_ja":  "積分作用素の連続な正規直交固有関数系"
                            },
                            {
                                "concept_id":  "chg_uniform_conv",
                                "role":  "Pointwise absolute and uniform convergence via Dini",
                                "role_ja":  "ディニの定理により導かれる X×X 上の絶対一様収束"
                            }
                        ]
    },
    {
        "id":  "thm_1377",
        "number":  1377,
        "ref_nums":  [
                         1377
                     ],
        "sec_num":  24,
        "section_ja":  "関数解析・Banach空間・作用素",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Murray–von Neumann classification of factors",
        "title_ja":  "Murray–von Neumannによるフォン・ノイマン環因子の型分類定理",
        "formula":  "\\mathcal{Z}(M) = M \\cap M\u0027 = \\mathbb{C}I \\implies \\operatorname{Dim}_M(\\mathcal{P}(M)) = \\begin{cases}\\{0,1,\\dots,n\\} \u0026 \\mathrm{I}_n \\\\ [0,1] \u0026 \\mathrm{II}_1 \\\\ \\{0,\\infty\\} \u0026 \\mathrm{III}\\end{cases}",
        "aha":  "Comparing orthogonal projections via partial isometries inside a von Neumann factor M (with trivial center M ∩ M\u0027 = ℂI) yields a dimension function that partitions all factors into discrete finite/infinite matrix types (I_n, I_∞), continuous finite/semifinite types whose projection dimensions fill [0, 1] or [0, ∞] (II₁, II_∞), and purely infinite factors lacking any nonzero finite projection (III).",
        "aha_ja":  "中心がスカラー倍のみからなるフォン・ノイマン因子環 M 内の直交射影を部分等長作用素によって比較すると、相対次元の値域に応じて離散次元をもつ I 型（I_n, I_∞）、連続区間 [0, 1] や [0, ∞] をとる連続幾何の II 型（II₁, II_∞）、および非零有限射影をもたない純無限の III 型へと分類される。",
        "connections":  [
                            {
                                "concept_id":  "fn_von_neumann_alg",
                                "role":  "Factor M = M\u0027\u0027 classified into Types I, II, III",
                                "role_ja":  "中心がスカラーのみのフォン・ノイマン因子環の5分類"
                            },
                            {
                                "concept_id":  "fn_hilbert_proj",
                                "role":  "Murray–von Neumann equivalence of projections",
                                "role_ja":  "部分等長作用素による直交射影の相対次元比較"
                            },
                            {
                                "concept_id":  "fn_cstar",
                                "role":  "Weak-operator closed self-adjoint operator algebra",
                                "role_ja":  "弱作用素位相で閉じた自己随伴作用素環"
                            }
                        ]
    },
    {
        "id":  "thm_1378",
        "number":  1378,
        "ref_nums":  [
                         1378
                     ],
        "sec_num":  24,
        "section_ja":  "関数解析・Banach空間・作用素",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Tomita–Takesaki modular theory theorem",
        "title_ja":  "富田・竹崎のモジュラー自己同型群定理",
        "formula":  "S_0(x\\Omega)=x^*\\Omega,\\quad \\overline{S_0} = J\\Delta^{1/2} \\implies JMJ = M\u0027,\\quad \\Delta^{it} M \\Delta^{-it} = M \\;\\;(\\forall t \\in \\mathbb{R})",
        "aha":  "Even on Type III von Neumann algebras lacking any trace, polar decomposition S = JΔ^{1/2} of the antilinear involution xΩ ↦ x*Ω associated with a cyclic and separating vector Ω canonically constructs an antiunitary reflection J M J = M\u0027 onto the commutant and an intrinsic one-parameter modular automorphism group σ_t(x) = Δ^{it} x Δ^{−it} satisfying the KMS thermal equilibrium condition.",
        "aha_ja":  "トレースをもたない III 型を含む任意のフォン・ノイマン環 M において、巡回分離ベクトル Ω が定める反線形閉作用素 xΩ ↦ x*Ω の極分解 S = JΔ^{1/2} から、可換子環との反ユニタリ対応 J M J = M\u0027 と KMS 条件を満たす1パラメータ・モジュラー自己同型群 σ_t(x) = Δ^{it} x Δ^{-it} が標準的に構成される。",
        "connections":  [
                            {
                                "concept_id":  "fn_von_neumann_alg",
                                "role":  "Intrinsic modular automorphism flow on M",
                                "role_ja":  "状態から内在的時間発展が定まるフォン・ノイマン環"
                            },
                            {
                                "concept_id":  "fn_closed_operator",
                                "role":  "Polar decomposition S = JΔ^{1/2} of closed antilinear S",
                                "role_ja":  "反線形閉作用素 S のモジュラー作用素 Δ と共役 J への極分解"
                            },
                            {
                                "concept_id":  "fn_adjoint_op",
                                "role":  "Tomita involution mapping xΩ to adjoint x*Ω",
                                "role_ja":  "元の随伴 x* と状態ベクトルを結びつける富田反転"
                            },
                            {
                                "concept_id":  "fn_unitary_op",
                                "role":  "One-parameter unitary modular group Δ^{it}",
                                "role_ja":  "KMS熱平衡条件を満たす1パラメータユニタリ群 Δ^{it}"
                            }
                        ]
    },
    {
        "id":  "thm_1379",
        "number":  1379,
        "ref_nums":  [
                         1379
                     ],
        "sec_num":  37,
        "section_ja":  "現代数学の到達点と未解決予想",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Connes\u0027 uniqueness of the injective II₁ factor and Type III_λ classification",
        "title_ja":  "Connesの単射的II₁因子一意性とIII_λ型因子分類定理",
        "formula":  "M \\text{ separable injective } \\mathrm{II}_1 \\text{ factor} \\implies M \\cong \\mathcal{R},\\qquad \\mathrm{III} = \\mathrm{III}_0 \\sqcup \\bigsqcup_{\\lambda \\in (0,1)} \\mathrm{III}_\\lambda \\sqcup \\mathrm{III}_1",
        "aha":  "Connes proved via the Radon–Nikodym cocycle theorem that the Tomita–Takesaki modular flow is independent of the faithful normal state up to inner automorphisms—classifying Type III factors into the invariant families Type III_λ (0 ≤ λ ≤ 1)—and established that all separable injective II₁ factors are isomorphic to the unique hyperfinite II₁ factor R.",
        "aha_ja":  "コンヌは富田・竹崎のモジュラー自己同型群が忠実正規状態の選び方に依らず内部自己同型を除いて一意に定まることを示して III 型因子環を III_λ 型（0 ≤ λ ≤ 1）に分類し、さらに可分な単射的 II₁ 型因子環が超有限 II₁ 型因子環 ℛ に一意に同型であることを証明した。",
        "connections":  [
                            {
                                "concept_id":  "fn_von_neumann_alg",
                                "role":  "Uniqueness of hyperfinite II₁ and III_λ invariants",
                                "role_ja":  "超有限II₁因子の一意性とIII_λ型因子の完全分類"
                            },
                            {
                                "concept_id":  "fn_cstar",
                                "role":  "Equivalence of injectivity and hyperfiniteness",
                                "role_ja":  "作用素環における単射性（条件付き期待値）と超有限性の同値"
                            },
                            {
                                "concept_id":  "chg_ergodic",
                                "role":  "Classifies orbit-equivalence of amenable ergodic actions",
                                "role_ja":  "従順群のエルゴード保測作用の軌道同値類を決定"
                            }
                        ]
    },
    {
        "id":  "thm_1380",
        "number":  1380,
        "ref_nums":  [
                         1380
                     ],
        "sec_num":  37,
        "section_ja":  "現代数学の到達点と未解決予想",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  true,
        "title":  "Jones\u0027 subfactor index quantization theorem",
        "title_ja":  "Jonesの部分因子環指数と離散量子化定理",
        "formula":  "[M : N] \\in \\left\\{ 4\\cos^2\\!\\left(\\frac{\\pi}{n}\\right) : n = 3, 4, 5, \\dots \\right\\} \\cup [4, \\infty]",
        "aha":  "Measuring the relative dimension [M : N] of a subfactor N ⊂ M of II₁ factors, Jones proved that although every real value in [4, ∞] occurs, index values below 4 are restricted to the discrete sequence 4 cos²(π/n) (n ≥ 3); moreover, the Temperley–Lieb projection tower constructed in the proof yields braid-group representations whose Markov trace defines the Jones knot polynomial.",
        "aha_ja":  "連続次元をもつ II₁ 型因子環の部分因子指数 [M : N] は、4 以上では連続な任意の実数値をとりうる一方、4 未満では 4 cos²(π/n)（n ≥ 3）という離散系列のみに制限される。その証明で構成された基本射影の塔は組み紐群の表現を与え、マルコフ・トレースを通じてジョーンズ結び目多項式を導いた。",
        "connections":  [
                            {
                                "concept_id":  "fn_von_neumann_alg",
                                "role":  "Index [M : N] of II₁ subfactor inclusion N ⊂ M",
                                "role_ja":  "II₁型フォン・ノイマン因子環の部分因子指数 [M:N]"
                            },
                            {
                                "concept_id":  "fn_hilbert_proj",
                                "role":  "Jones tower of Temperley–Lieb projections e_i",
                                "role_ja":  "テンパリー＝リーブ関係式を満たすジョーンズ基本射影列"
                            },
                            {
                                "concept_id":  "spc_braid_group",
                                "role":  "Unitary braid-group representations inside tower",
                                "role_ja":  "射影塔から自動的に生じる組み紐群の表現"
                            },
                            {
                                "concept_id":  "spc_knot",
                                "role":  "Markov trace yields the Jones knot polynomial V_L(t)",
                                "role_ja":  "マルコフ・トレースにより定まるジョーンズ結び目多項式"
                            }
                        ]
    },
    {
        "id":  "thm_1381",
        "number":  1381,
        "ref_nums":  [
                         1381
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Jacquet–Langlands GL₂ automorphic correspondence theorem",
        "title_ja":  "Jacquet–LanglandsのGL₂四元数環保型対応定理",
        "formula":  "\\mathcal{A}_{\\mathrm{disc}}\\big(D^\\times(\\mathbb{A}_F)\\big) \\hookrightarrow \\mathcal{A}_{\\mathrm{cusp}}\\big(\\mathrm{GL}_2(\\mathbb{A}_F)\\big),\\qquad L(s, \\pi_D) = L(s, \\mathrm{JL}(\\pi_D))",
        "aha":  "Comparing the Selberg trace formulas on a quaternion division algebra D over a global field F and on GL₂(F) establishes an injective L-function-preserving correspondence from automorphic representations of D× (of dimension \u003e 1) onto cuspidal automorphic representations of GL₂ that belong to the discrete series at every place where D ramifies, providing a foundational instance of Langlands functoriality between inner forms.",
        "aha_ja":  "大域体上の四元数環 D の乗法群と GL₂ に対するセルバーグ跡公式の比較により、D× 上の1次元でない保型表現は D が分岐するすべての素点で離散系列となる GL₂ の尖点保型表現へと L 関数を保って単射的に対応し、内部形式間のラングランズ関手性の基本例を与える。",
        "connections":  [
                            {
                                "concept_id":  "fn_automorphic",
                                "role":  "Functorial transfer between D× and GL₂(A_F)",
                                "role_ja":  "四元数単数群と GL₂ の間の保型表現の関手的移行"
                            },
                            {
                                "concept_id":  "num_quaternions",
                                "role":  "Inner form built from quaternion division algebra D",
                                "role_ja":  "GL₂ の内部形式を与える四元数多元環 D"
                            },
                            {
                                "concept_id":  "num_class_field",
                                "role":  "Adelic representation over adele ring A_F",
                                "role_ja":  "大域体のアデール環上の局所・大域表現分解"
                            },
                            {
                                "concept_id":  "fn_cusp_form",
                                "role":  "Matches L-functions of Shimura-curve \u0026 GL₂ cusp forms",
                                "role_ja":  "志村曲線上の保型形式と GL₂ 尖点形式の L 関数一致"
                            }
                        ]
    },
    {
        "id":  "thm_1382",
        "number":  1382,
        "ref_nums":  [
                         1382
                     ],
        "sec_num":  37,
        "section_ja":  "現代数学の到達点と未解決予想",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Ngô Bảo Châu\u0027s proof of the Langlands–Shelstad Fundamental Lemma",
        "title_ja":  "Langlands–Shelstad基本補題（ゴ・バオ・チャウの定理）",
        "formula":  "\\mathbf{O}_\\gamma^\\kappa\\big(\\mathbf{1}_{\\mathfrak{g}(\\mathcal{O}_F)}\\big) = \\Delta(\\gamma_H, \\gamma)\\,\\mathbf{SO}_{\\gamma_H}\\big(\\mathbf{1}_{\\mathfrak{h}(\\mathcal{O}_F)}\\big)",
        "aha":  "Stabilizing the Arthur–Selberg trace formula in the Langlands program rests on matching p-adic κ-orbital integrals on a reductive group with stable orbital integrals on its endoscopic groups; Ngô Bảo Châu proved this Fundamental Lemma by geometrizing local orbital integrals via affine Springer fibers and applying the perverse-sheaf decomposition theorem to the global Hitchin fibration.",
        "aha_ja":  "ラングランズ計画におけるアーサー＝セルバーグ跡公式の安定化の基礎となる簡約群と内視鏡群の間の局所 p 進軌道積分恒等式（基本補題）を、ゴ・バオ・チャウはアフィン・スプリンガーファイバーから大域的なヒッチン束へと幾何化し、偏屈層の分解定理を適用することで証明した。",
        "connections":  [
                            {
                                "concept_id":  "fn_automorphic",
                                "role":  "Establishes endoscopic stabilization of trace formula",
                                "role_ja":  "保型表現の跡公式安定化と内視鏡的移行の基礎"
                            },
                            {
                                "concept_id":  "str_lie_algebra",
                                "role":  "κ-orbital integrals on p-adic Lie algebras g(O_F)",
                                "role_ja":  "簡約リー代数と内視鏡部分群上の軌道積分比較"
                            },
                            {
                                "concept_id":  "spc_projective_variety",
                                "role":  "Hitchin fibration and affine Springer fibers",
                                "role_ja":  "アフィン・スプリンガーファイバーとヒッチン射影族"
                            },
                            {
                                "concept_id":  "spc_etale_hodge",
                                "role":  "Perverse-sheaf decomposition theorem in étale cohomology",
                                "role_ja":  "エタール・コホモロジーの分解定理による幾何学的証明"
                            }
                        ]
    },
    {
        "id":  "thm_1383",
        "number":  1383,
        "ref_nums":  [
                         1383
                     ],
        "sec_num":  37,
        "section_ja":  "現代数学の到達点と未解決予想",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Langlands–Tunnell solvable Galois automorphy theorem",
        "title_ja":  "Langlands–Tunnellの可解2次元ガロア表現の保型性定理",
        "formula":  "\\rho : \\operatorname{Gal}(\\overline{\\mathbb{Q}}/\\mathbb{Q}) \\to \\mathrm{GL}_2(\\mathbb{C}) \\text{ odd, solvable image} \\implies \\exists \\pi(\\rho)\\text{ automorphic},\\; L(s,\\rho)=L(s,\\pi(\\rho))",
        "aha":  "Using cyclic base change for GL₂, Langlands and Tunnell proved Artin\u0027s conjecture and automorphy for every irreducible two-dimensional complex representation of a global Galois group whose projective image is solvable (tetrahedral A₄ or octahedral S₄), later supplying the mod-3 residual modularity base step in Wiles\u0027s proof of modularity for semistable elliptic curves.",
        "aha_ja":  "GL₂ の巡回基底変換理論を用いることで、射影像が可解群（正四面体群 A₄ や正八面体群 S₄）となる大域ガロア群の2次元複素表現がすべて保型表現に対応することが示され、のちにワイルズによる楕円曲線のモジュラリティ証明における法3表現の保型性の出発点を与えた。",
        "connections":  [
                            {
                                "concept_id":  "fn_automorphic",
                                "role":  "Cyclic base change constructs automorphic π(ρ)",
                                "role_ja":  "巡回基底変換により構成される GL₂ 保型表現"
                            },
                            {
                                "concept_id":  "str_galois",
                                "role":  "2D complex representation of absolute Galois group",
                                "role_ja":  "絶対ガロア群の2次元複素表現（アルティン予想の解決）"
                            },
                            {
                                "concept_id":  "str_solvable_groups",
                                "role":  "Tetrahedral A₄ and octahedral S₄ solvable images",
                                "role_ja":  "射影像が S₄ などの可解群となる表現構造"
                            },
                            {
                                "concept_id":  "num_l_functions",
                                "role":  "Equality of Artin and automorphic L-functions",
                                "role_ja":  "アルティンL関数と保型L関数の完全一致と整関数性"
                            }
                        ]
    },
    {
        "id":  "thm_1384",
        "number":  1384,
        "ref_nums":  [
                         1384
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Watson\u0027s lemma for Laplace asymptotic expansions",
        "title_ja":  "ラプラス積分に対するWatsonの漸近展開補題",
        "formula":  "f(t) \\sim \\sum_{n=0}^{\\infty} a_n t^{\\alpha + \\beta n - 1} \\;(t \\to 0^+) \\implies \\int_0^T e^{-st} f(t)\\,dt \\sim \\sum_{n=0}^{\\infty} \\frac{a_n \\Gamma(\\alpha + \\beta n)}{s^{\\alpha + \\beta n}} \\;(s \\to \\infty)",
        "aha":  "Even when a local series expansion of f(t) near t = 0 has finite or zero radius of convergence globally, exponential damping e^{−st} concentrates the Laplace integral near the origin as Re s → ∞, ensuring that term-by-term Gamma-function integration yields a valid asymptotic power series in s^{−1}.",
        "aha_ja":  "原点 t = 0 の近傍における f(t) の級数展開が大域的には収束しなくても、指数減衰因子 e^{-st} が Re s → ∞ で積分の主要寄与を原点近傍へ集中させるため、項別のガンマ関数積分によってラプラス変換の厳密な漸近展開が得られる。",
        "connections":  [
                            {
                                "concept_id":  "chg_asymptotic_expansion",
                                "role":  "Termwise inverse-power asymptotic series as s → ∞",
                                "role_ja":  "大パラメータ s→∞ における逆べき漸近展開"
                            },
                            {
                                "concept_id":  "chg_laplace_transform",
                                "role":  "Exponential damping e^{-st} localizes Laplace integral",
                                "role_ja":  "原点近傍の挙動のみを抽出するラプラス変換積分"
                            },
                            {
                                "concept_id":  "fn_gamma",
                                "role":  "Gamma weights Γ(α + βn) from monomial moments",
                                "role_ja":  "単項式モーメント積分として現れるガンマ関数係数"
                            }
                        ]
    },
    {
        "id":  "thm_1385",
        "number":  1385,
        "ref_nums":  [
                         1385
                     ],
        "sec_num":  22,
        "section_ja":  "実解析・関数空間・測度",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Laplace\u0027s saddle-point asymptotic integral theorem",
        "title_ja":  "Laplaceの鞍点（最急降下）漸近積分定理",
        "formula":  "\\int_a^b g(x) e^{\\lambda \\phi(x)}\\,dx \\sim g(x_0)\\, e^{\\lambda \\phi(x_0)} \\sqrt{\\frac{2\\pi}{\\lambda |\\phi\u0027\u0027(x_0)|}} \\qquad (\\lambda \\to \\infty,\\; \\phi\u0027(x_0)=0,\\; \\phi\u0027\u0027(x_0)\u003c0)",
        "aha":  "As λ → ∞, an exponentially weighted integral ∫ g(x) e^{λφ(x)} dx is asymptotically dominated by an O(λ^{−1/2}) neighborhood of the unique interior global maximum x_0 of φ, where quadratic Taylor approximation reduces it to a Gaussian integral—explaining the emergence of Gaussian approximations in statistical mechanics and Bayesian inference.",
        "aha_ja":  "指数重み付き積分 ∫ g(x) e^{λφ(x)} dx は λ → ∞ の極限において φ(x) の非退化最大点 x₀ の周り幅 O(λ^{-1/2}) の領域に支配され、2次テイラー展開から導かれるガウス積分に漸近する。統計力学の自由エネルギー評価やベイズ推論のラプラス近似の基礎を与える。",
        "connections":  [
                            {
                                "concept_id":  "chg_asymptotic_expansion",
                                "role":  "Leading O(λ^{-1/2} e^{λφ(x_0)}) Gaussian asymptotics",
                                "role_ja":  "最大点の2階微分で決まる主要ガウス漸近展開"
                            },
                            {
                                "concept_id":  "chg_mvt_rolle",
                                "role":  "Dominated by nondegenerate interior critical point x_0",
                                "role_ja":  "指数関数部 φ(x) の非退化極大臨界点 x₀ への集中"
                            },
                            {
                                "concept_id":  "chn_normal",
                                "role":  "Local Taylor quadratic forms a Gaussian integral",
                                "role_ja":  "2次テイラー展開から立ち現れる正規分布（ガウス積分）"
                            }
                        ]
    },
    {
        "id":  "thm_1386",
        "number":  1386,
        "ref_nums":  [
                         1386
                     ],
        "sec_num":  23,
        "section_ja":  "複素解析・調和解析・フーリエ解析",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Method of stationary phase",
        "title_ja":  "停留位相法による高周波振動積分の漸近定理",
        "formula":  "\\int_{\\mathbb{R}^n} a(x) e^{i\\lambda \\phi(x)}\\,dx \\sim \\left(\\frac{2\\pi}{\\lambda}\\right)^{\\!n/2} \\frac{a(x_0)\\, e^{i\\lambda \\phi(x_0) + i\\frac{\\pi}{4}\\operatorname{sgn}\\nabla^2\\phi(x_0)}}{\\big|\\det \\nabla^2\\phi(x_0)\\big|^{1/2}} \\quad (\\lambda \\to \\infty)",
        "aha":  "For a rapidly oscillating integral ∫ a(x) e^{iλφ(x)} dx with smooth compactly supported amplitude a, destructive interference yields rapid O(λ^{−N}) decay away from critical points of φ, whereas nondegenerate stationary points ∇φ(x_0) = 0 contribute O(λ^{−n/2}) leading terms with a Maslov phase shift e^{iπ sgn(Hess φ)/4}—governing high-frequency wave optics and the semiclassical limit ℏ → 0 of path integrals.",
        "aha_ja":  "高周波振動積分 ∫ a(x) e^{iλφ(x)} dx は位相勾配が非零の領域では相殺により急減衰し、非退化な停留点 ∇φ(x₀) = 0 の近傍からのみヘッセ行列の符号数に応じたマスロフ位相因子を伴う O(λ^{-n/2}) の主要寄与が生じる。波動光学や経路積分の半古典極限の基礎となる。",
        "connections":  [
                            {
                                "concept_id":  "chg_asymptotic_expansion",
                                "role":  "Oscillatory O(λ^{-n/2}) asymptotic expansion",
                                "role_ja":  "停留点周りの振動積分の λ^{-n/2} 漸近展開"
                            },
                            {
                                "concept_id":  "fn_complex_fn",
                                "role":  "Unit-modulus complex oscillatory phase exp(iλφ)",
                                "role_ja":  "激しい干渉と相殺を起こす複素振動位相因子 e^{iλφ}"
                            },
                            {
                                "concept_id":  "str_bilinear_forms",
                                "role":  "Morse Hessian signature sets π/4 Maslov phase shift",
                                "role_ja":  "ヘッセ二次形式の慣性符号数が決めるマスロフ位相シフト"
                            },
                            {
                                "concept_id":  "fn_fourier",
                                "role":  "Governs decay of curved-hypersurface Fourier transforms",
                                "role_ja":  "曲率をもつ超曲面上のフーリエ変換減衰評価の核心"
                            }
                        ]
    },
    {
        "id":  "thm_1387",
        "number":  1387,
        "ref_nums":  [
                         1387
                     ],
        "sec_num":  6,
        "section_ja":  "実解析・測度論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Euler–Maclaurin summation formula and Stirling\u0027s asymptotic series",
        "title_ja":  "Euler–Maclaurinの和公式とStirlingの階乗漸近展開定理",
        "formula":  "\\sum_{k=a}^{b} f(k) = \\int_a^b f(x)\\,dx + \\frac{f(a)+f(b)}{2} + \\sum_{m=1}^{p} \\frac{B_{2m}}{(2m)!}\\big(f^{(2m-1)}(b)-f^{(2m-1)}(a)\\big) + R_p",
        "aha":  "The difference between a discrete sum ∑_{k=a}^b f(k) and the corresponding integral ∫_a^b f(x) dx is expressed systematically by endpoint derivatives weighted by Bernoulli numbers B_{2m} plus an explicit periodic Bernoulli remainder; applied to f(x) = ln x, it yields Stirling\u0027s asymptotic series for ln(n!) and ln Γ(z).",
        "aha_ja":  "離散和 ∑ f(k) と定積分 ∫ f(x) dx の差はベルヌーイ数 B_{2m} を係数とする端点高階導関数の和と剰余積分で表され、f(x) = ln x に適用することで階乗 n! およびガンマ関数に対するスターリングの漸近展開が導かれる。",
        "connections":  [
                            {
                                "concept_id":  "chg_asymptotic_expansion",
                                "role":  "Bernoulli-number asymptotic series \u0026 Stirling expansion",
                                "role_ja":  "ベルヌーイ数による離散和と階乗の漸近展開"
                            },
                            {
                                "concept_id":  "fn_logarithm",
                                "role":  "Applying to ln x converts ln(n!) into Stirling\u0027s series",
                                "role_ja":  "対数関数 ln x への適用から ln(n!) の漸近公式を導出"
                            },
                            {
                                "concept_id":  "fn_gamma",
                                "role":  "Full asymptotic expansion of ln Γ(z) at infinity",
                                "role_ja":  "ガンマ関数 ln Γ(z) の無限遠における完全漸近級数"
                            },
                            {
                                "concept_id":  "chg_integral",
                                "role":  "Connects discrete lattice sums to Riemann integrals",
                                "role_ja":  "離散格子上の総和と連続リーマン積分を結ぶ架け橋"
                            }
                        ]
    },
    {
        "id":  "thm_1388",
        "number":  1388,
        "ref_nums":  [
                         1388
                     ],
        "sec_num":  22,
        "section_ja":  "実解析・関数空間・測度",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Bernstein\u0027s theorem on completely monotone functions",
        "title_ja":  "完全単調関数に関するBernsteinのラプラス表現定理",
        "formula":  "(-1)^n f^{(n)}(t) \\ge 0 \\;\\;(\\forall n \\ge 0,\\; t \u003e 0) \\iff f(t) = \\int_{[0,\\infty)} e^{-tx}\\,d\\mu(x) \\quad (\\mu \\ge 0)",
        "aha":  "A smooth function f on (0, ∞) whose derivatives alternate in sign across all orders—(−1)^n f^{(n)}(x) ≥ 0 for all n ≥ 0—is characterized as a continuous superposition of exponential decays, namely the Laplace transform of a unique nonnegative Borel measure on [0, ∞).",
        "aha_ja":  "(0, ∞) 上の滑らかな関数 f のすべての階数の導関数が (−1)^n f^{(n)}(x) ≥ 0 と符号交代する（完全単調である）ための必要十分条件は、f が [0, ∞) 上の一意な非負ボレル測度のラプラス変換として表されることである。",
        "connections":  [
                            {
                                "concept_id":  "chg_laplace_transform",
                                "role":  "Exact characterization of positive-measure Laplace transforms",
                                "role_ja":  "非負測度のラプラス変換を完全に特徴づける表現公式"
                            },
                            {
                                "concept_id":  "chg_monotone_fn",
                                "role":  "Alternating-sign monotonicity across all derivative orders",
                                "role_ja":  "すべての階数の導関数にわたる符号交代の完全単調性"
                            },
                            {
                                "concept_id":  "chg_radon_measure",
                                "role":  "Unique representing nonnegative Radon measure μ",
                                "role_ja":  "減衰率スペクトルを与える一意な非負ラドン測度 μ"
                            },
                            {
                                "concept_id":  "chg_smooth_fn",
                                "role":  "Infinite differentiability and analytic extension to Re s \u003e 0",
                                "role_ja":  "右半平面への正則接続を伴う無限回微分可能な滑らかな関数"
                            }
                        ]
    },
    {
        "id":  "thm_1389",
        "number":  1389,
        "ref_nums":  [
                         1389
                     ],
        "sec_num":  7,
        "section_ja":  "複素解析・フーリエ解析・調和解析",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Lerch\u0027s uniqueness and Bromwich contour inversion theorem for Laplace transforms",
        "title_ja":  "ラプラス変換のLerch一意性とBromwich複素積分反転定理",
        "formula":  "F(s) = \\int_0^\\infty e^{-st} f(t)\\,dt \\implies f(t) = \\frac{1}{2\\pi i}\\int_{\\gamma - i\\infty}^{\\gamma + i\\infty} e^{st} F(s)\\,ds \\quad (\\text{a.e. } t \u003e 0)",
        "aha":  "The Laplace transform F(s) determines its causal source function f(t) uniquely almost everywhere on [0, ∞) (Lerch\u0027s theorem), and integrating (2πi)^{−1} e^{st} F(s) along a vertical Bromwich line to the right of all singularities reconstructs f(t) directly in the complex plane.",
        "aha_ja":  "ラプラス変換 F(s) は [0, ∞) 上の原関数 f(t) をほとんど至るところ一意に定め（レルヒの定理）、複素 s 平面内のすべての特異点の右側を通る鉛直なブロムウィッチ積分路上で (2πi)⁻¹ e^{st} F(s) を積分することで f(t) が復元される。",
        "connections":  [
                            {
                                "concept_id":  "chg_laplace_transform",
                                "role":  "Injective Laplace transform \u0026 exact inverse formula",
                                "role_ja":  "一意性を保ち時間領域へ反転されるラプラス変換"
                            },
                            {
                                "concept_id":  "fn_complex_fn",
                                "role":  "Holomorphic transform F(s) on half-plane Re s \u003e γ_0",
                                "role_ja":  "収束座標の右半平面 Re s \u003e γ₀ で正則となる複素関数 F(s)"
                            },
                            {
                                "concept_id":  "fn_cauchy_integral",
                                "role":  "Vertical Bromwich contour closed via Cauchy residues",
                                "role_ja":  "半円路で閉じてコーシー積分で評価するブロムウィッチ積分路"
                            }
                        ]
    },
    {
        "id":  "thm_1390",
        "number":  1390,
        "ref_nums":  [
                         1390
                     ],
        "sec_num":  6,
        "section_ja":  "実解析・測度論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Darboux\u0027s upper and lower sum criterion for Riemann integrability",
        "title_ja":  "リーマン可積分性に関するDarbouxの上和・下和判定定理",
        "formula":  "f \\in \\mathcal{R}([a,b]) \\iff \\sup_P L(f,P) = \\inf_P U(f,P) \\iff \\forall \\varepsilon \u003e 0,\\; \\exists P,\\; U(f,P) - L(f,P) \u003c \\varepsilon",
        "aha":  "Continuing Archimedes\u0027 method of exhaustion, a bounded function on [a, b] is Riemann integrable if and only if partitions can be chosen so that the lower Darboux sum of inscribed rectangles and the upper Darboux sum of circumscribed rectangles differ by less than any prescribed ε \u003e 0, characterizing integrability without sample-point tags.",
        "aha_ja":  "アルキメデスの取り尽くし法の定式化として、閉区間上の有界関数がリーマン可積分であることは、区間分割を細かくすることで下ダルブー和と上ダルブー和の差を任意の ε \u003e 0 未満にできることと同値であり、代表点の選び方に依らない可積分判定を与える。",
        "connections":  [
                            {
                                "concept_id":  "chg_archimedes",
                                "role":  "Pinching gap U(f,P) − L(f,P) \u003c ε of Darboux sums",
                                "role_ja":  "上下から面積を挟み撃ちにする上・下ダルブー和"
                            },
                            {
                                "concept_id":  "chg_integral",
                                "role":  "Tag-free characterization of Riemann integral",
                                "role_ja":  "代表点の選び方に依らないリーマン積分の存在判定"
                            },
                            {
                                "concept_id":  "chg_limits",
                                "role":  "Supremum of lower sums meets infimum of upper sums",
                                "role_ja":  "分割細分極限における下積分と上積分の一致"
                            }
                        ]
    },
    {
        "id":  "thm_1391",
        "number":  1391,
        "ref_nums":  [
                         1391
                     ],
        "sec_num":  6,
        "section_ja":  "実解析・測度論",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Vitali–Lebesgue characterization of Riemann integrability",
        "title_ja":  "リーマン可積分性のルベーグ零集合特徴づけ定理（Vitali–Lebesgue）",
        "formula":  "f:[a,b]\\to\\mathbb{R}\\text{ bounded} \\implies \\Big(f \\in \\mathcal{R}([a,b]) \\iff \\big|\\{x \\in [a,b] : \\operatorname{osc}_f(x) \u003e 0\\}\\big| = 0\\Big)",
        "aha":  "Vitali and Lebesgue characterized the exact scope of classical Riemann integration in measure-theoretic terms: a bounded function on a compact interval [a, b] is Riemann integrable if and only if its set of points of discontinuity has Lebesgue measure zero (that is, it is continuous almost everywhere).",
        "aha_ja":  "有界閉区間 [a, b] 上の有界関数がリーマン可積分であるための必要十分条件は、その不連続点全体の集合のルベーグ測度が 0 であること（ほとんど至るところ連続であること）であり、古典的リーマン積分の適用範囲を測度論によって特徴づける。",
        "connections":  [
                            {
                                "concept_id":  "chg_archimedes",
                                "role":  "Oscillation sums U(f,P) − L(f,P) vanish iff null jumps",
                                "role_ja":  "振幅のダルブー和が消滅するための不連続点集合の条件"
                            },
                            {
                                "concept_id":  "chg_integral",
                                "role":  "Exact boundary of classical Riemann integrability",
                                "role_ja":  "有界関数がリーマン可積分となる完全な必要十分条件"
                            },
                            {
                                "concept_id":  "chg_lebesgue_measure",
                                "role":  "Discontinuity set has Lebesgue measure zero",
                                "role_ja":  "不連続点集合を測るルベーグ零集合判定"
                            },
                            {
                                "concept_id":  "chg_ae_property",
                                "role":  "Continuity almost everywhere on [a, b]",
                                "role_ja":  "閉区間上のほとんど至るところでの連続性"
                            }
                        ]
    },
    {
        "id":  "thm_1392",
        "number":  1392,
        "ref_nums":  [
                         1392
                     ],
        "sec_num":  6,
        "section_ja":  "実解析・測度論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Cantor\u0027s nested closed-set intersection theorem",
        "title_ja":  "完備距離空間におけるCantorの縮小閉集合列共通部分定理",
        "formula":  "(X,d)\\text{ complete} \\iff \\Big(\\forall F_1 \\supset F_2 \\supset \\cdots \\text{ nonempty closed},\\; \\operatorname{diam}(F_n)\\to 0 \\implies \\bigcap_{n=1}^{\\infty} F_n = \\{x^*\\}\\Big)",
        "aha":  "In a metric space, every decreasing sequence of nonempty closed subsets F₁ ⊃ F₂ ⊃ ⋯ whose diameters tend to zero intersects in a single point if and only if the space is Cauchy complete, providing a geometric characterization of completeness foundational to Baire\u0027s category theorem.",
        "aha_ja":  "距離空間において、直径が 0 に収束する任意の非空閉集合の減少列 F₁ ⊃ F₂ ⊃ … がただ1点を共有することは、その距離空間がコーシー完備であることと同値であり、完備性の幾何学的特徴づけとベールのカテゴリー定理の基礎を与える。",
        "connections":  [
                            {
                                "concept_id":  "chg_real_compactness",
                                "role":  "Points picked from F_n form a Cauchy sequence",
                                "role_ja":  "縮小閉集合列の各点から作られるコーシー列の収束"
                            },
                            {
                                "concept_id":  "spc_complete_metric",
                                "role":  "Geometric characterization of metric completeness",
                                "role_ja":  "入れ子閉集合の非空交差による完備距離空間の特徴づけ"
                            },
                            {
                                "concept_id":  "spc_closed_set",
                                "role":  "Descending chain of nonempty closed subsets F_n",
                                "role_ja":  "直径がゼロへ縮小する非空閉集合の減少列"
                            }
                        ]
    },
    {
        "id":  "thm_1393",
        "number":  1393,
        "ref_nums":  [
                         1393
                     ],
        "sec_num":  6,
        "section_ja":  "実解析・測度論",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Uniformly continuous extension theorem onto completions",
        "title_ja":  "稠密部分集合からの一様連続拡張定理",
        "formula":  "\\overline{D} = X,\\; Y\\text{ complete},\\; f : D \\to Y\\text{ uniformly continuous} \\implies \\exists!\\, \\tilde{f} : X \\to Y\\text{ uniformly continuous},\\; \\tilde{f}|_D = f",
        "aha":  "Although an ordinary continuous function on a dense subset such as ℚ need not extend across missing limit points (for instance, 1/(x² − 2) near √2), any uniformly continuous map into a complete metric space sends Cauchy sequences to Cauchy sequences and therefore extends uniquely to a uniformly continuous map on the entire completion.",
        "aha_ja":  "稠密部分集合上の単なる連続写像は完備化全体へ連続拡張できるとは限らないが、終域が完備距離空間である一様連続写像はコーシー列をコーシー列へ移すため完備化空間全体へ一意に一様連続拡張され、L² フーリエ変換やソボレフ空間上の作用素拡張の基礎を与える。",
        "connections":  [
                            {
                                "concept_id":  "chg_uniform_cont",
                                "role":  "Uniform continuity preserves Cauchy sequences",
                                "role_ja":  "コーシー列を保存し境界破綻を防ぐ一様連続関数"
                            },
                            {
                                "concept_id":  "chg_real_compactness",
                                "role":  "Defines extension via limits of Cauchy sequences",
                                "role_ja":  "稠密集合内の近似コーシー列の極限による値の定義"
                            },
                            {
                                "concept_id":  "spc_complete_metric",
                                "role":  "Universal property of complete metric target Y",
                                "role_ja":  "極限の存在と一意性を保証する終域の完備距離空間"
                            }
                        ]
    },
    {
        "id":  "thm_1394",
        "number":  1394,
        "ref_nums":  [
                         1394
                     ],
        "sec_num":  6,
        "section_ja":  "実解析・測度論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Clairaut–Schwarz theorem on symmetry of mixed partial derivatives",
        "title_ja":  "偏微分の順序交換に関するClairaut–Schwarzの定理",
        "formula":  "\\frac{\\partial^2 f}{\\partial x\\,\\partial y},\\; \\frac{\\partial^2 f}{\\partial y\\,\\partial x}\\text{ continuous near } p \\implies \\frac{\\partial^2 f}{\\partial x\\,\\partial y}(p) = \\frac{\\partial^2 f}{\\partial y\\,\\partial x}(p)",
        "aha":  "Discontinuous second partial derivatives can depend on the order of differentiation, as in Peano\u0027s example xy(x² − y²)/(x² + y²), yet continuity of the mixed second partials guarantees ∂_x ∂_y f = ∂_y ∂_x f via the mean value theorem on small rectangles—ensuring symmetry of Hessian matrices and the exterior-derivative identity d² = 0.",
        "aha_ja":  "2階偏導関数が不連続な場合には微分順序によって値が異なる反例（ペアノの例）が存在するが、混合2階偏導関数が連続であれば平均値の定理により ∂_x ∂_y f = ∂_y ∂_x f が成り立ち、ヘッセ行列の対称性および微分形式の外微分における d² = 0 の根拠となる。",
        "connections":  [
                            {
                                "concept_id":  "chg_partial_deriv",
                                "role":  "Commutativity of mixed second partial derivatives",
                                "role_ja":  "微分順序に依らず一致する混合2階偏導関数"
                            },
                            {
                                "concept_id":  "chg_continuous_fn",
                                "role":  "Continuity eliminates Peano-type vortex anomalies",
                                "role_ja":  "ペアノ型の順序不一致反例を排除する連続性条件"
                            },
                            {
                                "concept_id":  "chg_exterior_deriv",
                                "role":  "Analytic root of Poincaré\u0027s identity d ∘ d = 0",
                                "role_ja":  "微分形式の外微分が d∘d = 0 を満たす解析的根拠"
                            }
                        ]
    },
    {
        "id":  "thm_1395",
        "number":  1395,
        "ref_nums":  [
                         1395
                     ],
        "sec_num":  6,
        "section_ja":  "実解析・測度論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Total differentiability theorem from continuous partial derivatives",
        "title_ja":  "偏導関数の連続性による全微分可能性定理",
        "formula":  "\\frac{\\partial f}{\\partial x_1},\\dots,\\frac{\\partial f}{\\partial x_n}\\text{ continuous on } U \\implies f(a+h) = f(a) + \\sum_{i=1}^{n} \\frac{\\partial f}{\\partial x_i}(a)h_i + o(\\|h\\|)",
        "aha":  "Existence of partial derivatives along the coordinate axes at a point does not by itself imply continuity along diagonal directions, yet if all partial derivatives exist on a neighborhood of a and are continuous at a, then f is Fréchet differentiable at a and admits a uniform tangent-hyperplane approximation in all directions.",
        "aha_ja":  "多変数関数は一点で座標軸方向の偏微分が存在するだけでは連続性も保証されないが、各偏導関数が点 a の近傍で存在し a で連続であれば a において全微分可能となり、全方向を一様に一次近似する接超平面が定まる。",
        "connections":  [
                            {
                                "concept_id":  "chg_total_diff",
                                "role":  "Existence of Fréchet total differential df_a",
                                "role_ja":  "全方向への一様一次近似を与える全微分 df_a の存在"
                            },
                            {
                                "concept_id":  "chg_partial_deriv",
                                "role":  "Continuity of coordinate partial derivatives ∂_i f",
                                "role_ja":  "軸方向の傾きを与える各偏導関数の連続性"
                            },
                            {
                                "concept_id":  "chg_gradient",
                                "role":  "Linear approximation represented by gradient ∇f(a)·h",
                                "role_ja":  "全微分作用素を表現する勾配ベクトル ∇f(a)"
                            }
                        ]
    },
    {
        "id":  "thm_1396",
        "number":  1396,
        "ref_nums":  [
                         1396
                     ],
        "sec_num":  6,
        "section_ja":  "実解析・測度論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Euler\u0027s homogeneous function theorem",
        "title_ja":  "斉次関数に関するEulerの偏微分定理",
        "formula":  "f(\\lambda x) = \\lambda^k f(x) \\;\\;(\\forall \\lambda \u003e 0) \\iff x \\cdot \\nabla f(x) = \\sum_{i=1}^{n} x_i \\frac{\\partial f}{\\partial x_i}(x) = k\\,f(x)",
        "aha":  "A continuously differentiable function on an open cone scales as f(λx) = λ^k f(x) for λ \u003e 0 if and only if it is an eigenfunction of the radial Euler operator ∑ x_i ∂_i with eigenvalue k, directly yielding the Gibbs–Duhem relations for extensive thermodynamic potentials and basic identities in projective geometry.",
        "aha_ja":  "開錐上の C¹ 級多変数関数が正のスケール変換に対して f(λx) = λ^k f(x) を満たす（k 次斉次である）ための必要十分条件は、動径オイラー作用素 ∑ x_i ∂_i に関して固有値 k の固有関数となることであり、熱力学のギブス＝デュエム関係式や射影幾何の基本恒等式を導く。",
        "connections":  [
                            {
                                "concept_id":  "chg_partial_deriv",
                                "role":  "First-order radial PDE ∑ x_i ∂f/∂x_i = k f",
                                "role_ja":  "斉次性を完全に特徴づける1階線形偏微分恒等式"
                            },
                            {
                                "concept_id":  "chg_total_diff",
                                "role":  "Chain rule applied along radial ray γ(λ) = λx",
                                "role_ja":  "動径直線 λx に沿った全微分の連鎖律による証明"
                            },
                            {
                                "concept_id":  "spc_projective",
                                "role":  "Governs homogeneous polynomials on projective space",
                                "role_ja":  "射影空間上の斉次座標と斉次多項式を支配する基本式"
                            }
                        ]
    },
    {
        "id":  "thm_1397",
        "number":  1397,
        "ref_nums":  [
                         1397
                     ],
        "sec_num":  6,
        "section_ja":  "実解析・測度論",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Abel\u0027s boundary continuity theorem for power series",
        "title_ja":  "べき級数の収束円境界におけるAbelの連続性定理",
        "formula":  "\\sum_{n=0}^{\\infty} a_n = S\\text{ converges} \\implies \\lim_{x \\to 1^-} \\sum_{n=0}^{\\infty} a_n x^n = S \\quad (\\text{and uniformly on } [0, 1])",
        "aha":  "Whenever the coefficient series ∑ a_n of a real or complex power series converges (even conditionally) at a boundary point x = 1 of its disk of convergence, summation by parts ensures uniform convergence on the radial segment [0, 1], establishing continuity up to x = 1 and evaluating series such as 1 − 1/2 + 1/3 − ⋯ = ln 2 and 1 − 1/3 + 1/5 − ⋯ = π/4.",
        "aha_ja":  "べき級数 ∑ a_n x^n が収束円の境界点 x = 1 において条件収束するならば、アーベルの部分和変換によって閉区間 [0, 1] 上で一様収束し端点までの連続性が従う。これにより 1 − 1/2 + 1/3 − … = ln 2 やライプニッツ級数 1 − 1/3 + 1/5 − … = π/4 の等号が正当化される。",
        "connections":  [
                            {
                                "concept_id":  "chg_power_series",
                                "role":  "Radial boundary limit of power series ∑ a_n x^n",
                                "role_ja":  "収束半径の端点 x=1 に向かうべき級数の境界極限"
                            },
                            {
                                "concept_id":  "chg_uniform_conv",
                                "role":  "Uniform convergence across closed segment [0, 1]",
                                "role_ja":  "アーベル変換がもたらす閉区間 [0,1] 上の一様収束"
                            },
                            {
                                "concept_id":  "chg_uniform_cont",
                                "role":  "Uniformly continuous sum function on [0, 1]",
                                "role_ja":  "閉区間 [0,1] 上の一様連続関数として端点まで連続接続"
                            },
                            {
                                "concept_id":  "chg_series",
                                "role":  "Conditional convergence of boundary series ∑ a_n",
                                "role_ja":  "端点における無限級数 ∑a_n の条件収束"
                            }
                        ]
    },
    {
        "id":  "thm_1398",
        "number":  1398,
        "ref_nums":  [
                         1398
                     ],
        "sec_num":  22,
        "section_ja":  "実解析・関数空間・測度",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Hardy–Littlewood–Karamata Tauberian theorem for power series",
        "title_ja":  "べき級数に関するHardy–Littlewood–Karamataのタウバー型定理",
        "formula":  "a_n \\ge 0,\\quad \\sum_{n=0}^{\\infty} a_n x^n \\sim \\frac{C}{(1-x)^\\alpha} \\;(x \\to 1^-) \\implies \\sum_{k=0}^{N} a_k \\sim \\frac{C}{\\Gamma(\\alpha+1)} N^\\alpha \\;(N \\to \\infty)",
        "aha":  "Although the converse of Abel\u0027s boundary theorem fails for oscillating series (for instance, ∑ (−1)^n x^n = 1/(1 + x) → 1/2 as x → 1⁻ while ∑ (−1)^n diverges), imposing a Tauberian condition such as a_n ≥ 0 allows the singular growth rate of ∑ a_n x^n as x → 1⁻ to determine the asymptotic growth of the partial sums ∑_{k≤N} a_k.",
        "aha_ja":  "振動級数ではアーベルの連続性定理の逆は成り立たないが、係数の非負性 a_n ≥ 0 などのタウバー条件を課すと、母関数 ∑ a_n x^n の x → 1⁻ における発散漸近挙動から部分和 ∑_{k≤N} a_k の N → ∞ における漸近成長率が一意に導かれる。",
        "connections":  [
                            {
                                "concept_id":  "chg_power_series",
                                "role":  "Boundary blow-up (1−x)^{-α} of generating power series",
                                "role_ja":  "境界 x→1⁻ でのべき級数の特異発散挙動"
                            },
                            {
                                "concept_id":  "chg_asymptotics",
                                "role":  "Deduces partial-sum asymptotics ∑_{k≤N} a_k ~ N^α",
                                "role_ja":  "母関数から逆算される部分和の漸近同値"
                            },
                            {
                                "concept_id":  "chg_series",
                                "role":  "Nonnegativity Tauberian condition prevents oscillation",
                                "role_ja":  "振動による相殺を封じる非負項無限級数のタウバー条件"
                            }
                        ]
    },
    {
        "tier_label_ja":  "Tier 5 · 現代数学",
        "id":  "thm_1399",
        "aha":  "Weakly convergent sequences in L² need not preserve nonlinear products because rapid oscillations can interfere constructively (as in sin²(kx) ⇀ 1/2); however, if div u_k and curl v_k lie in compact subsets of H^{−1}, their high-frequency oscillations are constrained to orthogonal directions in Fourier space, forcing the inner product u_k · v_k to converge in the sense of distributions to u · v.",
        "ref_nums":  [
                         1399
                     ],
        "tier":  5,
        "title":  "Murat–Tartar div-curl compensated compactness lemma",
        "featured":  false,
        "section_ja":  "偏微分方程式・変分法",
        "status":  "proven",
        "sec_num":  25,
        "formula":  "u_k \\rightharpoonup u,\\; v_k \\rightharpoonup v \\text{ in } L^2,\\;\\; \\{\\operatorname{div} u_k\\}, \\{\\operatorname{curl} v_k\\} \\text{ compact in } H^{-1} \\implies u_k \\cdot v_k \\rightharpoonup u \\cdot v \\text{ in } \\mathcal{D}\u0027",
        "number":  1399,
        "title_ja":  "ミュラ＝タルターの div-curl 補償コンパクト性補題",
        "aha_ja":  "L² 弱収束する関数列の積は一般に高周波振動の干渉により弱極限と交換しないが、一方の発散 div u_k と他方の回転 curl v_k が H⁻¹ のコンパクト集合に制御されていれば、フーリエ空間において両者の許容振動方向が直交して相殺し、内積 u_k・v_k は超関数の意味で極限の内積 u・v へ収束する。",
        "tier_label":  "Tier 5 · Contemporary",
        "connections":  [
                            {
                                "concept_id":  "chg_divergence",
                                "role_ja":  "発散 div の制御による縦波振動方向の拘束",
                                "role":  "Compactness of div u_k suppresses longitudinal oscillations"
                            },
                            {
                                "concept_id":  "chg_curl",
                                "role_ja":  "回転 curl の制御による横波振動方向の拘束",
                                "role":  "Compactness of curl v_k suppresses transverse oscillations"
                            },
                            {
                                "concept_id":  "chg_vector_calc",
                                "role_ja":  "余ベクトル場（1形式）とベクトル場の双対ペアリング",
                                "role":  "Wedge pairing of closed/co-closed covector fields"
                            },
                            {
                                "concept_id":  "fn_weak_topologies",
                                "role_ja":  "微分制約が誘導する弱収束下での非線形積の連続性",
                                "role":  "Nonlinear weak continuity under PDE differential constraints"
                            }
                        ]
    },
    {
        "id":  "thm_1400",
        "number":  1400,
        "ref_nums":  [
                         1400
                     ],
        "sec_num":  6,
        "section_ja":  "実解析・測度論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Conservative covector field and path-independence theorem",
        "title_ja":  "保存場（完全1形式）の線積分経路独立性と単連結特徴づけ定理",
        "formula":  "\\Omega \\text{ simply connected} \\implies \\Big(\\oint_\\gamma \\omega = 0 \\;(\\forall \\gamma) \\iff d\\omega = 0 \\iff \\exists \\varphi \\in C^1(\\Omega),\\; \\omega = d\\varphi\\Big)",
        "aha":  "On a simply connected domain, vanishing of the exterior derivative (dω = 0, or curl F = 0) is equivalent to path independence of line integrals ∫_γ ω and to global exactness ω = dφ for a scalar potential φ; when the domain has topological holes, closed 1-forms can still exhibit nonzero periods around noncontractible loops.",
        "aha_ja":  "単連結領域上の滑らかな1次微分形式 ω については、局所的な閉条件 dω = 0（渦なし条件）、任意の閉曲線に沿う周回積分が 0 となる経路独立性、および大域的なスカラーポテンシャルによる完全形式表現 ω = dφ の3条件が同値となる。",
        "connections":  [
                            {
                                "concept_id":  "chg_vector_calc",
                                "role":  "Closed covector field ω with path-independent work",
                                "role_ja":  "線積分が経路に依らない保存的余ベクトル場（1形式）"
                            },
                            {
                                "concept_id":  "chg_total_diff",
                                "role":  "Exact potential representation ω = dφ",
                                "role_ja":  "スカラーポテンシャル関数 φ の全微分 dφ による表現"
                            },
                            {
                                "concept_id":  "spc_simply_connected",
                                "role":  "Trivial π₁(Ω) eliminates Aharonov–Bohm periods",
                                "role_ja":  "穴の周りの周期積分を消滅させる単連結領域条件"
                            },
                            {
                                "concept_id":  "chg_exterior_deriv",
                                "role":  "Local integrability condition dω = 0 (curl F = 0)",
                                "role_ja":  "局所的な渦なし条件を表す外微分 dω = 0"
                            }
                        ]
    },
    {
        "id":  "thm_1401",
        "number":  1401,
        "ref_nums":  [
                         1401
                     ],
        "sec_num":  9,
        "section_ja":  "常微分方程式・偏微分方程式・力学系",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "d\u0027Alembert\u0027s formula for the one-dimensional wave equation",
        "title_ja":  "1次元波動方程式のd\u0027Alembert解公式",
        "formula":  "u_{tt} - c^2 u_{xx} = 0,\\; u(x,0)=f(x),\\; u_t(x,0)=g(x) \\implies u(x,t) = \\frac{f(x+ct)+f(x-ct)}{2} + \\frac{1}{2c}\\int_{x-ct}^{x+ct} g(s)\\,ds",
        "aha":  "Factoring the one-dimensional wave operator as (∂_t − c∂_x)(∂_t + c∂_x)u = 0 yields the explicit general solution of the Cauchy problem on ℝ: any initial displacement and velocity decompose into left- and right-moving waves propagating without distortion at speed c, depending strictly on initial data across the causal interval [x − ct, x + ct].",
        "aha_ja":  "1次元波動作用素を (∂_t − c∂_x)(∂_t + c∂_x)u = 0 と特性方向へ因数分解することで初期値問題の解が明示的に求まり、変位は波形を保って左右へ速度 c で伝播する2つの進行波と過去光円錐の底辺 [x − ct, x + ct] 上の初期速度積分の和として表される。",
        "connections":  [
                            {
                                "concept_id":  "chg_wave_eq",
                                "role":  "Exact general solution of 1D Cauchy wave problem",
                                "role_ja":  "1次元波動方程式の初期値問題の厳密解公式"
                            },
                            {
                                "concept_id":  "chg_pde",
                                "role":  "Characteristic factorization into transport operators",
                                "role_ja":  "特性曲線座標 ξ=x+ct, η=x−ct による双曲型偏微分方程式の分解"
                            },
                            {
                                "concept_id":  "chg_ode_existence",
                                "role":  "Well-posed initial value problem with light-cone dependence",
                                "role_ja":  "影響領域 [x−ct, x+ct] で一意決定される初期値問題"
                            }
                        ]
    },
    {
        "id":  "thm_1402",
        "number":  1402,
        "ref_nums":  [
                         1402
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Kirchhoff–Poisson wave formula and sharp Huygens\u0027 principle",
        "title_ja":  "Kirchhoff–Poisson公式と奇数次元波動方程式の強いホイヘンス原理",
        "formula":  "u_{tt}-c^2\\Delta u=0 \\text{ on } \\mathbb{R}^3 \\implies u(x,t)=\\partial_t\\!\\left(t\\,\\rlap{\\;-}\\int_{\\partial B(x,ct)} f\\,d\\sigma\\right) + t\\,\\rlap{\\;-}\\int_{\\partial B(x,ct)} g\\,d\\sigma",
        "aha":  "Kirchhoff\u0027s spherical-mean formula shows that in odd spatial dimensions n ≥ 3, solutions of the free wave equation at (x, t) depend solely on initial data on the light-cone boundary sphere |y − x| = ct, leaving a sharp trailing edge without reverberation, whereas Hadamard\u0027s method of descent to even dimensions such as n = 2 integrates over the filled disk |y − x| \u003c ct, producing a persistent wake.",
        "aha_ja":  "3次元（一般に 3 以上の奇数次元）における自由波動方程式の解は、過去光円錐の表面球殻 |y − x| = ct 上の初期値のみに依存するため波面通過後に後続の残響を残さない（強いホイヘンス原理）。一方、アダマールの降下法で導かれる2次元波動では内部円板 |y − x| \u003c ct 全体の積分が寄与し、通過後も減衰する尾が残る。",
        "connections":  [
                            {
                                "concept_id":  "chg_wave_eq",
                                "role":  "Spherical-mean wave propagator in R^3 vs R^2",
                                "role_ja":  "空間次元の偶奇で残響の有無が分かれる多次元波動方程式"
                            },
                            {
                                "concept_id":  "spc_sphere",
                                "role":  "Supported strictly on hollow light-sphere ∂B(x, ct)",
                                "role_ja":  "半径 ct の球面殻 ∂B(x,ct) 上の平均のみに局在する伝播核"
                            },
                            {
                                "concept_id":  "fn_distributions",
                                "role":  "Fundamental solution (4πc²t)^{-1} δ(|x| − ct) in 3D",
                                "role_ja":  "光円錐殻上に台をもつ超関数としての3次元基本解"
                            }
                        ]
    },
    {
        "id":  "thm_1403",
        "number":  1403,
        "ref_nums":  [
                         1403
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Modica–Mortola phase-field Γ-convergence theorem",
        "title_ja":  "Modica–Mortolaの相分離エネルギーΓ収束定理",
        "formula":  "F_\\varepsilon(u) = \\int_\\Omega \\left(\\varepsilon |\\nabla u|^2 + \\frac{(1-u^2)^2}{\\varepsilon}\\right)dx \\;\\xrightarrow[\\varepsilon \\to 0^+]{L^1\\text{-}\\Gamma}\\; c_0 \\operatorname{Per}\\big(\\{u=1\\};\\,\\Omega\\big)",
        "aha":  "In the diffuse-interface energy ∫ (ε|∇u|² + W(u)/ε) dx balancing gradient penalty against a double-well potential W(u), transition layers concentrate within thickness O(ε) as ε → 0, and the functionals Γ-converge in L¹ to a constant multiple of the Caccioppoli perimeter (surface area) of the sharp interface separating the two phases.",
        "aha_ja":  "勾配項 ε|∇u|² と二井戸ポテンシャル項 W(u)/ε からなる拡散界面エネルギー汎関数は、界面厚さ ε → 0 の極限において2つの相を隔てる界面のカッチョポリ周長（面積）汎関数の定数倍へと L¹ 位相で Γ 収束し、滑らかな偏微分方程式による極小界面近似の基礎を与える。",
        "connections":  [
                            {
                                "concept_id":  "chg_direct_variations",
                                "role":  "Prototypical L¹ Γ-convergence of diffuse interfaces",
                                "role_ja":  "拡散界面エネルギーから幾何学的周長へのΓ収束"
                            },
                            {
                                "concept_id":  "chg_bv_lipschitz",
                                "role":  "Limit domain consists of BV characteristic functions",
                                "role_ja":  "極限領域を記述する有界変動関数（BV・カッチョポリ集合）"
                            },
                            {
                                "concept_id":  "chg_variations",
                                "role":  "Young\u0027s inequality 2|∇u|√W(u) gives optimal tanh profile",
                                "role_ja":  "相加相乗平均と双曲線正接プロファイルから定まる変分下界"
                            },
                            {
                                "concept_id":  "chg_sobolev",
                                "role":  "Smooth H¹(Ω) approximations to sharp phase boundaries",
                                "role_ja":  "不連続な相境界を近似するソボレフ空間 H¹ の滑らかな遷移層"
                            }
                        ]
    },
    {
        "id":  "thm_1404",
        "number":  1404,
        "ref_nums":  [
                         1404
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Ambrosio–Tortorelli Γ-convergence theorem for free-discontinuity problems",
        "title_ja":  "自由不連続変分問題（Mumford–Shah）に対するAmbrosio–TortorelliのΓ収束定理",
        "formula":  "\\int_\\Omega \\!\\left((v^2+\\eta_\\varepsilon)|\\nabla u|^2 + \\varepsilon|\\nabla v|^2 + \\frac{(1-v)^2}{4\\varepsilon}\\right)dx \\;\\xrightarrow{\\Gamma}\\; \\int_\\Omega |\\nabla u|^2\\,dx + \\mathcal{H}^{n-1}(J_u)",
        "aha":  "Direct minimization of the Mumford–Shah image-segmentation or Griffith fracture functional—which combines bulk elastic/gradient energy ∫ |∇u|² with the (n − 1)-dimensional Hausdorff measure of an unknown discontinuity set J_u—is approximated variationally by coupling u to an auxiliary smooth phase field v ∈ [0, 1] whose elliptic energies Γ-converge to the free-discontinuity limit.",
        "aha_ja":  "滑らかな領域の勾配エネルギー ∫ |∇u|² と未知の不連続面（輪郭線や亀裂）の (n − 1) 次元ハウスドルフ測度を同時に最小化するマンフォード＝シャー型の自由不連続変分問題は、補助スカラー場 v ∈ [0, 1] を組にした楕円型汎関数列の Γ 収束極限として正則化・近似される。",
        "connections":  [
                            {
                                "concept_id":  "chg_direct_variations",
                                "role":  "Elliptic regularization Γ-converging to Mumford–Shah",
                                "role_ja":  "自由不連続汎関数へとΓ収束する楕円型正則化近似"
                            },
                            {
                                "concept_id":  "chg_variations",
                                "role":  "Coupled bulk-surface variational energy functional",
                                "role_ja":  "体積弾性項と未知亀裂面積を統合した変分汎関数"
                            },
                            {
                                "concept_id":  "spc_fractals_geom",
                                "role":  "(n−1)-dimensional Hausdorff measure of jump set J_u",
                                "role_ja":  "不連続ジャンプ集合 J_u を測る (n−1)次元ハウスドルフ測度"
                            },
                            {
                                "concept_id":  "chg_weak_deriv",
                                "role":  "Special Functions of Bounded Variation SBV(Ω)",
                                "role_ja":  "カントール特異部を除いた特殊有界変動空間 SBV の弱導関数"
                            }
                        ]
    },
    {
        "id":  "thm_1405",
        "number":  1405,
        "ref_nums":  [
                         1405
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Kantorovich optimal transport duality theorem",
        "title_ja":  "Kantorovichの最適輸送双対定理",
        "formula":  "\\min_{\\pi \\in \\Pi(\\mu,\\nu)} \\int_{X \\times Y} c(x,y)\\,d\\pi(x,y) = \\sup_{\\varphi(x)+\\psi(y) \\le c(x,y)} \\left(\\int_X \\varphi\\,d\\mu + \\int_Y \\psi\\,d\\nu\\right)",
        "aha":  "Whereas Monge\u0027s deterministic transport map problem is nonconvex and can lack solutions when mass must split, Kantorovich\u0027s relaxation to joint probability couplings π ∈ Π(μ, ν) converts optimal transport into a convex linear program whose minimal transport cost equals the supremum of ∫ φ dμ + ∫ ψ dν over dual price potentials satisfying φ(x) + ψ(y) ≤ c(x, y).",
        "aha_ja":  "質量分割を許さないモンジュの非線形輸送写像問題を周辺分布が μ, ν に一致する同時確率測度（輸送計画 π）へ緩和することで無限次元線形計画問題が定式化され、最小輸送費用は価格制約 φ(x) + ψ(y) ≤ c(x, y) を満たす双対ポテンシャルの期待値和の上限と一致する。",
        "connections":  [
                            {
                                "concept_id":  "chg_transport_plan",
                                "role":  "Joint coupling measure π ∈ Π(μ, ν) with fixed marginals",
                                "role_ja":  "周辺分布 μ, ν をもつ同時確率測度としての輸送計画 π"
                            },
                            {
                                "concept_id":  "chg_optimal_trans",
                                "role":  "Defines Kantorovich–Wasserstein optimal transport cost",
                                "role_ja":  "ワッサースタイン距離とカントロヴィチ＝ルービンシュタイン双対を定義"
                            },
                            {
                                "concept_id":  "cmp_lp_ip_duality",
                                "role":  "Infinite-dimensional linear programming strong duality",
                                "role_ja":  "輸送計画と双対価格ポテンシャルの無限次元線形計画双対性"
                            },
                            {
                                "concept_id":  "chg_radon_measure",
                                "role":  "Weak* compactness ensures existence on Polish spaces",
                                "role_ja":  "ラドン確率測度の緊密性・弱*コンパクト性による最適解存在"
                            }
                        ]
    },
    {
        "id":  "thm_1406",
        "number":  1406,
        "ref_nums":  [
                         1406
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  true,
        "title":  "Brenier\u0027s optimal transport map and polar factorization theorem",
        "title_ja":  "Brenierの凸勾配最適輸送写像とベクトル場極分解定理",
        "formula":  "\\mu \\ll \\mathcal{L}^n,\\; c(x,y)=\\frac{1}{2}|x-y|^2 \\implies \\exists!\\, T = \\nabla \\varphi \\;(\\varphi\\text{ convex}),\\quad T_\\#\\mu = \\nu,\\quad \\det D^2\\varphi = \\frac{f}{g \\circ \\nabla\\varphi}",
        "aha":  "For quadratic transport cost |x − y|² on ℝⁿ, whenever the source probability measure μ has finite second moment and assigns measure zero to (n − 1)-rectifiable sets (in particular, when μ ≪ dx), the unique optimal Kantorovich coupling is induced by a deterministic Monge map T = ∇φ given by the gradient of a convex function, yielding a polar factorization of vector fields into convex gradients composed with measure-preserving rearrangements.",
        "aha_ja":  "ℝⁿ 上の二乗距離コスト |x − y|² のもとで2次モーメント有限な始分布 μ がルベーグ絶対連続であれば、一意な最適輸送計画はある凸関数 φ の勾配として表される決定論的モンジュ写像 T = ∇φ（モンジュ＝アンペール方程式の解）によって与えられ、ベクトル場の凸勾配と保測変換への極分解を導く。",
        "connections":  [
                            {
                                "concept_id":  "chg_optimal_trans",
                                "role":  "Unique quadratic-cost Wasserstein W₂ Monge map",
                                "role_ja":  "二乗ワッサースタイン距離 W₂ を達成する一意な最適輸送写像"
                            },
                            {
                                "concept_id":  "chg_transport_plan",
                                "role":  "Optimal coupling concentrates on graph (id × ∇φ)_# μ",
                                "role_ja":  "凸勾配写像のグラフ上に台が集中する一意な最適輸送計画"
                            },
                            {
                                "concept_id":  "cmp_convex_fn",
                                "role":  "Convex Kantorovich potential φ via Legendre transform",
                                "role_ja":  "ルジャンドル共役双対から導かれる凸ポテンシャル関数 φ"
                            },
                            {
                                "concept_id":  "chg_gradient",
                                "role":  "Monotone gradient map ∇φ solving Monge–Ampère PDE",
                                "role_ja":  "モンジュ＝アンペール方程式を満たす単調な勾配写像 ∇φ"
                            }
                        ]
    },
    {
        "id":  "thm_1407",
        "number":  1407,
        "ref_nums":  [
                         1407
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Benamou–Brenier fluid-dynamical formulation of Wasserstein distance",
        "title_ja":  "Wasserstein距離のBenamou–Brenier流体力学的変分定理",
        "formula":  "W_2(\\mu_0, \\mu_1)^2 = \\inf\\left\\{ \\int_0^1\\!\\!\\int_{\\mathbb{R}^n} |v_t(x)|^2\\,d\\mu_t(x)\\,dt \\;:\\; \\partial_t \\mu_t + \\nabla \\cdot (\\mu_t v_t) = 0 \\right\\}",
        "aha":  "The static squared quadratic Wasserstein distance W₂(μ₀, μ₁)² equals the minimum time-integrated kinetic energy ∫₀¹ ∫ |v_t(x)|² dμ_t(x) dt required to transport density μ₀ to μ₁ under the continuity equation ∂_t μ_t + ∇·(μ_t v_t) = 0, endowing Wasserstein space with a formal Riemannian structure in which heat diffusion is the gradient flow of Boltzmann–Shannon entropy.",
        "aha_ja":  "静的な二乗ワッサースタイン距離 W₂(μ₀, μ₁)² は、連続の方程式 ∂_t μ_t + ∇·(μ_t v_t) = 0 に従い密度 μ₀ を μ₁ へ単位時間で移流させるのに要する時間積分運動エネルギーの最小値に等しく、確率測度空間上に無限次元リーマン計量的な変位補間構造（オットー微積分）を定める。",
        "connections":  [
                            {
                                "concept_id":  "chg_optimal_trans",
                                "role":  "Riemannian kinetic-energy action on W₂ space",
                                "role_ja":  "運動エネルギー最小作用として特徴づけられる W₂ 距離"
                            },
                            {
                                "concept_id":  "chg_transport_plan",
                                "role":  "Eulerian flow along straight McCann displacement geodesics",
                                "role_ja":  "ラグランジュ輸送計画に対応するオイラー流体速度場 v_t"
                            },
                            {
                                "concept_id":  "chg_divergence",
                                "role":  "Mass-conservation continuity PDE ∂_t μ + ∇·(μv) = 0",
                                "role_ja":  "質量保存を表す発散型の連続の方程式制約"
                            },
                            {
                                "concept_id":  "spc_geodesic_metric_space",
                                "role":  "Turns (P₂(R^n), W₂) into a geodesic metric space",
                                "role_ja":  "確率測度空間 (𝒫₂, W₂) 上の変位補間測地線構造"
                            }
                        ]
    },
    {
        "id":  "thm_1408",
        "number":  1408,
        "ref_nums":  [
                         1408
                     ],
        "sec_num":  27,
        "section_ja":  "微分幾何・Lie群・幾何解析",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Lott–Sturm–Villani synthetic Ricci curvature theorem",
        "title_ja":  "Lott–Sturm–Villaniのエントロピー変位凸性による合成リッチ曲率特徴づけ定理",
        "formula":  "\\operatorname{Ric}_M \\ge K \\iff \\operatorname{Ent}_{\\mathrm{vol}}(\\mu_t) \\le (1-t)\\operatorname{Ent}_{\\mathrm{vol}}(\\mu_0) + t\\operatorname{Ent}_{\\mathrm{vol}}(\\mu_1) - \\frac{K}{2}t(1-t)W_2(\\mu_0,\\mu_1)^2",
        "aha":  "A smooth Riemannian manifold satisfies the Ricci curvature lower bound Ric ≥ K if and only if relative Boltzmann–Shannon entropy is K-convex along every Wasserstein W₂ optimal-transport geodesic. Because this entropy-convexity criterion requires no smooth derivatives or curvature tensors, it defines synthetic Ricci curvature bounds CD(K, N) on singular metric-measure spaces that remain stable under measured Gromov–Hausdorff convergence.",
        "aha_ja":  "滑らかなリーマン多様体のリッチ曲率が Ric ≥ K を満たすことは、2乗ワッサースタイン空間のすべての測地線に沿ってボルツマン＝シャノン相対エントロピーが K-凸となることと同値である。この特徴づけは微分や曲率テンソルを必要としないため、特異な測度距離空間へリッチ曲率下界条件を拡張し、測度付きグロモフ＝ハウスドルフ収束のもとで保たれる。",
        "connections":  [
                            {
                                "concept_id":  "chg_optimal_trans",
                                "role":  "Displacement interpolation along Wasserstein W₂ geodesics",
                                "role_ja":  "ワッサースタイン距離 W₂ の測地線に沿う確率測度の変位補間"
                            },
                            {
                                "concept_id":  "spc_ricci_curvature",
                                "role":  "Derivative-free characterization of Ric ≥ K (CD(K,∞))",
                                "role_ja":  "微分を用いずに定義されるリッチ曲率下界条件 CD(K,∞)"
                            },
                            {
                                "concept_id":  "chn_kl_mutual_info",
                                "role":  "K-convexity of relative entropy Ent_vol(μ) = ∫ ρ ln ρ",
                                "role_ja":  "体積測度に対する相対エントロピー（KL情報量）の測地凸性"
                            },
                            {
                                "concept_id":  "spc_geodesic_metric_space",
                                "role":  "Stable under measured Gromov–Hausdorff limits",
                                "role_ja":  "グロモフ＝ハウスドルフ極限で保たれる測地距離空間の曲率条件"
                            }
                        ]
    },
    {
        "id":  "thm_1409",
        "number":  1409,
        "ref_nums":  [
                         1409
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Gardner–Greene–Kruskal–Miura inverse scattering theorem for KdV solitons",
        "title_ja":  "KdV方程式のGGKM逆散乱変換とNソリトン完全可積分定理",
        "formula":  "u_t - 6uu_x + u_{xxx} = 0 \\implies \\operatorname{Spec}\\big(-\\partial_x^2 + u(\\cdot,t)\\big) = \\text{const},\\quad R(k,t) = R(k,0)e^{8ik^3 t}",
        "aha":  "Viewing a solution u(x, t) of the nonlinear Korteweg–de Vries shallow-water wave equation as the potential in the one-dimensional Schrödinger operator L(t) = −∂_x² + u(x, t) leaves all discrete eigenvalues −κ_n² invariant in time while evolving the scattering data linearly, reducing the nonlinear Cauchy problem to the linear Gel\u0027fand–Levitan–Marchenko integral equation and explaining elastic multi-soliton collisions.",
        "aha_ja":  "非線形浅水波を記述する KdV 方程式の解 u(x, t) を1次元シュレーディンガー作用素 L(t) = −∂_x² + u(x, t) のポテンシャルとみなすと、離散固有値は時間発展に対して不変に保たれ散乱係数は線形に時間変化するため、ゲルファント＝レヴィタン＝マルチェンコ線形積分方程式による逆散乱変換を通じて N ソリトン解を含む初期値問題が厳密に解かれる。",
        "connections":  [
                            {
                                "concept_id":  "chg_soliton",
                                "role":  "Exact N-soliton bound states surviving elastic collisions",
                                "role_ja":  "衝突後に波形と速度を完全復元し位相のみずれるNソリトン解"
                            },
                            {
                                "concept_id":  "chg_wave_eq",
                                "role":  "Dispersive nonlinear shallow-water wave dynamics",
                                "role_ja":  "非線形急峻化と3階分散が釣り合う非線形波動伝播"
                            },
                            {
                                "concept_id":  "chg_sturm_liouville",
                                "role":  "1D Schrödinger/Sturm–Liouville scattering data",
                                "role_ja":  "解をポテンシャルとする1次元シュツルム＝リウヴィル散乱問題"
                            },
                            {
                                "concept_id":  "fn_spectral_ops",
                                "role":  "Time-invariant discrete eigenvalues −κ_n²",
                                "role_ja":  "時間発展で不変に保たれる自己随伴作用素の離散スペクトル"
                            }
                        ]
    },
    {
        "id":  "thm_1410",
        "number":  1410,
        "ref_nums":  [
                         1410
                     ],
        "sec_num":  9,
        "section_ja":  "常微分方程式・偏微分方程式・力学系",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Lax pair isospectral evolution theorem",
        "title_ja":  "Lax対による可積分系の等スペクトル時間発展定理",
        "formula":  "\\frac{dL}{dt} = [P, L] = PL - LP,\\quad \\frac{dU}{dt}=PU \\implies L(t) = U(t)L(0)U(t)^{-1},\\quad \\operatorname{Spec}(L(t)) = \\operatorname{Spec}(L(0))",
        "aha":  "Whenever a nonlinear evolution equation can be written in Lax commutator form dL/dt = [P, L] with a skew-adjoint operator P(t), the operator L(t) evolves by unitary conjugation L(t) = U(t) L(0) U(t)*; consequently, the entire spectrum of L(t) remains invariant in time, generating families of conserved quantities for integrable PDEs and lattice systems.",
        "aha_ja":  "非線形発展方程式が歪自己随伴作用素 P を伴う交換子形式 dL/dt = [P, L]（ラックス対）として表されるとき、作用素 L(t) はユニタリ共役 U(t) L(0) U(t)* によって時間発展するためスペクトル全体が時間不変となり、ソリトン方程式や戸田格子における保存量群を統一的に与える。",
        "connections":  [
                            {
                                "concept_id":  "chg_soliton",
                                "role":  "Universal commutator mechanism of soliton integrability",
                                "role_ja":  "ソリトン方程式や戸田格子の完全可積分性を統べる代数機構"
                            },
                            {
                                "concept_id":  "fn_operators",
                                "role":  "Lax operator pair (L, P) satisfying dL/dt = [P, L]",
                                "role_ja":  "非線形方程式を交換子形式で表現するラックス線形作用素対"
                            },
                            {
                                "concept_id":  "fn_spectrum",
                                "role":  "Spectrum Spec(L(t)) frozen as conserved integrals",
                                "role_ja":  "時間発展を通じて不変に凍結される作用素のスペクトル"
                            },
                            {
                                "concept_id":  "fn_unitary_op",
                                "role":  "Unitary propagator U(t) conjugating L(0) to L(t)",
                                "role_ja":  "歪自己随伴作用素 P が生成するユニタリ時間発展 U(t)"
                            }
                        ]
    },
    {
        "id":  "thm_1411",
        "number":  1411,
        "ref_nums":  [
                         1411
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Miura transformation and infinite KdV conservation laws",
        "title_ja":  "Miura変換とKdV方程式の無限保存則階層定理",
        "formula":  "u = v^2 + v_x \\implies u_t + 6uu_x + u_{xxx} = (2v + \\partial_x)(v_t + 6v^2 v_x + v_{xxx}),\\quad \\frac{d}{dt}\\int_{\\mathbb{R}} P_n(u, u_x, \\dots)\\,dx = 0",
        "aha":  "Miura\u0027s nonlinear Riccati substitution u = v² + v_x maps every solution v of the modified KdV equation to a solution u of the KdV equation; extending it to the one-parameter Gardner relation u = w + ε w_x + ε² w² and expanding in powers of ε systematically yields an infinite sequence of independent polynomial conservation laws while linearizing via v = ψ_x/ψ into the time-independent Schrödinger equation.",
        "aha_ja":  "非線形リッカチ変換 u = v² + v_x（三浦変換）は変形 KdV 方程式の解を KdV 方程式の解へと写し、その1パラメータ変形であるガードナー変換を ε のべき級数に展開することで可算無限個の独立な多項式保存則が系統的に導出される。また v = ψ_x/ψ の変換を通じてシュレーディンガー作用素の逆散乱法へと結びつく。",
        "connections":  [
                            {
                                "concept_id":  "chg_soliton",
                                "role":  "Bäcklund-type nonlinear bridge between mKdV and KdV",
                                "role_ja":  "mKdVソリトンとKdVソリトンを結ぶ非線形リッカチ変換"
                            },
                            {
                                "concept_id":  "chg_pde",
                                "role":  "Differential operator factorization of nonlinear PDEs",
                                "role_ja":  "非線形偏微分方程式を微分作用素 (2v+∂x) で因数分解"
                            },
                            {
                                "concept_id":  "chg_hamiltonian",
                                "role":  "Infinite involution hierarchy of conserved Hamiltonians",
                                "role_ja":  "ポアソン可換な無限個の保存量階層をもつ無限次元ハミルトン系"
                            }
                        ]
    },
    {
        "id":  "thm_1412",
        "number":  1412,
        "ref_nums":  [
                         1412
                     ],
        "sec_num":  25,
        "section_ja":  "偏微分方程式・変分法",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Zakharov–Shabat integrability of the 1D cubic Nonlinear Schrödinger equation",
        "title_ja":  "1次元非線形シュレーディンガー方程式のZakharov–Shabat包絡ソリトン可積分定理",
        "formula":  "i\\psi_t + \\psi_{xx} + 2|\\psi|^2\\psi = 0 \\implies \\psi(x,t) = \\eta\\,\\operatorname{sech}\\!\\big(\\eta(x - 2\\xi t - x_0)\\big)\\,e^{i(\\xi x + (\\eta^2 - \\xi^2)t + \\theta_0)}",
        "aha":  "By associating the one-dimensional cubic Nonlinear Schrödinger equation with a 2×2 Dirac-type matrix Lax pair, Zakharov and Shabat established its integrability via inverse scattering and derived exact hyperbolic-secant envelope solitons in which second-order dispersion ψ_{xx} balances cubic Kerr nonlinearity 2|ψ|²ψ.",
        "aha_ja":  "2×2 行列型のディラック作用素からなるラックス対を導入することで、1次元3次非線形シュレーディンガー方程式の逆散乱法による完全可積分性が確立され、2階分散項 ψ_{xx} と3次非線形項 2|ψ|²ψ が釣り合う双曲線正割 sech 型の包絡ソリトン解が得られる。",
        "connections":  [
                            {
                                "concept_id":  "chg_soliton",
                                "role":  "Envelope optical solitons via 2×2 AKNS inverse scattering",
                                "role_ja":  "2×2 行列逆散乱法で解かれる光ファイバー包絡ソリトン"
                            },
                            {
                                "concept_id":  "fn_hyperbolic",
                                "role":  "Exact hyperbolic secant sech(η(x − 2ξt)) amplitude profile",
                                "role_ja":  "ソリトン包絡波形を与える双曲線正割関数 sech"
                            },
                            {
                                "concept_id":  "fn_complex_fn",
                                "role":  "Complex wave envelope ψ(x,t) with carrier phase",
                                "role_ja":  "振幅包絡と搬送波位相を統合した複素波動関数 ψ(x,t)"
                            },
                            {
                                "concept_id":  "chg_pde",
                                "role":  "Dispersive Kerr-nonlinearity Schrödinger PDE",
                                "role_ja":  "分散と3次非線形集束が拮抗する非線形偏微分方程式"
                            }
                        ]
    },
    {
        "id":  "thm_1413",
        "number":  1413,
        "ref_nums":  [
                         1413
                     ],
        "sec_num":  27,
        "section_ja":  "微分幾何・Lie群・幾何解析",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Hodge decomposition theorem on compact Kähler manifolds",
        "title_ja":  "コンパクト・ケーラー多様体上のHodge分解定理",
        "formula":  "H^k(M, \\mathbb{C}) = \\bigoplus_{p+q=k} H^{p,q}(M),\\qquad H^{p,q}(M) \\cong H^q(M, \\Omega_M^p),\\qquad \\overline{H^{p,q}(M)} = H^{q,p}(M)",
        "aha":  "On a compact Kähler manifold, compatibility of the Riemannian, symplectic, and complex structures yields the Laplacian identity Δ_d = 2Δ_{∂̄} = 2Δ_∂, decomposing each complex de Rham cohomology group H^k(M, ℂ) canonically into a direct sum of Dolbeault spaces H^{p,q}(M) (p + q = k) satisfying conjugate symmetry h^{p,q} = h^{q,p}—in particular forcing every odd Betti number b_{2m+1}(M) to be even.",
        "aha_ja":  "コンパクト・ケーラー多様体上では外微分ラプラシアンとドルボー複素ラプラシアンが恒等式 Δ_d = 2Δ_{∂̄} = 2Δ_∂ を満たすため、各次数の複素係数コホモロジー群 H^k(M, ℂ) は複素共役対称性 h^{p,q} = h^{q,p} をもつ (p, q) 型調和形式の空間の直和へ標準分解され、帰結として奇数次ベッチ数 b_{2m+1}(M) は必ず偶数となる。",
        "connections":  [
                            {
                                "concept_id":  "spc_kahler_manifold",
                                "role":  "Kähler identity Δ_d = 2Δ_{∂̄} unifies three geometries",
                                "role_ja":  "3種のラプラシアンを一致させるコンパクト・ケーラー多様体"
                            },
                            {
                                "concept_id":  "spc_hodge_structure",
                                "role":  "Pure weight-k Hodge decomposition with h^{p,q} = h^{q,p}",
                                "role_ja":  "複素共役対称性をもつ重み k の純ホッジ構造"
                            },
                            {
                                "concept_id":  "spc_de_rham",
                                "role":  "Harmonic representatives of de Rham cohomology H^k(M,C)",
                                "role_ja":  "調和微分形式によって代表されるド・ラーム・コホモロジー"
                            },
                            {
                                "concept_id":  "chg_elliptic_op",
                                "role":  "Finite-dimensional kernel of elliptic Hodge–Laplacian",
                                "role_ja":  "楕円型ホッジ＝ラプラス微分作用素の有限次元核空間"
                            }
                        ]
    },
    {
        "id":  "thm_1414",
        "number":  1414,
        "ref_nums":  [
                         1414
                     ],
        "sec_num":  27,
        "section_ja":  "微分幾何・Lie群・幾何解析",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Hard Lefschetz theorem and Hodge–Riemann bilinear relations",
        "title_ja":  "強Lefschetz定理とHodge–Riemann双線形関係式",
        "formula":  "L^{n-k} : H^k(M,\\mathbb{C}) \\xrightarrow{\\sim} H^{2n-k}(M,\\mathbb{C}),\\qquad (-1)^{k(k-1)/2} i^{p-q} \\int_M \\alpha \\wedge \\bar{\\alpha} \\wedge \\omega^{n-k} \u003e 0 \\;\\;(\\alpha \\in P^{p,q}_{\\mathrm{prim}}\\setminus 0)",
        "aha":  "On a compact Kähler manifold of complex dimension n, exterior multiplication L = [ω] ∧ · by the Kähler class and its formal adjoint Λ generate an sl₂(ℂ) Lie-algebra representation on cohomology, establishing the Hard Lefschetz isomorphism L^{n−k} : H^k(M, ℂ) → H^{2n−k}(M, ℂ), unimodality of Betti numbers of fixed parity, and definite sign of the Hodge–Riemann Hermitian form on primitive cohomology.",
        "aha_ja":  "複素 n 次元コンパクト・ケーラー多様体のコホモロジー環上では、ケーラー類の外積作用素 L = [ω] ∧・とその随伴収縮作用素 Λ が sl₂(ℂ) リー代数の表現をなし、強レフシェッツ同型 L^{n-k} : H^k ≅ H^{2n-k}（同偶奇ベッチ数の単峰性）および原始コホモロジー上の定符号ホッジ＝リーマン双線形関係式が導かれる。",
        "connections":  [
                            {
                                "concept_id":  "spc_kahler_manifold",
                                "role":  "Kähler class [ω] generates Lefschetz operator L",
                                "role_ja":  "レフシェッツ外積作用素 L を定めるケーラー多様体の基本類 [ω]"
                            },
                            {
                                "concept_id":  "spc_hodge_structure",
                                "role":  "Polarizes pure Hodge structure on primitive cohomology",
                                "role_ja":  "原始コホモロジー上に定符号偏極を与えるホッジ構造"
                            },
                            {
                                "concept_id":  "str_lie_algebra",
                                "role":  "Commutator [L, Λ] = (k−n)id realizes sl₂(C) action",
                                "role_ja":  "コホモロジー上に実現される sl₂(ℂ) リー代数の既約分解"
                            },
                            {
                                "concept_id":  "spc_cohomology_ring",
                                "role":  "Forces unimodality \u0026 symmetry of Kähler cohomology ring",
                                "role_ja":  "ベッチ数の単峰性と対称性を強制するコホモロジー環構造"
                            }
                        ]
    },
    {
        "id":  "thm_1415",
        "number":  1415,
        "ref_nums":  [
                         1415
                     ],
        "sec_num":  37,
        "section_ja":  "現代数学の到達点と未解決予想",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Deligne\u0027s mixed Hodge structure theorem",
        "title_ja":  "複素代数多様体上の混合Hodge構造に関するDeligneの定理",
        "formula":  "W_\\bullet\\text{ on } H^k(X,\\mathbb{Q}),\\; F^\\bullet\\text{ on } H^k(X,\\mathbb{C}) \\implies \\operatorname{Gr}^W_m H^k(X,\\mathbb{Q}) \\text{ is a pure weight-}m\\text{ Hodge structure}",
        "aha":  "Although singular or noncompact complex algebraic varieties need not satisfy classical pure Hodge decomposition, Deligne proved using resolution of singularities and logarithmic differential complexes that the cohomology of every complex algebraic variety carries a canonical, functorial increasing weight filtration W_• and decreasing Hodge filtration F^• such that each graded quotient Gr^W_m H^k(X) is a pure Hodge structure of weight m.",
        "aha_ja":  "特異点をもつ多様体や非コンパクトな複素代数多様体では古典的な純ホッジ分解は一般に成り立たないが、ドリーニュは特異点解消と対数的微分形式複体を用いて重みフィルトレーション W_• とホッジ・フィルトレーション F^• を構成し、任意の複素代数多様体のコホモロジー上に各次数商 Gr^W_m H^k(X) が重み m の純ホッジ構造となる関手的な混合ホッジ構造が入ることを証明した。",
        "connections":  [
                            {
                                "concept_id":  "spc_hodge_structure",
                                "role":  "Canonical weight \u0026 Hodge filtrations (W_•, F^•)",
                                "role_ja":  "重みフィルトレーションの各商が純構造をなす混合ホッジ構造"
                            },
                            {
                                "concept_id":  "spc_projective_variety",
                                "role":  "Extends from smooth projective to arbitrary varieties",
                                "role_ja":  "滑らかな射影コンパクト化と特異点解消による一般代数多様体への拡張"
                            },
                            {
                                "concept_id":  "spc_sheaf_cohomology",
                                "role":  "Logarithmic de Rham complex computes sheaf cohomology",
                                "role_ja":  "境界に対数極をもつ微分形式複体による層コホモロジー計算"
                            },
                            {
                                "concept_id":  "str_functor",
                                "role":  "Strict functoriality under all algebraic morphisms",
                                "role_ja":  "代数多様体の射に対してフィルトレーションを厳密に保つ関手性"
                            }
                        ]
    },
    {
        "id":  "thm_1416",
        "number":  1416,
        "ref_nums":  [
                         1416
                     ],
        "sec_num":  27,
        "section_ja":  "微分幾何・Lie群・幾何解析",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Kodaira embedding theorem",
        "title_ja":  "小平の埋め込み定理（ホッジ多様体の射影代数性）",
        "formula":  "M\\text{ compact K\\\"ahler},\\; [\\omega] \\in H^2(M,\\mathbb{Z})\\cap H^{1,1}(M) \\iff \\exists \\mathcal{L}\\to M\\text{ ample},\\quad \\Phi_{|\\mathcal{L}^{\\otimes m}|}: M \\hookrightarrow \\mathbb{C}\\mathbb{P}^N",
        "aha":  "Kodaira characterized which compact complex manifolds are projective algebraic varieties: a compact complex manifold admits a holomorphic embedding into complex projective space ℂℙ^N (and is therefore defined by homogeneous polynomials by Chow\u0027s theorem) if and only if it carries a Kähler metric whose cohomology class lies in integral cohomology, equivalently a positive holomorphic line bundle with c₁(L) \u003e 0.",
        "aha_ja":  "コンパクト複素多様体が複素射影空間 ℂℙ^N へ正則に埋め込まれ（チャウの定理により射影代数多様体となり）うるための必要十分条件は、コホモロジー類が整数係数に由来するケーラー計量（すなわち第1チャーン類が正 c₁(L) \u003e 0 となる正則直線束）をもつことであることを示し、複素微分幾何と代数幾何を結びつける。",
        "connections":  [
                            {
                                "concept_id":  "spc_kahler_manifold",
                                "role":  "Hodge manifold with integral positive Kähler form ω",
                                "role_ja":  "整数コホモロジー類に属する正のケーラー計量をもつ多様体"
                            },
                            {
                                "concept_id":  "spc_projective_variety",
                                "role":  "Holomorphic embedding into ℂℙ^N (algebraicity via Chow)",
                                "role_ja":  "チャウの定理により射影多様体となる複素射影空間への正則埋め込み"
                            },
                            {
                                "concept_id":  "spc_chern_class",
                                "role":  "Positive first Chern class c₁(L) \u003e 0 of line bundle",
                                "role_ja":  "正則直線束の正定値な第1チャーン類 c₁(L) \u003e 0"
                            },
                            {
                                "concept_id":  "spc_sheaf_cohomology",
                                "role":  "Powered by Kodaira\u0027s Bochner-technique vanishing H^q=0",
                                "role_ja":  "小平消滅定理による大域正則切断の豊富な構成"
                            }
                        ]
    },
    {
        "id":  "thm_1417",
        "number":  1417,
        "ref_nums":  [
                         1417
                     ],
        "sec_num":  37,
        "section_ja":  "現代数学の到達点と未解決予想",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  true,
        "title":  "Yau\u0027s theorem on the Calabi conjecture",
        "title_ja":  "Calabi予想の解決（Yauのリッチ平坦ケーラー計量存在一意性定理）",
        "formula":  "c_1(M)_{\\mathbb{R}} = 0,\\; [\\omega_0] \\in H^{1,1}(M,\\mathbb{R}) \\implies \\exists!\\, \\omega = \\omega_0 + i\\partial\\bar{\\partial}\\varphi \u003e 0,\\quad \\operatorname{Ric}(\\omega) = 0",
        "aha":  "Establishing a conjecture of Calabi, Yau proved by deriving a priori C⁰–C³ estimates for the nonlinear complex Monge–Ampère equation (ω₀ + i∂∂̄φ)^n = e^F ω₀^n that any compact Kähler manifold can be realized with prescribed Ricci form representing 2π c₁(M)_ℝ in each Kähler class; in particular, vanishing real first Chern class c₁(M)_ℝ = 0 guarantees a unique Ricci-flat Kähler metric in every Kähler class.",
        "aha_ja":  "コンパクト・ケーラー多様体上の非線形複素モンジュ＝アンペール方程式 (ω₀ + i∂∂̄φ)^n = e^F ω₀^n に対するアプリオリ評価を確立することで、ヤウはカラビ予想を肯定的に解決した。特に実第1チャーン類が消える c₁(M)_ℝ = 0 の場合には各ケーラー類の中にリッチ平坦ケーラー計量が一意に存在し、カラビ＝ヤウ多様体の幾何学的基礎を与える。",
        "connections":  [
                            {
                                "concept_id":  "spc_calabi_yau",
                                "role":  "Establishes existence of Ricci-flat Calabi–Yau metrics",
                                "role_ja":  "リッチ平坦計量と SU(n) ホロノミーを備えるカラビ＝ヤウ多様体の構成"
                            },
                            {
                                "concept_id":  "spc_kahler_manifold",
                                "role":  "Unique metric ω = ω₀ + i∂∂̄φ in each Kähler class",
                                "role_ja":  "各ケーラー・コホモロジー類における標準計量の一意存在"
                            },
                            {
                                "concept_id":  "spc_ricci_curvature",
                                "role":  "Prescribed Ricci form and vacuum condition Ric(ω) = 0",
                                "role_ja":  "アインシュタイン真空方程式を満たすリッチ曲率ゼロ計量"
                            },
                            {
                                "concept_id":  "chg_pde",
                                "role":  "A priori C⁰–C³ estimates for complex Monge–Ampère PDE",
                                "role_ja":  "複素モンジュ＝アンペール非線形楕円型偏微分方程式の連続法解決"
                            }
                        ]
    },
    {
        "id":  "thm_1418",
        "number":  1418,
        "ref_nums":  [
                         1418
                     ],
        "sec_num":  27,
        "section_ja":  "微分幾何・Lie群・幾何解析",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Bogomolov–Tian–Todorov unobstructedness theorem for Calabi–Yau deformations",
        "title_ja":  "カラビ＝ヤウ多様体の複素構造変形非障害性に関するBogomolov–Tian–Todorovの定理",
        "formula":  "K_M \\cong \\mathcal{O}_M \\implies \\text{Kuranishi space } \\operatorname{Def}(M) \\text{ is a smooth manifold of } \\dim_{\\mathbb{C}} = h^{n-1,1}(M)",
        "aha":  "Whereas infinitesimal deformations in H¹(M, T_M) of a general compact complex manifold face nonlinear Kodaira–Spencer bracket obstructions in H²(M, T_M), on a compact Kähler manifold with trivial canonical bundle K_M ≅ O_M the ∂∂̄-lemma forces all higher-order obstructions to vanish identically, ensuring that the local Kuranishi moduli space of complex structures is smooth of dimension h^{n−1,1}.",
        "aha_ja":  "一般のコンパクト複素多様体の無限小変形 H¹(M, T_M) を積分する際には H²(M, T_M) に値をもつ高次の小平＝スペンサー障害が現れるが、自明な標準束 K_M ≅ 𝒪_M をもつコンパクト・ケーラー（カラビ＝ヤウ）多様体では ∂∂̄ 補題によりすべての高次障害が恒等的に消滅し、複素構造の局所モジュライ空間（倉西空間）は次元 h^{n-1,1} の滑らかな多様体となる。",
        "connections":  [
                            {
                                "concept_id":  "spc_calabi_yau",
                                "role":  "Trivial canonical bundle K_M ≅ O_M identifies T_M ≅ Ω^{n-1}",
                                "role_ja":  "正則体積形式により接束と (n−1)形式が同型になるカラビ＝ヤウ多様体"
                            },
                            {
                                "concept_id":  "spc_hodge_structure",
                                "role":  "∂∂̄-lemma \u0026 variation of Hodge structure eliminate obstructions",
                                "role_ja":  "ホッジ構造の ∂∂̄ 補題による高次変形障害の完全消滅"
                            },
                            {
                                "concept_id":  "spc_sheaf_cohomology",
                                "role":  "Infinitesimal deformations H¹(M, T_M) integrate smoothly",
                                "role_ja":  "層コホモロジー H¹(M, T_M) の無限小変形がすべて大域積分可能"
                            }
                        ]
    },
    {
        "id":  "thm_1419",
        "number":  1419,
        "ref_nums":  [
                         1419
                     ],
        "sec_num":  37,
        "section_ja":  "現代数学の到達点と未解決予想",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Givental and Lian–Liu–Yau mirror symmetry theorem for the quintic Calabi–Yau threefold",
        "title_ja":  "5次カラビ＝ヤウ3次元多様体の種数0ミラー対称性定理（Givental / Lian–Liu–Yau）",
        "formula":  "F_0^A(t) = \\frac{5}{6}t^3 + \\sum_{d=1}^{\\infty} N_d\\,\\mathrm{Li}_3(e^{dt}) \\;\\xleftrightarrow{\\;\\text{Mirror Map}\\;}\\; \\text{Picard--Fuchs periods of mirror } W_\\psi \\quad (N_1=2875,\\; N_2=609250,\\dots)",
        "aha":  "Confirming the enumerative predictions obtained via string-theoretic mirror symmetry by Candelas, de la Ossa, Green, and Parkes, Givental and Lian–Liu–Yau proved that the genus-zero Gromov–Witten invariants counting rational curves of every degree d on a smooth quintic Calabi–Yau threefold X₅ ⊂ ℂℙ⁴ (such as 2875 lines and 609250 conics) are determined via the mirror map by period integrals satisfying a fourth-order hypergeometric Picard–Fuchs ODE on the mirror Calabi–Yau family.",
        "aha_ja":  "ℂℙ⁴ 内の滑らかな5次超曲面カラビ＝ヤウ3次元多様体上の各次数 d の種数0グロモフ＝ウィッテン不変量（有理曲線の数え上げを与える量、たとえば直線 2875 本、2次曲線 609250 本など）が、双対ミラー多様体族上の4階超幾何型ピカール＝フックス常微分方程式のホッジ周期積分とミラー写像から完全に決定されることを証明した定理である。",
        "connections":  [
                            {
                                "concept_id":  "spc_calabi_yau",
                                "role":  "Mirror pair (X₅, W_ψ) swapping h^{1,1}=1 and h^{2,1}=101",
                                "role_ja":  "ホッジ数 h^{1,1} と h^{2,1} が鏡映反転するカラビ＝ヤウ多様体対"
                            },
                            {
                                "concept_id":  "spc_hodge_structure",
                                "role":  "B-model variation of Hodge structures \u0026 period integrals",
                                "role_ja":  "B模型側のホッジ構造変形と周期積分による計算"
                            },
                            {
                                "concept_id":  "spc_projective_variety",
                                "role":  "Counts degree-d rational curves on quintic X₅ ⊂ ℂℙ⁴",
                                "role_ja":  "射影5次超曲面上の有理曲線数え上げ（グロモフ＝ウィッテン理論）"
                            },
                            {
                                "concept_id":  "chg_ode",
                                "role":  "4th-order hypergeometric Picard–Fuchs differential equation",
                                "role_ja":  "ミラー写像と母関数を支配する4階ピカール＝フックス常微分方程式"
                            }
                        ]
    },
    {
        "id":  "thm_1420",
        "number":  1420,
        "ref_nums":  [
                         1420
                     ],
        "sec_num":  37,
        "section_ja":  "現代数学の到達点と未解決予想",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Donaldson\u0027s diagonalizability theorem for smooth 4-manifolds",
        "title_ja":  "滑らかな4次元多様体の定値交叉形式に関するDonaldsonの対角化定理",
        "formula":  "M^4\\text{ closed oriented smooth, } \\pi_1(M)=1,\\; Q_M\\text{ definite} \\implies Q_M \\cong \\pm\\,\\mathrm{diag}(1,1,\\dots,1) \\text{ over } \\mathbb{Z}",
        "aha":  "By analyzing the compactified moduli space of anti-self-dual SU(2) Yang–Mills instanton connections as a cobordism between the 4-manifold and copies of ℂℙ², Donaldson proved that if the intersection form Q_M on H²(M, ℤ)/torsion of a smooth closed oriented 4-manifold is definite, it must be diagonalizable over ℤ to ±I—ruling out smooth realizations of non-diagonal definite lattices such as E₈.",
        "aha_ja":  "素粒子論に由来する反自己双対 SU(2) ヤン＝ミルズ接続（インスタントン）のモジュライ空間の境界構造を解析することで、ドナルドソンは滑らかな閉4次元多様体の整数交叉形式 Q_M が定値であるならば整数上 ±I に対角化可能でなければならないことを証明し、E₈ 格子などを交叉形式にもつ滑らかな単連結4次元多様体が存在しないことを示した。",
        "connections":  [
                            {
                                "concept_id":  "spc_manifolds",
                                "role":  "Rigidity unique to 4-dimensional smooth structures",
                                "role_ja":  "4次元の滑らかな多様体構造に特有の微分位相的制約"
                            },
                            {
                                "concept_id":  "spc_poincare_duality",
                                "role":  "Unimodular integral intersection form Q_M on H²(M,Z)",
                                "role_ja":  "2次コホモロジー上のユニモジュラー整数交叉形式 Q_M"
                            },
                            {
                                "concept_id":  "spc_bundle_connection",
                                "role":  "Moduli space of anti-self-dual SU(2) Yang–Mills connections",
                                "role_ja":  "反自己双対ヤン＝ミルズ主接続（インスタントン）のモジュライ空間"
                            },
                            {
                                "concept_id":  "str_bilinear_forms",
                                "role":  "Forces definite integral quadratic form to diagonalize",
                                "role_ja":  "E₈ 等の非対角定値整数二次形式を排除する対角化定理"
                            }
                        ]
    },
    {
        "id":  "thm_1421",
        "number":  1421,
        "ref_nums":  [
                         1421
                     ],
        "sec_num":  37,
        "section_ja":  "現代数学の到達点と未解決予想",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Freedman\u0027s classification of simply connected topological 4-manifolds",
        "title_ja":  "単連結位相4次元多様体のFreedman分類定理と異種ℝ⁴の発見",
        "formula":  "\\{M^4\\text{ closed top., }\\pi_1=1\\}/{\\approx_{\\mathrm{homeo}}} \\;\\longleftrightarrow\\; \\big(Q_M\\text{ even}\\big) \\sqcup \\big(Q_M\\text{ odd},\\; \\mathrm{ks}(M)\\in\\mathbb{Z}/2\\mathbb{Z}\\big)",
        "aha":  "Using infinite Casson-handle constructions, Freedman proved the four-dimensional topological Poincaré conjecture and classified closed simply connected topological 4-manifolds up to homeomorphism by every unimodular symmetric integral bilinear form (including E₈) together with the Kirby–Siebenmann invariant; combined with Donaldson\u0027s smooth theorem, this implies the existence of exotic smooth structures on ℝ⁴ homeomorphic but not diffeomorphic to standard Euclidean 4-space, a phenomenon occurring only in dimension four.",
        "aha_ja":  "無限カッソンハンドルの構成法により、フリードマンは4次元位相ポアンカレ予想を解決するとともに、E₈ を含む任意のユニモジュラー対称整数双線形形式が単連結閉位相4次元多様体の交叉形式として実現されることを示し同相分類を完成させた。ドナルドソンの定理と組み合わせることで、次元 n = 4 においてのみ標準ユークリッド空間と同相でありながら微分同相でない異種 ℝ⁴ が非可算無限個存在することが導かれる。",
        "connections":  [
                            {
                                "concept_id":  "spc_topological_manifold",
                                "role":  "Complete homeomorphism classification of 4-manifolds",
                                "role_ja":  "交叉形式とカービー＝ジーベンマン不変量による位相4次元多様体の完全分類"
                            },
                            {
                                "concept_id":  "spc_simply_connected",
                                "role":  "Proves 4D topological Poincaré conjecture (Q=0 ⇒ S⁴)",
                                "role_ja":  "単連結ホモロジー4次元球面が S⁴ に同相であることの証明"
                            },
                            {
                                "concept_id":  "spc_poincare_duality",
                                "role":  "Realizes every unimodular intersection pairing (e.g. E₈)",
                                "role_ja":  "E₈ を含むすべてのユニモジュラー交叉形式の位相的実現"
                            },
                            {
                                "concept_id":  "spc_topology_intro",
                                "role":  "Homeomorphic yet non-diffeomorphic exotic ℝ⁴ worlds",
                                "role_ja":  "標準 ℝ⁴ と同相でありながら微分同相でない異種 ℝ⁴ の存在"
                            }
                        ]
    },
    {
        "id":  "thm_1422",
        "number":  1422,
        "ref_nums":  [
                         1422
                     ],
        "sec_num":  37,
        "section_ja":  "現代数学の到達点と未解決予想",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Agol\u0027s virtual Haken and virtually fibered theorem",
        "title_ja":  "双曲3次元多様体の仮想ハーケン・仮想ファイバー束定理（Agol–Wise）",
        "formula":  "M^3\\text{ closed hyperbolic} \\implies \\exists\\, \\widetilde{M}^3 \\to M^3\\text{ finite-sheeted cover},\\qquad \\Sigma_g \\hookrightarrow \\widetilde{M}^3 \\twoheadrightarrow S^1",
        "aha":  "Completing Thurston\u0027s program for closed hyperbolic 3-manifolds by building on Wise\u0027s theory of special cube complexes and Kahn–Markovic surface subgroups, Agol proved that every closed hyperbolic 3-manifold admits a finite-sheeted covering space that is Haken, has large fundamental group, and fibers over the circle S¹ as the mapping torus of a closed surface Σ_g.",
        "aha_ja":  "ワイズの特殊立方体複体理論とカーン＝マルコヴィッチの曲面部分群存在定理を基盤として、アゴルは任意の閉双曲3次元多様体が適切な有限重被覆空間へ持ち上げると閉曲面 Σ_g をファイバーとする円周 S¹ 上のファイバー束（写像トーラス）の構造をもつことを証明し、サーストンによる3次元多様体計画の未解決問題を解決した。",
        "connections":  [
                            {
                                "concept_id":  "spc_3manifolds",
                                "role":  "Resolves Thurston\u0027s Virtually Fibered conjecture for M³",
                                "role_ja":  "閉3次元多様体に関するサーストン計画の最終問題を完全解決"
                            },
                            {
                                "concept_id":  "spc_covering_spaces",
                                "role":  "Unwinds topology in a finite-sheeted covering space",
                                "role_ja":  "有限シート被覆空間への持ち上げによる単純構造の顕在化"
                            },
                            {
                                "concept_id":  "spc_non_euclidean",
                                "role":  "Closed 3-manifolds of constant hyperbolic curvature −1",
                                "role_ja":  "定負曲率をもつ双曲空間の商としての双曲3次元多様体"
                            },
                            {
                                "concept_id":  "spc_fiber_bundle",
                                "role":  "Surface bundle Σ_g → M̃³ → S¹ over the circle",
                                "role_ja":  "円周 S¹ 上の閉曲面ファイバー束（仮想ファイバー構造）"
                            }
                        ]
    },
    {
        "id":  "thm_1423",
        "number":  1423,
        "ref_nums":  [
                         1423
                     ],
        "sec_num":  37,
        "section_ja":  "現代数学の到達点と未解決予想",
        "tier":  5,
        "tier_label":  "Open Conjecture",
        "tier_label_ja":  "未解決予想",
        "status":  "conjecture",
        "featured":  false,
        "title":  "Smooth 4-dimensional Poincaré conjecture",
        "title_ja":  "滑らかな4次元ポアンカレ予想",
        "formula":  "M^4\\text{ smooth},\\quad M^4 \\approx_{\\mathrm{homeo}} S^4 \\;\\;\\stackrel{?}{\\implies}\\;\\; M^4 \\cong_{\\mathrm{diffeo}} S^4",
        "aha":  "Although the topological Poincaré conjecture holds in every dimension n ≥ 1 and the number of smooth structures on the n-sphere is known for all n ≠ 4 (unique for n = 1, 2, 3, 5, 6 and nontrivial in dimensions such as n = 7, where 28 oriented exotic spheres exist), dimension n = 4 remains the sole open case in which it is unknown whether every smooth homotopy 4-sphere is diffeomorphic to the standard 4-sphere S⁴.",
        "aha_ja":  "位相ポアンカレ予想はすべての次元 n ≥ 1 で解決されており、球面上の微分可能構造の分類も n ≠ 4 では解明されている（n = 1, 2, 3, 5, 6 では一意、n = 7 では向き付け込みで 28 通りなど）。これに対し次元 n = 4 だけは、標準球面 S⁴ と同相な滑らかな閉4次元多様体がすべて S⁴ と微分同相であるか（異種4次元球面が存在しないか）が未解決のまま残されている。",
        "connections":  [
                            {
                                "concept_id":  "spc_manifolds",
                                "role":  "Uniqueness of smooth structure on the 4-sphere",
                                "role_ja":  "4次元球面上の滑らかな多様体構造の一意性の問題"
                            },
                            {
                                "concept_id":  "spc_sphere",
                                "role":  "Standard 4-dimensional sphere S⁴ ⊂ ℝ⁵",
                                "role_ja":  "唯一の未解決次元として残された標準4次元球面 S⁴"
                            },
                            {
                                "concept_id":  "spc_topology_intro",
                                "role":  "Homeomorphic to S⁴ by Freedman, diffeomorphism open",
                                "role_ja":  "フリードマンにより同相性は解決済みだが微分同相性が未解決"
                            },
                            {
                                "concept_id":  "spc_simply_connected",
                                "role":  "Last open case of generalized Poincaré problem",
                                "role_ja":  "単連結閉多様体の一般化ポアンカレ問題における最後の空白地帯"
                            }
                        ]
    },
    {
        "id":  "thm_1424",
        "number":  1424,
        "ref_nums":  [
                         1424
                     ],
        "sec_num":  37,
        "section_ja":  "現代数学の到達点と未解決予想",
        "tier":  5,
        "tier_label":  "Open Conjecture",
        "tier_label_ja":  "未解決予想",
        "status":  "conjecture",
        "featured":  false,
        "title":  "Kakeya Hausdorff dimension conjecture in ℝⁿ",
        "title_ja":  "高次元ユークリッド空間における掛谷（Kakeya）ハウスドルフ次元予想",
        "formula":  "E \\subset \\mathbb{R}^n \\text{ contains a unit line segment in every direction } \\omega \\in S^{n-1} \\;\\;\\stackrel{?}{\\implies}\\;\\; \\dim_{\\mathcal{H}}(E) = n",
        "aha":  "Although Besicovitch showed that a subset of ℝⁿ containing a unit line segment in every direction can have arbitrarily small volume—and even Lebesgue measure zero for all n ≥ 2—the Kakeya conjecture asserts that every such Besicovitch set must have full Hausdorff and Minkowski dimension n (established in ℝ² by Davies and in ℝ³, remaining open for n ≥ 4), forming a central geometric problem underlying Stein\u0027s Fourier restriction and Bochner–Riesz conjectures.",
        "aha_ja":  "ℝⁿ（n ≥ 2）においてあらゆる方向の長さ 1 の線分を含む集合（ベシコヴィッチ集合）はルベーグ測度 0 をもちうるが、掛谷予想はそのような集合のハウスドルフ次元およびミンコフスキー次元が常に空間次元に等しい n であると主張する（n = 2, 3 で解決、n ≥ 4 で未解決）。高次元フーリエ制限予想やボホナー＝リース総和予想の基礎に位置する幾何解析の基本予想である。",
        "connections":  [
                            {
                                "concept_id":  "spc_fractals_geom",
                                "role":  "Conjectures full Hausdorff dimension dim_H(E) = n",
                                "role_ja":  "体積ゼロでもハウスドルフ次元は最大値 n になると予想"
                            },
                            {
                                "concept_id":  "spc_euclidean_line",
                                "role":  "Unit line segments pointing in every direction of S^{n-1}",
                                "role_ja":  "球面 S^{n-1} の全方向の単位線分を含む掛谷・ベシコヴィッチ集合"
                            },
                            {
                                "concept_id":  "chg_lebesgue_measure",
                                "role":  "Besicovitch sets have Lebesgue measure zero yet pack lines",
                                "role_ja":  "ルベーグ測度ゼロでありながら全方向の線分を詰め込む逆説"
                            },
                            {
                                "concept_id":  "fn_fourier",
                                "role":  "Implied by Stein\u0027s curved Fourier restriction conjecture",
                                "role_ja":  "高次元フーリエ制限予想やボホナー＝リース予想からの必然的帰結"
                            }
                        ]
    },
    {
        "id":  "thm_1425",
        "number":  1425,
        "ref_nums":  [
                         1425
                     ],
        "sec_num":  37,
        "section_ja":  "現代数学の到達点と未解決予想",
        "tier":  5,
        "tier_label":  "Open Conjecture",
        "tier_label_ja":  "未解決予想",
        "status":  "conjecture",
        "featured":  false,
        "title":  "Baum–Connes conjecture for operator K-theory",
        "title_ja":  "作用素環K理論におけるBaum–Connes予想",
        "formula":  "\\mu_r : K_*^G(\\underline{EG}) \\;\\;\\stackrel{?}{\\xrightarrow{\\sim}}\\;\\; K_*\\big(C_r^*(G)\\big)",
        "aha":  "For a second-countable locally compact group G, the Baum–Connes conjecture asserts that the analytic assembly map μ_r—taking G-equivariant Dirac Fredholm indices—is an isomorphism from the equivariant K-homology of the universal space for proper G-actions to the operator K-theory of the reduced group C*-algebra C*_r(G), linking equivariant topology to noncommutative harmonic analysis and implying both the Novikov higher-signature conjecture and the Kadison–Kaplansky idempotent conjecture.",
        "aha_ja":  "第二可算な局所コンパクト群 G に対し、固有 G 作用に対する普遍分類空間の同変 K ホモロジー（幾何・位相側）から被約群 C* 環 C*_r(G) の作用素 K 群（非可換調和解析側）への同変ディラック指数による組立写像 μ_r が同型写像になると主張する予想であり、ノヴィコフの高次符号数予想やカディソン＝カプランスキーの冪等元予想を帰結として含む。",
        "connections":  [
                            {
                                "concept_id":  "fn_cstar",
                                "role":  "Operator K-theory of reduced group C*-algebra C*_r(G)",
                                "role_ja":  "右辺の解析側を担う被約群 C*環 C*_r(G)"
                            },
                            {
                                "concept_id":  "spc_ktheory_bott",
                                "role":  "Topological K-homology bridged to analytic K-theory",
                                "role_ja":  "幾何学的Kホモロジーと作用素環の位相的K群を結ぶ組立写像"
                            },
                            {
                                "concept_id":  "spc_classifying_space",
                                "role":  "Universal space EG for proper actions of group G",
                                "role_ja":  "左辺の幾何側を担う群 G の固有作用に対する普遍分類空間"
                            },
                            {
                                "concept_id":  "fn_fredholm_op",
                                "role":  "Assembly map takes G-equivariant Dirac Fredholm index",
                                "role_ja":  "同変ディラック・フレドホルム作用素の高次指数による組立写像"
                            }
                        ]
    }
];