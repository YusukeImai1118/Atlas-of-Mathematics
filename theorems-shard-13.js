window.MATH_ATLAS_SHARD_13 = [
    {
        "id":  "thm_1001",
        "number":  1001,
        "ref_nums":  [
                         1001
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Nicomachus\u0027s theorem",
        "title_ja":  "ニコマコスの定理（立方数和と三角数の二乗）",
        "formula":  "\\sum_{k=1}^{n} k^3 = \\left(\\sum_{k=1}^{n} k\\right)^2 = \\left(\\frac{n(n+1)}{2}\\right)^2",
        "aha":  "The sum of the first n cubes, 1³ + 2³ + ⋯ + n³, equals the square of the n-th triangular number, as seen geometrically by partitioning a square of side 1 + 2 + ⋯ + n into nested L-shaped gnomons.",
        "aha_ja":  "1³+2³+…+n³ と立方数を順に足し合わせた和は、三角数 1+2+…+n の二乗に等しい。一辺が三角数の正方形をL字型のグノモン領域に分割することで図形的にも証明される。",
        "connections":  [
                            {
                                "concept_id":  "num_figurate",
                                "role":  "Sum of cubes equals squared triangular number",
                                "role_ja":  "立方数の和と三角数の二乗の一致"
                            },
                            {
                                "concept_id":  "num_natural",
                                "role":  "Exact polynomial identity on natural numbers",
                                "role_ja":  "自然数のべき和に潜む恒等式"
                            },
                            {
                                "concept_id":  "spc_polygons",
                                "role":  "Visual proof via L-shaped square gnomon tiling",
                                "role_ja":  "正方形のL字グノモン分割による図形証明"
                            },
                            {
                                "concept_id":  "logic_math_induction",
                                "role":  "Classic induction step (T_{n-1}+n)^2 - T_{n-1}^2 = n^3",
                                "role_ja":  "三角数漸化式による数学的帰納法"
                            }
                        ]
    },
    {
        "id":  "thm_1002",
        "number":  1002,
        "ref_nums":  [
                         1002
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Casting out nines (mod-9 digit-sum theorem)",
        "title_ja":  "九去法（各桁の和と9の剰余の合同定理）",
        "formula":  "\\sum_{i=0}^{k} d_i 10^i \\equiv \\sum_{i=0}^{k} d_i \\pmod{9}",
        "aha":  "Because 10 ≡ 1 (mod 9), every power of 10 is congruent to 1 modulo 9, reducing any base-10 integer to the sum of its digits modulo 9 for divisibility tests and arithmetic verification.",
        "aha_ja":  "10≡1 (mod 9) であるため10の累乗はすべて法9で1と合同になり、任意の十進整数を9で割った余りは各桁の数字の和を9で割った余りと一致する。四則演算の検算（九去法）や9の倍数判定の基礎となる。",
        "connections":  [
                            {
                                "concept_id":  "num_radix_expansion",
                                "role":  "Base-10 digits sum to residue modulo 9",
                                "role_ja":  "十進基数展開の各桁和への還元"
                            },
                            {
                                "concept_id":  "num_modular",
                                "role":  "Ring congruence 10^i ≡ 1^i = 1 (mod 9)",
                                "role_ja":  "10^i ≡ 1 (mod 9) の合同算術"
                            },
                            {
                                "concept_id":  "num_natural",
                                "role":  "Elementary checksum invariant on natural numbers",
                                "role_ja":  "自然数の四則演算検算不変量"
                            },
                            {
                                "concept_id":  "logic_relations",
                                "role":  "Congruence mod 9 as an equivalence relation",
                                "role_ja":  "9で割った余りによる同値関係"
                            }
                        ]
    },
    {
        "id":  "thm_1003",
        "number":  1003,
        "ref_nums":  [
                         1003
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Alternating digit-sum criterion for divisibility by 11",
        "title_ja":  "11の倍数の交代桁和判定法",
        "formula":  "\\sum_{i=0}^{k} d_i 10^i \\equiv \\sum_{i=0}^{k} (-1)^i d_i \\pmod{11}",
        "aha":  "Since 10 ≡ −1 (mod 11), powers of 10 alternate between +1 and −1 modulo 11, so a decimal integer is divisible by 11 if and only if the alternating sum of its digits is a multiple of 11.",
        "aha_ja":  "10≡−1 (mod 11) より10の累乗が法11で+1と−1を交互にとるため、十進整数の各桁を下位から交互に足し引きした交代和によって11の倍数であるか否かを判定できる。",
        "connections":  [
                            {
                                "concept_id":  "num_radix_expansion",
                                "role":  "Alternating sign sum over decimal digits",
                                "role_ja":  "十進基数展開の交代桁和"
                            },
                            {
                                "concept_id":  "num_divisor",
                                "role":  "Necessary and sufficient criterion for 11 | N",
                                "role_ja":  "11を約数にもつ必要十分条件"
                            },
                            {
                                "concept_id":  "num_modular",
                                "role":  "Oscillating powers 10^i ≡ (-1)^i (mod 11)",
                                "role_ja":  "法11における (-1)^i の符号振動"
                            }
                        ]
    },
    {
        "id":  "thm_1004",
        "number":  1004,
        "ref_nums":  [
                         1004
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "GCD–LCM product theorem",
        "title_ja":  "最大公約数と最小公倍数の積の定理",
        "formula":  "\\gcd(a, b) \\cdot \\operatorname{lcm}(a, b) = a \\cdot b \\qquad (a, b \\in \\mathbb{Z}_{\u003e0})",
        "aha":  "Because min(α, β) + max(α, β) = α + β holds independently at every prime exponent, the product of the greatest common divisor and the least common multiple of two positive integers equals their product ab.",
        "aha_ja":  "素因数ごとの指数に対して min(α,β)+max(α,β)=α+β が成り立つことから、2つの正の整数の最大公約数と最小公倍数の積は元の2数の積 ab に一致する。",
        "connections":  [
                            {
                                "concept_id":  "num_gcd_lcm",
                                "role":  "Prime-exponent min meets max in gcd·lcm = ab",
                                "role_ja":  "素因数指数の最小値としての最大公約数"
                            },
                            {
                                "concept_id":  "num_lcm",
                                "role":  "Dual least common multiple via prime-exponent max",
                                "role_ja":  "素因数指数の最大値としての最小公倍数"
                            },
                            {
                                "concept_id":  "num_factorization",
                                "role":  "Componentwise identity min + max = sum on primes",
                                "role_ja":  "素因数分解の指数における min+max 恒等式"
                            },
                            {
                                "concept_id":  "logic_lattice",
                                "role":  "Distributive divisibility lattice meet-join law",
                                "role_ja":  "整除関係がなす分配束の結びと交わり"
                            }
                        ]
    },
    {
        "id":  "thm_1005",
        "number":  1005,
        "ref_nums":  [
                         1005
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Bézout\u0027s arithmetic identity",
        "title_ja":  "ベズーの等式（一次不定方程式の可解条件）",
        "formula":  "\\forall a, b \\in \\mathbb{Z},\\; \\exists x, y \\in \\mathbb{Z} : a x + b y = \\gcd(a, b)",
        "aha":  "Back-substituting the remainders in Euclid\u0027s division algorithm expresses gcd(a, b) as an explicit integer linear combination ax + by, providing the foundation for modular inverses, linear Diophantine equations, and principal ideals.",
        "aha_ja":  "ユークリッドの互除法の余りを逆向きに辿ることで最大公約数 gcd(a,b) は整数係数の一次結合 ax+by として表され、法逆元の構成や一次不定方程式の可解条件を与える。",
        "connections":  [
                            {
                                "concept_id":  "num_gcd_lcm",
                                "role":  "Smallest positive linear combination equals gcd(a,b)",
                                "role_ja":  "最小正線形結合としての最大公約数"
                            },
                            {
                                "concept_id":  "num_integers",
                                "role":  "Integer coefficients (x, y) via back-substitution",
                                "role_ja":  "整数係数の線形結合による表現"
                            },
                            {
                                "concept_id":  "cmp_algorithms",
                                "role":  "Constructive extended Euclidean algorithm",
                                "role_ja":  "拡張ユークリッド互除法アルゴリズム"
                            },
                            {
                                "concept_id":  "str_ideal",
                                "role":  "Principal ideal generation aℤ + bℤ = gcd(a,b)ℤ",
                                "role_ja":  "整数環の単項イデアル生成 aℤ+bℤ=dℤ"
                            }
                        ]
    },
    {
        "id":  "thm_1006",
        "number":  1006,
        "ref_nums":  [
                         1006
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Lamé\u0027s theorem on Euclidean algorithm complexity",
        "title_ja":  "ラメの定理（ユークリッド互除法の手数上界）",
        "formula":  "a \u003e b \\ge 1,\\; \\text{EuclidSteps}(a,b) = k \\implies b \\ge F_{k+1} \\implies k \\le 5\\,\\lceil \\log_{10} b \\rceil",
        "aha":  "Consecutive Fibonacci numbers form the slowest-decreasing worst-case inputs for Euclid\u0027s algorithm, establishing in 1844 that computing the GCD requires at most five times the number of decimal digits of the smaller input.",
        "aha_ja":  "ユークリッドの互除法で除算回数が最大となる最悪入力は隣り合うフィボナッチ数の組であり、除算の回数は小さい方の数の十進桁数の5倍以下で抑えられることを示す。",
        "connections":  [
                            {
                                "concept_id":  "num_fibonacci",
                                "role":  "Consecutive Fibonacci pairs realize worst-case steps",
                                "role_ja":  "最悪手数を達成する隣接フィボナッチ数"
                            },
                            {
                                "concept_id":  "num_gcd_lcm",
                                "role":  "Logarithmic termination of Euclidean GCD division",
                                "role_ja":  "最大公約数計算の対数的ステップ上界"
                            },
                            {
                                "concept_id":  "cmp_asymptotic_time",
                                "role":  "First historical O(log b) time-complexity bound",
                                "role_ja":  "史上初の対数時間計算量 O(log b) 評価"
                            },
                            {
                                "concept_id":  "num_golden_ratio",
                                "role":  "Base-φ exponential growth of minimal inputs F_{k+1}",
                                "role_ja":  "黄金比 φ のべき成長による桁数換算"
                            }
                        ]
    },
    {
        "id":  "thm_1007",
        "number":  1007,
        "ref_nums":  [
                         1007
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Sylvester–Frobenius two-coin theorem",
        "title_ja":  "シルベスター＝フロベニウスの硬貨定理",
        "formula":  "\\gcd(a,b)=1 \\implies g(a,b) = ab - a - b,\\qquad |\\mathbb{N} \\setminus (a\\mathbb{N}+b\\mathbb{N})| = \\frac{(a-1)(b-1)}{2}",
        "aha":  "Given coins of two coprime denominations a and b, the largest integer amount that cannot be formed as a nonnegative integer combination ax + by is ab − a − b, and exactly half of the integers in [0, ab − a − b] are representable.",
        "aha_ja":  "互いに素な2種類の正整数 a, b の非負整数結合 ax+by として表せない最大の整数は ab−a−b であり、0 から ab−a−b までの整数のちょうど半分が表現可能、半分が表現不可能となる。",
        "connections":  [
                            {
                                "concept_id":  "num_coprime",
                                "role":  "Coprime coin denominations gcd(a,b) = 1",
                                "role_ja":  "互いに素な2種類の硬貨額面"
                            },
                            {
                                "concept_id":  "num_diophantine",
                                "role":  "Nonnegative integer solvability of ax + by = n",
                                "role_ja":  "非負整数解をもつ一次ディオファントス方程式"
                            },
                            {
                                "concept_id":  "num_natural",
                                "role":  "Exact count (a-1)(b-1)/2 of unpayable naturals",
                                "role_ja":  "表現不可能な自然数の個数 (a-1)(b-1)/2"
                            },
                            {
                                "concept_id":  "str_semigroup",
                                "role":  "Frobenius conductor of a 2-generator numerical semigroup",
                                "role_ja":  "2元生成の数値半群における導手（最大欠落元）"
                            }
                        ]
    },
    {
        "id":  "thm_1008",
        "number":  1008,
        "ref_nums":  [
                         1008
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Beatty\u0027s complementary sequence theorem",
        "title_ja":  "ビーティの定理（無理数フロア数列の相補分割）",
        "formula":  "\\alpha, \\beta \\in \\mathbb{R}_{\u003e1} \\setminus \\mathbb{Q},\\; \\frac{1}{\\alpha} + \\frac{1}{\\beta} = 1 \\implies \\{\\lfloor n\\alpha \\rfloor\\}_{n\\ge 1} \\sqcup \\{\\lfloor n\\beta \\rfloor\\}_{n\\ge 1} = \\mathbb{Z}_{\u003e0}",
        "aha":  "Two positive irrational numbers α and β whose reciprocals sum to 1 (such as φ and φ²) generate floor sequences ⌊nα⌋ and ⌊nβ⌋ that partition all positive integers into two disjoint sets without gaps or overlaps.",
        "aha_ja":  "逆数の和が1となる2つの正の無理数 α, β（例えば黄金比 φ と φ²）に対し、フロア数列 ⌊nα⌋ と ⌊nβ⌋ は重複も漏れもなく正の整数全体を2つの互いに素な集合へと分割する。",
        "connections":  [
                            {
                                "concept_id":  "num_irrationals",
                                "role":  "Irrationality avoids integer boundary collisions",
                                "role_ja":  "無理数性による整数境界での衝突回避"
                            },
                            {
                                "concept_id":  "num_natural",
                                "role":  "Exact disjoint partition of all positive integers",
                                "role_ja":  "すべての自然数の漏れ・重複なき二分割"
                            },
                            {
                                "concept_id":  "logic_sets",
                                "role":  "Complementary set partition B_α ⊔ B_β = ℕ",
                                "role_ja":  "相補的な2つの集合による直和分割"
                            },
                            {
                                "concept_id":  "chg_sequences",
                                "role":  "Density balance 1/α + 1/β = 1 of floor sequences",
                                "role_ja":  "密度和1を満たす無限数列の噛み合い"
                            }
                        ]
    },
    {
        "id":  "thm_1009",
        "number":  1009,
        "ref_nums":  [
                         1009
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Zeckendorf\u0027s Fibonacci representation theorem",
        "title_ja":  "ゼッケンドルフの定理（非隣接フィボナッチ表現の一意性）",
        "formula":  "\\forall N \\in \\mathbb{Z}_{\u003e0},\\; \\exists!\\, (c_2,\\dots,c_m) \\in \\{0,1\\}^{m-1} \\text{ with } c_i c_{i+1} = 0 : N = \\sum_{i=2}^{m} c_i F_i",
        "aha":  "Every positive integer admits a unique representation as a sum of non-consecutive Fibonacci numbers, obtained greedily by repeatedly subtracting the largest Fibonacci number not exceeding the remainder.",
        "aha_ja":  "すべての正の整数は隣り合わない相異なるフィボナッチ数の和として一意に表され、その表現は残りの数以下の最大のフィボナッチ数を貪欲法で順次引くことで得られる。",
        "connections":  [
                            {
                                "concept_id":  "num_fibonacci",
                                "role":  "Non-consecutive Fibonacci numbers as numeration basis",
                                "role_ja":  "非隣接フィボナッチ数を基底とする記数法"
                            },
                            {
                                "concept_id":  "num_natural",
                                "role":  "Unique canonical representation of every natural number",
                                "role_ja":  "あらゆる自然数に対する一意標準表現"
                            },
                            {
                                "concept_id":  "num_zero",
                                "role":  "Adjacency-free constraint c_i c_{i+1} = 0 on 0-1 digits",
                                "role_ja":  "隣接積 c_i c_{i+1} = 0（連続1の禁止）制約"
                            },
                            {
                                "concept_id":  "cmp_algorithms",
                                "role":  "Greedy largest-fit subtraction algorithm",
                                "role_ja":  "最大フィボナッチ数を順に引く貪欲アルゴリズム"
                            }
                        ]
    },
    {
        "id":  "thm_1010",
        "number":  1010,
        "ref_nums":  [
                         1010
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Cassini\u0027s Fibonacci identity",
        "title_ja":  "カッシーニのフィボナッチ恒等式",
        "formula":  "F_{n+1} F_{n-1} - F_n^2 = (-1)^n = \\det \\begin{pmatrix} 1 \u0026 1 \\\\ 1 \u0026 0 \\end{pmatrix}^n",
        "aha":  "Taking the determinant of the n-th power of the 2×2 Fibonacci matrix [[1,1],[1,0]] (whose determinant is −1) yields F_{n+1}F_{n-1} − F_n² = (−1)^n, accounting for the ±1 area discrepancy when dissecting an F_n × F_n square into an F_{n+1} × F_{n-1} rectangle.",
        "aha_ja":  "行列式が −1 である基本行列 [[1,1],[1,0]] のn乗の行列式をとることで F_{n+1}F_{n-1}−F_n²=(−1)^n が導かれ、一辺 F_n の正方形を F_{n+1}×F_{n-1} の長方形へ分割再配置した際に生じる面積 ±1 の差を説明する。",
        "connections":  [
                            {
                                "concept_id":  "num_fibonacci",
                                "role":  "Alternating ±1 gap between F_{n+1}F_{n-1} and F_n^2",
                                "role_ja":  "隣接フィボナッチ数の積と二乗の±1差"
                            },
                            {
                                "concept_id":  "str_determinants",
                                "role":  "Multiplicativity det(Q^n) = (det Q)^n = (-1)^n",
                                "role_ja":  "行列式の乗法性 det(Q^n) = (-1)^n による1行証明"
                            },
                            {
                                "concept_id":  "str_linear",
                                "role":  "Powers of the 2×2 Fibonacci companion matrix Q",
                                "role_ja":  "2×2フィボナッチ同伴行列のべき乗表現"
                            }
                        ]
    },
    {
        "id":  "thm_1011",
        "number":  1011,
        "ref_nums":  [
                         1011
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Binet\u0027s closed-form Fibonacci formula",
        "title_ja":  "ビネの公式（フィボナッチ数の一般項）",
        "formula":  "F_n = \\frac{\\varphi^n - \\psi^n}{\\sqrt{5}}, \\qquad \\varphi = \\frac{1+\\sqrt{5}}{2},\\; \\psi = \\frac{1-\\sqrt{5}}{2}",
        "aha":  "Diagonalizing the recurrence F_{n+1} = F_n + F_{n-1} expresses every integer Fibonacci number in terms of powers of the golden ratio φ and its conjugate ψ = 1 − φ; since |ψ| \u003c 1, F_n equals φ^n / √5 rounded to the nearest integer.",
        "aha_ja":  "線形漸化式 F_{n+1}=F_n+F_{n-1} の特性根である黄金比 φ と共役根 ψ のべき乗差から √5 が相殺して整数 F_n の閉形式が得られ、|ψ|\u003c1 であることから F_n は φ^n/√5 に最も近い整数と一致する。",
        "connections":  [
                            {
                                "concept_id":  "num_fibonacci",
                                "role":  "Exact non-recursive closed form for F_n",
                                "role_ja":  "漸化式を解いたフィボナッチ数の閉形式"
                            },
                            {
                                "concept_id":  "num_golden_ratio",
                                "role":  "Galois-conjugate eigenvalues φ and ψ = 1 - φ",
                                "role_ja":  "黄金比 φ と共役根 ψ のべき乗差"
                            },
                            {
                                "concept_id":  "str_vec_spaces",
                                "role":  "Eigenvalue diagonalization of linear recurrence",
                                "role_ja":  "線形漸化式同伴行列の固有値対角化"
                            },
                            {
                                "concept_id":  "num_algebraic_int",
                                "role":  "Cancellation of √5 in quadratic ring ℤ[φ]",
                                "role_ja":  "二次体の代数的整数環 ℤ[φ] における共役相殺"
                            }
                        ]
    },
    {
        "id":  "thm_1012",
        "number":  1012,
        "ref_nums":  [
                         1012
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Fibonacci GCD divisibility theorem",
        "title_ja":  "フィボナッチ数の最大公約数定理",
        "formula":  "\\gcd(F_m, F_n) = F_{\\gcd(m, n)} \\qquad (m, n \\ge 1)",
        "aha":  "The Fibonacci sequence is a strong divisibility sequence: applying the addition identity F_{m+n} = F_{m-1}F_n + F_m F_{n+1} mirrors Euclid\u0027s algorithm directly onto the indices m and n, yielding gcd(F_m, F_n) = F_{gcd(m,n)}.",
        "aha_ja":  "フィボナッチ数の最大公約数は添字の最大公約数に対応するフィボナッチ数と一致する。加法公式 F_{m+n}=F_{m-1}F_n+F_m F_{n+1} を通じて、ユークリッドの互除法がそのまま添字 m, n の互除法へと帰着される。",
        "connections":  [
                            {
                                "concept_id":  "num_fibonacci",
                                "role":  "Strong divisibility sequence commuting with gcd",
                                "role_ja":  "最大公約数と可換な強整除フィボナッチ列"
                            },
                            {
                                "concept_id":  "num_gcd_lcm",
                                "role":  "Euclidean remainder descent on indices (m, n)",
                                "role_ja":  "添字の最大公約数へのユークリッド互除還元"
                            },
                            {
                                "concept_id":  "num_divisor",
                                "role":  "Exact index divisibility m | n ⇔ F_m | F_n (m ≥ 3)",
                                "role_ja":  "添字の約数関係とフィボナッチ数の整除同値"
                            }
                        ]
    },
    {
        "id":  "thm_1013",
        "number":  1013,
        "ref_nums":  [
                         1013
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Lucas\u0027s binomial congruence theorem",
        "title_ja":  "リュカの二項係数合同定理",
        "formula":  "m = \\sum_{i=0}^{k} m_i p^i,\\; n = \\sum_{i=0}^{k} n_i p^i \\implies \\binom{m}{n} \\equiv \\prod_{i=0}^{k} \\binom{m_i}{n_i} \\pmod{p}",
        "aha":  "From the mod-p Frobenius identity (1 + x)^p ≡ 1 + x^p (mod p), a binomial coefficient C(m, n) modulo a prime p factors into the product of binomial coefficients of the base-p digits of m and n, producing the Sierpiński self-similar pattern in Pascal\u0027s triangle modulo 2.",
        "aha_ja":  "標数pにおける恒等式 (1+x)^p≡1+x^p (mod p) により、二項係数の法pでの剰余はp進展開の各桁に対する二項係数の積へと分解される。パスカルの三角形を法2で塗り分けた際にシェルピンスキー型の自己相似構造が現れる根拠を与える。",
        "connections":  [
                            {
                                "concept_id":  "cmp_combinatorics",
                                "role":  "Digitwise factorization of binomial coefficients mod p",
                                "role_ja":  "二項係数の法pでの桁別積分解"
                            },
                            {
                                "concept_id":  "num_primes",
                                "role":  "Frobenius identity (1+x)^p ≡ 1+x^p modulo prime p",
                                "role_ja":  "素数法における (1+x)^p ≡ 1+x^p の成立"
                            },
                            {
                                "concept_id":  "num_radix_expansion",
                                "role":  "Base-p digit comparison m_i vs n_i",
                                "role_ja":  "p進基数展開の各桁による判定"
                            },
                            {
                                "concept_id":  "spc_self_similar_fractal",
                                "role":  "Generates Sierpiński gasket in Pascal\u0027s triangle mod p",
                                "role_ja":  "パスカルの三角形に現れる自己相似フラクタル"
                            }
                        ]
    },
    {
        "id":  "thm_1014",
        "number":  1014,
        "ref_nums":  [
                         1014
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Kummer\u0027s p-adic carry theorem for binomial coefficients",
        "title_ja":  "クンマーの定理（二項係数のp進付値と繰り上がり回数）",
        "formula":  "v_p\\!\\left(\\binom{m+n}{m}\\right) = \\frac{s_p(m) + s_p(n) - s_p(m+n)}{p - 1} = \\#\\{\\text{carries in } m + n \\text{ in base } p\\}",
        "aha":  "The exact exponent of a prime p dividing the binomial coefficient C(m+n, m) equals the number of carries that occur when m and n are added in base p.",
        "aha_ja":  "二項係数 C(m+n, m) を割り切る素数 p の最大のべき指数（p進付値）は、m と n をp進法で加算したときに生じる繰り上がりの総回数に一致する。",
        "connections":  [
                            {
                                "concept_id":  "num_padic_valuation",
                                "role":  "Exact p-adic valuation of binomial coefficients",
                                "role_ja":  "二項係数の厳密なp進付値"
                            },
                            {
                                "concept_id":  "cmp_combinatorics",
                                "role":  "Prime-power divisibility of C(m+n, m)",
                                "role_ja":  "組合せ数 C(m+n, m) の素べき整除性"
                            },
                            {
                                "concept_id":  "num_radix_expansion",
                                "role":  "Counts column carries in base-p addition",
                                "role_ja":  "p進基数展開の筆算における繰り上がり回数"
                            }
                        ]
    },
    {
        "id":  "thm_1015",
        "number":  1015,
        "ref_nums":  [
                         1015
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Wolstenholme\u0027s congruence theorem",
        "title_ja":  "ウォルステンホルムの定理（調和数と二項係数の法p³合同式）",
        "formula":  "p \\ge 5 \\text{ prime} \\implies \\binom{2p-1}{p-1} \\equiv 1 \\pmod{p^3} \\;\\land\\; p^2 \\mid \\operatorname{num}\\!\\left(\\sum_{k=1}^{p-1}\\frac{1}{k}\\right)",
        "aha":  "For every prime p ≥ 5, pairing symmetric harmonic terms 1/k + 1/(p−k) = p/(k(p−k)) yields an additional factor of p, so p² divides the numerator of the harmonic sum H_{p-1} and C(2p−1, p−1) ≡ 1 (mod p³).",
        "aha_ja":  "5以上の任意の素数 p に対し、調和和 1+1/2+…+1/(p−1) の既約分子は p² で割り切れ、これに対応して二項係数 C(2p−1, p−1) は法 p³ で 1 と合同になる。",
        "connections":  [
                            {
                                "concept_id":  "num_primes",
                                "role":  "Holds for every prime p ≥ 5 (conjectured to characterize primes)",
                                "role_ja":  "5以上の素数で成立する高次超合同式"
                            },
                            {
                                "concept_id":  "num_modular",
                                "role":  "Modulo p^3 supercongruence beyond Lucas mod p",
                                "role_ja":  "法 p³ に達する高次の合同精度"
                            },
                            {
                                "concept_id":  "cmp_combinatorics",
                                "role":  "Central binomial coefficient C(2p-1, p-1)",
                                "role_ja":  "中心二項係数 C(2p-1, p-1) の剰余構造"
                            },
                            {
                                "concept_id":  "num_rationals",
                                "role":  "p^2 divides numerator of harmonic rational sum H_{p-1}",
                                "role_ja":  "有理調和和 H_{p-1} の既約分子の p² 整除性"
                            }
                        ]
    },
    {
        "id":  "thm_1016",
        "number":  1016,
        "ref_nums":  [
                         1016
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Divisor-pairing square parity theorem",
        "title_ja":  "約数の個数の偶奇と完全平方数の特徴づけ",
        "formula":  "d(n) = |\\{k \\in \\mathbb{N} : k \\mid n\\}| \\equiv 1 \\pmod{2} \\iff \\exists m \\in \\mathbb{N} : n = m^2",
        "aha":  "Divisors of a positive integer n pair up under the involution k ↔ n/k except when k = n/k; hence n has an odd number of divisors (leaving bulb n lit in the classic divisor-toggling process) if and only if n is a perfect square.",
        "aha_ja":  "正整数 n の約数は d ↔ n/d の対合によって2個ずつ対をなすが、d=√n となる場合に限り単独の不動点が残る。したがって約数の個数が奇数となる自然数は完全平方数に限られる。",
        "connections":  [
                            {
                                "concept_id":  "num_divisor",
                                "role":  "Involutive divisor pairing d ↔ n/d leaves √n unpaired",
                                "role_ja":  "約数の対合ペア d ↔ n/d と平方根の孤立"
                            },
                            {
                                "concept_id":  "num_parity",
                                "role":  "Odd divisor count d(n) characterizes perfect squares",
                                "role_ja":  "約数の個数の偶奇性による平方数判定"
                            },
                            {
                                "concept_id":  "num_composite",
                                "role":  "Non-square composites always have even divisor count",
                                "role_ja":  "非平方の合成数が必ず偶数個の約数をもつ性質"
                            },
                            {
                                "concept_id":  "fn_bijection",
                                "role":  "Fixed points of involution f(d) = n/d determine parity",
                                "role_ja":  "対合全単射 f(d)=n/d の不動点による偶奇決定"
                            }
                        ]
    },
    {
        "id":  "thm_1017",
        "number":  1017,
        "ref_nums":  [
                         1017
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Euclid–Euler even perfect number theorem",
        "title_ja":  "ユークリッド＝オイラーの偶数完全数定理",
        "formula":  "N \\in 2\\mathbb{N} \\text{ satisfies } \\sigma(N) = 2N \\iff N = 2^{p-1}(2^p - 1) \\text{ with } 2^p - 1 \\text{ a Mersenne prime}",
        "aha":  "Euclid showed that every Mersenne prime 2^p − 1 yields an even perfect number 2^{p-1}(2^p − 1) (such as 6, 28, 496, 8128), and Euler later proved the converse via the multiplicativity of the divisor-sum function σ(n): every even perfect number has this exact form.",
        "aha_ja":  "ユークリッドはメルセンヌ素数 2^p−1 から完全数 2^{p-1}(2^p−1) が得られることを示し、後にオイラーが約数和関数 σ(n) の乗法性を用いて、偶数の完全数がすべてこの形に限られることを証明した。",
        "connections":  [
                            {
                                "concept_id":  "num_divisor",
                                "role":  "Perfect balance σ(N) = 2N of sum of proper divisors",
                                "role_ja":  "自分以外の全約数の和が自身に等しい完全数"
                            },
                            {
                                "concept_id":  "num_primes",
                                "role":  "One-to-one correspondence with Mersenne primes 2^p - 1",
                                "role_ja":  "メルセンヌ素数 2^p - 1 との一対一対応"
                            },
                            {
                                "concept_id":  "num_arith_funcs",
                                "role":  "Multiplicativity σ(2^{p-1} q) = (2^p - 1) σ(q)",
                                "role_ja":  "乗法的数論関数 σ(n) の因数分解による証明"
                            },
                            {
                                "concept_id":  "cmp_binary",
                                "role":  "Binary form 11…100…0_2 of p ones followed by p-1 zeros",
                                "role_ja":  "二進表現で1がp個・0がp-1個並ぶ規則的構造"
                            }
                        ]
    },
    {
        "id":  "thm_1018",
        "number":  1018,
        "ref_nums":  [
                         1018
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Open Conjecture",
        "tier_label_ja":  "未解決予想",
        "status":  "conjecture",
        "featured":  false,
        "title":  "Erdős–Straus Egyptian fraction conjecture",
        "title_ja":  "エルデシュ＝シュトラウスのエジプト分数予想",
        "formula":  "\\forall n \\ge 2,\\quad \\exists\\, x,y,z \\in \\mathbb{N} : \\frac{4}{n} = \\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z}",
        "aha":  "Motivated by ancient Egyptian unit-fraction representations, Erdős and Straus conjectured in 1948 that 4/n can always be expressed as the sum of three positive unit fractions 1/x + 1/y + 1/z for every integer n ≥ 2; verified past 10^{17}, the general case remains open.",
        "aha_ja":  "2以上のすべての自然数 n に対して、分数 4/n は3つの正の単位分数の和 1/x + 1/y + 1/z として表せるという1948年の予想。数値的には 10^{17} を超える範囲まで検証されているが、一般の証明は未解決である。",
        "connections":  [
                            {
                                "concept_id":  "num_rationals",
                                "role":  "Decomposition of 4/n into three unit fractions",
                                "role_ja":  "有理数 4/n の3単位分数和への分解"
                            },
                            {
                                "concept_id":  "num_natural",
                                "role":  "Positive integer denominators x, y, z",
                                "role_ja":  "自然数分母 x, y, z の存在問題"
                            },
                            {
                                "concept_id":  "num_composite",
                                "role":  "Reduces to prime moduli covering congruences",
                                "role_ja":  "合成数での帰着と剰余被覆系への還元"
                            },
                            {
                                "concept_id":  "num_diophantine",
                                "role":  "4xyz = n(xy + yz + zx) Diophantine surface",
                                "role_ja":  "3変数ディオファントス方程式 4xyz=n(xy+yz+zx)"
                            }
                        ]
    },
    {
        "id":  "thm_1019",
        "number":  1019,
        "ref_nums":  [
                         1019
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Benford\u0027s logarithmic first-digit law",
        "title_ja":  "ベンフォードの法則（先頭桁の対数分布則）",
        "formula":  "\\mathbb{P}(\\text{first digit} = d) = \\log_{10}\\!\\left(1 + \\frac{1}{d}\\right) \\quad (d \\in \\{1,\\dots,9\\},\\; P(1) \\approx 30.1\\%)",
        "aha":  "Across multi-scale empirical datasets and exponential sequences such as 2^n, leading decimal digit 1 occurs about 30.1% of the time while 9 occurs 4.6%, reflecting scale invariance of the mantissa and Weyl\u0027s equidistribution of n log₁₀ 2 modulo 1.",
        "aha_ja":  "河川の長さや財務データ、2の累乗列などの最上位桁の数字は一様分布ではなく、1が約30.1%、9が約4.6%の対数分布 log₁₀(1+1/d) に従う。スケール不変性および常用対数の小数部の一様分布に由来する法則である。",
        "connections":  [
                            {
                                "concept_id":  "num_radix_expansion",
                                "role":  "Leading significant decimal digit d ∈ {1,…,9}",
                                "role_ja":  "十進基数展開における最上位数字の出現頻度"
                            },
                            {
                                "concept_id":  "fn_logarithm",
                                "role":  "Uniform mantissa log_10(X) mod 1 yields log(1 + 1/d)",
                                "role_ja":  "常用対数の仮数部の一様性が導く対数法則"
                            },
                            {
                                "concept_id":  "chn_prob_dist",
                                "role":  "Unique scale-invariant first-digit probability law",
                                "role_ja":  "単位換算（スケール変換）不変な唯一の確率分布"
                            },
                            {
                                "concept_id":  "chg_ergodic",
                                "role":  "Irrational circle rotation x ↦ x + log_10(a) mod 1",
                                "role_ja":  "無理数回転エルゴード変換による2^n列での厳密成立"
                            }
                        ]
    },
    {
        "id":  "thm_1020",
        "number":  1020,
        "ref_nums":  [
                         1020
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Kaprekar\u0027s 6174 convergence theorem",
        "title_ja":  "カプレカ定数6174の収束定理",
        "formula":  "K(x) = x_{\\downarrow} - x_{\\uparrow} \\implies \\forall x \\in \\{0000,\\dots,9999\\}\\setminus\\{aaaa\\},\\; K^{(m)}(x) = 6174 \\text{ for } m \\le 7",
        "aha":  "For every 4-digit base-10 number with at least two distinct digits, repeatedly subtracting the digits sorted ascending from the digits sorted descending reaches the unique fixed point 7641 − 1467 = 6174 in at most 7 iterations.",
        "aha_ja":  "全桁が同一数字であるものを除く任意の4桁の十進数に対し、各桁を降順に並べた数から昇順に並べた数を引く操作を反復すると、高々7ステップ以内に一意な不動点 7641−1467=6174 に到達する。",
        "connections":  [
                            {
                                "concept_id":  "num_radix_expansion",
                                "role":  "Four-digit base-10 sorting difference operator",
                                "role_ja":  "4桁の十進基数展開における桁ソート差演算"
                            },
                            {
                                "concept_id":  "chg_dynamics",
                                "role":  "Global discrete-time attractor fixed point 6174",
                                "role_ja":  "高々7ステップで大域収束する離散力学系の不動点"
                            },
                            {
                                "concept_id":  "cmp_permutation",
                                "role":  "Descending vs ascending digit permutations",
                                "role_ja":  "4つの数字の降順・昇順順列の差"
                            }
                        ]
    },
    {
        "id":  "thm_1021",
        "number":  1021,
        "ref_nums":  [
                         1021
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Decimal termination and repeating-period theorem",
        "title_ja":  "有理数の有限小数・循環小数周期定理",
        "formula":  "\\gcd(a,b)=1,\\; b = 2^\\alpha 5^\\beta m\\; (\\gcd(m,10)=1) \\implies \\text{preperiod}=\\max(\\alpha,\\beta),\\; \\text{period}=\\operatorname{ord}_m(10) \\mid \\varphi(m)",
        "aha":  "A reduced fraction a/b terminates in base 10 if and only if b has no prime factors other than 2 and 5; otherwise its decimal expansion is eventually periodic with period equal to the multiplicative order of 10 modulo the coprime factor m of b (such as period 6 for 1/7 = 0.142857…).",
        "aha_ja":  "既約分数 a/b が十進法で有限小数となるのは分母 b の素因数が2と5のみである場合に限られ、それ以外では10と互いに素な因子 m に対する10の乗法位数 ord_m(10) を最小周期とする循環小数となる。",
        "connections":  [
                            {
                                "concept_id":  "num_rationals",
                                "role":  "Characterizes rational numbers by periodic decimals",
                                "role_ja":  "循環・有限小数による有理数の完全特徴づけ"
                            },
                            {
                                "concept_id":  "num_radix_expansion",
                                "role":  "Preperiod max(α,β) and repeating decimal block",
                                "role_ja":  "十進展開の非循環部と循環節の長さを決定"
                            },
                            {
                                "concept_id":  "num_unit_group_mod",
                                "role":  "Period equals multiplicative order ord_m(10)",
                                "role_ja":  "既約剰余類群 (ℤ/mℤ)^× における10の位数"
                            },
                            {
                                "concept_id":  "num_lcm",
                                "role":  "Composite-modulus period via LCM of prime-power orders",
                                "role_ja":  "素べき法ごとの周期の最小公倍数による合成数周期"
                            }
                        ]
    },
    {
        "id":  "thm_1022",
        "number":  1022,
        "ref_nums":  [
                         1022
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Farey sequence mediant \u0026 Ford circles tangency theorem",
        "title_ja":  "ファレイ数列の中間分数・隣接行列式1とフォードの円の接円定理",
        "formula":  "\\frac{a}{b} \u003c \\frac{c}{d} \\text{ adjacent in } \\mathcal{F}_n \\implies b c - a d = 1 \\;\\land\\; \\text{Ford circles } C\\!\\left(\\frac{a}{b},\\frac{1}{2b^2}\\right), C\\!\\left(\\frac{c}{d},\\frac{1}{2d^2}\\right) \\text{ are tangent}",
        "aha":  "Adjacent reduced fractions a/b \u003c c/d in any Farey sequence satisfy bc − ad = 1, have their mediant (a+c)/(b+d) as the first fraction appearing between them, and correspond geometrically to mutually tangent Ford circles resting on the real axis.",
        "aha_ja":  "分母 n 以下の既約分数を昇順に並べたファレイ数列において隣接する a/b, c/d は常に bc−ad=1 を満たし、両者の間に最初に現れる既約分数は中間分数 (a+c)/(b+d) となる。幾何学的には実軸上で互いに外接するフォードの円として表される。",
        "connections":  [
                            {
                                "concept_id":  "num_rationals",
                                "role":  "Ordered Farey fractions and mediant (a+c)/(b+d)",
                                "role_ja":  "既約有理数の順序配列と中間分数生成"
                            },
                            {
                                "concept_id":  "num_coprime",
                                "role":  "Unimodular neighbor condition bc - ad = 1",
                                "role_ja":  "互いに素な隣接分数対の bc - ad = 1 条件"
                            },
                            {
                                "concept_id":  "spc_circles",
                                "role":  "Mutually tangent horocyclic Ford circles",
                                "role_ja":  "数直線上で互いに外接し合うフォードの円族"
                            },
                            {
                                "concept_id":  "str_determinants",
                                "role":  "SL_2(ℤ) determinant invariant of Farey intervals",
                                "role_ja":  "2×2整数行列の行列式1（SL₂(ℤ)）不変量"
                            }
                        ]
    },
    {
        "id":  "thm_1023",
        "number":  1023,
        "ref_nums":  [
                         1023
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Stern–Brocot tree bijection with positive rationals",
        "title_ja":  "スターン＝ブロコット木と正の有理数の全単射定理",
        "formula":  "\\Phi_{\\mathrm{SB}} : \\{\\mathrm{L},\\mathrm{R}\\}^* \\xrightarrow{\\sim} \\mathbb{Q}_{\u003e0}, \\qquad \\mathrm{R}^{a_0}\\mathrm{L}^{a_1}\\cdots \\longleftrightarrow [a_0; a_1, \\dots, 1]",
        "aha":  "Repeatedly inserting mediants (a+c)/(b+d) starting from 0/1 and 1/0 generates an infinite binary search tree containing every positive rational number in lowest terms once, where the Left/Right path run-lengths encode its continued fraction expansion.",
        "aha_ja":  "0/1 と 1/0 の間に中間分数 (a+c)/(b+d) を反復挿入すると、すべての正の有理数が既約分数の形でちょうど1度ずつ現れる無限二分探索木が構成され、根からの左右移動の連続回数が連分数展開の係数と対応する。",
        "connections":  [
                            {
                                "concept_id":  "num_rationals",
                                "role":  "Every positive rational appears once in lowest terms",
                                "role_ja":  "すべての正の有理数が既約分数として一意出現"
                            },
                            {
                                "concept_id":  "cmp_tree",
                                "role":  "Infinite binary search tree ordered by magnitude",
                                "role_ja":  "大小順を保つ無限二分探索木構造"
                            },
                            {
                                "concept_id":  "num_continued_frac",
                                "role":  "L/R path run-lengths encode continued fractions",
                                "role_ja":  "左右経路のランレングスと連分数展開の直結"
                            },
                            {
                                "concept_id":  "fn_bijection",
                                "role":  "Explicit constructive bijection {L,R}^* → ℚ_{\u003e0}",
                                "role_ja":  "有限L/R語から正有理数全体への構成的全単射"
                            }
                        ]
    },
    {
        "id":  "thm_1024",
        "number":  1024,
        "ref_nums":  [
                         1024
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Magic square constant \u0026 Lo Shu 3×3 uniqueness theorem",
        "title_ja":  "魔方陣の定和公式と3×3洛書魔方陣の一意性定理",
        "formula":  "M(n) = \\frac{n(n^2+1)}{2}, \\qquad n=3 \\implies c_{2,2}=5,\\; |\\{\\text{normal } 3\\times 3 \\text{ magic squares}\\} / D_4| = 1",
        "aha":  "Partitioning the sum 1 + 2 + ⋯ + n² equally across n rows fixes the magic constant M(n) = n(n²+1)/2; for n = 3, summing the four lines through the center forces 5 into the middle cell and shows that the Lo Shu magic square is unique up to dihedral D₄ symmetries.",
        "aha_ja":  "1からn²までの総和をn行に等分することで魔方陣の定和 n(n²+1)/2 が定まる。特に 3×3 魔方陣では中央マスを通る4直線の和から中央の値が5に確定し、正方形の二面体群 D₄ による回転・鏡映を除いて洛書魔方陣が一意に定まる。",
        "connections":  [
                            {
                                "concept_id":  "num_magic_squares",
                                "role":  "Magic constant n(n^2+1)/2 \u0026 unique 3×3 Lo Shu square",
                                "role_ja":  "魔方陣の定和公式と3×3洛書魔方陣の一意性"
                            },
                            {
                                "concept_id":  "num_natural",
                                "role":  "Row partition of arithmetic sum 1 + 2 + … + n^2",
                                "role_ja":  "1からn²までの自然数総和の均等行分割"
                            },
                            {
                                "concept_id":  "str_symmetry",
                                "role":  "Unique single orbit under dihedral group D_4 of square",
                                "role_ja":  "正方形の二面体対称変換 D₄ による単一軌道"
                            },
                            {
                                "concept_id":  "str_linear",
                                "role":  "Linear subspace of row/column/diagonal sum constraints",
                                "role_ja":  "行・列・対角線和の連立線形方程式制約"
                            }
                        ]
    },
    {
        "id":  "thm_1025",
        "number":  1025,
        "ref_nums":  [
                         1025
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Euler\u0027s 36 officers problem and Bose–Shrikhande–Parker theorem",
        "title_ja":  "オイラーの36士官問題と直交ラテン方陣の存在定理",
        "formula":  "\\exists\\, \\text{orthogonal Latin squares }(A,B)\\text{ of order } n \\;((A_{ij},B_{ij}) \\text{ bijects } [n]\\times[n]) \\iff n \\notin \\{2, 6\\}",
        "aha":  "Tarry proved in 1900 that Euler\u0027s 36 officers (6 ranks × 6 regiments) admit no 6×6 Graeco-Latin square, whereas Bose, Shrikhande, and Parker proved in 1959—disproving Euler\u0027s 1782 conjecture—that pairs of mutually orthogonal Latin squares exist for every order n ∉ {2, 6}.",
        "aha_ja":  "6階級×6連隊の士官を縦横に重複なく配置する6次の直交ラテン方陣は存在しない（タリー、1900年）が、n≡2 (mod 4) すべてで存在しないとしたオイラーの予想は1959年にボース、シュリカンデ、パーカーによって反証され、n=2, 6 を除くすべての次数 n で直交ラテン方陣が存在することが示された。",
        "connections":  [
                            {
                                "concept_id":  "num_magic_squares",
                                "role":  "Graeco-Latin squares construct n×n magic squares",
                                "role_ja":  "直交ラテン方陣のn進合成による魔方陣構成"
                            },
                            {
                                "concept_id":  "logic_cartesian_prod",
                                "role":  "Superimposed pair grid bijects with [n] × [n]",
                                "role_ja":  "順序対 (A_{ij}, B_{ij}) と直積集合 [n]×[n] の全単射"
                            },
                            {
                                "concept_id":  "str_finite_field",
                                "role":  "Prime-power constructions over finite fields 𝔽_q",
                                "role_ja":  "有限体 𝔽_q 上の線形配置による基本構成"
                            },
                            {
                                "concept_id":  "cmp_combinatorics",
                                "role":  "Block-design disproof of Euler\u0027s 4k+2 conjecture",
                                "role_ja":  "組合せデザイン理論によるオイラー予想の反証"
                            }
                        ]
    },
    {
        "id":  "thm_1026",
        "number":  1026,
        "ref_nums":  [
                         1026
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Brahmagupta–Fibonacci two-square product identity",
        "title_ja":  "ブラーマグプタ＝フィボナッチの二平方積恒等式",
        "formula":  "(a^2 + b^2)(c^2 + d^2) = (ac - bd)^2 + (ad + bc)^2 = (ac + bd)^2 + (ad - bc)^2",
        "aha":  "The set of integers representable as a sum of two squares is closed under multiplication: expressed in complex numbers as |(a + bi)(c + di)|² = |a + bi|² |c + di|², Brahmagupta\u0027s 7th-century identity reflects the multiplicativity of the norm on Gaussian integers ℤ[i].",
        "aha_ja":  "2つの平方数の和で表される整数同士の積は、再び2通りの形で2つの平方数の和として表される。7世紀にブラーマグプタが与えたこの代数恒等式は、ガウス整数環 ℤ[i] における複素ノルムの乗法性 |zw|²=|z|²|w|² に対応する。",
        "connections":  [
                            {
                                "concept_id":  "num_integers",
                                "role":  "Multiplicative closure of sums of two integer squares",
                                "role_ja":  "二平方和で表せる整数の積に関する閉性"
                            },
                            {
                                "concept_id":  "num_gaussian_int",
                                "role":  "Multiplicativity of norm N(zw) = N(z)N(w) in ℤ[i]",
                                "role_ja":  "ガウス整数環 ℤ[i] におけるノルムの乗法性"
                            },
                            {
                                "concept_id":  "num_quad_forms",
                                "role":  "Composition law of the binary quadratic form x^2 + y^2",
                                "role_ja":  "二元整数二次形式 x²+y² の合成法則"
                            },
                            {
                                "concept_id":  "num_zero",
                                "role":  "Brahmagupta\u0027s arithmetic over signed integers \u0026 zero",
                                "role_ja":  "ゼロと負数を含むブラーマグプタ算術の結晶"
                            }
                        ]
    },
    {
        "id":  "thm_1027",
        "number":  1027,
        "ref_nums":  [
                         1027
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Legendre\u0027s three-square theorem",
        "title_ja":  "ルジャンドルの三平方和定理",
        "formula":  "\\exists x, y, z \\in \\mathbb{Z} : n = x^2 + y^2 + z^2 \\iff n \\neq 4^a(8b + 7) \\quad (a, b \\in \\mathbb{Z}_{\\ge 0})",
        "aha":  "Standing between Fermat\u0027s two-square theorem and Lagrange\u0027s four-square theorem, Legendre\u0027s theorem shows that a nonnegative integer is a sum of three integer squares (allowing 0²) if and only if it is not of the form 4^a(8b + 7).",
        "aha_ja":  "任意の自然数が4つの平方数の和で表される（ラグランジュ）のに対し、0²を含めて3つの整数の平方数の和で表されるための必要十分条件は、n が 4^a(8b+7) の形でないことである。",
        "connections":  [
                            {
                                "concept_id":  "num_integers",
                                "role":  "Exact characterization of 3-square integer sums",
                                "role_ja":  "3つの整数の平方和で表せる数の完全特徴づけ"
                            },
                            {
                                "concept_id":  "num_quad_forms",
                                "role":  "Ternary quadratic form x^2 + y^2 + z^2 representation",
                                "role_ja":  "三元整数二次形式 x²+y²+z² の表現問題"
                            },
                            {
                                "concept_id":  "num_modular",
                                "role":  "Modulo-8 obstruction: squares mod 8 lie in {0, 1, 4}",
                                "role_ja":  "法8で平方剰余が {0,1,4} に限られる合同障害"
                            },
                            {
                                "concept_id":  "num_zero",
                                "role":  "Includes 0^2 summands to unify 1-, 2-, and 3-square sums",
                                "role_ja":  "ゼロの二乗 0² を許すことによる統一的表現"
                            }
                        ]
    },
    {
        "id":  "thm_1028",
        "number":  1028,
        "ref_nums":  [
                         1028
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Korselt\u0027s criterion for Carmichael numbers",
        "title_ja":  "コルセルトの判定法（カーマイケル数の特徴づけ）",
        "formula":  "n \\text{ composite},\\; (\\forall \\gcd(a,n)=1,\\; a^{n-1} \\equiv 1 \\pmod{n}) \\iff n \\text{ squarefree } \\land\\; \\operatorname{lcm}_{p \\mid n}(p-1) \\mid (n-1)",
        "aha":  "Composite integers such as 561 = 3 × 11 × 17 satisfy Fermat\u0027s congruence a^{n-1} ≡ 1 (mod n) for every base a coprime to n precisely when n is squarefree and p − 1 divides n − 1 for every prime factor p of n.",
        "aha_ja":  "561=3×11×17 のように合成数でありながら n と互いに素なすべての底 a に対して a^{n-1}≡1 (mod n) を満たすカーマイケル数は、無平方でありかつすべての素因数 p について p−1 が n−1 を割り切る合成数として特徴づけられる。",
        "connections":  [
                            {
                                "concept_id":  "num_composite",
                                "role":  "Composite pseudoprimes masquerading as Fermat primes",
                                "role_ja":  "フェルマー素数判定を完全にすり抜ける合成数"
                            },
                            {
                                "concept_id":  "num_lcm",
                                "role":  "Carmichael function λ(n) = lcm_{p|n}(p-1) divides n-1",
                                "role_ja":  "各素因数 p-1 の最小公倍数が n-1 を割り切る条件"
                            },
                            {
                                "concept_id":  "num_modular",
                                "role":  "Simultaneous congruence a^{n-1} ≡ 1 mod each p | n",
                                "role_ja":  "各素因数法での合同式と中国剰余による統合"
                            },
                            {
                                "concept_id":  "num_primes",
                                "role":  "Motivates stronger Miller–Rabin primality testing",
                                "role_ja":  "素数判定アルゴリズム高度化の理論的契機"
                            }
                        ]
    },
    {
        "id":  "thm_1029",
        "number":  1029,
        "ref_nums":  [
                         1029
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  true,
        "title":  "Bouton\u0027s Nim binary XOR theorem",
        "title_ja":  "ブートンのニム必勝定理（二進排他的論理和）",
        "formula":  "(n_1, n_2, \\dots, n_k) \\text{ is a second-player winning P-position} \\iff n_1 \\oplus n_2 \\oplus \\dots \\oplus n_k = 0",
        "aha":  "In multi-heap Nim, winning positions are determined by bitwise XOR (addition without carries in (ℤ/2ℤ)^m) of the binary heap sizes: from any nonzero nim-sum a single move can restore the nim-sum to 0, whereas every move from 0 produces a nonzero nim-sum.",
        "aha_ja":  "複数の石の山から石を取り合うゲーム「ニム」の必勝判定は、各山の個数を二進展開した桁ごとの排他的論理和（ニム和）で定まる。ニム和が非ゼロならば1手で0に戻す合法手が常に存在し、0からはいかなる手でも非ゼロに移るため、ニム和0が後手必勝局面を特徴づける。",
        "connections":  [
                            {
                                "concept_id":  "cmp_binary",
                                "role":  "Bitwise XOR nim-sum of binary heap sizes",
                                "role_ja":  "石の個数の二進表現とビット毎のXOR演算"
                            },
                            {
                                "concept_id":  "num_zero",
                                "role":  "Zero nim-sum characterizes losing P-positions",
                                "role_ja":  "ニム和がゼロであることが後手必勝局面の不変量"
                            },
                            {
                                "concept_id":  "chn_strategic_game",
                                "role":  "Complete winning strategy in multi-heap Nim",
                                "role_ja":  "完全情報戦略ゲームの必勝アルゴリズム"
                            },
                            {
                                "concept_id":  "str_abelian_group",
                                "role":  "Group addition in elementary 2-group (ℤ/2ℤ)^m",
                                "role_ja":  "基本アーベル2群 (ℤ/2ℤ)^m における群演算"
                            }
                        ]
    },
    {
        "id":  "thm_1030",
        "number":  1030,
        "ref_nums":  [
                         1030
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Sprague–Grundy theorem for impartial games",
        "title_ja":  "シュプレーグ＝グランディの定理（不偏ゲームのニム同値性）",
        "formula":  "G \\approx \\ast\\,\\mathcal{G}(G),\\quad \\mathcal{G}(G) = \\operatorname{mex}\\{\\mathcal{G}(G\u0027) : G \\to G\u0027\\},\\quad \\mathcal{G}(G + H) = \\mathcal{G}(G) \\oplus \\mathcal{G}(H)",
        "aha":  "Every finite impartial game under normal play is strategically equivalent to a single Nim heap whose size is the minimum excluded value (mex) of its options, and disjoint sums of independent games combine via bitwise XOR of their Grundy values.",
        "aha_ja":  "両プレイヤーが同じ合法手集合をもち最後に手を打った側が勝つ有限不偏ゲームは、すべて単一のニムの山と戦略的に同値となる。各局面のグランディ数は遷移先の最小除外非負整数（mex）で再帰的に定まり、独立なゲームの直和はグランディ数の二進排他的論理和に対応する。",
        "connections":  [
                            {
                                "concept_id":  "cmp_binary",
                                "role":  "Disjoint game sums combine by bitwise XOR ⊕",
                                "role_ja":  "独立なゲームの直和がグランディ数の二進XORに一致"
                            },
                            {
                                "concept_id":  "logic_wellfounded",
                                "role":  "Recursive mex valuation on finite terminating DAGs",
                                "role_ja":  "整礎な終了ゲーム木上の再帰的 mex 値定義"
                            },
                            {
                                "concept_id":  "chn_strategic_game",
                                "role":  "Universal classification of normal-play impartial games",
                                "role_ja":  "正規ルール不偏ゲームの普遍的必勝分類"
                            },
                            {
                                "concept_id":  "logic_relations",
                                "role":  "Strategic equivalence relation G ≈ *g modulo P-positions",
                                "role_ja":  "必敗局面を法とするゲームの戦略的同値関係"
                            }
                        ]
    },
    {
        "id":  "thm_1031",
        "number":  1031,
        "ref_nums":  [
                         1031
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Rubik\u0027s Cube group solvability invariant theorem",
        "title_ja":  "ルービックキューブの群論的可解条件定理",
        "formula":  "\\operatorname{sgn}(\\pi_C)\\operatorname{sgn}(\\pi_E)=1,\\quad \\sum_{i=1}^8 \\omega_i \\equiv 0 \\pmod 3,\\quad \\sum_{j=1}^{12} \\eta_j \\equiv 0 \\pmod 2",
        "aha":  "Among all random physical reassemblies of a 3×3×3 Rubik\u0027s Cube, exactly 1 in 12 is solvable by legal face turns: group-theoretic move generators conserve corner-twist sum modulo 3, edge-flip sum modulo 2, and joint corner-edge permutation parity.",
        "aha_ja":  "3×3×3 ルービックキューブを分解して任意に組み直した配置のうち、正規の面回転で解けるものは全体のちょうど 1/12 である。各面回転が「隅の向き和 mod 3」「辺の反転和 mod 2」「隅と辺の置換の偶奇一致」の3条件を不変に保ち、これらが可解性の必要十分条件を与える。",
        "connections":  [
                            {
                                "concept_id":  "str_symmetric_group",
                                "role":  "Joint even-parity constraint in S_8 × S_12",
                                "role_ja":  "対称群 S_8×S_12 における偶奇パリティ一致"
                            },
                            {
                                "concept_id":  "num_modular",
                                "role":  "Corner orientation mod 3 \u0026 edge flip mod 2",
                                "role_ja":  "角の回転和 mod 3 と辺の反転和 mod 2 の保存"
                            },
                            {
                                "concept_id":  "cmp_permutation",
                                "role":  "Exactly 1/12 of 5.19×10^{20} states reachable",
                                "role_ja":  "全配置のちょうど1/12をなす到達可能順列空間"
                            },
                            {
                                "concept_id":  "str_semidirect_prod",
                                "role":  "Wreath / semidirect product cube group structure",
                                "role_ja":  "向きと位置の半直積（輪積）としてのキューブ群"
                            }
                        ]
    },
    {
        "id":  "thm_1032",
        "number":  1032,
        "ref_nums":  [
                         1032
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Strategy-stealing theorem (Chomp and Hex)",
        "title_ja":  "戦略盗用論法による先手必勝定理（チョンプとヘックス）",
        "formula":  "(\\text{Symmetric, draw-free, extra move never hurts}) \\implies \\text{Player 1 has a winning strategy (non-constructively!)}",
        "aha":  "In symmetric, draw-free games such as Gale\u0027s Chomp or Nash\u0027s Hex where having an extra move is never disadvantageous, assuming Player 2 has a winning strategy allows Player 1 to make an innocuous opening move and adopt that strategy, proving by contradiction that Player 1 has a winning strategy without constructing it.",
        "aha_ja":  "チョンプやヘックスのように対称で引き分けがなく、余分な1手が不利にならない有限ゲームでは、後手必勝戦略が存在すると仮定すると先手が初手の後にその戦略を模倣でき矛盾が生じる。具体的な必勝手を構成することなく先手必勝の存在を示す非構成的証明の代表例である。",
        "connections":  [
                            {
                                "concept_id":  "logic_contradiction",
                                "role":  "Non-constructive proof by contradiction stealing P2\u0027s plan",
                                "role_ja":  "後手必勝の仮定から戦略を奪い矛盾を導く背理法"
                            },
                            {
                                "concept_id":  "chn_strategic_game",
                                "role":  "Guarantees Player 1 victory in Hex and Chomp",
                                "role_ja":  "ヘックスやチョンプにおける先手必勝の純粋存在保証"
                            },
                            {
                                "concept_id":  "logic_partial_order",
                                "role":  "Chomp played on finite poset ideals of m×n grid",
                                "role_ja":  "半順序集合の上方集合を削るチョンプの単調構造"
                            },
                            {
                                "concept_id":  "logic_riddles",
                                "role":  "Pure logical existence proof without constructive witness",
                                "role_ja":  "具体的な必勝手を明かさず真偽だけを射抜く命題推論"
                            }
                        ]
    },
    {
        "id":  "thm_1033",
        "number":  1033,
        "ref_nums":  [
                         1033
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  true,
        "title":  "Gale\u0027s Hex no-draw theorem",
        "title_ja":  "ゲイルのヘックス定理（ブラウワー不動点定理との同値性）",
        "formula":  "\\forall c : V(\\mathrm{Hex}_n) \\to \\{\\mathrm{R},\\mathrm{B}\\},\\; (\\exists \\text{ Red TB-path}) \\;\\veebar\\; (\\exists \\text{ Blue LR-path}) \\iff \\text{2D Brouwer fixed-point theorem}",
        "aha":  "When a hexagonal Hex board is completely filled with Red and Blue stones, a draw cannot occur: topologically, one and only one player connects their opposite boundary sides. David Gale proved in 1979 that the d-dimensional Hex theorem is logically equivalent to Brouwer\u0027s fixed-point theorem.",
        "aha_ja":  "六角格子のヘックス盤面を赤と青の石で完全に埋めると引き分けは起こらず、必ずちょうど一方のプレイヤーが対辺同士を連結する。デイヴィッド・ゲイルは1979年、d次元ヘックス定理がd次元ブラウワー不動点定理と論理的に同値であることを証明した。",
        "connections":  [
                            {
                                "concept_id":  "spc_fixed_point_top",
                                "role":  "Logically equivalent to Brouwer\u0027s fixed-point theorem",
                                "role_ja":  "次元 d のヘックス定理とブラウワー不動点定理の同値性"
                            },
                            {
                                "concept_id":  "cmp_planar",
                                "role":  "Boundary walk along Red/Blue interface on hex dual graph",
                                "role_ja":  "六角平面グラフ上の赤青境界線を辿る一意な単純道"
                            },
                            {
                                "concept_id":  "chn_zero_sum_game",
                                "role":  "Eliminates draws so strategy-stealing yields P1 win",
                                "role_ja":  "引き分け不在を保証し先手必勝を完成させる要石"
                            },
                            {
                                "concept_id":  "spc_connected_space",
                                "role":  "Discrete Jordan separation of opposite board edges",
                                "role_ja":  "対辺間の連結成分と離散ジョルダン分離双対性"
                            }
                        ]
    },
    {
        "id":  "thm_1034",
        "number":  1034,
        "ref_nums":  [
                         1034
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Conway\u0027s Angel and Devil theorem",
        "title_ja":  "コンウェイの天使と悪魔の定理",
        "formula":  "p \\ge 2 \\implies \\text{Angel of jump radius } \\|x_{t+1}-x_t\\|_\\infty \\le p \\text{ escapes forever on } \\mathbb{Z}^2 \\text{ from the 1-square-eating Devil}",
        "aha":  "On an infinite ℤ² grid where the Devil deletes one square per turn to trap the Angel, Conway\u0027s 1982 problem was resolved independently in 2006 by Máthé, Bowditch, Kloster, and Gács, who proved that an Angel capable of jumping at most 2 squares in Chebyshev distance can evade capture indefinitely.",
        "aha_ja":  "無限格子盤 ℤ² 上で毎手1マスを破壊して包囲を図る悪魔に対し、チェビシェフ距離で最大2マス移動できる（力2の）天使は無限手番にわたり包囲を回避し続けられることを示す定理。コンウェイの1982年の問題として知られ、2006年にマテ、ボウディッチらによって独立に証明された。",
        "connections":  [
                            {
                                "concept_id":  "spc_lattices",
                                "role":  "Infinite pursuit-evasion on integer grid ℤ^2",
                                "role_ja":  "二次元ユークリッド整数格子 ℤ² 上の無限追跡逃走"
                            },
                            {
                                "concept_id":  "chn_strategic_game",
                                "role":  "Infinite-horizon evasion strategy via wall-following",
                                "role_ja":  "架空の壁沿い走行による無限手番ゲームの必勝戦略"
                            },
                            {
                                "concept_id":  "cmp_graph_walk",
                                "role":  "Bounded-step walk avoiding eaten grid vertices",
                                "role_ja":  "破壊頂点を避け続けるチェビシェフ距離2以下の無限歩道"
                            },
                            {
                                "concept_id":  "num_integers",
                                "role":  "Sharp threshold: power 1 loses, power p ≥ 2 wins on ℤ^2",
                                "role_ja":  "整数座標盤における p=1 必敗・p≥2 必勝の鋭い閾値"
                            }
                        ]
    },
    {
        "id":  "thm_1035",
        "number":  1035,
        "ref_nums":  [
                         1035
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Fifteen-puzzle permutation parity theorem",
        "title_ja":  "15パズルの置換偶奇性による可解判定定理",
        "formula":  "\\text{State } (\\sigma \\in S_{16},\\, \\text{blank}) \\text{ is solvable} \\iff \\operatorname{sgn}(\\sigma) = (-1)^{d_1(\\text{blank},\\, (4,4))}",
        "aha":  "Each slide of the blank square in the 4×4 fifteen-puzzle reverses both the permutation sign in S₁₆ and the checkerboard color of the blank cell; returning the blank to the bottom-right corner restricts reachable tile arrangements to the alternating group A₁₅, rendering the single transposition of tiles 14 and 15 unsolvable.",
        "aha_ja":  "4×4の15パズルでは空白マスを1回動かすたびに16マスの置換の偶奇と空白マスの市松模様の色が同時に反転する。したがって空白を右下隅に戻した状態で到達可能な配置は偶置換（交代群 A₁₅）に限られ、14と15のみを入れ替えた配置は解をもたない。",
        "connections":  [
                            {
                                "concept_id":  "cmp_permutation",
                                "role":  "Inversion count parity invariant of tile permutation",
                                "role_ja":  "タイルの転倒数（順列の偶奇）による不変量"
                            },
                            {
                                "concept_id":  "num_parity",
                                "role":  "Coupled parity of slide transpositions \u0026 taxicab steps",
                                "role_ja":  "互換回数と空白マンハッタン距離の偶奇連動"
                            },
                            {
                                "concept_id":  "str_symmetric_group",
                                "role":  "Reachable blank-fixed states form alternating group A_{15}",
                                "role_ja":  "対称群 S₁₅ の指数2の部分群（交代群 A₁₅）への制限"
                            },
                            {
                                "concept_id":  "spc_lattices",
                                "role":  "Bipartite checkerboard coloring of the 4×4 grid",
                                "role_ja":  "4×4正方格子上の市松二色塗り分け"
                            }
                        ]
    },
    {
        "id":  "thm_1036",
        "number":  1036,
        "ref_nums":  [
                         1036
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  true,
        "title":  "Conway\u0027s Soldiers golden-ratio bound theorem",
        "title_ja":  "コンウェイの兵士問題（黄金比ポテンシャルによる到達上界）",
        "formula":  "\\Phi = \\sum_{(x,y)\\in S} \\omega^{5 - y + |x|},\\; \\omega = \\varphi^{-1} \\;(\\omega^2 + \\omega = 1) \\implies \\Delta\\Phi \\le 0 \\implies \\text{height } y = 5 \\text{ is unreachable}",
        "aha":  "With checkers initially occupying the lower half-plane y ≤ 0 and moving by orthogonal peg-solitaire jumps, assigning Manhattan-distance weights ω^d with ω = φ⁻¹ (so ω² + ω = 1) keeps the total potential non-increasing while the entire infinite half-plane sums to 1, proving that no finite sequence of moves can reach height y = 5.",
        "aha_ja":  "下半平面 y≤0 に置かれた駒が隣接駒を飛び越えて取り除く操作を繰り返すとき、目標点からのマンハッタン距離 d に対して黄金比の逆数 ω=φ⁻¹（ω²+ω=1）のべき ω^d を重みとして割り当てると、各ジャンプで重み総和は増加しない。初期配置の下半平面全体の無限級数和が1に等しいため、高さ y=5 の格子点には有限手で到達できない。",
        "connections":  [
                            {
                                "concept_id":  "num_golden_ratio",
                                "role":  "Golden potential ω = 1/φ satisfies ω^2 + ω = 1",
                                "role_ja":  "ジャンプ前後で保存される黄金比ポテンシャル ω=1/φ"
                            },
                            {
                                "concept_id":  "chg_series",
                                "role":  "Infinite half-plane geometric series sums to 1",
                                "role_ja":  "下半平面全体の二重無限等比級数の総和が1に収束"
                            },
                            {
                                "concept_id":  "spc_lattices",
                                "role":  "Manhattan distance d = |x| + (5 - y) on grid ℤ^2",
                                "role_ja":  "整数格子 ℤ² 上のマンハッタン距離重み付け"
                            },
                            {
                                "concept_id":  "str_equations",
                                "role":  "Quadratic jump invariance equation x^2 + x - 1 = 0",
                                "role_ja":  "ジャンプ保存条件を定める二次代数方程式 x²+x=1"
                            }
                        ]
    },
    {
        "id":  "thm_1037",
        "number":  1037,
        "ref_nums":  [
                         1037
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Tower of Hanoi optimality and Gray-code theorem",
        "title_ja":  "ハノイの塔の最小手数とグレイコード対応定理",
        "formula":  "T_n = 2T_{n-1} + 1 = 2^n - 1, \\qquad \\text{disk moved at step } t = v_2(t) + 1",
        "aha":  "Transferring n disks between three pegs without placing a larger disk onto a smaller one requires a minimum of 2^n − 1 moves, and the disk moved at step t equals v₂(t) + 1—matching the bit position flipped at step t of the binary reflected Gray code along the n-dimensional hypercube.",
        "aha_ja":  "3本の杭の間で大小関係を保ちながらn枚の円盤をすべて移し替える最小手数は 2^n−1 手である。さらに第t手目に動かす円盤の番号は t の2進付値 v₂(t)+1 に等しく、n次元超立方体グラフ上のハミルトン路を与える二進反射グレイコードの反転ビット位置と対応する。",
        "connections":  [
                            {
                                "concept_id":  "logic_math_induction",
                                "role":  "Inductive recurrence T_n = 2T_{n-1} + 1 = 2^n - 1",
                                "role_ja":  "漸化式 T_n = 2T_{n-1}+1 による数学的帰納法"
                            },
                            {
                                "concept_id":  "cmp_binary",
                                "role":  "Reflected binary Gray code dictates each disk move",
                                "role_ja":  "二進グレイコードの反転ビット位置との完全対応"
                            },
                            {
                                "concept_id":  "cmp_hamiltonian_cycle",
                                "role":  "Optimal path is a Hamiltonian path on hypercube Q_n",
                                "role_ja":  "超立方体グラフ上のハミルトン道およびハノイグラフ"
                            },
                            {
                                "concept_id":  "num_natural",
                                "role":  "Exponential growth 2^64 - 1 of Brahma\u0027s 64-disk legend",
                                "role_ja":  "自然数の指数的増大（64枚で 2^64−1 手）の具体例"
                            }
                        ]
    },
    {
        "id":  "thm_1038",
        "number":  1038,
        "ref_nums":  [
                         1038
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Josephus problem binary cyclic-shift theorem",
        "title_ja":  "ヨセフスの問題（継子立て）の二進巡回シフト公式",
        "formula":  "n = 2^m + \\ell \\; (0 \\le \\ell \u003c 2^m) \\implies J(n) = 2\\ell + 1 = (b_{m-1}b_{m-2}\\cdots b_0 1)_2",
        "aha":  "When n people stand in a circle and every second remaining person is eliminated until one survivor remains, writing n = 2^m + ℓ in binary and rotating the leading 1-bit cyclically to the units place yields the survivor\u0027s position J(n) = 2ℓ + 1.",
        "aha_ja":  "円周上に並んだn人から1人おきに順次除外して最後に残る1人の番号 J(n) を求めるヨセフスの問題（継子立て）では、n = 2^m + ℓ（0≤ℓ\u003c2^m）の二進表現の先頭ビット1を最下位桁へ1桁左巡回シフトした値 2ℓ+1 が解を与える。",
        "connections":  [
                            {
                                "concept_id":  "cmp_binary",
                                "role":  "1-bit left cyclic shift of binary representation of n",
                                "role_ja":  "n の二進表現における先頭ビットの末尾への巡回シフト"
                            },
                            {
                                "concept_id":  "num_natural",
                                "role":  "Closed form J(2^m + ℓ) = 2ℓ + 1 on natural numbers",
                                "role_ja":  "2べき分解 n = 2^m + ℓ による自然数の閉形式"
                            },
                            {
                                "concept_id":  "str_cyclic_group",
                                "role":  "Decimation dynamics around a cyclic circle of size n",
                                "role_ja":  "円周上の巡回配置における周期的間引き変換"
                            },
                            {
                                "concept_id":  "cmp_algorithms",
                                "role":  "O(log n) bit-manipulation solution of Halving recurrence",
                                "role_ja":  "半分サイズへの再帰 J(2k)=2J(k)-1, J(2k+1)=2J(k)+1"
                            }
                        ]
    },
    {
        "id":  "thm_1039",
        "number":  1039,
        "ref_nums":  [
                         1039
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Mutilated chessboard domino-tiling theorem and Gomory\u0027s theorem",
        "title_ja":  "欠損チェス盤のドミノ敷き詰めとゴモリーの定理",
        "formula":  "\\text{Opposite corners removed} \\implies (B, W) = (32, 30) \\implies \\nexists\\text{ tiling}; \\quad \\text{1 Black + 1 White removed} \\implies \\exists\\text{ tiling!}",
        "aha":  "Because every 1×2 domino covers one black and one white cell, deleting two opposite (same-color) corners of an 8×8 chessboard leaves 32 cells of one color and 30 of the other, preventing any domino tiling; conversely, Gomory proved via a Hamiltonian cycle on the grid graph that deleting any one black and any one white cell always admits a domino tiling.",
        "aha_ja":  "1×2のドミノは常に黒1マスと白1マスを覆うため、8×8チェス盤の対角2隅（同色）を除くと黒白のマス数が32対30となりドミノによる敷き詰めは不可能である。逆にゴモリーの定理は、盤上のハミルトン閉路を分割することで、任意の黒1マスと白1マスを除いた盤面が常に敷き詰め可能であることを示す。",
        "connections":  [
                            {
                                "concept_id":  "num_parity",
                                "role":  "Color-count invariant: each domino covers 1B + 1W",
                                "role_ja":  "白黒マス数の差という偶奇カラーリング不変量"
                            },
                            {
                                "concept_id":  "cmp_bipartite_graph",
                                "role":  "Grid graph is bipartite into Black and White vertices",
                                "role_ja":  "チェス盤隣接グラフの白黒二部グラフ構造"
                            },
                            {
                                "concept_id":  "cmp_matching_hall",
                                "role":  "Domino tiling as a perfect matching on grid graph",
                                "role_ja":  "ドミノ敷き詰めと二部グラフ完全マッチングの同一視"
                            },
                            {
                                "concept_id":  "cmp_hamiltonian_cycle",
                                "role":  "Gomory\u0027s Hamiltonian cycle proves 1B+1W sufficiency",
                                "role_ja":  "盤上のハミルトン閉路分割によるゴモリーの十分性証明"
                            }
                        ]
    },
    {
        "id":  "thm_1040",
        "number":  1040,
        "ref_nums":  [
                         1040
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "De Bruijn cyclic sequence existence and enumeration theorem",
        "title_ja":  "ド・ブラウン系列の存在と数え上げ定理",
        "formula":  "|\\mathcal{B}(k, n)| = \\frac{(k!)^{k^{n-1}}}{k^n} \\text{ cyclic sequences of length } k^n \\text{ containing every word in } \\Sigma^n \\text{ once}",
        "aha":  "All k^n words of length n over a k-letter alphabet appear exactly once as contiguous windows in a cyclic sequence of minimal length k^n, constructed from Eulerian circuits on the directed (n−1)-dimensional De Bruijn graph and counted via the BEST theorem.",
        "aha_ja":  "k文字のアルファベット上の長さnの文字列 k^n 通りすべてを、連続するn文字の部分列としてちょうど1回ずつ含む最短周期 k^n の循環列（ド・ブラウン系列）が常に存在する。有向ド・ブラウン・グラフ上のオイラー閉路と対応し、BEST定理により総数 (k!)^{k^{n-1}}/k^n が定まる。",
        "connections":  [
                            {
                                "concept_id":  "cmp_euler_path",
                                "role":  "Eulerian circuits on directed De Bruijn shift graph",
                                "role_ja":  "有向ド・ブラウン遷移グラフ上のオイラー閉路構成"
                            },
                            {
                                "concept_id":  "cmp_binary",
                                "role":  "Optimal sliding-window packing of all n-bit strings",
                                "role_ja":  "全nビット二進列を重複なく詰め込む最短循環列"
                            },
                            {
                                "concept_id":  "logic_cartesian_prod",
                                "role":  "Covers full n-fold Cartesian word space Σ^n",
                                "role_ja":  "n重直積集合 Σ^n の全要素を巡回窓で一意被覆"
                            },
                            {
                                "concept_id":  "cmp_spanning_tree",
                                "role":  "Exact count via BEST theorem \u0026 directed arborescences",
                                "role_ja":  "BEST定理と有向全域木の数え上げによる個数公式"
                            }
                        ]
    },
    {
        "id":  "thm_1041",
        "number":  1041,
        "ref_nums":  [
                         1041
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Sutner\u0027s Lights Out all-ones solvability theorem",
        "title_ja":  "ザトナーの定理（ライツアウトの全域消灯可能性）",
        "formula":  "\\forall \\text{ finite undirected graph } G,\\; \\exists x \\in \\mathbb{F}_2^{V} : (A_G + I)x = \\mathbf{1} \\quad (\\text{over } \\mathbb{F}_2)",
        "aha":  "On every finite undirected graph where pressing a vertex toggles the binary state of itself and all adjacent vertices, the all-ones initial configuration can always be turned completely off, proved via linear-algebraic orthogonality v^T 1 = v^T(A_G + I)v = 0 over the finite field 𝔽₂.",
        "aha_ja":  "任意の有限無向グラフにおいて、各頂点の操作が自身と隣接頂点すべての点灯・消灯を反転させるとき、全頂点が点灯した初期状態から常に全消灯状態へ到達できる。有限体 𝔽₂ 上の対称行列 A_G+I の核に属する任意のベクトルが全1ベクトルと直交することから証明される。",
        "connections":  [
                            {
                                "concept_id":  "str_finite_field",
                                "role":  "Toggle arithmetic as linear system over finite field 𝔽_2",
                                "role_ja":  "スイッチ反転を有限体 𝔽₂ 上の連立一次方程式で表現"
                            },
                            {
                                "concept_id":  "cmp_graph",
                                "role":  "Holds universally on every finite undirected graph G",
                                "role_ja":  "任意の有限無向グラフの閉近傍反転ゲームで常に成立"
                            },
                            {
                                "concept_id":  "str_kernel",
                                "role":  "Orthogonality v^T 1 = v^T(A+I)v = 0 for all v ∈ ker(A+I)",
                                "role_ja":  "核 ker(A+I) の任意の元 v が全1ベクトルと直交する原理"
                            },
                            {
                                "concept_id":  "str_linear",
                                "role":  "Symmetric closed-neighborhood matrix A_G + I",
                                "role_ja":  "対称行列 A_G + I の像空間 Im(A+I) = ker(A+I)^⊥"
                            }
                        ]
    },
    {
        "id":  "thm_1042",
        "number":  1042,
        "ref_nums":  [
                         1042
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Bachet\u0027s weighing theorem and balanced ternary uniqueness",
        "title_ja":  "バシェの天秤分銅定理（平衡三進法の一意表現）",
        "formula":  "\\forall n \\in \\left[-\\frac{3^k-1}{2},\\, \\frac{3^k-1}{2}\\right] \\cap \\mathbb{Z},\\; \\exists!\\, \\varepsilon_0,\\dots,\\varepsilon_{k-1} \\in \\{-1, 0, +1\\} : n = \\sum_{i=0}^{k-1} \\varepsilon_i 3^i",
        "aha":  "Powers of three 1, 3, 9, …, 3^{k-1} measure every integer load up to (3^k − 1)/2 on a two-pan balance by placing each weight on the opposite pan (+1), the load\u0027s pan (−1), or neither (0), realizing unique balanced ternary expansion across all integers.",
        "aha_ja":  "3のべき乗 1, 3, 9, …, 3^{k-1} の分銅を天秤の右皿（+1）、左皿（−1）、または皿の外（0）に配分することで、−(3^k−1)/2 から (3^k−1)/2 までのすべての整数荷重が一意に計量される。これは桁数字に {−1, 0, +1} を用いる平衡三進法の標準表現に対応する。",
        "connections":  [
                            {
                                "concept_id":  "num_radix_expansion",
                                "role":  "Unique balanced base-3 expansion with digits {-1, 0, 1}",
                                "role_ja":  "{-1, 0, +1} を桁数字とする平衡三進基数展開"
                            },
                            {
                                "concept_id":  "num_integers",
                                "role":  "Represents negative and positive integers symmetrically",
                                "role_ja":  "符号記号なしで正負すべての整数を対称に一意表現"
                            },
                            {
                                "concept_id":  "num_zero",
                                "role":  "Zero corresponds to leaving weight off both balance pans",
                                "role_ja":  "両皿に乗せない選択に対応するゼロ桁と原点対称性"
                            },
                            {
                                "concept_id":  "fn_bijection",
                                "role":  "Exact bijection {-1,0,1}^k ↔ [-(3^k-1)/2, (3^k-1)/2]",
                                "role_ja":  "3^k 通りの皿配置と連続整数区間の完全全単射"
                            }
                        ]
    },
    {
        "id":  "thm_1043",
        "number":  1043,
        "ref_nums":  [
                         1043
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Rubik\u0027s Cube group structure and conservation theorem",
        "title_ja":  "ルービックキューブ群の構造と保存則定理",
        "formula":  "(\\sigma\\in S_8,\\, \\tau\\in S_{12},\\, x\\in\\mathbb{Z}_3^8,\\, y\\in\\mathbb{Z}_2^{12}) \\in G_{\\mathrm{Rubik}} \\iff \\operatorname{sgn}(\\sigma)=\\operatorname{sgn}(\\tau),\\; \\sum x_i \\equiv 0 \\pmod 3,\\; \\sum y_j \\equiv 0 \\pmod 2",
        "aha":  "The reachable configurations of a 3×3×3 Rubik\u0027s Cube form an index-12 subgroup of the full physical assembly space (ℤ₃⁸ ⋊ S₈) × (ℤ₂¹² ⋊ S₁₂), cut out by three invariants preserved by every face turn: equal corner and edge permutation signs, zero total corner twist modulo 3, and zero total edge flip modulo 2.",
        "aha_ja":  "3×3×3 ルービックキューブの到達可能な配置全体は、物理的組立空間 (ℤ₃⁸⋊S₈)×(ℤ₂¹²⋊S₁₂) の中で指数 2×3×2=12 の部分群をなす。隅と辺の置換符号の一致、隅の回転角総和 ≡ 0 (mod 3)、辺の反転総和 ≡ 0 (mod 2) の3つの保存則がその到達可能軌道を完全に規定する。",
        "connections":  [
                            {
                                "concept_id":  "str_groups",
                                "role":  "Index-12 normal/wreath subgroup inside full assembly space",
                                "role_ja":  "物理的組立空間の中で指数12をなすルービックキューブ群"
                            },
                            {
                                "concept_id":  "cmp_permutation",
                                "role":  "Coupled permutation sign sgn(σ) = sgn(τ) of corners \u0026 edges",
                                "role_ja":  "8隅と12辺の順列の偶奇符号が常に一致する保存則"
                            },
                            {
                                "concept_id":  "num_modular",
                                "role":  "Corner twist sum ≡ 0 (mod 3) and edge flip ≡ 0 (mod 2)",
                                "role_ja":  "法3のひねり角総和と法2の反転総和の合同保存則"
                            },
                            {
                                "concept_id":  "logic_relations",
                                "role":  "Partitions assemblies into 12 reachability orbits",
                                "role_ja":  "全組立状態を12個の到達可能同値類へと分割"
                            }
                        ]
    },
    {
        "id":  "thm_1044",
        "number":  1044,
        "ref_nums":  [
                         1044
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "100 Prisoners permutation-cycle survival theorem",
        "title_ja":  "100人の囚人問題と順列サイクル追従の生存確率定理",
        "formula":  "\\mathbb{P}(\\text{all } 2n \\text{ survive}) = 1 - \\sum_{k=n+1}^{2n} \\frac{1}{k} = 1 - (H_{2n} - H_n) \\xrightarrow{n\\to\\infty} 1 - \\ln 2 \\approx 30.685\\%",
        "aha":  "When 2n prisoners each open n of 2n numbered boxes seeking their own number, independent random choices succeed with probability (1/2)^{2n}, whereas following the pointer cycle from one\u0027s own box number succeeds for everyone whenever the random permutation has no cycle longer than n—a probability of 1 − (H_{2n} − H_n) → 1 − ln 2 ≈ 30.69%.",
        "aha_ja":  "2n人の囚人が各自n箱まで開けて全員が自分の番号を見つける問題（2n=100）では、独立に箱を選ぶと成功確率は (1/2)^{100} にとどまるが、自分の番号の箱から順に中身の番号が指す箱を辿る巡回置換戦略をとると、ランダム順列が長さ n+1 以上のサイクルを含まない限り全員が成功し、その確率は 1−(H_{2n}−H_n) → 1−ln 2（100人のとき約31.18%）に収束する。",
        "connections":  [
                            {
                                "concept_id":  "cmp_permutation",
                                "role":  "Disjoint cycle decomposition of random permutation in S_{2n}",
                                "role_ja":  "ランダム順列の互いに素な巡回置換サイクル分解"
                            },
                            {
                                "concept_id":  "chn_prob_dist",
                                "role":  "Exact probability 1/k of containing a long cycle of length k",
                                "role_ja":  "長さ k \u003e n の大サイクルが存在する確率 1/k の和"
                            },
                            {
                                "concept_id":  "fn_logarithm",
                                "role":  "Harmonic tail H_{2n} - H_n converges to ln 2",
                                "role_ja":  "調和級数の差 H_{2n} - H_n の自然対数 ln 2 への収束"
                            },
                            {
                                "concept_id":  "str_symmetric_group",
                                "role":  "Cycle-length statistics on symmetric group S_{100}",
                                "role_ja":  "対称群 S_{100} における最長巡回置換長の分布"
                            }
                        ]
    },
    {
        "id":  "thm_1045",
        "number":  1045,
        "ref_nums":  [
                         1045
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Broken-stick triangle probability theorem",
        "title_ja":  "折った棒が三角形をなす確率の定理（幾何学的確率）",
        "formula":  "\\mathbb{P}\\!\\left(x \u003c \\tfrac{1}{2},\\; y - x \u003c \\tfrac{1}{2},\\; 1 - y \u003c \\tfrac{1}{2}\\right) = \\frac{1}{4} \\quad (0 \u003c x \u003c y \u003c 1)",
        "aha":  "When a unit segment is broken at two independent uniformly random points, the three resulting pieces satisfy the triangle inequality if and only if each piece has length less than 1/2, cutting out the central medial triangle of area 1/4 inside the barycentric state simplex.",
        "aha_ja":  "長さ1の線分を一様独立な2点で3本の断片に分割するとき、それらが三角形をなす必要十分条件はどの断片の長さも 1/2 未満であることであり、標本空間の単体の中点三角形に対応して確率は 1/4 となる。",
        "connections":  [
                            {
                                "concept_id":  "spc_euclidean_elem",
                                "role":  "Triangle inequality a + b \u003e c on three stick pieces",
                                "role_ja":  "3断片が満たすべき三角不等式と中点三角形領域"
                            },
                            {
                                "concept_id":  "chn_sample_space",
                                "role":  "Uniform geometric probability on unit square [0,1]^2",
                                "role_ja":  "単位正方形上の連続標本空間における面積比"
                            },
                            {
                                "concept_id":  "logic_cartesian_prod",
                                "role":  "Ordered cut-point coordinates (x, y) ∈ [0,1]×[0,1]",
                                "role_ja":  "2つの切断位置を組にした直積座標表現"
                            }
                        ]
    },
    {
        "id":  "thm_1046",
        "number":  1046,
        "ref_nums":  [
                         1046
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Sylvester–Gallai collinearity theorem",
        "title_ja":  "シルベスター＝ガライの共線定理",
        "formula":  "\\forall P \\subset \\mathbb{R}^2 \\text{ finite non-collinear},\\; \\exists \\text{ line } L \\text{ through points of } P \\text{ with } |L \\cap P| = 2",
        "aha":  "Any finite non-collinear set of points in the Euclidean plane determines at least one ordinary line passing through exactly two of the points, proved concisely by Kelly (1948) by choosing the point-line pair attaining the minimum positive perpendicular distance.",
        "aha_ja":  "ユークリッド平面上の有限個の点がすべては同一直線上になければ、そのうちちょうど2点のみを通る直線が少なくとも1本存在する。点と直線の組のうち正の垂線距離が最小となるものを選ぶケリー（1948年）の極値論法によって簡潔に証明される。",
        "connections":  [
                            {
                                "concept_id":  "spc_euclidean_line",
                                "role":  "Existence of an ordinary line hitting exactly 2 points",
                                "role_ja":  "ちょうど2点のみを通る通常直線の必然存在"
                            },
                            {
                                "concept_id":  "spc_euclidean_space",
                                "role":  "Kelly\u0027s minimum point-to-line Euclidean distance proof",
                                "role_ja":  "ユークリッド最短垂線距離をとるケリーの極値証明"
                            },
                            {
                                "concept_id":  "logic_contradiction",
                                "role":  "3rd collinear point yields strictly closer pair",
                                "role_ja":  "3点目があると仮定してより近い対を作る背理法"
                            },
                            {
                                "concept_id":  "spc_projective",
                                "role":  "Dualizes to monochromatic intersection in ℝP^2",
                                "role_ja":  "実射影平面における直線配置への双対定理"
                            }
                        ]
    },
    {
        "id":  "thm_1047",
        "number":  1047,
        "ref_nums":  [
                         1047
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Chvátal–Fisk art gallery theorem",
        "title_ja":  "美術館定理（Chvátal–Fiskの ⌊n/3⌋ 上界）",
        "formula":  "\\forall \\text{ simple } n\\text{-gon } P,\\; g(P) \\le \\left\\lfloor \\frac{n}{3} \\right\\rfloor \\quad (\\text{tight on Chvátal\u0027s comb polygon})",
        "aha":  "Every simple n-vertex polygon can be completely guarded from at most ⌊n/3⌋ vertices: as Fisk showed in 1978, any triangulation of a simple polygon has a tree as its weak dual and is therefore 3-vertex-colorable, so the smallest color class has size at most ⌊n/3⌋ and touches every triangle.",
        "aha_ja":  "任意の単純n角形の内部全体を見渡すには高々 ⌊n/3⌋ 個の頂点に監視点を置けば十分である。単純多角形の三角形分割グラフは双対が木となるため頂点の3彩色が可能であり、鳩の巣原理により最少色の頂点集合（要素数 ⌊n/3⌋ 以下）がすべての三角形と接することから従う（フィスク、1978年）。",
        "connections":  [
                            {
                                "concept_id":  "spc_polygons",
                                "role":  "Ear-clipping triangulation of any simple n-gon",
                                "role_ja":  "任意の単純n角形の対角線による三角形分割"
                            },
                            {
                                "concept_id":  "cmp_proper_coloring",
                                "role":  "Every triangulated polygon admits a 3-vertex-coloring",
                                "role_ja":  "三角形分割グラフの頂点が常に3彩色可能である性質"
                            },
                            {
                                "concept_id":  "cmp_planar",
                                "role":  "Outerplanar triangulation whose weak dual is a tree",
                                "role_ja":  "双対グラフが木となる外平面グラフ構造"
                            },
                            {
                                "concept_id":  "logic_pigeonhole",
                                "role":  "Least frequent color class has at most ⌊n/3⌋ vertices",
                                "role_ja":  "3色のうち最少色が ⌊n/3⌋ 個以下となる鳩の巣原理"
                            }
                        ]
    },
    {
        "id":  "thm_1048",
        "number":  1048,
        "ref_nums":  [
                         1048
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Helly\u0027s convex intersection theorem",
        "title_ja":  "ヘリーの凸集合交叉定理",
        "formula":  "K_1,\\dots,K_m \\subset \\mathbb{R}^d \\text{ convex } (m \\ge d+1),\\; \\Big(\\forall |I|=d+1,\\; \\bigcap_{i\\in I} K_i \\neq \\emptyset\\Big) \\implies \\bigcap_{i=1}^{m} K_i \\neq \\emptyset",
        "aha":  "In ℝ^d, if every subfamily of d + 1 convex sets within a finite collection of convex sets has a nonempty intersection, then the entire collection shares at least one common point; local (d+1)-wise overlap forces global intersection.",
        "aha_ja":  "d次元ユークリッド空間 ℝ^d 内の有限個の凸集合族（個数 d+1 以上）において、どの d+1 個を選んでも共通部分が空でなければ、族全体の共通部分も空でない。局所的な交差条件から大域的な共通点の存在を導く離散凸幾何学の基本定理である。",
        "connections":  [
                            {
                                "concept_id":  "cmp_convex_set",
                                "role":  "Local (d+1)-wise intersection implies global overlap",
                                "role_ja":  "凸集合族における (d+1) 個交差からの全体交差保証"
                            },
                            {
                                "concept_id":  "spc_convex_set",
                                "role":  "Topological nerve dimension bound on convex bodies",
                                "role_ja":  "d次元ユークリッド凸体の交叉と神経複体構造"
                            },
                            {
                                "concept_id":  "logic_sets",
                                "role":  "Set-family intersection criterion from small subfamilies",
                                "role_ja":  "小部分族の非空共通部分から全体集合の交差を導く原理"
                            },
                            {
                                "concept_id":  "spc_euclidean_space",
                                "role":  "Sharp dimension threshold d + 1 in ℝ^d",
                                "role_ja":  "ユークリッド空間 ℝ^d の次元で決まる鋭い閾値 d+1"
                            }
                        ]
    },
    {
        "id":  "thm_1049",
        "number":  1049,
        "ref_nums":  [
                         1049
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Radon\u0027s convex partition theorem",
        "title_ja":  "ラドンの凸包分割定理",
        "formula":  "\\forall A \\subset \\mathbb{R}^d \\text{ with } |A| \\ge d + 2,\\; \\exists A = A_+ \\sqcup A_- : \\operatorname{conv}(A_+) \\cap \\operatorname{conv}(A_-) \\neq \\emptyset",
        "aha":  "Any set of at least d + 2 points in ℝ^d is affinely dependent, and separating the positive and negative coefficients of a nontrivial zero-sum relation partitions the points into two disjoint subsets whose convex hulls intersect.",
        "aha_ja":  "ℝ^d 内の任意の d+2 個以上の点はアフィン従属であり、非自明なゼロ和線形関係式の係数を正負で振り分けることにより、凸包同士が共通点をもつ互いに素な2つの部分集合へと常に分割できる。",
        "connections":  [
                            {
                                "concept_id":  "cmp_convex_set",
                                "role":  "Intersecting convex hulls of disjoint partition A_+ ⊔ A_-",
                                "role_ja":  "互いに素な2組の凸包が必ず共通点をもつ分割定理"
                            },
                            {
                                "concept_id":  "str_vector_space",
                                "role":  "Affine dependence of d + 2 points in ℝ^d",
                                "role_ja":  "d次元ベクトル空間における d+2 点のアフィン従属性"
                            },
                            {
                                "concept_id":  "logic_subset",
                                "role":  "Sign split of coefficients into two disjoint subsets",
                                "role_ja":  "結合係数の正負による2つの部分集合への分離"
                            },
                            {
                                "concept_id":  "str_equations",
                                "role":  "Nontrivial solution of d+1 homogeneous equations in d+2 unknowns",
                                "role_ja":  "未知数が式より多い斉次線形代数方程式の非自明解"
                            }
                        ]
    },
    {
        "id":  "thm_1050",
        "number":  1050,
        "ref_nums":  [
                         1050
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Carathéodory\u0027s convex hull theorem",
        "title_ja":  "カラテオドリの凸包定理",
        "formula":  "x \\in \\operatorname{conv}(S) \\subset \\mathbb{R}^d \\implies \\exists S_0 \\subseteq S \\text{ with } |S_0| \\le d + 1 : x \\in \\operatorname{conv}(S_0)",
        "aha":  "Every point x in the convex hull of an arbitrary subset S ⊂ ℝ^d lies in the convex hull of at most d + 1 points of S (a triangle in ℝ², a tetrahedron in ℝ³), obtained by iteratively eliminating redundant vertices via affine dependence.",
        "aha_ja":  "ℝ^d の任意の部分集合 S の凸包に属する点は、S から選んだ高々 d+1 個の点（平面なら3点、3次元なら4点）の凸結合として表される。アフィン従属性を用いて余剰な頂点を逐次消去することで証明される。",
        "connections":  [
                            {
                                "concept_id":  "cmp_convex_set",
                                "role":  "Every hull point lies in a simplex of ≤ d+1 vertices",
                                "role_ja":  "凸包の任意の点を高々 d+1 点の単体で捕捉"
                            },
                            {
                                "concept_id":  "logic_subset",
                                "role":  "Finite witness subset S_0 ⊆ S of size at most d + 1",
                                "role_ja":  "濃度 d+1 以下の有限証人部分集合の存在"
                            },
                            {
                                "concept_id":  "str_vector_space",
                                "role":  "Eliminates redundant points via affine linear dependence",
                                "role_ja":  "アフィン従属関係を用いた余剰頂点の逐次消去"
                            },
                            {
                                "concept_id":  "spc_euclidean_space",
                                "role":  "Preserves compactness of conv(K) for compact K ⊂ ℝ^d",
                                "role_ja":  "ユークリッド空間のコンパクト集合の凸包閉性の基盤"
                            }
                        ]
    },
    {
        "id":  "thm_1051",
        "number":  1051,
        "ref_nums":  [
                         1051
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Kirchberger\u0027s linear separation theorem",
        "title_ja":  "キルヒベルガーの線形分離定理",
        "formula":  "\\operatorname{conv}(A) \\cap \\operatorname{conv}(B) = \\emptyset \\text{ in } \\mathbb{R}^d \\iff \\forall C \\subseteq A \\cup B\\; (|C| \\le d+2),\\; \\operatorname{conv}(A\\cap C) \\cap \\operatorname{conv}(B\\cap C) = \\emptyset",
        "aha":  "Two finite or compact point sets A and B in ℝ^d can be strictly separated by a hyperplane if and only if every subset of A ∪ B containing at most d + 2 points is linearly separable, proved by applying Helly\u0027s theorem to dual open half-spaces.",
        "aha_ja":  "ℝ^d 内の2つの点集合 A, B が1枚の超平面で狭義に線形分離できるための必要十分条件は、A∪B から選んだ高々 d+2 個（平面では4個）の任意の点部分集合において両者が線形分離できることである。双対空間の半空間族にヘリーの定理を適用して導かれる。",
        "connections":  [
                            {
                                "concept_id":  "cmp_separating_farkas",
                                "role":  "Finite (d+2)-point test for strict hyperplane separation",
                                "role_ja":  "高々 d+2 点の部分検査による分離超平面の存在判定"
                            },
                            {
                                "concept_id":  "cmp_convex_set",
                                "role":  "Proved by applying Helly\u0027s theorem in dual parameter space",
                                "role_ja":  "双対半空間族へのヘリーの凸交叉定理の適用"
                            },
                            {
                                "concept_id":  "logic_subset",
                                "role":  "Local separability on subsets C ⊆ A ∪ B of size ≤ d+2",
                                "role_ja":  "サイズ d+2 以下の全部分集合における分離条件"
                            }
                        ]
    },
    {
        "id":  "thm_1052",
        "number":  1052,
        "ref_nums":  [
                         1052
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Ehrhart polynomial and Ehrhart–Macdonald reciprocity theorem",
        "title_ja":  "エルハート多項式とエルハート＝マクドナルド相互法則",
        "formula":  "L_P(t) = |t P \\cap \\mathbb{Z}^d| = \\operatorname{Vol}(P)\\,t^d + \\dots + 1 \\in \\mathbb{Q}[t], \\qquad L_{P^\\circ}(t) = (-1)^d L_P(-t)",
        "aha":  "For any d-dimensional lattice polytope P and positive integer dilation t, the lattice-point count L_P(t) = |tP ∩ ℤ^d| is a degree-d polynomial in t with leading coefficient Vol(P) and constant term 1, whose evaluation (−1)^d L_P(−t) at negative integers counts strict interior lattice points (recovering Pick\u0027s theorem for d = 2).",
        "aha_ja":  "格子点を頂点とするd次元凸多面体 P を正整数 t 倍した拡大体 tP に含まれる格子点の個数 L_P(t) は、最高次係数が P の体積、定数項が1の t に関するd次有理係数多項式となる。さらに負の整数を代入した (−1)^d L_P(−t) は開内部 tP° の格子点数を与え、2次元においてピックの定理を再現する。",
        "connections":  [
                            {
                                "concept_id":  "cmp_convex_polytope",
                                "role":  "Dilation lattice-point enumerator of integral polytopes",
                                "role_ja":  "格子凸ポリトープの拡大と体積・表面積の多項式統合"
                            },
                            {
                                "concept_id":  "spc_lattices",
                                "role":  "Counts integer grid points in tP and open interior tP°",
                                "role_ja":  "ユークリッド格子点の閉包計数と開内部計数の双対"
                            },
                            {
                                "concept_id":  "str_polynomials",
                                "role":  "Degree-d rational polynomial evaluated at negative t",
                                "role_ja":  "負の整数への多項式解析接続が生む相互法則"
                            },
                            {
                                "concept_id":  "num_integers",
                                "role":  "High-dimensional generalization of Pick\u0027s formula",
                                "role_ja":  "整数パラメータ反転 t ↦ -t によるピックの定理の高次元化"
                            }
                        ]
    },
    {
        "id":  "thm_1053",
        "number":  1053,
        "ref_nums":  [
                         1053
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Erdős–Szekeres convex polygon theorem",
        "title_ja":  "エルデシュ＝セケレシュの凸多角形定理（ハッピーエンド問題）",
        "formula":  "\\forall n \\ge 3,\\; \\exists N(n) \\le \\binom{2n-4}{n-2} + 1 : \\text{any } N(n) \\text{ general-position planar points contain a convex } n\\text{-gon}",
        "aha":  "Generalizing Esther Klein\u0027s 1933 observation that any 5 planar points in general position contain a convex quadrilateral, Erdős and Szekeres proved in 1935 that for every n ≥ 3, any sufficiently large finite set of points in ℝ² with no three collinear contains n points in convex position (with upper bound C(2n−4, n−2) + 1, improved by Suk in 2017 to 2^{n + o(n)}).",
        "aha_ja":  "一般位置（どの3点も同一直線上にない）にある平面上の任意の5点が凸四角形の4頂点を含むというエスター・クライン（1933年）の発見を一般化し、任意の n≥3 に対し十分多くの一般位置の平面点集合は必ず凸n角形をなすn点を含むことを示す定理。幾何学的ラムゼー理論の出発点となった。",
        "connections":  [
                            {
                                "concept_id":  "spc_polygons",
                                "role":  "Inevitable convex n-gon among scattered planar points",
                                "role_ja":  "一般位置の平面点集合に必ず現れる凸n角形"
                            },
                            {
                                "concept_id":  "cmp_convex_set",
                                "role":  "Gluing upper convex cups and lower concave caps",
                                "role_ja":  "上凸カップと下凸キャップの貼り合わせによる構成"
                            },
                            {
                                "concept_id":  "cmp_ramsey",
                                "role":  "Birthplace of geometric Ramsey theory (1935)",
                                "role_ja":  "1935年に幾何学的ラムゼー理論を創始した記念碑"
                            },
                            {
                                "concept_id":  "cmp_combinatorics",
                                "role":  "Cup-cap binomial bound C(2n-4, n-2) + 1 \u0026 Suk\u0027s 2^{n+o(n)}",
                                "role_ja":  "二項係数上界とSuk(2017)の準最適指数評価"
                            }
                        ]
    },
    {
        "id":  "thm_1054",
        "number":  1054,
        "ref_nums":  [
                         1054
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Open Conjecture",
        "tier_label_ja":  "未解決予想",
        "status":  "conjecture",
        "featured":  false,
        "title":  "Erdős–Szekeres convex polygon 2^{n-2}+1 conjecture",
        "title_ja":  "エルデシュ＝セケレシュの凸多角形最小点数予想",
        "formula":  "f_{\\mathrm{ES}}(n) \\stackrel{?}{=} 2^{n-2} + 1 \\qquad (\\text{known: } f_{\\mathrm{ES}}(3)=3,\\; f_{\\mathrm{ES}}(4)=5,\\; f_{\\mathrm{ES}}(5)=9,\\; f_{\\mathrm{ES}}(6)=17)",
        "aha":  "Erdős and Szekeres constructed 2^{n-2} planar points in general position containing no convex n-gon and conjectured in 1935 that 2^{n-2} + 1 points always suffice; the conjecture is proved up to n = 6 (17 points, Szekeres–Peters 2006) and remains open for n ≥ 7.",
        "aha_ja":  "一般位置にあって凸n角形を含まない 2^{n-2} 個の平面点配置が存在することから、凸n角形の存在を保証する最小点数が f(n) = 2^{n-2}+1 に一致するという1935年の予想。n=6（17点）までは証明されているが、n=7（33点）以降は未解決である。",
        "connections":  [
                            {
                                "concept_id":  "spc_polygons",
                                "role":  "Exact minimum point count forcing a convex n-gon",
                                "role_ja":  "凸n角形の存在を強制する最小点数 2^{n-2}+1 予想"
                            },
                            {
                                "concept_id":  "cmp_convex_set",
                                "role":  "Lower-bound 2^{n-2} construction without convex n-gons",
                                "role_ja":  "凸n角形を含まない 2^{n-2} 点の構成との一致予想"
                            },
                            {
                                "concept_id":  "cmp_ramsey",
                                "role":  "Open exact threshold even for convex heptagons (n = 7)",
                                "role_ja":  "七角形 (n=7, 33点) 以降が未解決の幾何ラムゼー理論の問題"
                            }
                        ]
    },
    {
        "id":  "thm_1055",
        "number":  1055,
        "ref_nums":  [
                         1055
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Kruskal–Katona shadow theorem",
        "title_ja":  "クラスカル＝カトナの影定理",
        "formula":  "|\\mathcal{F}| = \\binom{a_k}{k} + \\binom{a_{k-1}}{k-1} + \\dots + \\binom{a_t}{t} \\implies |\\partial\\mathcal{F}| \\ge \\binom{a_k}{k-1} + \\binom{a_{k-1}}{k-2} + \\dots + \\binom{a_t}{t-1}",
        "aha":  "Among all families ℱ of m subsets of size k, the lower shadow ∂ℱ of (k−1)-element subsets contained in members of ℱ is minimized by taking the first m k-subsets in colexicographic order, yielding an exact lower bound via the cascade binomial representation of m.",
        "aha_ja":  "要素数kの部分集合をm個集めた族 ℱ に対し、その元から1要素を除いて得られる要素数 k−1 の部分集合全体（下方の影 ∂ℱ）の個数は、逆辞書式（コレキシコグラフィック）順序で先頭からm個を選んだときに最小化され、m のカスケード二項展開によって厳密な下界が与えられる。",
        "connections":  [
                            {
                                "concept_id":  "logic_subset",
                                "role":  "Lower shadow ∂ℱ of (k-1)-element subsets",
                                "role_ja":  "k元部分集合族から1元削った (k-1)元部分集合の影"
                            },
                            {
                                "concept_id":  "cmp_hypergraph",
                                "role":  "Isoperimetric boundary minimization for k-hypergraphs",
                                "role_ja":  "k一様ハイパーグラフにおける等周境界最小化定理"
                            },
                            {
                                "concept_id":  "cmp_combinatorics",
                                "role":  "Unique k-cascade binomial representation of |ℱ|",
                                "role_ja":  "集合族サイズのカスケード二項係数一意表現"
                            },
                            {
                                "concept_id":  "logic_well_order",
                                "role":  "Initial segments of colexicographic total order",
                                "role_ja":  "コレキシコグラフィック整列順序の始切片が最適達成"
                            }
                        ]
    },
    {
        "id":  "thm_1056",
        "number":  1056,
        "ref_nums":  [
                         1056
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Bollobás two-families set-pair inequality",
        "title_ja":  "ボロバシュの二集合族不等式",
        "formula":  "\\{(A_i, B_i)\\}_{i=1}^{m},\\; (A_i \\cap B_j = \\emptyset \\iff i = j) \\implies \\sum_{i=1}^{m} \\binom{|A_i| + |B_i|}{|A_i|}^{-1} \\le 1",
        "aha":  "Under a uniformly random linear ordering of the ground set, the events \u0027all elements of A_i precede all elements of B_i\u0027 have probability C(|A_i|+|B_i|, |A_i|)⁻¹ and are pairwise disjoint whenever A_i ∩ B_j = ∅ iff i = j, yielding an extremal set-pair inequality independent of the ground-set size.",
        "aha_ja":  "部分集合の対の列 {(A_i, B_i)} が「i=j のときに限り A_i∩B_j=∅」を満たすとき、台集合の一様ランダムな全順序において「A_i の全要素が B_i の全要素より前に現れる」事象は i ごとに互いに排反となる。これにより台集合の大きさに依存しない二項係数逆数和の上界 1 が導かれる。",
        "connections":  [
                            {
                                "concept_id":  "logic_sets",
                                "role":  "Bound is completely independent of ground-set size",
                                "role_ja":  "台集合の大きさに一切依存しない普遍的集合対限界"
                            },
                            {
                                "concept_id":  "logic_subset",
                                "role":  "Cross-intersecting disjoint subset pairs (A_i, B_i)",
                                "role_ja":  "A_i∩B_i=∅ かつ A_i∩B_j≠∅ を満たす部分集合対"
                            },
                            {
                                "concept_id":  "cmp_permutation",
                                "role":  "Disjoint events in a uniform random permutation",
                                "role_ja":  "一様ランダム順列における「A_iがB_iに先行」事象の排反性"
                            },
                            {
                                "concept_id":  "cmp_combinatorics",
                                "role":  "Generalizes Sperner, LYM, and skew-Bollobás bounds",
                                "role_ja":  "二項係数逆数和 1 以下でLYM・シュペルナーを大幅一般化"
                            }
                        ]
    },
    {
        "id":  "thm_1057",
        "number":  1057,
        "ref_nums":  [
                         1057
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Lubell–Yamamoto–Meshalkin (LYM) inequality",
        "title_ja":  "LYM不等式（反鎖の二項係数重み限界）",
        "formula":  "\\mathcal{A} \\subseteq \\mathcal{P}([n]),\\; (\\forall A \\neq B \\in \\mathcal{A},\\; A \\not\\subseteq B) \\implies \\sum_{A \\in \\mathcal{A}} \\frac{1}{\\binom{n}{|A|}} \\le 1",
        "aha":  "Every maximal chain ∅ = C₀ ⊂ C₁ ⊂ ⋯ ⊂ C_n = [n] (corresponding to one of the n! permutations) meets an antichain 𝒜 ⊆ 𝒫([n]) in at most one set, and each A ∈ 𝒜 belongs to |A|!(n−|A|)! maximal chains; dividing by n! yields ∑ C(n, |A|)⁻¹ ≤ 1 and immediately implies Sperner\u0027s theorem.",
        "aha_ja":  "どの2元も包含関係にない部分集合族（反鎖）𝒜 は、∅ から全体集合 [n] へ1要素ずつ増やす n! 本の極大鎖のそれぞれと高々1回しか交わらない。各集合 A∈𝒜 を通る極大鎖の本数 |A|!(n−|A|)! を合計して n! で割ることで不等式が得られ、直ちにシュペルナーの定理を導く。",
        "connections":  [
                            {
                                "concept_id":  "cmp_antichain",
                                "role":  "Weighted density bound on any set antichain 𝒜",
                                "role_ja":  "包含関係をもたない集合の反鎖に対する重み付き密度上界"
                            },
                            {
                                "concept_id":  "logic_powerset",
                                "role":  "Maximal chains in the Boolean power-set lattice 𝒫([n])",
                                "role_ja":  "べき集合束 𝒫([n]) における n! 本の極大鎖ダブルカウント"
                            },
                            {
                                "concept_id":  "cmp_permutation",
                                "role":  "Random permutation prefix hits 𝒜 at most once",
                                "role_ja":  "ランダム順列の始切片集合列が反鎖と高々1回交差"
                            },
                            {
                                "concept_id":  "cmp_combinatorics",
                                "role":  "Immediately implies Sperner\u0027s bound C(n, ⌊n/2⌋)",
                                "role_ja":  "最大二項係数で置き換えてシュペルナーの定理を即座に導出"
                            }
                        ]
    },
    {
        "id":  "thm_1058",
        "number":  1058,
        "ref_nums":  [
                         1058
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  true,
        "title":  "Friendship theorem (Erdős–Rényi–Sós)",
        "title_ja":  "友情定理（Erdős–Rényi–Sósの風車グラフ定理）",
        "formula":  "(\\forall u \\neq v \\in V(G),\\; |N(u) \\cap N(v)| = 1) \\implies G \\cong W_m \\;(\\exists v_* \\text{ adjacent to all } 2m \\text{ others})",
        "aha":  "In any finite graph where every pair of distinct vertices shares a unique common neighbor, some vertex must be adjacent to all others (forming a windmill of triangles): any hypothetical counterexample without a universal vertex would be k-regular (k \u003e 2) with A² = J + (k−1)I, forcing eigenvalue √(k−1) to have non-integer multiplicity.",
        "aha_ja":  "任意の異なる2頂点が共通の隣接頂点をちょうど1つずつもつ有限グラフには、他のすべての頂点と隣接する中心頂点が必ず存在し、グラフ全体は三角形を1頂点で束ねた風車グラフに限られる。反例を仮定すると k 正則（k\u003e2）かつ隣接行列が A²=J+(k−1)I を満たすが、固有値 ±√(k−1) の重複度の整数性とトレース条件から矛盾が導かれる。",
        "connections":  [
                            {
                                "concept_id":  "cmp_graph",
                                "role":  "Unique common neighbor forces windmill graph structure",
                                "role_ja":  "任意の2頂点の共通隣接頂点が1つなら風車グラフに確定"
                            },
                            {
                                "concept_id":  "str_vec_spaces",
                                "role":  "Integrality of eigenvalue multiplicities of A_G",
                                "role_ja":  "隣接行列の固有値 ±√(k-1) の重複度とトレース0条件"
                            },
                            {
                                "concept_id":  "str_linear",
                                "role":  "Adjacency matrix identity A^2 = J + (k - 1)I",
                                "role_ja":  "長さ2の歩道計数が導く行列方程式 A² = J + (k-1)I"
                            },
                            {
                                "concept_id":  "num_divisor",
                                "role":  "Divisibility contradiction √(k-1) | (k-1) forces k = 2",
                                "role_ja":  "トレースの整除条件 m | (k-1) から k ≤ 2 を導く数論的矛盾"
                            }
                        ]
    },
    {
        "id":  "thm_1059",
        "number":  1059,
        "ref_nums":  [
                         1059
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Mantel\u0027s triangle-free edge theorem",
        "title_ja":  "マンテルの定理（三角形を含まないグラフの最大辺数 ⌊n²/4⌋）",
        "formula":  "G = (V, E) \\text{ triangle-free on } n \\text{ vertices} \\implies |E| \\le \\left\\lfloor \\frac{n^2}{4} \\right\\rfloor \\quad (\\text{equality } \\iff G \\cong K_{\\lfloor n/2\\rfloor, \\lceil n/2\\rceil})",
        "aha":  "In a triangle-free graph on n vertices, adjacent vertices share no neighbors so d(u) + d(v) ≤ n for every edge {u,v}; summing over all edges and applying Cauchy–Schwarz gives ∑ d(v)² ≥ 4|E|²/n, proving |E| ≤ ⌊n²/4⌋ with equality if and only if G is the balanced complete bipartite graph K_{⌊n/2⌋, ⌈n/2⌉}.",
        "aha_ja":  "三角形を含まないn頂点グラフでは、任意の辺 {u,v} の両端点が共通隣接点をもたないため次数和 d(u)+d(v)≤n が成り立つ。全辺にわたる和にコーシー＝シュワルツの不等式を適用することで最大辺数 ⌊n²/4⌋ が導かれ、等号は均等な完全二部グラフ K_{⌊n/2⌋,⌈n/2⌉} のみで達成される。",
        "connections":  [
                            {
                                "concept_id":  "cmp_extremal_graphs",
                                "role":  "Founding 1907 theorem of extremal graph theory (Turán r=2)",
                                "role_ja":  "トゥーランの定理の原形となった極値グラフ理論の出発点"
                            },
                            {
                                "concept_id":  "cmp_bipartite_graph",
                                "role":  "Unique extremizer is balanced bipartite K_{⌊n/2⌋,⌈n/2⌉}",
                                "role_ja":  "均等二分割の完全二部グラフが一意に最大辺数を達成"
                            },
                            {
                                "concept_id":  "cmp_clique",
                                "role":  "Forbids 3-cliques (K_3) so adjacent degrees sum ≤ n",
                                "role_ja":  "サイズ3のクリーク（三角形）禁止から従う次数和制約"
                            },
                            {
                                "concept_id":  "cmp_vertex_degree",
                                "role":  "Cauchy–Schwarz on vertex degree squares ∑ d(v)^2",
                                "role_ja":  "頂点次数の二乗和に対するコーシー＝シュワルツ評価"
                            }
                        ]
    },
    {
        "id":  "thm_1060",
        "number":  1060,
        "ref_nums":  [
                         1060
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Heawood\u0027s seven-color torus theorem",
        "title_ja":  "ヒーウッドのトーラス七色定理",
        "formula":  "\\max_{G \\hookrightarrow \\mathbb{T}^2} \\chi(G) = H(1) = \\left\\lfloor \\frac{7 + \\sqrt{1 + 48g}}{2} \\right\\rfloor_{g=1} = 7 \\qquad (K_7 \\hookrightarrow \\mathbb{T}^2)",
        "aha":  "On a genus-1 torus (Euler characteristic χ = 0), Euler\u0027s formula implies |E| ≤ 3|V| so every simple embedded graph has a vertex of degree at most 6 and is therefore 7-colorable by induction, while the complete graph K₇ embeds on the torus to show that 7 colors are sharp.",
        "aha_ja":  "オイラー標数 0 のトーラス（種数1の閉曲面）に埋め込まれた単純グラフは |E|≤3|V| を満たすため次数6以下の頂点を必ずもち、帰納法により常に7彩色可能である。一方、7頂点の完全グラフ K₇ がトーラス上に実現できることから、最大彩色数は7に確定する。",
        "connections":  [
                            {
                                "concept_id":  "cmp_graph_coloring",
                                "role":  "Sharp chromatic number 7 for graphs embedded on torus",
                                "role_ja":  "トーラス上のグラフ彩色数の上限かつ下限である厳密値7"
                            },
                            {
                                "concept_id":  "spc_euler_characteristic",
                                "role":  "Zero Euler characteristic χ(𝕋^2) = 0 gives |E| ≤ 3|V|",
                                "role_ja":  "オイラー標数 χ=0 から導かれる最小次数6以下の保証"
                            },
                            {
                                "concept_id":  "spc_topological_manifold",
                                "role":  "Map coloring on compact genus-1 surface 𝕋^2",
                                "role_ja":  "種数1の閉曲面（二次元位相多様体）上の地図塗り分け"
                            },
                            {
                                "concept_id":  "cmp_clique",
                                "role":  "Symmetric hexagonal embedding of complete graph K_7",
                                "role_ja":  "7カ国すべてが隣接する完全グラフ K₇ のトーラス実現"
                            }
                        ]
    },
    {
        "id":  "thm_1061",
        "number":  1061,
        "ref_nums":  [
                         1061
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Shoelace polygon area formula",
        "title_ja":  "靴紐の公式（ガウスの多角形座標面積公式）",
        "formula":  "\\operatorname{Area}(P_1 P_2 \\cdots P_n) = \\frac{1}{2}\\left|\\sum_{i=1}^{n} (x_i y_{i+1} - x_{i+1} y_i)\\right| = \\frac{1}{2}\\left|\\sum_{i=1}^{n} \\det\\begin{pmatrix}x_i \u0026 x_{i+1}\\\\ y_i \u0026 y_{i+1}\\end{pmatrix}\\right|",
        "aha":  "Summing the signed 2×2 determinants x_i y_{i+1} − x_{i+1} y_i cyclically around the vertices of any simple planar n-gon—whether convex or non-convex—and dividing by 2 yields its exact area, serving as the discrete polygonal counterpart of Green\u0027s line integral ½ ∮ (x dy − y dx).",
        "aha_ja":  "凸・非凸を問わず任意の単純n角形の面積は、頂点座標 (x_i, y_i) を境界に沿って一巡し隣接頂点の2×2行列式 x_i y_{i+1}−x_{i+1} y_i を足し合わせた絶対値の半分として求まる。微分形式 ½(x dy−y dx) にグリーンの定理を適用した境界線積分の離散版にあたる。",
        "connections":  [
                            {
                                "concept_id":  "spc_polygons",
                                "role":  "Signed area of any simple convex or concave n-gon",
                                "role_ja":  "凸・凹を問わない任意の単純多角形の符号付き面積"
                            },
                            {
                                "concept_id":  "spc_coords",
                                "role":  "Computed purely from vertex Cartesian coordinates",
                                "role_ja":  "頂点の直交座標のみから直接計算できる代数公式"
                            },
                            {
                                "concept_id":  "str_determinants",
                                "role":  "Sum of signed 2×2 origin-triangle determinants",
                                "role_ja":  "原点と各辺が張る2×2行列式（符号付き三角形面積）の総和"
                            },
                            {
                                "concept_id":  "chg_vector_calc",
                                "role":  "Discrete boundary integral 1/2 ∮ (x dy - y dx)",
                                "role_ja":  "微分形式 1/2(xdy-ydx) の境界線積分（グリーンの定理）"
                            }
                        ]
    },
    {
        "id":  "thm_1062",
        "number":  1062,
        "ref_nums":  [
                         1062
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Pizza theorem (off-center equiangular slice equality)",
        "title_ja":  "ピザの定理（偏心等角分割による交互面積等分）",
        "formula":  "N = 4k \\ge 8 \\text{ equiangular rays at } \\frac{2\\pi}{N} \\text{ from ANY point } P \\in D^2 \\implies \\sum_{j \\text{ odd}} \\operatorname{Area}(S_j) = \\sum_{j \\text{ even}} \\operatorname{Area}(S_j) = \\frac{\\pi R^2}{2}",
        "aha":  "When N = 4k ≥ 8 equiangular chords are drawn through an arbitrary interior point P of a circular disk at angles π/(2k), the sum of the odd-numbered sectors equals the sum of the even-numbered sectors (each occupying half the disk\u0027s area, πR²/2), whereas N = 4 fails off-center.",
        "aha_ja":  "円板の内部の任意の点 P を通るように角度 π/(2k)（4k≥8 等分、たとえば45°間隔の8分割）の等角直線群を引いて扇形領域へ分割するとき、奇数番目の領域の面積和と偶数番目の領域の面積和は P の位置によらず等しくなり、ともに円の面積の半分 πR²/2 に一致する（4分割では中心以外で不成立）。",
        "connections":  [
                            {
                                "concept_id":  "spc_circles",
                                "role":  "Off-center chord-sector partition of a circular disk",
                                "role_ja":  "円板内の任意の偏心点を通る等角弦による扇形分割"
                            },
                            {
                                "concept_id":  "spc_planar_angle",
                                "role":  "Equiangular rays spaced by π/(2k) (k ≥ 2)",
                                "role_ja":  "中心角 π/(2k) ごとに放射状に引いた等角直線群"
                            },
                            {
                                "concept_id":  "str_symmetry",
                                "role":  "Carter–Wagon proof-without-words reflection dissection",
                                "role_ja":  "鏡映対称移動によるピースごとの無言の等積分解証明"
                            },
                            {
                                "concept_id":  "chg_integral",
                                "role":  "Polar integral 1/2 ∫ r(θ)^2 dθ alternating cancellation",
                                "role_ja":  "極座標面積積分 1/2∫r(θ)²dθ の三角多項式相殺"
                            }
                        ]
    },
    {
        "id":  "thm_1063",
        "number":  1063,
        "ref_nums":  [
                         1063
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Stone–Tukey ham sandwich theorem",
        "title_ja":  "ハムサンドイッチの定理（超平面による同時二等分）",
        "formula":  "\\forall A_1, \\dots, A_d \\subset \\mathbb{R}^d \\text{ bounded measurable},\\; \\exists \\text{ hyperplane } H : \\lambda(A_i \\cap H^+) = \\lambda(A_i \\cap H^-) = \\frac{1}{2}\\lambda(A_i)\\; (\\forall i)",
        "aha":  "Given any d bounded Lebesgue-measurable sets in ℝ^d (such as two slices of bread and one slice of ham in ℝ³), applying the Borsuk–Ulam antipodal theorem on the sphere S^d of oriented hyperplanes guarantees a single hyperplane that simultaneously bisects the measure of all d sets.",
        "aha_ja":  "d次元ユークリッド空間 ℝ^d 内の任意のd個の有界ルベーグ可測集合（3次元では2枚のパンと1枚のハム）に対し、1枚の超平面によってd個すべての体積（測度）を同時に二等分する切断が必ず存在する。向き付けられた超平面のパラメータ球面 S^d 上にボルスク＝ウラムの定理を適用して証明される。",
        "connections":  [
                            {
                                "concept_id":  "spc_sphere",
                                "role":  "Antipodal map on normal directions S^d via Borsuk–Ulam",
                                "role_ja":  "超平面の法線球面 S^d 上の奇関数とボルスク＝ウラム適用"
                            },
                            {
                                "concept_id":  "chg_lebesgue_measure",
                                "role":  "Simultaneously bisects d finite Lebesgue volumes",
                                "role_ja":  "d個の有界可測集合のルベーグ測度を同時に二等分"
                            },
                            {
                                "concept_id":  "cmp_separating_farkas",
                                "role":  "Single affine hyperplane cut in ℝ^d",
                                "role_ja":  "d個の自由度をもつ1枚の超平面による同時切断"
                            },
                            {
                                "concept_id":  "spc_euclidean_space",
                                "role":  "Works in every Euclidean dimension d ≥ 1",
                                "role_ja":  "任意のd次元ユークリッド空間における普遍的成立"
                            }
                        ]
    },
    {
        "id":  "thm_1064",
        "number":  1064,
        "ref_nums":  [
                         1064
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Alon\u0027s necklace splitting theorem",
        "title_ja":  "ネックレス分割定理",
        "formula":  "t \\text{ jewel types (each divisible by } k\\text{) on an open necklace} \\implies \\text{fair } k\\text{-way split using } \\le (k-1)t \\text{ cuts}",
        "aha":  "An open necklace containing beads of t types, where the count of each type is divisible by k, can always be partitioned using at most (k − 1)t cuts into pieces distributed among k recipients so each receives an exact 1/k share of every bead type, proved topologically via a ℤ_p Borsuk–Ulam theorem.",
        "aha_ja":  "t種類のビーズが任意の順序で並んだ開いたネックレスにおいて、各種類の個数が k の倍数であるとき、高々 (k−1)t 箇所の切断によって断片をk人に振り分け、全員がすべての種類のビーズをちょうど 1/k ずつ受け取るように分配できる（k=2 なら高々 t 回の切断）。ボルスク＝ウラム型の位相幾何学的手法によりアロン（1987年）が証明した。",
        "connections":  [
                            {
                                "concept_id":  "spc_sphere",
                                "role":  "Borsuk–Ulam /ℤ_p topological proof on cut simplex",
                                "role_ja":  "切断位置を球面 S^t の座標に対応させる位相的証明"
                            },
                            {
                                "concept_id":  "cmp_combinatorics",
                                "role":  "Sharp cut bound (k-1)t matching contiguous blocks",
                                "role_ja":  "同種宝石が塊で並ぶ最悪ケースと一致する最小切断数 (k-1)t"
                            },
                            {
                                "concept_id":  "spc_continuous_path",
                                "role":  "Continuous interval relaxation rounded back to beads",
                                "role_ja":  "連続区間上の測度分割から離散ビーズ切断への丸め還元"
                            },
                            {
                                "concept_id":  "num_divisor",
                                "role":  "Prime-factor reduction k = p q when k divides bead counts",
                                "role_ja":  "人数 k を素数の積へ分解して帰納する約数還元法"
                            }
                        ]
    },
    {
        "id":  "thm_1065",
        "number":  1065,
        "ref_nums":  [
                         1065
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Sperner\u0027s simplex coloring lemma",
        "title_ja":  "シュペルナーの単体彩色補題",
        "formula":  "\\text{Sperner-colored triangulation of } \\Delta^d \\implies \\#\\{\\text{rainbow } d\\text{-simplices labeled } \\{0,1,\\dots,d\\}\\} \\equiv 1 \\pmod{2}",
        "aha":  "In any triangulation of a d-simplex whose main vertices receive distinct labels 0, 1, …, d and whose boundary faces use only the labels of their spanning vertices, a parity double-count of facets labeled {0,…,d−1} proves that the number of rainbow sub-simplices carrying all d + 1 labels is odd (and hence at least one).",
        "aha_ja":  "d次元単体の単体的細分の各頂点に {0, 1, …, d} のラベルを付与し、主頂点がすべて異なるラベルをもち各境界単体がその張る主頂点のラベルのみを用いるとき、全 d+1 種のラベルが揃った小単体は必ず奇数個（したがって少なくとも1個）存在する。双対グラフの次数偶奇性から証明され、ブラウワー不動点定理の組合せ的基礎を与える。",
        "connections":  [
                            {
                                "concept_id":  "num_parity",
                                "role":  "Odd count of rainbow simplices via door-counting parity",
                                "role_ja":  "2色ドアの二重計数から従う虹色単体個数の奇数性"
                            },
                            {
                                "concept_id":  "spc_fixed_point_top",
                                "role":  "Combinatorial engine proving Brouwer fixed-point theorem",
                                "role_ja":  "メッシュ細分極限によりブラウワー不動点定理を導く離散核"
                            },
                            {
                                "concept_id":  "spc_euclidean_elem",
                                "role":  "Simplicial triangulation of a triangle / d-simplex",
                                "role_ja":  "三角形（およびd次元単体）の単体的三角形分割"
                            },
                            {
                                "concept_id":  "cmp_graph",
                                "role":  "Degree-1 endpoints in the dual trapdoor path graph",
                                "role_ja":  "双対グラフにおける次数1端点（虹色単体）の偶数ペアリング"
                            }
                        ]
    },
    {
        "id":  "thm_1066",
        "number":  1066,
        "ref_nums":  [
                         1066
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "De Morgan\u0027s laws and Boolean normal-form theorem",
        "title_ja":  "ド・モルガンの法則と連言・選言標準形（CNF/DNF）表現定理",
        "formula":  "\\neg(P \\land Q) \\equiv (\\neg P) \\lor (\\neg Q), \\quad (A \\cap B)^c = A^c \\cup B^c, \\quad \\forall f:\\{0,1\\}^n\\to\\{0,1\\},\\; f \\equiv \\mathrm{DNF}(f) \\equiv \\mathrm{CNF}(f)",
        "aha":  "Logical negation interchanges conjunction (∧) and disjunction (∨)—just as set complementation interchanges intersection and union—and reading the true or false rows of a truth table expresses every n-variable Boolean function in Disjunctive Normal Form (OR of ANDs) and Conjunctive Normal Form (AND of ORs).",
        "aha_ja":  "否定演算によって連言（∧）と選言（∨）（集合では共通部分と和集合）が双対的に入れ替わり、真理値表の1の行または0の行を取り出すことで、任意のn変数ブール関数は選言標準形（DNF）および連言標準形（CNF）として表現される。",
        "connections":  [
                            {
                                "concept_id":  "logic_connective",
                                "role":  "Duality between conjunction ∧ and disjunction ∨ under ¬",
                                "role_ja":  "否定結合子 ¬ による連言 ∧ と選言 ∨ の完全双対"
                            },
                            {
                                "concept_id":  "logic_riddles",
                                "role":  "Equivalence transformation of compound propositions",
                                "role_ja":  "複合論理命題の真偽を保存する同値変形則"
                            },
                            {
                                "concept_id":  "logic_sets",
                                "role":  "Set-complement duality (A ∩ B)^c = A^c ∪ B^c",
                                "role_ja":  "集合の補集合演算における交わりと結びの反転"
                            },
                            {
                                "concept_id":  "cmp_cnf",
                                "role":  "Universal representation in Conjunctive Normal Form",
                                "role_ja":  "任意のブール関数の連言標準形（CNF）による表現保証"
                            }
                        ]
    },
    {
        "id":  "thm_1067",
        "number":  1067,
        "ref_nums":  [
                         1067
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Sheffer stroke theorem (functional completeness of NAND and NOR)",
        "title_ja":  "シェファーの棒記号定理（NAND・NORの関数完全性）",
        "formula":  "\\neg x \\equiv x \\uparrow x,\\quad x \\land y \\equiv (x \\uparrow y)\\uparrow(x \\uparrow y),\\quad x \\lor y \\equiv (x \\uparrow x)\\uparrow(y \\uparrow y) \\quad (x\\uparrow y := \\neg(x\\land y))",
        "aha":  "Henry Sheffer proved in 1913 that the single binary operation NAND (or dually Peirce\u0027s NOR) generates NOT, AND, and OR—and hence every finite Boolean function—enabling arbitrary digital logic circuits (such as the Apollo Guidance Computer\u0027s 5,600 NOR gates) to be synthesized from one gate type.",
        "aha_ja":  "否定論理積 NAND（またはその双対である否定論理和 NOR）ただ1種類の二項演算の合成のみで否定・論理積・論理和がすべて構成でき、したがって任意のブール関数およびデジタル論理回路を表現できることを示す定理（シェファー、1913年）。",
        "connections":  [
                            {
                                "concept_id":  "logic_connective",
                                "role":  "Single binary Sheffer stroke ↑ generates all connectives",
                                "role_ja":  "単一の二項論理結合子（NAND/NOR）による全結合子の生成"
                            },
                            {
                                "concept_id":  "cmp_boolean",
                                "role":  "Expresses every Boolean function f : {0,1}^n → {0,1}",
                                "role_ja":  "あらゆるn変数ブール関数を表現できる関数完全性"
                            },
                            {
                                "concept_id":  "cmp_bool_circuit",
                                "role":  "Universal single-gate hardware synthesis of all circuits",
                                "role_ja":  "単一種類のゲート素子のみによる汎用ブール回路設計"
                            },
                            {
                                "concept_id":  "logic_prop_calc",
                                "role":  "Complete truth-functional basis of propositional logic",
                                "role_ja":  "命題論理のすべての真理値割当関数を実現する最小基底"
                            }
                        ]
    },
    {
        "id":  "thm_1068",
        "number":  1068,
        "ref_nums":  [
                         1068
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Post\u0027s functional completeness theorem",
        "title_ja":  "ポストの関数完全性定理（5つの極大クローンによる特徴づけ）",
        "formula":  "\\langle \\mathcal{F} \\rangle = \\mathrm{Bool} \\iff \\mathcal{F} \\not\\subseteq T_0 \\;\\land\\; \\mathcal{F} \\not\\subseteq T_1 \\;\\land\\; \\mathcal{F} \\not\\subseteq M \\;\\land\\; \\mathcal{F} \\not\\subseteq D \\;\\land\\; \\mathcal{F} \\not\\subseteq A",
        "aha":  "Emil Post classified the lattice of closed Boolean function clones in 1941 and showed that a family ℱ of logic gates generates all Boolean functions if and only if it is not wholly contained in any of the five maximal clones: 0-preserving (T₀), 1-preserving (T₁), monotone (M), self-dual (D), or affine-linear over 𝔽₂ (A).",
        "aha_ja":  "与えられた論理結合子の族 ℱ の合成によってすべてのブール関数が生成できるための必要十分条件は、ℱ が「0保存（T₀）・1保存（T₁）・単調（M）・自己双対（D）・𝔽₂上のアフィン線形（A）」という5つの極大閉クラス（クローン）のいずれの部分集合にもならないことである（ポスト、1941年）。",
        "connections":  [
                            {
                                "concept_id":  "cmp_boolean",
                                "role":  "5-condition test for universal Boolean gate families",
                                "role_ja":  "ブール関数族が万能基底となるための5条件完全判定"
                            },
                            {
                                "concept_id":  "logic_connective",
                                "role":  "Classifies expressive power of every connective set",
                                "role_ja":  "論理結合子の任意の組合せがもつ表現力の完全分類"
                            },
                            {
                                "concept_id":  "logic_lattice",
                                "role":  "Five coatoms of Post\u0027s countably infinite clone lattice",
                                "role_ja":  "ポストのクローン束における5つの極大元（余原子）構造"
                            },
                            {
                                "concept_id":  "str_finite_field",
                                "role":  "Affine clone A consists of degree ≤ 1 polynomials over 𝔽_2",
                                "role_ja":  "XORと定数からなる有限体 𝔽₂ 上の一次アフィン関数族"
                            }
                        ]
    },
    {
        "id":  "thm_1069",
        "number":  1069,
        "ref_nums":  [
                         1069
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Fundamental theorem of equivalence relations and set partitions",
        "title_ja":  "同値関係と集合分割の基本対応定理",
        "formula":  "\\{\\text{Equivalence relations } {\\sim} \\subseteq X \\times X\\} \\;\\xleftrightarrow{\\;1:1\\;}\\; \\{\\text{Partitions } X = \\bigsqcup_{i\\in I} C_i\\; (C_i \\neq \\emptyset)\\}",
        "aha":  "Reflexivity places each element in its own class, symmetry makes class membership mutual, and transitivity forces overlapping classes to coincide, establishing a canonical bijection between equivalence relations on a set X and partitions of X into nonempty pairwise-disjoint subsets.",
        "aha_ja":  "集合 X 上の反射律・対称律・推移律を満たす同値関係と、X を空でない互いに素な部分集合族へ直和分割する仕方は一対一に対応する。同値類を元とする商集合 X/∼ の構成を通じて、代数・位相・解析における商構造の普遍的基盤をなす。",
        "connections":  [
                            {
                                "concept_id":  "logic_relations",
                                "role":  "Equivalence classes [x]_~ are disjoint or identical",
                                "role_ja":  "反射・対称・推移律を満たす同値関係と同値類分解"
                            },
                            {
                                "concept_id":  "logic_binary_relation",
                                "role":  "Characterizes which binary relations induce partitions",
                                "role_ja":  "集合分割を誘導する二項関係の3公理による特徴づけ"
                            },
                            {
                                "concept_id":  "logic_cartesian_prod",
                                "role":  "Relation R ⊆ X × X decomposes into ∑ C_i × C_i",
                                "role_ja":  "直積集合 X×X の部分集合としてのブロック対角分解"
                            },
                            {
                                "concept_id":  "logic_quotient_set",
                                "role":  "Constructs quotient set X/~ and canonical surjection",
                                "role_ja":  "同値類を元とする商集合 X/~ と標準全射の普遍構成"
                            }
                        ]
    },
    {
        "id":  "thm_1070",
        "number":  1070,
        "ref_nums":  [
                         1070
                     ],
        "sec_num":  1,
        "section_ja":  "数学基礎論・集合論・論理学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Fueter–Pólya theorem on Cantor\u0027s quadratic pairing bijection",
        "title_ja":  "カントールの対関数とフエター＝ポリアの一意性定理",
        "formula":  "\\pi(x, y) = \\frac{(x + y)(x + y + 1)}{2} + y : \\mathbb{N}^2 \\xrightarrow{\\;\\sim\\;} \\mathbb{N}",
        "aha":  "Cantor\u0027s diagonal enumeration polynomial π(x, y) = (x + y)(x + y + 1)/2 + y maps ℕ² bijectively onto ℕ, and the Fueter–Pólya theorem (1923) proves that up to exchanging x and y it is the unique quadratic polynomial bijection from ℕ² to ℕ.",
        "aha_ja":  "自然数の順序対 (x, y) を斜め走査によって1つの自然数へ写すカントールの2次多項式対関数は ℕ² から ℕ への全単射を与え、さらにフエター＝ポリアの定理（1923年）により、変数 x, y の入れ替えを除いて全単射となる唯一の2次多項式であることが示される。",
        "connections":  [
                            {
                                "concept_id":  "logic_cartesian_prod",
                                "role":  "Exact polynomial bijection ℕ × ℕ → ℕ",
                                "role_ja":  "直積集合 ℕ×ℕ から ℕ への多項式全単射"
                            },
                            {
                                "concept_id":  "num_figurate",
                                "role":  "Triangular-number diagonal offset T_{x+y} + y",
                                "role_ja":  "三角数の階段オフセットを用いた斜め走査"
                            },
                            {
                                "concept_id":  "fn_bijection",
                                "role":  "Uniqueness among all quadratic polynomial bijections",
                                "role_ja":  "2次多項式全単射としてのフエター＝ポリア一意性"
                            },
                            {
                                "concept_id":  "logic_countable",
                                "role":  "Constructive proof that ℵ₀ × ℵ₀ = ℵ₀",
                                "role_ja":  "可算無限の直積が再び可算無限となる構成的証明"
                            }
                        ]
    },
    {
        "id":  "thm_1071",
        "number":  1071,
        "ref_nums":  [
                         1071
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Russell\u0027s paradox",
        "title_ja":  "ラッセルのパラドックス",
        "formula":  "\\neg\\exists b\\,\\forall x\\,\\big(S(b, x) \\leftrightarrow \\neg S(x, x)\\big) \\implies R = \\{x : x \\notin x\\} \\text{ cannot be a set } (R \\in R \\leftrightarrow R \\notin R)",
        "aha":  "Illustrated colloquially by a village barber who shaves all and only those who do not shave themselves, Bertrand Russell\u0027s 1901 self-referential construction R = {x : x ∉ x} yields R ∈ R ↔ R ∉ R under unrestricted comprehension, prompting its replacement by restricted ZFC Separation, proper classes, and type theory.",
        "aha_ja":  "「自分で髭を剃らない人全員、かつその人たちのみの髭を剃る床屋は自身の髭を剃るか」という自己言及構造と同型な構成 R={x : x∉x}（ラッセル、1901年）は、素朴集合論の無制限内包公理のもとで R∈R ↔ R∉R という矛盾を導く。これにより分出公理を軸とする現代のZFC公理的集合論や型理論が確立された。",
        "connections":  [
                            {
                                "concept_id":  "logic_riddles",
                                "role":  "Self-referential biconditional contradiction P ↔ ¬P",
                                "role_ja":  "床屋の自己言及パズルが生む命題 P ↔ ¬P の論理矛盾"
                            },
                            {
                                "concept_id":  "logic_sets",
                                "role":  "Refutes unrestricted comprehension; forces ZFC Separation",
                                "role_ja":  "素朴な集合内包を否定しZFC分出公理へと導いた転換点"
                            },
                            {
                                "concept_id":  "logic_paradoxes",
                                "role":  "Russell class {x : x ∉ x} is a proper class, not a set",
                                "role_ja":  "ラッセル類 R が集合になり得ない「真の類」であることの証明"
                            },
                            {
                                "concept_id":  "logic_binary_relation",
                                "role":  "Universal diagonal lemma ¬∃b ∀x (x R b ↔ ¬(x R x))",
                                "role_ja":  "任意の二項関係 R に対する普遍的な反・対角線補題"
                            }
                        ]
    },
    {
        "id":  "thm_1072",
        "number":  1072,
        "ref_nums":  [
                         1072
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Euler–Montmort derangement theorem",
        "title_ja":  "完全順列（モンモールの問題）の 1/e 収束定理",
        "formula":  "!n = n! \\sum_{k=0}^{n} \\frac{(-1)^k}{k!} = \\left\\lfloor \\frac{n!}{e} + \\frac{1}{2} \\right\\rfloor \\;(n\\ge 1), \\qquad \\lim_{n\\to\\infty} \\frac{!n}{n!} = \\frac{1}{e} \\approx 36.788\\%",
        "aha":  "By inclusion–exclusion, the number !n of fixed-point-free permutations (derangements) of n elements equals n! ∑_{k=0}^n (−1)^k / k!, which equals n!/e rounded to the nearest integer for every n ≥ 1 so that the derangement probability !n / n! converges rapidly to 1/e ≈ 36.788%.",
        "aha_ja":  "n個の要素の順列のうち不動点を1つももたない完全順列（攪乱順列）の総数 !n は包除原理により n! ∑_{k=0}^n (−1)^k/k! で与えられ、任意の n≥1 に対して n!/e に最も近い整数と一致する。一様ランダムな順列が完全順列となる確率 !n/n! は速やかに 1/e ≈ 36.788% へ収束する。",
        "connections":  [
                            {
                                "concept_id":  "cmp_permutation",
                                "role":  "Counts fixed-point-free permutations (derangements) in S_n",
                                "role_ja":  "不動点を1つももたない順列（完全順列・攪乱順列）の計数"
                            },
                            {
                                "concept_id":  "cmp_enum_matrix_tree",
                                "role":  "Alternating inclusion–exclusion sum over fixed-point sets",
                                "role_ja":  "不動点条件に対する包除交代和 ∑(-1)^k C(n,k)(n-k)!"
                            },
                            {
                                "concept_id":  "num_constants",
                                "role":  "Truncated Taylor series of e^{-1} rounds to !n = [n!/e]",
                                "role_ja":  "ネイピア数の逆数 1/e のテイラー級数打ち切りと四捨五入一致"
                            },
                            {
                                "concept_id":  "chn_prob_dist",
                                "role":  "Fixed-point count converges in distribution to Poisson(1)",
                                "role_ja":  "ランダム順列の不動点個数がポアソン分布 Pois(1) へ収束"
                            }
                        ]
    },
    {
        "id":  "thm_1073",
        "number":  1073,
        "ref_nums":  [
                         1073
                     ],
        "sec_num":  0,
        "section_ja":  "特別枠：初等数学と未解決問題",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Secretary problem 1/e optimal stopping theorem",
        "title_ja":  "秘書問題の最適停止定理（1/e 法則）",
        "formula":  "r^*(n) \\sim \\frac{n}{e} \\implies \\max_{\\tau} \\mathbb{P}(\\text{pick #1 best of } n) = \\frac{r^*}{n}\\sum_{k=r^*}^{n-1}\\frac{1}{k} \\xrightarrow{n\\to\\infty} \\frac{1}{e} \\approx 36.788\\%",
        "aha":  "When n ranked candidates arrive in uniformly random order and each must be accepted or rejected irrevocably on the spot, the optimal policy for selecting the single overall best candidate observes and rejects the first r* ≈ n/e candidates as a benchmark and selects the first subsequent candidate exceeding all prior ones, succeeding with limiting probability 1/e ≈ 36.788%.",
        "aha_ja":  "順位付けられたn人の候補者が一様ランダムな順で到着し、各時点で後戻り不可の採否を即決するとき、全体で最良の1人を選ぶ確率を最大化する最適停止戦略は、最初の約 n/e 人（約36.8%）を基準設定のため無条件で見送り、以後に暫定最高順位を更新した最初の候補者を採用する規則である。最大成功確率も n→∞ で 1/e ≈ 36.788% に収束する。",
        "connections":  [
                            {
                                "concept_id":  "chn_stopping_time",
                                "role":  "Optimal look-then-leap threshold stopping time τ*",
                                "role_ja":  "見送り期間後に暫定1位で停止する最適停止時刻 τ*"
                            },
                            {
                                "concept_id":  "num_constants",
                                "role":  "Both optimal cutoff n/e and win probability 1/e feature e",
                                "role_ja":  "最適見送り率と最大成功確率の双方に現れるネイピア数 1/e"
                            },
                            {
                                "concept_id":  "cmp_permutation",
                                "role":  "Uniformly random arrival order of n ranked candidates",
                                "role_ja":  "n人の候補者の順位が一様ランダム順列で到着するモデル"
                            },
                            {
                                "concept_id":  "cmp_algorithms",
                                "role":  "Foundation of online decision \u0026 prophet inequality algorithms",
                                "role_ja":  "オンライン意思決定アルゴリズムと預言者不等式の出発点"
                            }
                        ]
    },
    {
        "id":  "thm_1074",
        "number":  1074,
        "ref_nums":  [
                         1074
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Coupon collector\u0027s expectation theorem",
        "title_ja":  "クーポンコレクター問題の期待値定理",
        "formula":  "\\mathbb{E}[T_n] = \\sum_{k=1}^{n} \\frac{n}{n - k + 1} = n H_n = n \\sum_{j=1}^{n} \\frac{1}{j} = n \\ln n + \\gamma n + \\frac{1}{2} + o(1)",
        "aha":  "Drawing uniformly with replacement from n distinct types, the waiting time after k − 1 types have been collected is geometric with mean n/(n − k + 1); by linearity of expectation, collecting the full set takes n H_n = n ln n + γn + 1/2 + o(1) draws on average, with the final missing type alone requiring n draws in expectation.",
        "aha_ja":  "n種類の対象から等確率の復元抽出を繰り返して全種類を揃えるまでの試行回数の期待値は、各段階の新種待ち時間（幾何分布）の期待値を足し合わせることで n H_n = n(1+1/2+…+1/n) = n ln n + γn + 1/2 + o(1) となる。半数収集には約 0.69n 回を要する一方、最後の1種類の獲得だけで平均 n 回を要する。",
        "connections":  [
                            {
                                "concept_id":  "chn_rand_vars",
                                "role":  "Sum of independent geometric waiting-time expectations",
                                "role_ja":  "独立な幾何分布待ち時間の和による期待値 nH_n の導出"
                            },
                            {
                                "concept_id":  "chg_asymptotics",
                                "role":  "Harmonic asymptotic expansion n ln n + γn + O(1)",
                                "role_ja":  "オイラー定数 γ を伴う調和数の漸近展開 n ln n + γn"
                            },
                            {
                                "concept_id":  "chn_independence",
                                "role":  "Independent uniform draws with replacement",
                                "role_ja":  "復元抽出における各試行の統計的独立性"
                            },
                            {
                                "concept_id":  "fn_logarithm",
                                "role":  "Logarithmic penalty factor ln n for full coverage",
                                "role_ja":  "全種類網羅に不可避な対数倍率ファクター ln n"
                            }
                        ]
    },
    {
        "id":  "thm_1075",
        "number":  1075,
        "ref_nums":  [
                         1075
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Bertrand\u0027s ballot theorem and André\u0027s reflection principle",
        "title_ja":  "ベルトランの投票定理とアンドレの鏡像原理",
        "formula":  "a \u003e b \\implies \\mathbb{P}(\\text{Candidate A strictly leads B throughout all } a+b \\text{ votes}) = \\frac{a - b}{a + b}",
        "aha":  "If candidate A receives a votes and candidate B receives b \u003c a votes counted in uniformly random order, André\u0027s 1887 reflection bijection flips every A-first lattice path that touches the tie line y = x after its first tie, pairing bad A-first paths bijectively with all B-first paths to yield probability (a − b)/(a + b) that A leads strictly throughout.",
        "aha_ja":  "候補Aがa票、候補Bがb票（a\u003eb）を獲得した開票がランダム順で進むとき、最初から最後まで一度も同票にならずAが常にリードを保つ確率は (a−b)/(a+b) である。最初に同票線 y=x に達した時点以降の経路を鏡映反転させるアンドレの鏡像原理（1887年）により全単射的に証明される。",
        "connections":  [
                            {
                                "concept_id":  "cmp_combinatorics",
                                "role":  "Counts lattice paths staying strictly below diagonal",
                                "role_ja":  "対角線に触れない格子経路の二項係数差による厳密計数"
                            },
                            {
                                "concept_id":  "fn_bijection",
                                "role":  "André\u0027s reflection bijection pairing tied paths",
                                "role_ja":  "最初の接触点以降を折り返すアンドレの鏡像全単射"
                            },
                            {
                                "concept_id":  "chn_lln",
                                "role":  "First-passage reflection principle for 1D random walks",
                                "role_ja":  "1次元ランダムウォークの初到達時刻と反射原理の原型"
                            },
                            {
                                "concept_id":  "str_symmetry",
                                "role":  "Geometric reflection across the tie line y = x",
                                "role_ja":  "同票ライン y=x に関する幾何学的鏡映対称変換"
                            }
                        ]
    },
    {
        "id":  "thm_1076",
        "number":  1076,
        "ref_nums":  [
                         1076
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Catalan number enumeration and bijection theorem",
        "title_ja":  "カタラン数の数え上げと組合せ全単射定理",
        "formula":  "C_n = \\frac{1}{n+1}\\binom{2n}{n} = \\sum_{k=0}^{n-1} C_k C_{n-1-k}, \\qquad C(x) = \\sum_{n=0}^{\\infty} C_n x^n = \\frac{1 - \\sqrt{1 - 4x}}{2x}",
        "aha":  "Triangulations of a convex (n+2)-gon, balanced strings of n parenthesis pairs, nonnegative Dyck lattice paths, full binary trees with n + 1 leaves, and over two hundred other recursive structures are all enumerated by the Catalan numbers C_n = C(2n, n)/(n + 1), governed by the quadratic generating-function equation x C(x)² − C(x) + 1 = 0.",
        "aha_ja":  "凸(n+2)角形の対角線による三角形分割、n組の整合した括弧列、非負領域を走るディック格子経路、葉数 n+1 の完全二分木など、再帰的分割構造をもつ多様な組合せ対象はすべてカタラン数 C_n = C(2n,n)/(n+1) によって数え上げられ、その母関数は二次方程式 x C(x)²−C(x)+1=0 を満たす。",
        "connections":  [
                            {
                                "concept_id":  "cmp_combinatorics",
                                "role":  "Closed form C(2n,n)/(n+1) via reflection or cycle lemma",
                                "role_ja":  "中心二項係数を n+1 で割ったカタラン数閉形式"
                            },
                            {
                                "concept_id":  "spc_polygons",
                                "role":  "Counts triangulations of a convex (n+2)-gon (Euler 1751)",
                                "role_ja":  "オイラーが発見した凸(n+2)角形の三角形分割の総数"
                            },
                            {
                                "concept_id":  "cmp_tree",
                                "role":  "Bijects with full binary trees and plane rooted trees",
                                "role_ja":  "葉数 n+1 の完全二分木・順序根付き木との一対一対応"
                            },
                            {
                                "concept_id":  "cmp_gen_func",
                                "role":  "Quadratic generating function x C(x)^2 - C(x) + 1 = 0",
                                "role_ja":  "二次代数方程式を満たすカタラン母関数の畳み込み漸化式"
                            }
                        ]
    },
    {
        "id":  "thm_1077",
        "number":  1077,
        "ref_nums":  [
                         1077
                     ],
        "sec_num":  13,
        "section_ja":  "組合せ論・グラフ理論・離散数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Cayley\u0027s labeled tree formula and Prüfer code bijection",
        "title_ja":  "ケイリーの公式（ラベル付き木の総数とプリュファー符号）",
        "formula":  "|\\{\\text{spanning trees of } K_n\\}| = n^{n-2} \\;\\xleftrightarrow{\\;\\text{Prüfer (1918)}\\;}\\; \\{1, 2, \\dots, n\\}^{n-2}",
        "aha":  "The number of spanning trees on n labeled vertices equals n^{n-2}, proved bijectively by Heinz Prüfer (1918): repeatedly removing the smallest-numbered leaf and recording its unique neighbor n − 2 times establishes a reversible one-to-one correspondence between labeled trees and words in {1, …, n}^{n-2}.",
        "aha_ja":  "ラベル {1,…,n} が付いたn頂点上の木（完全グラフ K_n の全域木）の総数は n^{n-2} である。最小番号の葉を順次取り除いてその隣接頂点の番号を n−2 回記録するプリュファー符号（1918年）が、ラベル付き木全体と直積集合 {1,…,n}^{n-2} の間の明示的な全単射を与える。",
        "connections":  [
                            {
                                "concept_id":  "cmp_tree",
                                "role":  "Enumerates all labeled trees on n vertices as n^{n-2}",
                                "role_ja":  "n頂点ラベル付き木の総数を n^{n-2} と決定する公式"
                            },
                            {
                                "concept_id":  "fn_bijection",
                                "role":  "Prüfer\u0027s leaf-peeling reversible encoding bijection",
                                "role_ja":  "最小葉除去による木と文字列の可逆なプリュファー全単射"
                            },
                            {
                                "concept_id":  "logic_cartesian_prod",
                                "role":  "Bijects trees with (n-2)-fold Cartesian product [n]^{n-2}",
                                "role_ja":  "直積集合 {1,…,n}^{n-2} の全要素との完全対応"
                            },
                            {
                                "concept_id":  "cmp_spanning_tree",
                                "role":  "Counts spanning trees of the complete graph K_n",
                                "role_ja":  "完全グラフ K_n の全域木総数（行列木定理との一致）"
                            }
                        ]
    },
    {
        "id":  "thm_1078",
        "number":  1078,
        "ref_nums":  [
                         1078
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  true,
        "title":  "Vieta jumping theorem",
        "title_ja":  "ヴィエタ・ジャンピングによる整除平方定理",
        "formula":  "a, b \\in \\mathbb{Z}_{\u003e0},\\; (ab + 1) \\mid (a^2 + b^2) \\implies k = \\frac{a^2 + b^2}{ab + 1} = \\gcd(a,b)^2 \\text{ is ALWAYS a perfect square!}",
        "aha":  "Introduced in Problem 6 of the 1988 International Mathematical Olympiad (solved concisely by Emanouil Atanassov): if positive integers a, b satisfy (ab + 1) | (a² + b²), fixing the quotient k and treating x² − kbx + (b² − k) = 0 as a quadratic in x allows descent via Vieta\u0027s formulas to the smaller root x\u0027 = kb − a = (b² − k)/a until a minimal solution reaches 0, forcing k = b².",
        "aha_ja":  "正整数 a, b に対して ab+1 が a²+b² を割り切るとき、その商 k=(a²+b²)/(ab+1) は必ず平方数となる（1988年国際数学オリンピック第6問）。商 k を固定して二次方程式 x²−kbx+(b²−k)=0 の他方の解 x\u0027=kb−a=(b²−k)/a へ根と係数の関係で降下する操作（ヴィエタ・ジャンピング）により、非負最小解が 0 に達することから k=b² が導かれる。",
        "connections":  [
                            {
                                "concept_id":  "str_equations",
                                "role":  "Flips between the two roots of x^2 - kbx + (b^2 - k) = 0",
                                "role_ja":  "二次代数方程式の2解間を根と係数の関係で跳躍"
                            },
                            {
                                "concept_id":  "num_diophantine",
                                "role":  "Markov-like quadratic Diophantine descent on hyperbolas",
                                "role_ja":  "二次ディオファントス双曲線上の整数格子点対称変換"
                            },
                            {
                                "concept_id":  "num_divisor",
                                "role":  "Divisibility (ab+1) | (a^2+b^2) forces square quotient",
                                "role_ja":  "(ab+1) が (a²+b²) を割り切る整除条件から平方数を強制"
                            },
                            {
                                "concept_id":  "logic_wellfounded",
                                "role":  "Fermat infinite descent on well-founded sum a + b ∈ ℕ",
                                "role_ja":  "自然数の整礎性に基づく最小解 a+b での無限降下法"
                            }
                        ]
    },
    {
        "id":  "thm_1079",
        "number":  1079,
        "ref_nums":  [
                         1079
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Vieta\u0027s root-coefficient formulas and Newton–Girard identities",
        "title_ja":  "根と係数の関係（ヴィエタの公式）とニュートン＝ジラールの恒等式",
        "formula":  "\\prod_{i=1}^{n}(x - r_i) = \\sum_{k=0}^{n} (-1)^k e_k(r)\\,x^{n-k}, \\qquad k\\,e_k(r) = \\sum_{j=1}^{k} (-1)^{j-1} e_{k-j}(r)\\,p_j(r)\\;\\Big(p_j = \\sum r_i^j\\Big)",
        "aha":  "Even when individual roots r₁, …, r_n of a polynomial cannot be expressed by radicals, Vieta\u0027s formulas equate its coefficients to the elementary symmetric polynomials e_k(r), and the Newton–Girard recursion expresses every symmetric power sum r₁^m + ⋯ + r_n^m polynomially in terms of the coefficients alone.",
        "aha_ja":  "5次以上の方程式のように個々の根 r₁,…,r_n が根号で表せない場合でも、根の基本対称式 e_k(r) は多項式の係数として直接与えられ、さらにニュートン＝ジラールの漸化式によって任意のべき乗和 r₁^m+…+r_n^m（および一般の対称式）が係数の四則演算のみで厳密に計算される。",
        "connections":  [
                            {
                                "concept_id":  "str_equations",
                                "role":  "Links algebraic equation coefficients to symmetric root sums",
                                "role_ja":  "代数方程式の係数と全解の基本対称式を直結"
                            },
                            {
                                "concept_id":  "str_polynomials",
                                "role":  "Newton–Girard recursion generates all power sums ∑ r_i^j",
                                "role_ja":  "基本対称式多項式とべき和対称式のニュートン漸化変換"
                            },
                            {
                                "concept_id":  "str_symmetric_group",
                                "role":  "Invariance under S_n root permutations (prelude to Galois)",
                                "role_ja":  "解の順列置換（対称群 S_n 作用）で不変な対称式の基本定理"
                            },
                            {
                                "concept_id":  "num_complex",
                                "role":  "Holds over all complex roots counted with multiplicity",
                                "role_ja":  "重複度込みの複素数解全体にわたる和と積の恒等式"
                            }
                        ]
    },
    {
        "id":  "thm_1080",
        "number":  1080,
        "ref_nums":  [
                         1080
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "Rational root theorem",
        "title_ja":  "有理根定理（整数係数多項式の有理数解条件）",
        "formula":  "\\sum_{k=0}^{n} a_k x^k \\in \\mathbb{Z}[x],\\; f\\!\\left(\\frac{p}{q}\\right) = 0,\\; \\gcd(p,q)=1 \\implies p \\mid a_0 \\;\\land\\; q \\mid a_n",
        "aha":  "Clearing denominators in a_n(p/q)^n + ⋯ + a₀ = 0 for coprime integers p, q implies p | a₀ and q | a_n by Euclid\u0027s lemma, reducing rational root testing to a finite list of divisor pairs and showing directly that ⁿ√m is irrational whenever m ∈ ℕ is not an n-th power.",
        "aha_ja":  "整数係数多項式 a_n x^n+…+a₀ が既約分数根 p/q（gcd(p,q)=1）をもつならば、分子 p は定数項 a₀ の約数であり、分母 q は最高次係数 a_n の約数に限られる。有理根の候補を有限個に限定し、特にモニック方程式 x^n−m=0 の非整数解がすべて無理数であることを直ちに導く。",
        "connections":  [
                            {
                                "concept_id":  "str_equations",
                                "role":  "Finite candidate test for rational roots of integer equations",
                                "role_ja":  "整数係数代数方程式の有理数解を有限候補へ限定"
                            },
                            {
                                "concept_id":  "num_rationals",
                                "role":  "Proves non-integer roots of monic ℤ-polynomials are irrational",
                                "role_ja":  "最高次係数1の整数方程式が非整数有理数解をもたない証明"
                            },
                            {
                                "concept_id":  "num_divisor",
                                "role":  "Numerator divides constant term a_0; denominator divides a_n",
                                "role_ja":  "定数項 a₀ の約数と最高次係数 a_n の約数による完全制限"
                            },
                            {
                                "concept_id":  "num_coprime",
                                "role":  "Euclid\u0027s lemma on reduced fraction gcd(p, q) = 1",
                                "role_ja":  "既約分数の互いに素条件 gcd(p,q)=1 からの整除導出"
                            }
                        ]
    },
    {
        "id":  "thm_1081",
        "number":  1081,
        "ref_nums":  [
                         1081
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Eisenstein\u0027s polynomial irreducibility criterion",
        "title_ja":  "アイゼンシュタインの既約判定法",
        "formula":  "f(x) = \\sum_{k=0}^{n} a_k x^k \\in \\mathbb{Z}[x],\\; \\exists p \\text{ prime}: p \\nmid a_n,\\; p \\mid a_{n-1},\\dots,a_0,\\; p^2 \\nmid a_0 \\implies f(x) \\text{ is irreducible in } \\mathbb{Q}[x]",
        "aha":  "If a prime p divides every non-leading coefficient of f(x) ∈ ℤ[x] while p ∤ a_n and p² ∤ a₀, reduction modulo p yields f(x) ≡ a_n x^n (mod p) and combines with Gauss\u0027s lemma to prove that f(x) is irreducible over ℚ—establishing irreducibility of x^n − p and, via x ↦ x + 1, the prime cyclotomic polynomial Φ_p(x).",
        "aha_ja":  "整数係数多項式 f(x) に対し、最高次係数 a_n を割らず、それ以外のすべての係数を割り切り、かつ定数項 a₀ を p² では割り切らない素数 p が存在すれば、f(x) は有理数体 ℚ 上で既約となる。法 p での還元とガウスの補題から従い、x^n−p や平行移動 x↦x+1 を施した素数円分多項式 Φ_p(x) の既約性を示す。",
        "connections":  [
                            {
                                "concept_id":  "str_polynomials",
                                "role":  "Sufficient prime-divisibility test for irreducibility in ℚ[x]",
                                "role_ja":  "有理数係数多項式の既約性を判定する十分条件"
                            },
                            {
                                "concept_id":  "num_primes",
                                "role":  "Reduction mod p collapses f(x) ≡ a_n x^n in 𝔽_p[x]",
                                "role_ja":  "素数 p を法とする還元 f(x) ≡ a_n x^n と p² 非整除の挟撃"
                            },
                            {
                                "concept_id":  "num_rationals",
                                "role":  "Gauss\u0027s content lemma lifts ℤ[x]-irreducibility to ℚ[x]",
                                "role_ja":  "ガウスの補題による整数係数と有理数係数の既約性一致"
                            },
                            {
                                "concept_id":  "str_ufd",
                                "role":  "Unique factorization in polynomial domain 𝔽_p[x]",
                                "role_ja":  "一意分解整域 𝔽_p[x] における単項式 x^n の因子剛性"
                            }
                        ]
    },
    {
        "id":  "thm_1082",
        "number":  1082,
        "ref_nums":  [
                         1082
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Descartes\u0027 rule of signs",
        "title_ja":  "デカルトの符号法則",
        "formula":  "\\#\\{x \u003e 0 : f(x) = 0\\}_{\\text{mult}} = V(a_n, a_{n-1}, \\dots, a_0) - 2k \\qquad (k \\in \\mathbb{Z}_{\\ge 0})",
        "aha":  "Counting the sign changes V among the ordered nonzero coefficients of a real polynomial gives an upper bound on its number of positive real roots (counted with multiplicity), and the difference V − #pos_roots is always a nonnegative even integer accounting for conjugate complex root pairs.",
        "aha_ja":  "実係数多項式の非ゼロ係数を次数の順に並べたときの符号変化回数 V に対し、正の実根の個数（重複度込み）は V 以下であり、かつ V との差は常に非負の偶数となる。導関数との間にロルの定理を帰納的に適用することで証明される。",
        "connections":  [
                            {
                                "concept_id":  "str_equations",
                                "role":  "Bounds positive and (via f(-x)) negative real roots",
                                "role_ja":  "代数方程式の正の実数解・負の実数解（f(-x)）の個数評価"
                            },
                            {
                                "concept_id":  "str_polynomials",
                                "role":  "Sign changes V(f) increase by ≥ 1 upon multiplying by (x - r)",
                                "role_ja":  "一次因子 (x-r) (r\u003e0) を掛けるごとに多項式の符号変化が増加"
                            },
                            {
                                "concept_id":  "num_reals",
                                "role":  "Rolle\u0027s theorem induction between real zeros of f and f\u0027",
                                "role_ja":  "実数直線上のロルの定理を用いた導関数からの帰納証明"
                            },
                            {
                                "concept_id":  "num_parity",
                                "role":  "Exact parity match V(f) ≡ #pos_roots (mod 2)",
                                "role_ja":  "符号変化数と正の実根個数の偶奇性が完全に一致する性質"
                            }
                        ]
    },
    {
        "id":  "thm_1083",
        "number":  1083,
        "ref_nums":  [
                         1083
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Sturm\u0027s real-root counting theorem",
        "title_ja":  "スツルムの定理（区間内の実根個数の計数法）",
        "formula":  "P_0 = P,\\; P_1 = P\u0027,\\; P_{i+1} = -(P_{i-1} \\bmod P_i) \\implies \\#\\{x \\in (a,b] : P(x) = 0\\}_{\\text{distinct}} = V_{\\mathrm{Sturm}}(a) - V_{\\mathrm{Sturm}}(b)",
        "aha":  "Applying Euclid\u0027s polynomial remainder algorithm to P(x) and P\u0027(x) with negated remainders builds the Sturm chain P₀, P₁, …, P_m, for which the drop V_Sturm(a) − V_Sturm(b) in sign changes between the endpoints of (a, b] equals the exact number of distinct real roots of P in (a, b].",
        "aha_ja":  "実係数多項式 P(x) と導関数 P\u0027(x) から剰余の符号を反転させたユークリッド互除法によってスツルム列を構成すると、区間 (a, b] の両端における符号変化数の差 V(a)−V(b) がその区間内の相異なる実数根の正確な個数を与える（スツルム、1829年）。",
        "connections":  [
                            {
                                "concept_id":  "str_equations",
                                "role":  "Exact count of distinct real roots in any interval (a, b]",
                                "role_ja":  "任意の有界区間 (a,b] 内の相異なる実数解の個数を厳密決定"
                            },
                            {
                                "concept_id":  "str_polynomials",
                                "role":  "Signed Euclidean remainder chain starting from P and P\u0027",
                                "role_ja":  "多項式とその導関数から始める符号反転ユークリッド剰余列"
                            },
                            {
                                "concept_id":  "num_reals",
                                "role":  "Foundation of real algebraic root isolation \u0026 decidability",
                                "role_ja":  "実数解の区間分離とタルスキ実閉体決定手続きの代数的原型"
                            },
                            {
                                "concept_id":  "cmp_algorithms",
                                "role":  "Purely rational-arithmetic root-isolation algorithm",
                                "role_ja":  "近似誤差ゼロの四則演算のみで実行できる実根分離アルゴリズム"
                            }
                        ]
    },
    {
        "id":  "thm_1084",
        "number":  1084,
        "ref_nums":  [
                         1084
                     ],
        "sec_num":  34,
        "section_ja":  "初等・古典幾何と組合せ数学",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Sylvester\u0027s resultant common-root \u0026 discriminant theorem",
        "title_ja":  "シルベスターの終結式と共通根・判別式定理",
        "formula":  "\\operatorname{Res}(f, g) = \\det \\mathcal{S}_{m+n}(f, g) = a_m^n b_n^m \\prod_{i=1}^{m}\\prod_{j=1}^{n}(\\alpha_i - \\beta_j) = 0 \\iff \\exists\\,\\gamma \\in \\overline{K} : f(\\gamma) = g(\\gamma) = 0",
        "aha":  "Two polynomials f and g of degrees m and n share a common root in an algebraically closed field (or f has a multiple root when g = f\u0027) if and only if the determinant of Sylvester\u0027s (m+n)×(m+n) coefficient matrix—the resultant Res(f, g)—vanishes, providing a fundamental tool for algebraic variable elimination.",
        "aha_ja":  "m次多項式 f(x) と n次多項式 g(x) が代数閉体上で共通根をもつための必要十分条件（g=f\u0027 の場合は重根条件すなわち判別式が0となる条件）は、両者の係数を階段状に並べた (m+n) 次シルベスター行列の行列式（終結式 Res(f,g)）が 0 になることである。連立代数方程式における変数消去の基礎をなす。",
        "connections":  [
                            {
                                "concept_id":  "str_equations",
                                "role":  "Eliminates variables to detect common roots of f = g = 0",
                                "role_ja":  "連立代数方程式の共通根存在判定と代数的な変数消去"
                            },
                            {
                                "concept_id":  "str_polynomials",
                                "role":  "Specializes to polynomial discriminant via Res(f, f\u0027)",
                                "role_ja":  "導関数との終結式 Res(f,f\u0027) として高次多項式の判別式を定義"
                            },
                            {
                                "concept_id":  "str_determinants",
                                "role":  "Determinant of the (m+n)×(m+n) Sylvester matrix",
                                "role_ja":  "係数を階段配置した (m+n)次シルベスター行列の行列式表現"
                            },
                            {
                                "concept_id":  "num_zero",
                                "role":  "Exact vanishing Res(f,g) = 0 characterizes root collision",
                                "role_ja":  "終結式がゼロになることと解の衝突（α_i = β_j）の完全同値"
                            }
                        ]
    },
    {
        "id":  "thm_1085",
        "number":  1085,
        "ref_nums":  [
                         1085
                     ],
        "sec_num":  5,
        "section_ja":  "整数論・初等数論",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Faulhaber\u0027s Bernoulli power-sum formula",
        "title_ja":  "ファウルハーバーのべき乗和公式（ベルヌーイ数による表現）",
        "formula":  "\\sum_{k=1}^{n} k^p = \\frac{1}{p+1} \\sum_{j=0}^{p} \\binom{p+1}{j} B_j^{+}\\, n^{p+1-j}, \\qquad \\frac{t e^t}{e^t - 1} = \\sum_{j=0}^{\\infty} B_j^{+} \\frac{t^j}{j!}",
        "aha":  "Generalizing the formulas for ∑k, ∑k², and ∑k³ to arbitrary positive integer powers p—established independently around 1712–1713 by Jacob Bernoulli and Seki Takakazu—every power sum 1^p + 2^p + ⋯ + n^p is a degree-(p+1) rational polynomial in n whose coefficients are governed by the single sequence of Bernoulli numbers B_j.",
        "aha_ja":  "1乗和・2乗和・3乗和の公式を一般の自然数べき p に対する和 1^p+2^p+…+n^p へと拡張した公式であり、18世紀初頭にヤコブ・ベルヌーイと関孝和によって独立に確立された。任意のべき乗和はベルヌーイ数 B_j と二項係数によって一意に定まる (p+1) 次有理係数多項式として表される。",
        "connections":  [
                            {
                                "concept_id":  "num_natural",
                                "role":  "Universal closed form for power sums 1^p + 2^p + … + n^p",
                                "role_ja":  "自然数の任意のp乗和 1^p+…+n^p を与える一般公式"
                            },
                            {
                                "concept_id":  "num_rationals",
                                "role":  "Universal rational Bernoulli numbers B_j (Seki \u0026 Bernoulli)",
                                "role_ja":  "関孝和とベルヌーイが独立発見した有理ベルヌーイ数列 B_j"
                            },
                            {
                                "concept_id":  "cmp_combinatorics",
                                "role":  "Umbral binomial formula ((B + n)^{p+1} - B^{p+1})/(p+1)",
                                "role_ja":  "二項係数と記号的べき (B+n)^{p+1} による対称構造"
                            },
                            {
                                "concept_id":  "str_polynomials",
                                "role":  "Degree-(p+1) Bernoulli polynomials integrating x^p",
                                "role_ja":  "離散和分を統御する (p+1)次ベルヌーイ多項式への昇華"
                            }
                        ]
    }
];