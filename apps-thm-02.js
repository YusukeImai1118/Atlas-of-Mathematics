window.MATH_ATLAS_APPS_THM_02 = {
  "thm_027": {
    "essence": "Every real symmetric matrix can be orthogonally diagonalized into real eigenvalues and an orthonormal eigenbasis, turning coupled quadratic forms and linear operators into independent principal axes.",
    "essence_ja": "あらゆる実対称行列が直交行列によって実固有値と正規直交固有基底へ対角化できることを保証し、結合した二次形式や線形作用素を互いに独立な主軸へと分解する。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Diagonalization of the inertia tensor of a rigid body to find principal axes of rotation; decoupling coupled harmonic oscillators into normal modes and resonant eigenfrequencies; modal vibration analysis of bridges and mechanical structures.",
        "detail_ja": "剛体の慣性テンソルを対角化して慣性主軸を求める回転力学、連成振動子の基準振動モード（ノーマルモード）と固有角振動数への非結合化、橋梁や機械構造物のモード振動解析。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Principal stress and principal strain directions via diagonalization of the symmetric Cauchy stress tensor and strain-rate tensor; Mohr's circle failure criteria in solid continuum mechanics; vortex stretching analysis along strain eigenvectors in turbulence.",
        "detail_ja": "対称なコーシー応力テンソルやひずみ速度テンソルの対角化による主応力・主ひずみ方向の決定、連続体力学における破壊基準解析、乱流中のひずみ固有ベクトルに沿った渦伸長解析。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Exact diagonalization of real symmetric finite-dimensional Hamiltonians (such as Ising, Heisenberg, and tight-binding spin lattices) to obtain real energy spectra and orthogonal stationary eigenstates.",
        "detail_ja": "イジング模型・ハイゼンベルク模型・強束縛格子などの有限次元実対称ハミルトニアンの厳密対角化による実エネルギースペクトルと直交定常固有状態の算出。"
      },
      {
        "domain": "cs_ai",
        "detail": "Principal Component Analysis (PCA) via orthogonal eigendecomposition of sample covariance matrices; spectral clustering and Laplacian eigenmaps using the graph Laplacian; Hessian curvature analysis of deep neural network loss landscapes.",
        "detail_ja": "標本共分散行列の直交固有値分解による主成分分析（PCA）、グラフラプラシアンを用いたスペクトルクラスタリングと次元削減、深層学習の損失関数ランドスケープにおけるヘッセ行列の曲率解析。"
      },
      {
        "domain": "eng_signal",
        "detail": "Karhunen–Loève transform (KLT) for optimal decorrelating compression of stochastic signals; direction-of-arrival estimation in array antennas (MUSIC and ESPRIT) using spatial covariance matrices; 3D point-cloud surface normal estimation.",
        "detail_ja": "確率信号の最適な無相関化圧縮を与えるカルーネン・レーベ変換（KLT）、空間共分散行列を用いたアレイアンテナの到来方向推定（MUSIC法）、3D点群データからの法線ベクトル・平面推定。"
      },
      {
        "domain": "chem_mat",
        "detail": "Molecular vibrational spectroscopy (IR and Raman active normal modes) via diagonalization of the mass-weighted Hessian matrix; Hückel molecular orbital theory for conjugated pi-electron hydrocarbons; anisotropic thermal conductivity and elasticity tensors in crystals.",
        "detail_ja": "質量荷重ヘッセ行列の対角化による分子振動分光（赤外・ラマン活性基準振動モード）の計算、共役炭化水素のヒュッケル分子軌道法、結晶の異方性弾性率・熱伝導率テンソルの主軸解析。"
      },
      {
        "domain": "econ_fin",
        "detail": "Orthogonal risk-factor decomposition of asset return covariance matrices in Markowitz portfolio optimization; principal components of yield-curve movements (level, slope, and curvature factors) in fixed-income markets.",
        "detail_ja": "マルコビッツのポートフォリオ最適化における資産収益率共分散行列の直交リスクファクター分解、債券市場のイールドカーブ変動（水準・傾き・曲率の3主成分）の抽出。"
      }
    ]
  },
  "thm_064": {
    "essence": "Establishes an exact dictionary between algebraic ideals in polynomial rings and geometric solution sets (varieties), certifying that an inconsistent polynomial system always admits an explicit algebraic certificate of unsolvability.",
    "essence_ja": "多項式環のイデアルと連立代数方程式の解集合（代数多様体）との間に厳密な双対対応を与え、解を持たない代数方程式系には必ず「1 = 0」を導く代数的証拠が存在することを保証する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Nullstellensatz proof systems and Gröbner-basis inconsistency certificates in automated theorem proving, SAT/SMT algebraic solvers, and formal verification of hardware arithmetic circuits (such as multiplier verification).",
        "detail_ja": "自動定理証明やSAT/SMTソルバーにおけるNullstellensatz証明系とグレブナー基底による矛盾証明書（解不在証明）、乗算器などハードウェア算術回路の形式検証。"
      },
      {
        "domain": "eng_signal",
        "detail": "Inverse kinematics of multi-joint robot manipulators formulated as polynomial systems; algebraic solvability analysis in multi-view 3D computer vision (structure-from-motion minimal problems); polynomial stability certificates in nonlinear control.",
        "detail_ja": "多関節ロボットアームの逆運動学方程式系の可解性判定、多視点3Dコンピュータビジョン（SfM最小問題）における代数幾何的カメラ姿勢推定、非線形制御系の多項式安定性証明。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Algebraic cryptanalysis of multivariate public-key cryptosystems (such as HFE and Rainbow) and block/stream ciphers over algebraic closures using ideal membership and degree bounds.",
        "detail_ja": "多変数公開鍵暗号（HFEやRainbowなど）およびブロック・ストリーム暗号に対するイデアル所属判定と次数評価を用いた代数的暗号解読。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Characterization of classical vacuum moduli spaces in supersymmetric gauge theories via F-term and D-term polynomial ideals; polynomial entanglement witnesses and separability tests in finite-dimensional quantum information.",
        "detail_ja": "超対称ゲージ理論におけるF項・D項多項式イデアルによる古典的真空モジュライ空間の決定、量子情報理論における多項式エンタングルメント判定条件の構築。"
      },
      {
        "domain": "math_bridge",
        "detail": "Foundational bridge launching classical algebraic geometry and inspiring Grothendieck's spectrum of a commutative ring (Spec R), where maximal ideals correspond to geometric points.",
        "detail_ja": "古典的代数幾何学の礎を築くとともに、極大イデアルを幾何学的な点とみなすグロタンディークの可換環のスペクトル（Spec R）・スキーム論への飛躍をもたらした理論基盤。"
      }
    ]
  },
  "thm_077": {
    "essence": "Translates intractable questions about field extensions and polynomial roots into the transparent subgroup lattice of a finite symmetry group, linking solvability of equations to group structure.",
    "essence_ja": "体の拡大や代数方程式の根に関する難解な問題を、有限対称性群（ガロア群）の部分群束という明快な組合せ・群論的構造へと完全に翻訳する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Design and security analysis of finite-field towers GF(p^n) used in AES S-boxes, Reed–Solomon and BCH error-correcting codes, elliptic-curve pairing-based cryptography, and optimal normal bases for fast hardware arithmetic.",
        "detail_ja": "AES暗号のS-box、リード・ソロモン符号やBCH誤り訂正符号、楕円曲線ペアリング暗号、高速ハードウェア演算のための正規基底設計に不可欠な有限体拡大塔GF(p^n)の構造解析。"
      },
      {
        "domain": "cs_algo",
        "detail": "Symbolic integration (Risch algorithm via differential Galois theory) and exact radical simplification in computer algebra systems (Mathematica, Maple, SageMath); impossibility proofs for exact closed-form polynomial root-finding beyond degree four.",
        "detail_ja": "数式処理システムにおける記号積分（微分ガロア理論に基づくリッシュのアルゴリズム）やべき根による厳密解簡約、5次以上の一般代数方程式に対する代数的閉形式解アルゴリズムの非存在証明。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Galois symmetries of rational conformal field theories (RCFTs), modular tensor categories, and non-Abelian anyon fusion rules in topological quantum computation, where Galois conjugation permutes topological sectors.",
        "detail_ja": "有理共形場理論（RCFT）やモジュラーテンソル圏、トポロジカル量子計算の非可換エニオン融合則におけるガロア対称性（ガロア共役によるトポロジカルセクターの置換）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Resolves classical Greek compass-and-straightedge constructibility problems and quintic insolvability, while serving as the blueprint for Grothendieck's étale fundamental group, covering space theory in topology, and the Langlands program.",
        "detail_ja": "定規とコンパスによる作図問題や5次方程式のべき根不可解性を完全解決し、位相幾何の被覆空間論、グロタンディークのエタール基本群、さらにはラングランズ・プログラムの原型となった。"
      }
    ]
  },
  "thm_090": {
    "essence": "Proves via character sums and L-functions that primes do not cluster into privileged congruence classes, guaranteeing infinitely many primes in every coprime residue progression a + nd.",
    "essence_ja": "指標和とL関数の解析的手法により、素数が特定の剰余類に偏ることなく、互いに素な初項と公差をもつあらゆる等差数列 a + nd の中に無限に存在することを保証する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Guaranteed generation of safe cryptographic primes satisfying strict congruence constraints—such as Blum primes (p ≡ 3 mod 4) for Rabin encryption and Blum–Blum–Shub CSPRNGs, and NTT-friendly primes (p ≡ 1 mod 2^k) for lattice-based post-quantum cryptography (Kyber, Dilithium) and zk-SNARKs.",
        "detail_ja": "ラビン暗号や擬似乱数生成器に用いるブラム素数（p ≡ 3 mod 4）、耐量子格子暗号（Kyber・Dilithium）やゼロ知識証明zk-SNARKsの数論変換（NTT）用素数（p ≡ 1 mod 2^k）など、合同条件付き暗号素数の無限存在と生成保証。"
      },
      {
        "domain": "cs_algo",
        "detail": "Deterministic and randomized hash table sizing, modular load-balancing schedules, and multi-modular Chinese Remainder Theorem (CRT) arithmetic using pools of primes in arithmetic progressions for fast parallel big-integer FFT/NTT.",
        "detail_ja": "高速並列多倍長演算やFFT/NTTのための等差数列素数プールを用いた中国剰余定理（CRT）モジュラー演算、ハッシュテーブルサイズ設計と負荷分散スケジューリング。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Spectral statistics and arithmetic quantum chaos on modular surfaces, connecting zeros and non-vanishing of Dirichlet L-functions L(1, χ) to partition functions and scattering resonances of quantum systems.",
        "detail_ja": "モジュラー曲面上の算術的量子カオスとスペクトル統計におけるディリクレL関数の非零性L(1, χ)と量子散乱共鳴・分配関数の対応。"
      },
      {
        "domain": "math_bridge",
        "detail": "Birthplace of analytic number theory: introduced Dirichlet characters and L-functions, paving the way for the Prime Number Theorem in arithmetic progressions, Chebotarev's density theorem, and the Green–Tao theorem.",
        "detail_ja": "ディリクレ指標とL関数を導入して解析的整数論を創始し、算術級数の素数定理、チェボタレフの密度定理、素数の等差数列に関するグリーン・タオの定理へと直結する基盤を築いた。"
      }
    ]
  },
  "thm_093": {
    "essence": "Any centrally symmetric convex body of sufficiently large volume relative to a lattice covolume must capture a nonzero integer lattice point, turning continuous volume estimates into discrete existence proofs.",
    "essence_ja": "格子の基本領域の体積に対して十分大きな体積をもつ原点対称な凸体は必ず非自明な格子点を含むことを示し、連続的な体積評価から離散的な整数解の存在を導く。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Upper bounds on the shortest nonzero vector in Euclidean lattices (Shortest Vector Problem, SVP), directly governing security parameter selection and BKZ/LLL lattice-reduction cryptanalysis for NIST post-quantum lattice cryptography (ML-KEM, ML-DSA).",
        "detail_ja": "ユークリッド格子上の最短非零ベクトル長（最短ベクトル問題SVP）の上界を与え、NIST標準耐量子格子暗号（ML-KEM, ML-DSA）の安全性パラメータ設計およびLLL/BKZ格子基底簡約攻撃の解析に直結。"
      },
      {
        "domain": "chem_mat",
        "detail": "Geometry of numbers in crystallography and sphere-packing density bounds, constraining atomic coordination lattices, Brillouin-zone reciprocal lattice vectors, and quasicrystal projection windows.",
        "detail_ja": "結晶学および球充填密度限界における数の幾何学として、原子配位格子、ブリルアンゾーンの逆格子ベクトル評価、準結晶の射影窓構造の制約に応用。"
      },
      {
        "domain": "cs_algo",
        "detail": "Integer linear programming feasibility bounds (Lenstra's algorithm), simultaneous Diophantine rational approximation of real parameters, and lattice-coded MIMO wireless communication constellation design.",
        "detail_ja": "整数計画問題の実行可能性判定（レンストラのアルゴリズム）、実数パラメータの同時ディオファントス有理近似、MIMO無線通信における格子符号コンスタレーション設計。"
      },
      {
        "domain": "math_bridge",
        "detail": "Proves finiteness of the ideal class group and Dirichlet's unit theorem in algebraic number theory, as well as Lagrange's four-square theorem via purely geometric volume arguments.",
        "detail_ja": "代数的整数論におけるイデアル類群の有限性やディリクレの単数定理、さらにラグランジュの四平方定理を純粋に幾何学的な体積評価から証明する「数の幾何学」の核。"
      }
    ]
  },
  "thm_120": {
    "essence": "Guarantees that whenever one measure is absolutely continuous with respect to another, their relative weight exists as a measurable density function (likelihood ratio), rigorously defining probabilities, densities, and conditional expectations.",
    "essence_ja": "ある測度が別の測度に対して絶対連続であれば、両者の局所的な重みの比を表す可測な密度関数（ラドン・ニコディム微分）が存在することを保証し、確率密度・条件付き期待値・測度変換に厳密な基盤を与える。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Change of probability measure from real-world measure P to risk-neutral martingale measure Q (via Girsanov's theorem and the stochastic discount factor dQ/dP) for arbitrage-free derivative pricing (Black–Scholes, interest-rate models).",
        "detail_ja": "実確率測度Pからリスク中立マルチンゲール測度Qへの測度変換（ギルサノフの定理および状態価格デフレーター dQ/dP）を正当化し、ブラック・ショールズ式や金利デリバティブの無裁定価格評価を支える。"
      },
      {
        "domain": "cs_ai",
        "detail": "Rigorous foundation of Kullback–Leibler divergence and f-divergences in variational inference and VAEs; importance sampling and off-policy reinforcement learning via likelihood ratios; conditional expectation E[Y|X] in measure-theoretic machine learning.",
        "detail_ja": "変分推論やVAEにおけるKL情報量・fダイバージェンスの厳密な定義、重点サンプリングや方策オフ型強化学習における尤度比補正、測度論的機械学習における条件付き期待値 E[Y|X] の存在保証。"
      },
      {
        "domain": "eng_signal",
        "detail": "Neyman–Pearson likelihood-ratio hypothesis testing for radar target detection in continuous-time noise; nonlinear stochastic filtering (Zakai and Kushner–Stratonovich equations) for aerospace tracking and navigation.",
        "detail_ja": "連続時間雑音下でのレーダー目標検出におけるネイマン・ピアソン尤度比検定、航空宇宙追跡・航法のための非線形確率フィルタリング（ザカイ方程式）の導出。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Jarzynski equality and Crooks fluctuation theorem relating forward and time-reversed path-space trajectory measures via entropy production exp(ΔS/k_B) = dP_F/dP_R in non-equilibrium statistical mechanics.",
        "detail_ja": "非平衡統計力学のジャルジンスキー等式やクルックスの揺らぎの定理において、順方向と時間反転方向の経路空間測度のラドン・ニコディム微分としてエントロピー生成 exp(ΔS/k_B) を定式化。"
      },
      {
        "domain": "bio_med",
        "detail": "Hazard rate functions and survival intensity measures in clinical biostatistics (Cox proportional hazards); continuous-state spatial point-process densities (Poisson intensity) in epidemiology and neural spike-train decoding.",
        "detail_ja": "臨床生物統計学（コックス比例ハザードモデル）におけるハザード率と生存強度測度、疫学マップや神経スパイク列復号における空間点過程の強度密度推定。"
      },
      {
        "domain": "math_bridge",
        "detail": "Unifies discrete PMFs and continuous PDFs under one framework, constructs general conditional expectation on sigma-algebras (martingale theory), and characterizes dual spaces of L^p spaces.",
        "detail_ja": "離散確率と連続確率密度を単一の枠組みで統合し、一般のσ-加法族上の条件付き期待値（マルチンゲール理論の基礎）の構成とL^p空間の双対空間の特徴づけを与える。"
      }
    ]
  },
  "thm_132": {
    "essence": "Expresses the strong rigidity of holomorphic functions: the values on a closed boundary contour completely determine all interior values and derivatives of every order via contour integration.",
    "essence_ja": "閉曲線上の境界値だけで内部のあらゆる点における関数値と任意階数の導関数が周回積分によって一意かつ厳密に決まるという、正則関数の高い剛性を表す。",
    "items": [
      {
        "domain": "phys_fluid",
        "detail": "2D potential flow around airfoils (Joukowski transform and Blasius theorem for aerodynamic lift and pitching moment); complex stress potentials (Kolosov–Muskhelishvili method) for crack-tip stress concentration in fracture mechanics.",
        "detail_ja": "翼型周りの2次元ポテンシャル流解析（ジューコフスキー変換および揚力・モーメントを計算するブラジウスの定理）、破壊力学における亀裂先端の応力集中を解く複素応力関数法（ムスヘリシヴィリ法）。"
      },
      {
        "domain": "phys_em",
        "detail": "Kramers–Kronig dispersion relations connecting the real refractive index and imaginary absorption coefficient of dielectric media via causality; 2D electrostatic boundary-value problems and waveguide impedance matching.",
        "detail_ja": "因果律から誘電体の屈折率（実部）と吸収係数（虚部）を結びつけるクラマース・クローニッヒの分散関係式、2次元静電場境界値問題と導波管インピーダンス整合。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Feynman propagator poles and contour prescriptions (iε shift) in quantum field theory; dispersion relations in S-matrix scattering amplitudes; operator product expansions (OPE) and Virasoro algebra commutators via contour integrals in 2D conformal field theory.",
        "detail_ja": "場の量子論におけるファインマン伝播関数の極と周回積分処方（iε処方）、S行列散乱振幅の分散関係、2次元共形場理論における演算子積展開（OPE）とヴィラソロ代数交換関係の周回積分計算。"
      },
      {
        "domain": "eng_signal",
        "detail": "Inverse Laplace and inverse Z-transforms for digital IIR/FIR filter impulse responses; Nyquist stability criterion and Bode phase-gain relationships in feedback control engineering.",
        "detail_ja": "デジタルフィルタのインパルス応答を求める逆Z変換・逆ラプラス変換、フィードバック制御工学におけるナイキストの安定判別法およびボードのゲイン・位相関係式。"
      },
      {
        "domain": "cs_algo",
        "detail": "Exponentially convergent numerical differentiation (Bornemann algorithm), contour-integral matrix functions f(A) and FEAST/Sakurai–Sugiura parallel eigenvalue solvers, and saddle-point asymptotics in analytic combinatorics.",
        "detail_ja": "周回積分による高精度数値微分、行列関数 f(A) の計算や櫻井・杉浦法（FEAST法）による大規模並列固有値ソルバー、解析的組合せ論における鞍点法漸近解析。"
      },
      {
        "domain": "math_bridge",
        "detail": "Immediately yields analyticity (Taylor/Laurent series), Liouville's theorem (hence the Fundamental Theorem of Algebra), Morera's theorem, and the residue calculus.",
        "detail_ja": "正則関数の無限回微分可能性（テイラー・ローラン展開）、リウヴィルの定理（代数学の基本定理の証明）、モレラの定理、留数計算を一挙に導く複素解析の中枢。"
      }
    ]
  },
  "thm_154": {
    "essence": "Equates the sum of a function over a spatial or temporal lattice with the sum of its Fourier transform over the dual reciprocal lattice, trading slow real-space convergence for rapid frequency-space decay (and vice versa).",
    "essence_ja": "実空間（時間）格子上の関数値の総和が双対な逆格子（周波数）上のフーリエ変換の総和に等しいことを示し、一方での収束の遅さを他方での急速な減衰へと変換する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Mathematical core of the Nyquist–Shannon sampling theorem and spectral aliasing: periodic sampling in time creates periodic replicas of the spectrum in frequency, underpinning all ADCs, digital audio, SDR telecom, and MRI k-space sampling.",
        "detail_ja": "ナイキスト・シャノンの標本化定理と折り返し雑音（エイリアシング）の数学的核心であり、時間の周期サンプリングが周波数スペクトルの周期複製を生む機構として全ADC・デジタル音響・無線通信・MRI撮像を支える。"
      },
      {
        "domain": "chem_mat",
        "detail": "Ewald summation and Particle-Mesh Ewald (PME) algorithms splitting long-range Coulomb electrostatic interactions into short-range real-space and smooth reciprocal-space sums in molecular dynamics (GROMACS, AMBER); X-ray diffraction Bragg peaks on reciprocal crystal lattices.",
        "detail_ja": "分子動力学シミュレーション（GROMACS, AMBER）で長距離クーロン相互作用を実空間と逆格子空間に分割し高速計算するエワルド和・PME法、および結晶X線回折における逆格子ブラッグ反射条件。"
      },
      {
        "domain": "phys_thermo",
        "detail": "High-temperature to low-temperature duality transformations of statistical-mechanical partition functions, lattice theta functions, and Casimir vacuum energy regularizations.",
        "detail_ja": "統計力学の分配関数における高温展開と低温展開の双対性変換、格子テータ関数のモジュラー変換、カシミール真空エネルギーの正則化計算。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Gutzwiller trace formula and Berry–Tabor semiclassical quantization connecting quantum energy-level densities to sums over classical periodic orbits; Bloch wave dynamics in periodic crystal potentials.",
        "detail_ja": "量子エネルギー準位密度を古典周期軌道の和と結びつける半古典量子化（ベリー・テイバー公式、グッツヴィラーの跡公式）および周期結晶ポテンシャル中のブロッホ波動力学。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Discrete Gaussian sampling over Euclidean lattices and smoothing-parameter bounds (Micciancio–Regev) essential for worst-case to average-case security proofs of Learning With Errors (LWE) lattice cryptography.",
        "detail_ja": "ユークリッド格子上の離散ガウス分布サンプリングと平滑化パラメータ（smoothing parameter）評価を与え、LWE格子暗号の最悪時・平均時帰着による安全性証明の要となる。"
      },
      {
        "domain": "math_bridge",
        "detail": "Proves the modular transformation law of Jacobi theta functions, which directly yields the analytic continuation and functional equation ξ(s) = ξ(1 - s) of the Riemann zeta function.",
        "detail_ja": "ヤコビのテータ関数のモジュラー変換公式を導き、そこからリーマンゼータ関数の全平面への解析接続と関数等式 ξ(s) = ξ(1 - s) を証明する古典的手法を与える。"
      }
    ]
  },
  "thm_173": {
    "essence": "Identifies any commutative Banach or C*-algebra with an algebra of continuous functions on a compact Hausdorff topological space (its maximal ideal spectrum), turning abstract algebraic operators into geometric spaces.",
    "essence_ja": "可換なバナッハ環やC*環をコンパクト・ハウスドルフ空間（極大イデアル空間）上の連続関数環として具体的に表現し、抽象的な作用素代数を幾何学的空間へと変換する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Emergence of classical phase space from commuting quantum observables in algebraic quantum mechanics; joint spectral decomposition of commuting observables (complete sets of commuting observables, CSCO) in quantum measurement theory.",
        "detail_ja": "代数的量子力学において互いに可換な物理量（オブザーバブル）の代数から古典的空間が立ち現れる仕組みを解明し、可換観測量の同時スペクトル分解（CSCO）に厳密な基礎を与える。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Ashtekar–Lewandowski quantum configuration space (space of generalized gauge connections modulo gauge transformations as a Gelfand spectrum) in loop quantum gravity; motivation for Connes' noncommutative geometry of spacetime.",
        "detail_ja": "ループ量子重力理論における一般化ゲージ接続の量子配位空間（ゲルファント・スペクトルによるコンパクト化）の構成、およびコンヌの非可換幾何学的時空モデルの出発点。"
      },
      {
        "domain": "eng_signal",
        "detail": "Wiener's Tauberian theorem and Banach-algebra proof of invertibility of non-vanishing Fourier series (Wiener's 1/f lemma), guaranteeing BIBO stability of inverse digital filters and deconvolution algorithms.",
        "detail_ja": "ウィーナーの1/f補題（零点をもたないフーリエ級数の逆元の絶対収束性）の簡潔な証明を通じ、逆デジタルフィルタやデコンボリューション処理のBIBO安定性を保証。"
      },
      {
        "domain": "math_bridge",
        "detail": "Establishes the exact categorical duality between compact Hausdorff topological spaces and commutative unital C*-algebras, directly inspiring continuous functional calculus, Stone–Čech compactification, and noncommutative topology.",
        "detail_ja": "コンパクト・ハウスドルフ空間の圏と単位的可換C*環の圏との完全な双対性を確立し、作用素の連続関数計算、ストーン・チェッフコンパクト化、非可換トポロジーを生んだ。"
      }
    ]
  },
  "thm_198": {
    "essence": "Proves that most quasi-periodic invariant tori of an integrable Hamiltonian system survive small nonlinear perturbations provided their frequency ratios are sufficiently irrational, explaining the coexistence of long-term stability and chaos.",
    "essence_ja": "可積分ハミルトン力学系に微小な非線形摂動が加わっても、振動数比が十分に無理数的（ディオファントス条件）な準周期不変トーラスの大半は破壊されずに生き残ることを示し、長期安定性とカオスの共存を説明する。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Long-term orbital stability of planetary N-body systems alongside resonance gaps—explaining Kirkwood gaps in the asteroid belt and Cassini divisions in Saturn's rings where rational frequency resonances destroy KAM tori.",
        "detail_ja": "惑星多体系の長期軌道安定性と共鳴ギャップの解明（小惑星帯のカークウッドの間隙や土星の環のカッシーニの間隙など、有理振動数共鳴でKAMトーラスが崩壊する領域の説明）。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Magnetic flux-surface confinement in toroidal fusion plasmas (tokamaks and stellarators), where magnetic field lines act as Hamiltonian trajectories and intact KAM surfaces prevent radial plasma leakage.",
        "detail_ja": "トカマクやステラレータなど核融合プラズマ閉じ込め装置において、ハミルトン軌道として振る舞う磁力線の磁気面（KAMトーラス）が破壊されずプラズマの径方向漏出を防ぐ条件の設計。"
      },
      {
        "domain": "phys_classical",
        "detail": "Beam stability over billions of revolutions in circular particle accelerators and synchrotrons (such as the CERN LHC) under nonlinear multipole magnet imperfections; phase-space islands in nonlinear pendulums and celestial mechanics.",
        "detail_ja": "CERNのLHCなど円形粒子加速器・シンクロトロンにおいて非線形多極磁石誤差の下でビームが何十億周も安定周回できる動的アパーチャの評価、非線形振動子の位相空間島構造。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Resolution of the Fermi–Pasta–Ulam–Tsingou (FPUT) thermalization paradox: surviving KAM tori prevent weakly nonlinear lattices from rapidly reaching ergodic equipartition of energy.",
        "detail_ja": "フェルミ・パスタ・ウラム・チンゴウ（FPUT）の熱化パラドックスの解明：生き残ったKAM不変トーラスが弱非線形格子の急速なエルゴード的エネルギー等分配（熱平衡化）を阻む機構。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Semiclassical EBK (Einstein–Brillouin–Keller) quantization on surviving invariant tori, dynamical tunneling between symmetry-related KAM islands, and quasi-periodic localization (Aubry–André/Harper models) in condensed matter.",
        "detail_ja": "残存する不変トーラス上の半古典EBK量子化、対称なKAM島間の動的トンネル効果、および物性物理における準周期ポテンシャル中の局在転移（オーブリー・アンドレ模型）。"
      }
    ]
  },
  "thm_216": {
    "essence": "Proves that Gaussian curvature of a surface depends solely on its intrinsic first fundamental form (distances and angles measured within the surface) and remains invariant under bending without stretching.",
    "essence_ja": "曲面のガウス曲率が曲面内部の長さや角度（第一基本形式）のみによって決まる内在量であり、伸縮を伴わない曲げ変形（局所等長変形）に対して完全に不変であることを示す。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Cartography and geodetic map projections: proves mathematically why no flat map (K = 0) of the spherical Earth (K = 1/R^2 > 0) can simultaneously preserve all distances and areas without distortion (Mercator, Gauss–Krüger, and UTM projections).",
        "detail_ja": "地図投影法と測地学の基本限界：球面である地球（K > 0）を伸縮や歪みなしに平面地図（K = 0）へ展開することは数学的に不可能であることを証明し、メルカトル図法やガウス・クリューゲル図法の歪み補正を導く。"
      },
      {
        "domain": "art_music",
        "detail": "Thin-shell structural architecture and industrial design: why curving a flat sheet in one direction (corrugated roofs, folded pizza slices, parabolic vaults) prevents sagging in the perpendicular direction because K = κ_1 κ_2 must stay zero unless stretched.",
        "detail_ja": "薄肉シェル建築構造と工業デザイン：平らな板やピザの一方向を曲げると（K = κ_1 κ_2 = 0 を保つため）直交方向の曲率が強制的にゼロとなって垂れ下がらなくなる波板屋根・折板構造の力学原理。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Direct conceptual precursor to Riemann's intrinsic curvature tensor and Einstein's General Relativity, allowing observers inside four-dimensional spacetime to measure gravitational curvature without referencing any higher-dimensional ambient space.",
        "detail_ja": "高次元空間への埋め込みを仮定せず時空内部の計量測定だけで重力場（時空の曲がり）を記述するリーマン曲率テンソルおよびアインシュタインの一般相対性理論の直接的源流。"
      },
      {
        "domain": "eng_signal",
        "detail": "3D CAD/CAM sheet-metal forming, shipbuilding hull plating, garment pattern flattening, and isometric texture parameterization (UV unwrapping) via developable surfaces (K = 0) in computer graphics.",
        "detail_ja": "自動車・造船の板金プレス成形やアパレル型紙展開における可展面（K = 0）設計、3DCGにおける歪みを最小化するテクスチャUV展開アルゴリズム。"
      },
      {
        "domain": "bio_med",
        "detail": "Morphogenesis of wrinkled biological tissues, plant leaves, and cerebral cortex folding, where spatially non-uniform growth rates induce non-zero target Gaussian curvature and force thin sheets to buckle into 3D shapes.",
        "detail_ja": "植物の葉の波打ちや大脳皮質の皺（脳回）形成などの形態形成力学において、不均一な成長率が非零のガウス曲率を生み出し薄膜組織を3次元座屈させる機構の解明。"
      }
    ]
  },
  "thm_240": {
    "essence": "Establishes a canonical isomorphism between k-th homology (cycles) and (n - k)-th cohomology (cocycles/differential forms) on an oriented closed n-manifold, translating geometric intersection numbers into algebraic wedge products.",
    "essence_ja": "向き付けられたn次元閉多様体においてk次ホモロジー（サイクル）と(n - k)次コホモロジー（微分形式）が同型であることを示し、図形の幾何学的な交差数を微分形式の外積積分へと翻訳する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Topological formulation of Maxwell's equations and Ampère/Gauss laws linking electric charges or current loops (homology cycles) to dual field-strength flux forms (cohomology); mutual inductance and linking numbers of current-carrying coils.",
        "detail_ja": "電荷や電流ループ（ホモロジーサイクル）を双対な電磁場フラックス微分形式（コホモロジー）へ対応させるマクスウェル電磁気学の位相的定式化、およびコイル間の絡み数と相互インダクタンスの対応。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Electric-magnetic S-duality and Hodge/Poincaré duality of p-form gauge fields and D-brane charges in supergravity and string theory; intersection pairings of Calabi–Yau cycles determining Yukawa couplings in string compactifications.",
        "detail_ja": "超重力理論・弦理論におけるp形式ゲージ場とDブレーン電荷の電磁双対性、およびカラビ・ヤウ多様体のサイクルの交差数による素粒子湯川結合定数の算出。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Kramers–Wannier duality on toroidal lattices and mutual braiding statistics of point-like and loop-like topological excitations (anyons and flux tubes) in 2D/3D topological phases of matter and toric-code quantum memories.",
        "detail_ja": "トーラス符号（Toric code）量子メモリや2次元・3次元トポロジカル物性相における点状励起とループ状磁束励起の双対性と相互組紐統計（エニオン統計）の記述。"
      },
      {
        "domain": "cs_algo",
        "detail": "Primal-dual meshes (Delaunay triangulations and Voronoi dual cells) in Discrete Exterior Calculus (DEC) and finite-element electromagnetic solvers (Bossavit's Whitney forms), ensuring spurious-mode-free discretization of PDEs.",
        "detail_ja": "離散外積微分（DEC）や有限要素電磁界解析（ホイットニー要素）における主メッシュ（ドロネー分割）と双対メッシュ（ボロノイセル）の対応づけによるスプリアス解のない高精度PDE離散化。"
      },
      {
        "domain": "math_bridge",
        "detail": "Implies symmetry of Betti numbers (b_k = b_{n-k}), defines the signature invariant of 4k-manifolds (crucial to Donaldson/Seiberg–Witten 4-manifold theory and Hirzebruch signature theorem), and motivates Verdier duality.",
        "detail_ja": "ベッチ数の対称性（b_k = b_{n-k}）や4k次元多様体の符号数（4次元多様体論やヒルツェブルフ符号数定理の鍵）を定義し、層コホモロジーのヴェルディエ双対性へと発展した。"
      }
    ]
  },
  "thm_241": {
    "essence": "Proves via period integration of closed differential forms over topological cycles that local analytic calculus (exterior derivatives) completely captures global topological invariants (singular cohomology) of smooth manifolds.",
    "essence_ja": "閉微分形式を位相的なサイクル上で積分（周期積分）する対応によって、滑らかな多様体上の局所的な微分解析（外微分）が大域的な位相不変量（特異コホモロジー）を完全に捉えることを証明する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Aharonov–Bohm effect: a magnetic vector potential A with vanishing field B = dA = 0 around an excluded solenoid still produces an observable quantum phase shift ∮ A because A represents a non-trivial first de Rham cohomology class; Berry phase and magnetic monopole Dirac quantization.",
        "detail_ja": "アハラノフ・ボーム効果：ソレノイド外部で磁場 B = dA = 0 であってもベクトルポテンシャル A が非自明な1次ド・ラーム・コホモロジー類をなすため周回積分 ∮ A が観測可能な量子位相差を生む現象、およびベリー位相・磁気単極子のディラック量子化。"
      },
      {
        "domain": "phys_em",
        "detail": "Condition for scalar and vector potential existence on multiply connected conductors, superconducting rings (fluxoid quantization), and toroidal transformer cores: curl-free or divergence-free fields fail to be global gradients/curls precisely when topological holes exist.",
        "detail_ja": "多重連結導体・超伝導リング（磁束量子化）・トロイダルコアにおいて、渦なし場や湧き出しなし場が大域的なスカラー・ベクトルポテンシャルで表せるか否かが空間の穴（コホモロジー）で決まる原理。"
      },
      {
        "domain": "cs_algo",
        "detail": "Discrete de Rham theorem for Whitney forms and Finite Element Exterior Calculus (FEEC), guaranteeing that finite-element Maxwell and fluid solvers detect topological handles/tunnels in 3D CAD meshes via harmonic cuts.",
        "detail_ja": "有限要素外積微分（FEEC）とホイットニー形式における離散ド・ラームの定理により、3D CADメッシュのトンネルや穴（ハンドル体）を調和コサイクル切断によって自動検出し安定に電磁界・流体計算を実行。"
      },
      {
        "domain": "phys_relativity",
        "detail": "BRST cohomology in covariant quantization of Yang–Mills gauge theories and string theory; topological charge quantization (instantons, Chern–Simons invariants, and gravitational anomalies) computed by integrating curvature forms.",
        "detail_ja": "ヤン・ミルズゲージ理論や弦理論の共変量子化におけるBRSTコホモロジー、および曲率形式の積分によるインスタントン数・チャーン・サイモンズ不変量などトポロジカル電荷の算出。"
      },
      {
        "domain": "math_bridge",
        "detail": "Unifies differential geometry and algebraic topology, enabling Chern–Weil theory of characteristic classes, Hodge theory of harmonic forms, and period mappings in complex algebraic geometry.",
        "detail_ja": "微分幾何学と代数的位相幾何学を統合し、曲率から特性類を構成するチャーン・ヴェイユ理論、調和形式のホッジ理論、複素代数幾何の周期写像の基盤を与える。"
      }
    ]
  },
  "thm_253": {
    "essence": "Shows that the normalized sum of independent identically distributed random variables with finite variance converges universally to a Gaussian normal distribution regardless of the underlying microscopic distribution.",
    "essence_ja": "有限の分散をもつ独立同分布な確率変数の規格化された和は、個々の変数が従う微視的な確率分布の形状によらず、サンプル数の増大とともに普遍的に正規分布（ガウス分布）へと法則収束することを示す。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Emergence of Gaussian thermal fluctuations of macroscopic observables (pressure, magnetization, energy away from criticality), Brownian motion displacement distributions from billions of molecular collisions, and Maxwell–Boltzmann velocity components.",
        "detail_ja": "無数の分子衝突の累積としてのブラウン運動の変位分布、および臨界点から離れた巨視的熱力学量（圧力・磁化・エネルギー揺らぎ）に普遍的なガウス熱揺らぎが現れる統計力学的根拠。"
      },
      {
        "domain": "eng_signal",
        "detail": "Additive White Gaussian Noise (AWGN) channel modeling in 5G/Wi-Fi, satellite communications, and electronic amplifiers, where thermal agitation of countless electrons produces Gaussian voltage noise (Johnson–Nyquist noise).",
        "detail_ja": "5G/Wi-Fiや衛星通信、電子増幅器における加法性白色ガウス雑音（AWGN）通信路モデルの正当化（多数の電子の熱運動の重ね合わせによるジョンソン・ナイキスト熱雑音）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Asymptotic log-normality of aggregated multi-period asset returns in geometric Brownian motion models; portfolio VaR aggregation across diversified independent credit risks; actuarial insurance claim reserve sizing.",
        "detail_ja": "複数期間の微小収益率の累積による資産価格の対数正規分布近似（幾何ブラウン運動）、分散された独立信用リスク群のポートフォリオ損失集計、保険数理における支払備金設計。"
      },
      {
        "domain": "cs_ai",
        "detail": "Asymptotic normality of Maximum Likelihood Estimators (MLE) and stochastic gradient mini-batch noise; Neural Tangent Kernel (NTK) and Gaussian Process limits of infinitely wide neural networks with randomly initialized weights.",
        "detail_ja": "最尤推定量（MLE）の漸近正規性とミニバッチSGD勾配ノイズの解析、およびランダム初期化された無限幅ニューラルネットワークがガウス過程・Neural Tangent Kernelへ収束する理論的基盤。"
      },
      {
        "domain": "bio_med",
        "detail": "Polygenic risk scores and continuous quantitative traits (human height, blood pressure) governed by additive contributions of thousands of genetic loci (Fisher's infinitesimal model); confidence intervals and p-values in clinical trials.",
        "detail_ja": "数千の遺伝子座の加法的寄与によって身長や血圧などの量的形質が正規分布に従う集団遺伝学モデル（フィッシャーの微小効果モデル・ポリジェニックリスクスコア）、臨床試験の信頼区間推定。"
      },
      {
        "domain": "chem_mat",
        "detail": "End-to-end distance distribution of ideal freely-jointed polymer chains (Gaussian chain entropic elasticity of rubber) and chromatographic peak broadening (plate theory of diffusion/elution).",
        "detail_ja": "自由連結高分子鎖の両端間距離がガウス分布に従うことによるゴムのエントロピー弾性の導出、およびクロマトグラフィーにおける溶出ピークのガウス広がり。"
      },
      {
        "domain": "earth_astro",
        "detail": "Least-squares geodetic triangulation error adjustment (Gauss's original astronomical motivation) and Gaussian random fields approximating cosmic microwave background (CMB) primordial density fluctuations.",
        "detail_ja": "ガウス自身が動機とした天文観測・測地三角測量の誤差分布と最小二乗法、および宇宙マイクロ波背景放射（CMB）の初期密度揺らぎにおけるガウス確率場解析。"
      }
    ]
  },
  "thm_268": {
    "essence": "Connects the deterministic solution of a linear parabolic PDE (diffusion with potential/killing term) to the expected value of an exponential functional integrated along random Brownian paths.",
    "essence_ja": "ポテンシャル項（生成・消滅項）を伴う線形放物型偏微分方程式の決定論的な解を、ランダムなブラウン運動の経路に沿って積分された指数汎関数の期待値として厳密に表現する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Equivalence between the Black–Scholes–Merton PDE approach and risk-neutral discounted Monte Carlo expectation E_Q[exp(-∫ r_s ds) Φ(S_T)] for pricing European, barrier, and Asian options as well as multi-factor stochastic interest-rate derivatives.",
        "detail_ja": "ブラック・ショールズ偏微分方程式による評価とリスク中立確率測度下での割引期待値（モンテカルロ法） E_Q[exp(-∫ r_s ds) Φ(S_T)] との完全な同値性を与え、高次元オプションや確率金利デリバティブ価格評価の根幹をなす。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Rigorous Euclidean (imaginary-time / Wick-rotated) Wiener-measure realization of Feynman's path integral exp(-tH/ħ), underlying Path-Integral Monte Carlo (PIMC) and Diffusion Monte Carlo (DMC) ground-state energy calculations.",
        "detail_ja": "ファインマン経路積分の虚時間（ウィック回転）版を厳密なウィーナー測度期待値として正当化し、経路積分モンテカルロ法（PIMC）や拡散モンテカルロ法（DMC）による多体量子系の基底状態計算を実現。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Polymer statistical mechanics in external confining potentials (Edwards equation), disordered media (directed polymers in random environments), and reaction-diffusion systems with spatially varying absorption/decay rates.",
        "detail_ja": "外部ポテンシャル中の高分子鎖の統計力学（エドワーズ方程式）、不規則媒質中の方向性ポリマー、および空間依存する吸収・減衰率をもつ反応拡散系の解析。"
      },
      {
        "domain": "chem_mat",
        "detail": "Diffusion-controlled chemical reaction kinetics (Smoluchowski trapping survival probabilities) and multi-electron Quantum Monte Carlo calculations of molecular binding energies beyond DFT accuracy.",
        "detail_ja": "拡散律速化学反応における反応分子の生存確率（スモルコフスキー捕獲問題）およびDFTを超える高精度分子結合エネルギーを与える量子モンテカルロ（QMC）電子構造計算。"
      },
      {
        "domain": "cs_ai",
        "detail": "Dimension-free Monte Carlo PDE solvers breaking the curse of dimensionality in 100+ dimensional parabolic PDEs (Deep BSDE solvers), score-based generative diffusion models with importance weighting, and path-integral stochastic optimal control.",
        "detail_ja": "100次元を超える高次元放物型PDEの「次元の呪い」を打破するモンテカルロ・Deep BSDEソルバー、経路積分型確率最適制御（強化学習）、拡散生成モデルの重み付きサンプリング。"
      },
      {
        "domain": "math_bridge",
        "detail": "Bridges stochastic analysis (Itô diffusions) with spectral theory of Schrödinger operators (-½Δ + V), enabling probabilistic proofs of heat-kernel bounds, spectral asymptotics (Weyl's law), and index theorems.",
        "detail_ja": "確率解析（伊藤拡散過程）とシュレーディンガー作用素（-½Δ + V）のスペクトル理論を直結し、熱核評価、ワイルの固有値漸近公式、指数定理の確率論的証明を可能にする。"
      }
    ]
  },
  "thm_278": {
    "essence": "Establishes exact strong duality between the maximum throughput routable from source to sink in a capacitated network and the minimum capacity of a bottleneck edge cut separating them.",
    "essence_ja": "容量制限のあるネットワークにおいて始点から終点へ流せる最大流量が、始点と終点を分断する最小カット（ボトルネック辺集合）の容量の総和に厳密に一致するという強双対性を保証する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Bipartite matching, airline crew/task scheduling, VLSI chip wire routing, baseball elimination problems, and network reliability bottlenecks via Ford–Fulkerson, Dinic, and push-relabel algorithms.",
        "detail_ja": "二部グラフの最大マッチング、航空乗務員・タスク割当スケジューリング、VLSIチップ配線設計、プロスポーツ優勝可能性判定、および通信網ボトルネック解析。"
      },
      {
        "domain": "cs_ai",
        "detail": "Exact global energy minimization for binary Markov Random Fields (MRFs) and submodular functions via Graph Cuts (Boykov–Kolmogorov algorithm) in semantic image segmentation, stereo depth disparity, and 3D surface reconstruction.",
        "detail_ja": "コンピュータビジョンにおけるグラフカット法（Boykov–Kolmogorov法）によるマルコフ確率場（MRF）・劣モジュラエネルギーの大域厳密最小化（画像領域分割、ステレオ視差推定、3次元形状復元）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Network coding capacity theorem (Ahlswede–Cai–Li–Yeung) where multicast wireless/internet throughput equals the min-cut capacity to each receiver; power-grid and telecom survivability under link failures.",
        "detail_ja": "マルチキャスト通信の最大伝送レートが各受信者への最小カット容量で決まるネットワーク符号化定理、および通信網・電力網の回線障害に対する耐障害性評価。"
      },
      {
        "domain": "econ_fin",
        "detail": "Supply-chain logistics throughput optimization, open-pit mine block selection (project selection with precedence constraints reduced to min-cut), and systemic contagion bottleneck analysis in interbank clearing networks.",
        "detail_ja": "サプライチェーン物流網の最大輸送計画、先行制約付きプロジェクト選択問題（露天掘り鉱山の最適採掘ブロック決定問題の最小カット帰着）、銀行間決済網の連鎖破綻ボトルネック解析。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Exact computation of zero-temperature ground states and domain-wall energies of disordered 2D/3D Random-Field Ising Models (RFIM) and spin glasses with ferromagnetic couplings by mapping spin configurations to s-t cuts.",
        "detail_ja": "スピン配位をネットワークのs-tカットに対応させることによる、ランダム磁場イジング模型（RFIM）など不規則磁性体の絶対零度基底状態および磁壁エネルギーの厳密計算。"
      },
      {
        "domain": "bio_med",
        "detail": "3D medical CT/MRI organ and tumor segmentation via multi-surface graph cuts; metabolic flux bottleneck identification (chokepoint reactions) in genome-scale biochemical reaction networks.",
        "detail_ja": "3次元医療用CT/MRI画像からの臓器・腫瘍領域のグラフカット自動抽出、およびゲノムスケール代謝反応ネットワークにおける律速ボトルネック反応の特定。"
      }
    ]
  },
  "thm_295": {
    "essence": "Proves that in any finite two-player zero-sum game, allowing randomized mixed strategies eliminates first-mover advantage so max-min guaranteed gain equals min-max guaranteed loss (saddle-point equilibrium).",
    "essence_ja": "任意の2人ゼロサム有限ゲームにおいて確率的な混合戦略を許せば、自分が保証できる最大利得（マックスミニ値）と相手が抑え込める最小損失（ミニマックス値）が一致し、必ず鞍点均衡が存在することを示す。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Foundation of mathematical game theory and strategic mixed-strategy equilibria in competitive auctions, robust portfolio optimization against worst-case market scenarios, and military/security resource allocation (patrol and inspection games).",
        "detail_ja": "数理ゲーム理論の出発点として、競争入札・オークションの混合戦略均衡、最悪市場シナリオに対するロバスト・ポートフォリオ最適化、警備・検査リソース配分ゲームの基礎を確立。"
      },
      {
        "domain": "cs_ai",
        "detail": "Theoretical objective of Generative Adversarial Networks (GANs, min_G max_D), adversarial robustness training (Madry min-max saddle-point optimization), online Boosting/Multiplicative Weights Update (Freund–Schapire), and superhuman poker AI (Libratus/Pluribus).",
        "detail_ja": "敵対的生成ネットワーク（GANのmin-max目的関数）、敵対的サンプルに対するロバスト学習、ブースティング（AdaBoostと乗法的重み更新法）、不完全情報ポーカーAI（Libratus/Pluribus）の理論的支柱。"
      },
      {
        "domain": "cs_algo",
        "detail": "Yao's minimax principle for proving lower bounds on randomized algorithms by constructing a hard input distribution against deterministic algorithms; equivalence with Linear Programming duality.",
        "detail_ja": "乱択アルゴリズムの計算量下界を決定性アルゴリズムに対する最悪入力分布から証明する「ヤオのミニマックス原理」、および線形計画問題の強双対定理との同値性。"
      },
      {
        "domain": "eng_signal",
        "detail": "H-infinity (H∞) minimax robust control and minimax Kalman/Wiener filtering designed to minimize worst-case tracking error under unknown adversarial disturbances and sensor uncertainties.",
        "detail_ja": "未知の外乱やモデル不確かさの最悪ケースに対して制御誤差を最小化するH∞ロバスト制御およびミニマックス・フィルタ設計。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Game-theoretic formulation of cryptographic indistinguishability, interactive proof systems, and optimal jamming-resistant frequency-hopping strategies in tactical wireless communications.",
        "detail_ja": "暗号理論における識別不能性ゲームの解析、対話証明系、および妨害電波（ジャミング）に対する最適な周波数ホッピング無線通信戦略の導出。"
      }
    ]
  },
  "thm_315": {
    "essence": "Proves that every first-order logical formula involving quantifiers (∀, ∃) over real polynomial equations and inequalities is algorithmically equivalent to a quantifier-free boolean combination of polynomial inequalities.",
    "essence_ja": "実数の多項式等式・不等式と量化子（∀, ∃）からなる任意の一階述語論理式から量化子をアルゴリズム的に消去でき、多項式不等式のブール結合だけで同値に判定できること（実初等幾何・代数の決定可能性）を示す。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Complete decision procedures for non-linear real arithmetic (NRA) in SMT solvers (Z3, cvc5) and Cylindrical Algebraic Decomposition (CAD) in Mathematica/Maple/QEPCAD; formal safety verification of hybrid cyber-physical systems (aircraft collision avoidance ACAS X).",
        "detail_ja": "SMTソルバー（Z3, cvc5）の非線形実数算術理論（NRA）や数式処理系（Mathematica, Maple）の円筒代数的分解（CAD）の基礎となり、航空機衝突防止系などハイブリッド制御系の形式安全性検証を実現。"
      },
      {
        "domain": "eng_signal",
        "detail": "Exact algebraic synthesis of PID/robust feedback controllers (determining parameter regions where all closed-loop poles lie in stability regions) and workspace collision-free motion planning in algebraic robotics.",
        "detail_ja": "閉ループ極が安定領域に収まる制御パラメータ領域を厳密に求めるロバスト制御系設計、およびロボット工学における障害物回避動作計画の代数的厳密解法。"
      },
      {
        "domain": "bio_med",
        "detail": "Exact bifurcation and multistationarity analysis of mass-action biochemical reaction networks (enzyme kinetics and gene regulatory switches), certifying parameter regimes with multiple steady states without numerical grid sampling.",
        "detail_ja": "質量作用則に従う生化学反応ネットワーク（酵素反応や遺伝子制御スイッチ）において、数値サンプリングに頼らず多重定常状態（双安定性）が生じるパラメータ領域を厳密に決定。"
      },
      {
        "domain": "math_bridge",
        "detail": "Establishes decidability of elementary Euclidean geometry and real algebra (contrasting sharply with Gödel's undecidability over integers), and launches o-minimal model theory and semi-algebraic geometry.",
        "detail_ja": "整数論の決定不能性（ゲーデル）とは対照的に実数体上の初等代数・ユークリッド幾何学が完全に決定可能であることを証明し、半代数的幾何学とo-極小モデル理論を切り拓いた。"
      }
    ]
  },
  "thm_345": {
    "essence": "Demonstrates that any NP mathematical proof can be encoded so a randomized verifier checks its validity by reading only a constant number of bits, which equivalently proves that approximating many optimization problems beyond fixed thresholds is NP-hard.",
    "essence_ja": "任意のNP問題の証明を、定数個のビットをランダムに読むだけで高い確率で正誤検証できる形式に書き換えられることを示し、同時に多くの組合せ最適化問題で近似解を求めること自体がNP困難であることを導く。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Direct theoretical ancestor of succinct non-interactive arguments and zero-knowledge proofs (zk-SNARKs, zk-STARKs, Friedl/Babai/Arora–Safra IOPs) powering blockchain Layer-2 rollups (StarkWare, zkSync) and verifiable cloud computation.",
        "detail_ja": "短い証明を高速検証する簡潔ゼロ知識証明（zk-SNARKs, zk-STARKs）や検証可能クラウド計算の直接の理論的源流となり、次世代ブロックチェーンのスケーリング基盤を支える。"
      },
      {
        "domain": "cs_algo",
        "detail": "Hardness-of-approximation theory: proves tight NP-hardness thresholds for approximating MAX-3SAT (7/8 bound by Håstad), MAX-CUT, Set Cover, Clique, and TSP, identifying precisely where polynomial-time approximation schemes (PTAS) cannot exist.",
        "detail_ja": "MAX-3SAT（7/8限界）、最大カット、集合被覆、最大クリークなどの近似困難性（特定の近似率を超える多項式時間近似アルゴリズムの非存在）を一挙に証明し、アルゴリズム設計の限界線を画定。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Inspires the Quantum PCP Conjecture concerning whether estimating ground-state energies of local quantum Hamiltonians up to constant fraction of total energy remains QMA-hard at finite temperatures, and links to MIP* = RE multiplayer entanglement verification.",
        "detail_ja": "局所量子ハミルトニアンの基底状態エネルギーの定数比近似がQMA困難かを問う「量子PCP予想」や、量子もつれ対話証明系（MIP* = RE定理）へと波及。"
      },
      {
        "domain": "math_bridge",
        "detail": "Fuses algebraic coding theory (locally testable/decodable codes, low-degree polynomial testing), harmonic analysis of Boolean functions, and expander graphs with computational complexity.",
        "detail_ja": "局所検証可能符号・低次多項式テスト、ブール関数のフーリエ解析、エクスパンダーグラフの理論と計算複雑性理論を緊密に結びつけた。"
      }
    ]
  },
  "thm_373": {
    "essence": "Proves via Gödel's constructible universe L and Cohen's forcing method that standard ZFC set theory can neither prove nor refute whether an intermediate infinity exists strictly between countable integers and the real continuum.",
    "essence_ja": "ゲーデルの構成可能宇宙Lとコーエンの強制法（フォーシング）により、可算無限（自然数）と連続体濃度（実数）の間に中間の無限濃度が存在するか否かは標準的なZFC集合論の公理からは証明も反証もできないことを示す。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Cohen's forcing technique corresponds through the Curry–Howard–Krivine isomorphism and sheaf/topos semantics to stateful computation, continuations, and Kripke-style modal/intuitionistic type theories in programming language semantics.",
        "detail_ja": "コーエンの強制法はカリー・ハワード・クリヴィヌ対応やトポス意味論を通じて、プログラミング言語理論における状態付き計算、継続（continuation）、直観主義・様相型システムのクリプキ意味論と深く結びつく。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Boolean-valued models and topos-theoretic quantum logic (Isham–Döring framework), where context-dependent truth values on posets of commuting subalgebras mirror forcing extensions; independence questions in operator algebras (e.g., outer automorphisms of the Calkin algebra).",
        "detail_ja": "ブール値モデルやトポス量子論理（可換部分代数の文脈に応じた真理値割当）への応用、および量子力学の数学的舞台である作用素環（カルキン環の外部自己同型問題など）におけるZFC独立命題の解明。"
      },
      {
        "domain": "math_bridge",
        "detail": "Invented the forcing method—now the central engine of modern set theory—and revealed that classical questions in measure theory, general topology, and homological algebra (such as Whitehead's problem on free abelian groups) depend on axioms beyond ZFC.",
        "detail_ja": "現代集合論の最重要手法である「強制法」を生み出し、測度論・一般位相空間論・ホモロジー代数（アーベル群のホワイトヘッド問題など）の自然な問題でさえZFC公理系から独立し得ることを明らかにした。"
      }
    ]
  },
  "thm_385": {
    "essence": "States that any mathematical object in a category is completely and uniquely determined up to isomorphism by the network of all morphisms (probes/relationships) mapping into or out of it.",
    "essence_ja": "圏内のあらゆる数学的対象は、その内部構造を直接見なくても、他のすべての対象からそこへ向かう射（関係性・プローブ）の全体によって同型を除いて完全に一意に決定されることを示す。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Continuation-Passing Style (CPS) transformations, Church/Boehm–Berrarducci encodings, and Codensity monads/Cayley representations (difference lists) in functional programming (Haskell, Scala, Rust) that turn O(n^2) tree/list concatenations into O(n).",
        "detail_ja": "関数型プログラミング（HaskellやScala）における継続渡しスタイル（CPS変換）、チャーチ符号化、および O(n^2) の木・リスト結合を O(n) へ高速化するCodensityモナド・差分リスト最適化の数学的根拠。"
      },
      {
        "domain": "cs_ai",
        "detail": "Relational philosophy behind distributional semantics in NLP ('you shall know a word by the company it keeps' / attention contextual embeddings) and category-theoretic geometric deep learning architectures.",
        "detail_ja": "自然言語処理の分布仮説・Transformerアテンション埋め込み（「単語の意味は周囲との関係性の総体で決まる」）および圏論的幾何学深層学習（Geometric Deep Learning）の構造原理。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Functorial Topological Quantum Field Theory (Atiyah–Segal TQFT) and algebraic quantum field theory (Haag–Kastler nets), characterizing physical state spaces entirely through cobordism morphisms and causal observable probing.",
        "detail_ja": "関手的トポロジカル場の量子論（TQFT）や代数的場の量子論において、物理系をコボルディズム射や因果領域間の観測関係性のネットワークとして特徴づける基礎。"
      },
      {
        "domain": "math_bridge",
        "detail": "Underpins Grothendieck's 'functor of points' approach to schemes and moduli spaces—allowing geometers to define singular or infinite-dimensional spaces before constructing coordinates—and governs representable functors across topology and algebra.",
        "detail_ja": "グロタンディークの「点の関手」によるスキームやモジュライ空間の定義（座標を構成する前に空間を表現可能関手として捉える手法）を可能にした、現代数学全域の普遍的エンジン。"
      }
    ]
  },
  "thm_389": {
    "essence": "Constructs a canonical connecting homomorphism from the kernels of a commutative diagram of short exact sequences to its cokernels, turning local algebraic obstructions into a single unbroken long exact sequence.",
    "essence_ja": "短完全列の可換図式において核（kernel）の列と余核（cokernel）の列を「蛇のように」繋ぐ自然な連結準同型を構成し、局所的な代数的障害を一本の長い完全列へと昇華させる。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Topological Data Analysis (TDA): powers incremental persistence algorithms and Mayer–Vietoris / relative homology exact sequences that track birth and death of multi-scale topological features (holes and voids) in high-dimensional point-cloud datasets.",
        "detail_ja": "位相的データ解析（TDA）において、高次元点群データの穴や空洞の生成・消滅を追跡するパーシステントホモロジー計算およびマイヤー・ヴィートリス完全列のアルゴリズム的基盤。"
      },
      {
        "domain": "cs_algo",
        "detail": "Computational homology on partitioned 3D CAD/FEM meshes, gluing local subdomain Betti numbers and boundary loop generators together to detect global topological tunnels and handles in linear time.",
        "detail_ja": "分割された大規模3D CAD/有限要素メッシュ上で、部分領域の局所ホモロジーを貼り合わせて全体の大域的なトンネルや穴（ハンドル）を高速検出する計算ホモロジー手法。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Descent equations in BRST gauge/gravitational anomaly analysis (relating gauge anomalies in d dimensions to Chern–Simons forms in d+1 and Chern classes in d+2) and sheaf-cohomology exact sequences counting massless zero-modes in string compactifications.",
        "detail_ja": "ゲージ・重力アノマリーのBRST降下方程式の導出、および超弦理論のコンパクト化におけるゼロ質量粒子（ゼロモード）世代数を数え上げる層コホモロジー長完全列の計算。"
      },
      {
        "domain": "math_bridge",
        "detail": "Fundamental tool of homological algebra: directly builds the long exact sequences of singular homology, sheaf cohomology, Ext and Tor derived functors, and Galois cohomology.",
        "detail_ja": "ホモロジー代数の最も基本的な駆動輪であり、特異ホモロジー、層コホモロジー、導来関手（Ext, Tor）、ガロアコホモロジーの長完全列を一手に生み出す。"
      }
    ]
  },
  "thm_410": {
    "essence": "Proves that a directed graph (quiver) admits only finitely many indecomposable linear representations if and only if its underlying undirected graph is a disjoint union of ADE Dynkin diagrams (A_n, D_n, E_6, E_7, E_8).",
    "essence_ja": "有向グラフ（箙・クイバー）が有限個の直既約表現しかもたないための必要十分条件が、向きを忘れたグラフがADE型ディンキン図形（A_n, D_n, E_6, E_7, E_8）の直和になることを示す分類定理。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Persistence modules in 1-parameter Topological Data Analysis (TDA) are representations of A_n equioriented quivers: Gabriel's theorem guarantees their unique decomposition into clean 'persistence barcodes', while showing why multi-parameter persistence becomes wild.",
        "detail_ja": "位相的データ解析（TDA）の1パラメータ・パーシステンス加群がA_n型箙の表現に他ならないことから「パーシステンス・バーコード」への一意分解を保証し、同時に多パラメータTDAが表現論的に野生型（wild）となり困難になる理由を解明。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Quiver gauge theories describing D-branes probing ADE orbifold/Kleinian singularities in string theory, and BPS particle spectrum classification in 4D N = 2 supersymmetric field theories.",
        "detail_ja": "超弦理論においてADE特異点をプローブするDブレーン上の箙（クイバー）ゲージ理論の構築、および4次元 N=2 超対称ゲージ理論におけるBPS粒子スペクトルの有限性分類。"
      },
      {
        "domain": "phys_quantum",
        "detail": "ADE classification of modular-invariant partition functions in 2D conformal field theory (WZW models) and anyon fusion categories in 2D topological phases.",
        "detail_ja": "2次元共形場理論（WZW模型）のモジュラー不変分配関数やトポロジカル物性相の融合圏に現れる普遍的なADE分類構造との対応。"
      },
      {
        "domain": "math_bridge",
        "detail": "Established a deep bridge uniting finite-dimensional associative algebra representations with Lie-algebra root systems (positive roots biject with indecomposables), inspiring Ringel–Hall quantum groups and Fomin–Zelevinsky cluster algebras.",
        "detail_ja": "結合多元環の表現論とリー環のルート系（正ルートと直既約表現の1対1対応）を結ぶ深い対応関係を明らかにし、量子群のリンゲル・ホール代数実現や団（クラスター）代数理論を生んだ。"
      }
    ]
  },
  "thm_443": {
    "essence": "Sharpens Hilbert's Nullstellensatz into an exact bijection I(V(J)) = √J: every polynomial vanishing on the common zeros of an ideal J must have a finite power belonging explicitly to J.",
    "essence_ja": "イデアルJの共通零点集合上で恒等的にゼロとなる任意の多項式fは、必ず適当なべき乗 f^r が元のイデアルJ自身に属する（I(V(J)) = √J）ことを示し、幾何的な消滅をイデアルの根基（ラジカル）と完全に同一視する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Exact radical ideal membership algorithms (Rabinowitsch's trick and Gröbner bases) in computer algebra systems (Singular, Macaulay2) for automated geometric theorem proving (discovering and certifying collinearity/concurrency theorems).",
        "detail_ja": "数式処理システム（Singular, Macaulay2）におけるラビノヴィッチの技巧を用いた根基イデアル所属判定アルゴリズムの正当化、および初等・射影幾何定理の自動証明器の実装。"
      },
      {
        "domain": "eng_signal",
        "detail": "Positivstellensatz and Sum-of-Squares (SOS) semidefinite programming relaxations (Lasserre hierarchy) for certifying Lyapunov stability of polynomial nonlinear control systems and robotics trajectories.",
        "detail_ja": "多項式非線形制御系やロボット軌道制御のリアプノフ安定性を半正定値計画法（SDP）で自動証明するPositivstellensatz・二乗和（SOS）緩和階層の代数的基礎。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Degree bounds (Kollár's effective Nullstellensatz) governing the complexity of XL and F4/F5 Gröbner-basis algebraic attacks on arithmetic constraints in zero-knowledge circuit systems (Plonk/R1CS) and multivariate cryptography.",
        "detail_ja": "ゼロ知識証明回路（R1CS/Plonk算術制約）の健全性検証および多変数公開鍵暗号に対するF4/F5グレブナー基底攻撃の計算量（有効次数上界）評価。"
      },
      {
        "domain": "math_bridge",
        "detail": "Explains precisely why classical varieties miss nilpotent multiplicity information (f^r ∈ J vs f ∈ J), directly motivating Grothendieck's scheme theory where non-reduced rings capture infinitesimal tangents and intersection multiplicities.",
        "detail_ja": "古典的な代数多様体がべき零元（重複度や無限小接方向の情報）を落としてしまう理由を浮き彫りにし、環そのものを幾何化するグロタンディークのスキーム論の必然性を基礎づけた。"
      }
    ]
  },
  "thm_445": {
    "essence": "Guarantees that in complex projective space counting multiplicity and points at infinity, the number of common intersections of polynomial hypersurfaces equals the exact product of their degrees.",
    "essence_ja": "複素射影空間において無限遠点と交点重複度を適切に数え上げれば、代数曲線や超曲面の共通交点の総数は常にそれらの次数の積に一致することを示す。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Exact root counting in kinematics and 3D computer vision: proving the 6R serial robot arm inverse kinematics has at most 16 postures, the Stewart–Gough flight-simulator platform has 40 configurations, and the 5-point relative camera pose problem has 10 solutions.",
        "detail_ja": "ロボティクスと3Dコンピュータビジョンにおける厳密解の個数決定（6軸ロボット逆運動学の16解、スチュワートプラットフォームの40姿勢、5点アルゴリズムによるカメラ相対姿勢推定の10解の導出）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Foundation of the associative chord-and-tangent group law on elliptic curves (a line of degree 1 intersects a cubic curve of degree 3 in exactly 1 × 3 = 3 projective points, defining P + Q + R = O) powering ECDSA, Ed25519, and TLS/HTTPS.",
        "detail_ja": "次数1の直線と次数3の楕円曲線が射影平面で常に厳密に 1×3 = 3 点で交わることから楕円曲線上の加法群演算（P + Q + R = O）を定義し、TLS通信やビットコインを支える楕円曲線暗号（ECC）を成立させる。"
      },
      {
        "domain": "cs_algo",
        "detail": "Homotopy continuation solvers (Bertini, HomotopyContinuation.jl), tracking exactly d_1 d_2 ··· d_n smooth solution paths from a trivial start system to find all isolated complex roots of nonlinear polynomial systems.",
        "detail_ja": "非線形連立多項式方程式の全孤立解を数値的に漏れなく求めるホモトピー連続法ソルバーにおいて、初期自明系から追跡すべき解軌道の本数（ベズー限界 d_1⋯d_n）を決定。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Counting classical vacua in supersymmetric theories, Stationary phase saddle points in scattering equations (CHY formalism), and baseline intersection numbers in enumerative mirror symmetry before quantum instanton corrections.",
        "detail_ja": "超対称理論の古典真空数の数え上げ、散乱振幅のCHY方程式の解の個数評価、およびミラー対称性・数え上げ幾何における古典交差数の基準値。"
      },
      {
        "domain": "math_bridge",
        "detail": "Birthplace of intersection theory and Schubert calculus, motivating projective geometry, Chow rings, and Fulton–MacPherson excess intersection formulas.",
        "detail_ja": "射影幾何学の有用性を決定づけるとともに、交点理論（チャウ環、シューベルト計算、過剰交差理論）という広大な数学分野の出発点となった。"
      }
    ]
  },
  "thm_447": {
    "essence": "Balances the dimension of meromorphic functions having prescribed allowed poles on a compact Riemann surface (algebraic curve) against its global topological genus g and canonical differential correction.",
    "essence_ja": "コンパクト・リーマン面（代数曲線）上で指定された極の位数制限を満たす有理型関数の自由度（空間の次元）が、曲面の位相的な穴の数（種数g）と標準微分形式の補正項によって完全に決まることを示す。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Goppa algebraic-geometry (AG) error-correcting codes: determines exact code dimension k and minimum Hamming distance bounds on high-genus curves over finite fields (Tsfasman–Vlăduț–Zink codes beating the Gilbert–Varshamov bound), plus divisor reduction in hyperelliptic cryptography.",
        "detail_ja": "代数幾何（ゴッパ）誤り訂正符号において符号次元と最小ハミング距離を厳密に決定し、ギルバート・バルシャモフ限界を超える高性能符号の構成や超楕円曲線暗号の因子簡約アルゴリズムを可能にする。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Polyakov bosonic and superstring perturbation theory: counts ghost zero-modes, conformal Killing vectors, and the dimension 3g - 3 of the moduli space M_g of genus-g Riemann surface worldsheets in multi-loop string scattering amplitudes.",
        "detail_ja": "超弦理論の摂動論（多ループ弦散乱振幅）において、種数gのワールドシート（リーマン面）上のゴースト場のゼロモード数およびモジュライ空間 M_g の複素次元（3g - 3）を厳密に算出。"
      },
      {
        "domain": "phys_classical",
        "detail": "Algebro-geometric integration of soliton PDEs (KdV, KP, Toda lattice, and Neumann integrable tops), constructing explicit Baker–Akhiezer functions and theta-function quasi-periodic wave solutions on spectral curves.",
        "detail_ja": "KdV方程式・KP方程式・戸田格子などの可積分ソリトン系において、スペクトル曲線上のベイカー・アヒエゼル関数とテータ関数準周期波解を具体的に構成する代数幾何学的積分法。"
      },
      {
        "domain": "math_bridge",
        "detail": "Direct ancestor of Hirzebruch–Riemann–Roch, Grothendieck–Riemann–Roch, and the Atiyah–Singer Index Theorem uniting 20th-century geometry, analysis, and gauge physics.",
        "detail_ja": "ヒルツェブルフ、グロタンディークによる高次元化を経て、20世紀数学とゲージ理論物理学の双方で基盤をなす「アティヤ・シンガーの指数定理」へと結実した源流。"
      }
    ]
  },
  "thm_469": {
    "essence": "Completes the 'periodic table of finite symmetry' by proving every finite simple group belongs to 18 infinite families (cyclic, alternating, Lie-type over finite fields) or 26 sporadic exceptions culminating in the Monster group.",
    "essence_ja": "有限対称性の最小構成単位であるすべての有限単純群が、18個の無限系列（素数位数の巡回群、交代群、有限体上のリー型群）またはモンスター群を頂点とする26個の散在型単純群のいずれかに完全に分類される「対称性の周期表」。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Monstrous Moonshine and Mathieu Moonshine: connects the Monster group (~8 × 10^53 elements) to modular j-functions via vertex operator algebras (2D chiral CFT on central charge c = 24 orbifolds, Witten's 3D pure AdS quantum gravity conjecture) and K3 string compactifications (M_24 symmetry).",
        "detail_ja": "モンストラス・ムーンシャインおよびマシュー・ムーンシャイン現象：最大散在型「モンスター群」を2次元共形場理論（頂点作用素代数・3次元AdS純粋量子重力予想）に結びつけ、M_24群とK3曲面超弦理論の楕円種数の対応を解明。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Construction of Golay error-correcting codes (used on Voyager deep-space probes) and the 24-dimensional Leech lattice (optimal sphere packing and vector quantizer) whose automorphism symmetries realize the Mathieu groups M_12, M_24 and Conway sporadic groups Co_1, Co_2, Co_3.",
        "detail_ja": "ボイジャー探査機の深宇宙通信で活躍したゴレイ誤り訂正符号（マシュー散在群 M_24 が自己同型群）および24次元最密球充填を実現するリーチ格子（コンウェイ散在群 Co_1 が対称性）の構造解析。"
      },
      {
        "domain": "cs_algo",
        "detail": "Babai's quasi-polynomial time Graph Isomorphism algorithm and computational group-theory engines (GAP, Magma), which rely directly on Schreier's conjecture and permutation-group bounds proved only via CFSG.",
        "detail_ja": "ババイによるグラフ同型判定問題の準多項式時間アルゴリズムや計算群論システム（GAP, Magma）において、分類定理（CFSG）を用いてのみ証明される置換群の構造評価・シュライアー予想が不可欠の役割を果たす。"
      },
      {
        "domain": "math_bridge",
        "detail": "Multi-decade collaborative proof spanning tens of thousands of pages, resolving Burnside/Schreier problems, inverse Galois realizations, and finite permutation/expander graph classifications (Suzuki, Ree, and Chevalley groups).",
        "detail_ja": "数万ページに及ぶ長期の共同研究による証明であり、有限置換群・ラマヌジャンエクスパンダーグラフ構成・逆ガロア問題など群論全域の諸問題の解決を支える基盤となった。"
      }
    ]
  },
  "thm_489": {
    "essence": "Generalizes Fourier series from the circle to every compact Lie group (such as SO(3) or SU(n)), proving that matrix coefficients of irreducible unitary representations form a complete orthogonal basis of L^2(G).",
    "essence_ja": "円周上のフーリエ級数展開を任意のコンパクト・リー群（3次元回転群SO(3)やユニタリ群SU(n)など）へと一般化し、既約ユニタリ表現の行列要素が群上の二乗可積分関数空間 L^2(G) の完全直交基底をなすことを示す。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Quantum angular momentum and Wigner D-matrices on SO(3)/SU(2) describing rotational spectra of diatomic/polyatomic molecules, nuclear spin states, and SU(n) lattice gauge theory strong-coupling character expansions.",
        "detail_ja": "量子角運動量とウィグナーD行列による多原子分子・原子核の回転エネルギースペクトル記述、およびSU(n)格子ゲージ理論の強結合展開における指標展開法。"
      },
      {
        "domain": "earth_astro",
        "detail": "Spherical harmonics expansion on S^2 = SO(3)/SO(2) for mapping Cosmic Microwave Background (CMB) temperature/polarization power spectra (Planck/WMAP), high-degree Earth gravitational geopotential models (EGM2008), and global numerical weather spectral models.",
        "detail_ja": "球面調和関数展開（S^2 = SO(3)/SO(2)）として、宇宙マイクロ波背景放射（CMB）の異方性パワースペクトル解析、地球重力ポテンシャルモデル、全球数値気象予報のスペクトル法を支える。"
      },
      {
        "domain": "cs_ai",
        "detail": "SO(3)- and SE(3)-equivariant neural networks (Tensor Field Networks, AlphaFold-style 3D protein structure architectures, spherical CNNs) using irreducible representation steerable bases so predictions transform covariantly under 3D rotations.",
        "detail_ja": "3次元回転に対して出力が共変に変換されるSO(3)/SE(3)同変ニューラルネットワーク（球面CNN、タンパク質立体構造・分子動力学AIのTensor Field Networks）の表現基底設計。"
      },
      {
        "domain": "eng_signal",
        "detail": "Fast SO(3) Fourier transforms for 3D shape registration, cryo-electron microscopy (cryo-EM) single-particle 3D orientation alignment, orientational texture analysis in polycrystalline EBSD imaging, and spherical harmonics lighting in real-time 3D CG.",
        "detail_ja": "クライオ電子顕微鏡（Cryo-EM）の単粒子3次元配向復元、3D形状マッチング、多結晶材料の方位分布解析、およびリアルタイム3DCGの大域照明（球面調和ライティング）への応用。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Spin-network basis states of Loop Quantum Gravity: decomposes wavefunctions on spaces of SU(2) holonomy connections along graphs into orthogonal gauge-invariant spin-intertwiner states.",
        "detail_ja": "ループ量子重力理論における「スピンネットワーク」基底の構成：グラフ上のSU(2)ホロノミー接続空間の波動関数を、直交するゲージ不変な既約表現状態へと完全分解する。"
      },
      {
        "domain": "math_bridge",
        "detail": "Proves every compact Lie group embeds faithfully into a finite-dimensional unitary matrix group U(N), launching non-abelian harmonic analysis and Tannaka–Krein duality.",
        "detail_ja": "あらゆるコンパクト・リー群が有限次元ユニタリ行列群の部分群として忠実に埋め込める（線形性）ことを証明し、非可換調和解析と淡中・クライン双対性を確立した。"
      }
    ]
  },
  "thm_493": {
    "essence": "Computes the exact trace (character) and dimension of any irreducible representation of a compact semi-simple Lie group solely from its highest weight and Weyl-group reflections on the maximal torus.",
    "essence_ja": "コンパクト半単純リー群のあらゆる既約表現の指標（トレース）および次元を、最高ウェイトと極大トーラス上のワイル群の鏡映対称性だけから閉じた分数式として厳密に計算する。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Particle physics multiplet classification and branching rules: computing exact dimensions and quantum numbers of SU(3) quark flavor multiplets (Eightfold Way octets/decuplets), SU(5)/SO(10)/E_6 Grand Unified Theory representations, and Kac–Moody characters in string theory.",
        "detail_ja": "素粒子物理学におけるSU(3)クォーク八道説（8重項・10重項）やSU(5)・SO(10)・E_6大統一理論の表現次元・量子数分解の計算、および無限次元カッツ・ムーディ代数（共形場・弦理論）の指標公式への拡張。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Exact computation of partition functions in 2D Yang–Mills theory, Chern–Simons topological field theory (Verlinde formula for non-Abelian anyon degeneracy), and Clebsch–Gordan tensor-product decompositions in nuclear shell models.",
        "detail_ja": "2次元ヤン・ミルズ理論やチャーン・サイモンズ理論の分配関数（非可換エニオン縮退度を与えるフェルリンデ公式）の厳密計算、および原子核殻模型のテンソル積表現分解。"
      },
      {
        "domain": "chem_mat",
        "detail": "Unitary group approach (Gelfand–Tsetlin / Paldus tableaux) in quantum chemistry Configuration Interaction (CI) calculations for multi-electron spin-adapted wavefunctions and crystal-field multiplet splitting.",
        "detail_ja": "量子化学の配置間相互作用（CI）計算において多電子スピン適合基底を効率的に構成するユニタリ群アプローチ（ゲルファント・ツェトリン基底）と結晶場多重項分裂の解析。"
      },
      {
        "domain": "math_bridge",
        "detail": "Unifies classical symmetric polynomials (Schur polynomials are GL(n) Weyl characters), Atiyah–Bott fixed-point localization on flag manifolds (Borel–Weil–Bott theorem), and Macdonald identities.",
        "detail_ja": "対称多項式論（シューア多項式はGL(n)のワイル指標そのもの）、旗多様体上のボレル・ヴェイユ・ボットの定理・アティヤ・ボット局所化公式、マクドナルド恒等式を一本の糸で結ぶ。"
      }
    ]
  },
  "thm_509": {
    "essence": "Equates the residue at s = 1 of the Dedekind zeta function of an algebraic number field to an explicit product of its deep arithmetic-geometric invariants: class number, regulator of units, discriminant, and roots of unity.",
    "essence_ja": "代数体のデデキント・ゼータ関数の s = 1 における留数という純粋に解析的な量が、イデアル類数・単数基準（レギュレータ）・判別式・1のべき根の個数という深い算術・幾何的不変量の積に等しいことを示す。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Subexponential complexity analysis and parameter selection for Class Group Cryptography (verifiable delay functions VDFs in Chia blockchain, time-lock puzzles, and CL homomorphic encryption without trusted setup) and Number Field Sieve (NFS) RSA factoring.",
        "detail_ja": "トラステッドセットアップ不要のイデアル類群暗号（ブロックチェーンの検証可能遅延関数VDFや準同型暗号）の類数・レギュレータ規模評価、および数体篩法（NFS）によるRSA素因数分解の計算量解析。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Partition functions and scattering matrices of arithmetic quantum statistical systems (Bost–Connes quantum statistical system exhibiting spontaneous symmetry breaking with Galois action) and geodesic lengths on arithmetic hyperbolic surfaces.",
        "detail_ja": "ガロア群対称性の自発的破れを示す算術的量子統計力学系（ボスト・コンヌ系）の分配関数解析、および算術的双曲曲面上の閉測地線長スペクトル（量子カオス）との対応。"
      },
      {
        "domain": "math_bridge",
        "detail": "Prototype for the Birch and Swinnerton-Dyer (BSD) Conjecture for elliptic curves, Bloch–Kato Tamagawa number conjectures, and Iwasawa theory.",
        "detail_ja": "ミレニアム懸賞問題である楕円曲線の「バーチ・スウィンナートン＝ダイアー（BSD）予想」の直接の原型であり、岩澤理論や玉河数予想（ブロック・加藤予想）の指針となった。"
      }
    ]
  },
  "thm_514": {
    "essence": "Establishes the pristine local-to-global principle for quadratic forms: a homogeneous quadratic equation has a nontrivial rational solution if and only if it has solutions over the real numbers and over every p-adic field Q_p.",
    "essence_ja": "有理数係数二次形式の斉次方程式が非自明な有理数解をもつための必要十分条件が、実数体およびすべての素数pに対するp進数体 Q_p 上で局所解をもつことであるという「局所大域原理」を確立する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Polynomial-time algorithms in computer algebra systems (PARI/GP, Magma, SageMath) to decide solubility and construct explicit rational points on conic sections and quadric surfaces (used in exact rational parameterization of CAD curves/surfaces).",
        "detail_ja": "数式処理システム（PARI/GP, SageMath）における二次曲線・二次曲面の有理点存在判定アルゴリズム、およびCAD曲線・曲面の誤差のない厳密な有理パラメータ化への応用。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Adelic physics and p-adic string amplitudes (Freund–Witten product formula where the real Veneziano amplitude times all p-adic amplitudes equals 1); classification of even unimodular Lorentzian lattices governing heterotic string Narain compactifications.",
        "detail_ja": "実数振幅と全p進振幅の積が1となるアデール弦散乱振幅（フロイント・ウィッテン公式）、およびヘテロティック超弦理論のナレイン格子コンパクト化を支配する不定値二次形式格子の分類。"
      },
      {
        "domain": "math_bridge",
        "detail": "Demonstrates the power of completions (R and Q_p via adeles), while setting the benchmark against which higher-degree failures (cubic curves, Selmer curve 3x^3 + 4y^3 + 5z^3 = 0, Tate–Shafarevich group Ш, and Brauer–Manin obstruction) are measured.",
        "detail_ja": "実数とp進数（アデール環）を対等に扱う現代数論の威力を示すと同時に、3次以上の楕円曲線等で局所大域原理が破れる障害（テイト・シャファレヴィッチ群 Ш やブラウアー・マニン障害）を測る原点となった。"
      }
    ]
  },
  "thm_527": {
    "essence": "Proves that the infinitely many rational solutions of an elliptic curve (or abelian variety) over a number field always form a finitely generated abelian group E(Q) ≅ E_tors ⊕ Z^r, generated by finitely many fundamental points.",
    "essence_ja": "楕円曲線（およびアーベル多様体）上の有理点全体がなすアーベル群は、たとえ無限個の有理数解が存在する場合でも必ず有限個の基底点から生成される（E(Q) ≅ ねじれ部分群 ⊕ Z^r）ことを保証する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Explains why lifting discrete logarithms from finite-field elliptic curves E(F_p) to global rational points on E(Q) (Xedni calculus / descent attacks) fails due to rapid height growth, confirming the structural security of Elliptic Curve Cryptography (ECC).",
        "detail_ja": "有限体上の楕円曲線 E(F_p) の離散対数問題を有理数体上の楕円曲線 E(Q) へ持ち上げて解く攻撃法が、点のネロン・テイト標準高さの急激な増大により困難であることを裏づけ、楕円曲線暗号の安全性を補強。"
      },
      {
        "domain": "phys_relativity",
        "detail": "F-theory string compactifications on elliptically fibered Calabi–Yau manifolds: the Mordell–Weil rank r of the elliptic fibration precisely equals the number of abelian U(1) gauge symmetries (such as hypercharge) in the resulting 4D particle physics theory.",
        "detail_ja": "楕円ファイバー構造をもつカラビ・ヤウ多様体上のF理論（超弦理論）コンパクト化において、モーデル・ヴェイユ群の階数（ランクr）が4次元素粒子標準模型に現れるU(1)ゲージ対称性（電荷など）の個数と厳密に一致する。"
      },
      {
        "domain": "cs_algo",
        "detail": "2-descent and height-pairing algorithms in computational number theory for solving classical Diophantine puzzles (such as the congruent number problem of right triangles with rational sides and integer area).",
        "detail_ja": "2-降下法と標準高さペアリングによるディオファントス方程式の計算アルゴリズム（有理数辺をもち面積が整数となる直角三角形を決定する「合同数問題」などの解決）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Defines the algebraic rank r at the heart of the Birch and Swinnerton-Dyer Millennium Conjecture, and laid the groundwork for Faltings' theorem (Mordell conjecture for genus ≥ 2 curves).",
        "detail_ja": "ミレニアム問題「バーチ・スウィンナートン＝ダイアー予想」の中心対象である楕円曲線の階数（ランクr）を定義し、種数2以上の曲線の有理点有限性（ファルティングスの定理）への道を開いた。"
      }
    ]
  },
  "thm_551": {
    "essence": "Establishes an exact one-to-one correspondence between positive (or bounded signed) linear functionals acting on continuous test functions and regular Borel Radon measures, uniting functional analysis with measure theory.",
    "essence_ja": "連続な試験関数に対する正値（または有界）線形汎関数と、空間上の正則ボレル測度（ラドン測度）とが1対1に対応することを示し、関数解析的な双対空間と測度・積分論を完全に一体化する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Fundamental theorem of asset pricing and Riesz state-price representation: linear arbitrage-free pricing rules on continuous contingent claims are represented uniquely by integration against a positive risk-neutral pricing measure; Choquet expected utility under ambiguity.",
        "detail_ja": "資産価格付けの基本定理：連続なペイオフ関数に対する線形かつ無裁定な価格付け汎関数が、必ず正のリスク中立状態価格測度による積分として一意表現されることの証明、および曖昧さの下での意思決定理論。"
      },
      {
        "domain": "cs_ai",
        "detail": "Wasserstein Optimal Transport and WGANs (Kantorovich–Rubinstein duality over space of Radon probability measures), mean-field neural network analysis (infinitely wide layers as Radon measures over parameter space), and sparse L1/TV super-resolution ('off-the-grid' Beurling LASSO).",
        "detail_ja": "最適輸送（Wasserstein距離・WGAN）の測度空間双対定式化、無限幅ニューラルネットワークの平均場解析（重み空間上のラドン測度最適化）、および連続空間スパース超解像（Off-the-grid LASSOで測度スパイクを復元）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Rigorous mathematical representation of ideal Dirac delta impulses δ(t - t_0) and impulse trains as Radon measures rather than ordinary functions, underpinning linear time-invariant system theory and generalized moments optimal control.",
        "detail_ja": "通常の関数ではないディラックのデルタインパルス δ(t - t_0) やくし型関数を厳密にラドン測度（連続関数上の線形汎関数）として正当化し、線形システム論や測度緩和最適制御を支える。"
      },
      {
        "domain": "phys_thermo",
        "detail": "DLR (Dobrushin–Lanford–Ruelle) infinite-volume Gibbs equilibrium states in statistical mechanics, where phase transitions appear as extreme points of a weak*-compact simplex of probability Radon measures (via Banach–Alaoglu).",
        "detail_ja": "無限体積統計力学におけるギブス平衡状態と相転移の数理：バナッハ・アラオグルの定理と組み合わせてラドン確率測度空間の弱*コンパクト性を保証し、純粋相を端点の測度として抽出。"
      },
      {
        "domain": "math_bridge",
        "detail": "Provides the modern construction of Lebesgue measure, Haar measure on locally compact groups, spectral measures of operators, and Schwartz distributions of order zero.",
        "detail_ja": "ルベーグ測度や局所コンパクト群上のハール測度の最も洗練された構成法を与えるとともに、作用素のスペクトル測度および0階のシュワルツ超関数の基礎をなす。"
      }
    ]
  },
  "thm_610": {
    "essence": "Resolves Lusin's 50-year conjecture by proving through deep time-frequency wave-packet analysis that the partial sums of the Fourier series of any square-integrable (L^2) function converge pointwise almost everywhere.",
    "essence_ja": "任意の二乗可積分関数（L^2関数、すなわち有限エネルギー信号）のフーリエ級数の部分和が、ルベーグ測度ゼロの例外集合を除いて「ほとんど至るところ」元の関数へ各点収束することを時間・周波数解析によって証明した定理。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Theoretical assurance that any finite-energy periodic signal can be reconstructed pointwise almost everywhere from its Fourier harmonics (contrasting with Kolmogorov's L^1 everywhere-divergent counterexample), and birthed modern time-frequency wave-packet tile decompositions.",
        "detail_ja": "有限エネルギー（L^2）をもつあらゆる周期信号がフーリエ高調波の和によってほとんどすべての時刻で元の波形に各点復元できることを保証し（L^1の発散反例との決定的境界）、同時に現代のウェーブレット・時間周波数タイル分解解析を生んだ。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Spectral theory of 1D Schrödinger operators with decaying L^2 potentials (Christ–Kiselev / Carleson techniques): proves persistence of absolutely continuous energy spectra and existence of WKB-like scattering wavefunctions without Anderson localization.",
        "detail_ja": "L^2減衰する不規則ポテンシャルをもつ1次元シュレーディンガー作用素のスペクトル解析へ応用され、アンダーソン局在が起きず絶対連続エネルギースペクトルと散乱波動関数が保たれることを証明。"
      },
      {
        "domain": "phys_classical",
        "detail": "Pointwise boundary convergence of finite-energy harmonic waves, vibrating strings, and steady-state heat distributions expanded in trigonometric eigenfunctions.",
        "detail_ja": "有限エネルギー初期条件をもつ弦の振動や定常熱伝導方程式の三角関数固有モード展開が、境界上でほとんど至るところ各点収束することの厳密保証。"
      },
      {
        "domain": "math_bridge",
        "detail": "Inaugurated modulation-invariant singular integral theory (Carleson operator, Lacey–Thiele bilinear Hilbert transform), bridging classical Fourier analysis, ergodic theory, and dispersive PDEs.",
        "detail_ja": "変調不変な特異積分作用素論（カールソン作用素、双線形ヒルベルト変換）という調和解析の新時代を切り拓き、エルゴード理論や非線形分散型PDEへと波及した。"
      }
    ]
  },
  "thm_616": {
    "essence": "Characterizes every continuous positive-definite function on R^d (or locally compact abelian group) as the exact Fourier transform of a finite nonnegative Borel measure, unifying covariance, positivity, and power spectra.",
    "essence_ja": "ユークリッド空間（または局所コンパクト可換群）上の連続な正定値関数が、非負有限ボレル測度のフーリエ変換と完全に1対1対応することを示し、共分散の正定値性とエネルギースペクトルの非負性を統合する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Foundation of shift-invariant kernels in Support Vector Machines (SVMs) and Gaussian Processes (RBF/Gaussian, Matérn, Laplacian kernels), and direct basis of Rahimi & Recht's Random Fourier Features (RFF) scaling kernel machines to millions of samples.",
        "detail_ja": "サポートベクターマシン（SVM）やガウス過程回帰の移動不変カーネル（ガウスRBF・マテルンカーネル）の理論的根拠であり、カーネル法を大規模データへ高速化する「ランダム・フーリエ特徴量（Random Fourier Features）」を直接導く。"
      },
      {
        "domain": "eng_signal",
        "detail": "Wiener–Khinchin theorem for wide-sense stationary stochastic processes: guarantees that the autocorrelation function R(τ) possesses a non-negative Power Spectral Density S(ω) ≥ 0 across all radar, telecom, and vibration spectral estimation.",
        "detail_ja": "広義定常確率過程に対するウィーナー・ヒンチンの定理の数学的本体であり、自己相関関数 R(τ) のフーリエ変換であるパワースペクトル密度 S(ω) が常に非負となることを全通信・音響・振動解析で保証。"
      },
      {
        "domain": "earth_astro",
        "detail": "Geostatistical Kriging spatial interpolation (Matheron's variogram and valid spatial covariance models) for mineral ore-grade estimation, meteorology assimilation, and oceanography.",
        "detail_ja": "地球統計学のクリギング空間補間法において、観測データから物理的に矛盾のない空間共分散モデルを構築するための必要十分条件として資源探査・気象データ同化で活躍。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Fluctuation-dissipation relations and dynamic structure factors S(q, ω) ≥ 0 measured in neutron and light scattering experiments on liquids, plasmas, and turbulent velocity correlations.",
        "detail_ja": "液体や磁性体の中性子・光散乱実験で観測される動的構造因子 S(q, ω) の非負性、揺動散逸定理の時間相関関数、および一様乱流のエネルギースペクトル解析の基礎。"
      },
      {
        "domain": "math_bridge",
        "detail": "Links characteristic functions of probability distributions (Lévy continuity theorem), unitary group representations (Stone's theorem via Bochner–SNAG), and infinite-dimensional Gaussian measures (Bochner–Minlos theorem for Euclidean QFT).",
        "detail_ja": "確率分布の特性関数論、ユニタリ表現論、さらに無限次元空間上のガウス測度を構成するボホナー・ミンロスの定理（構成的場の量子論の基礎）を直結する。"
      }
    ]
  },
  "thm_621": {
    "essence": "Quantifies the fundamental wave-duality and non-commutativity inequality ΔA · ΔB ≥ ½|⟨[A, B]⟩| (equivalently L^2 Fourier concentration bound), proving no state or wave can be simultaneously sharply localized in conjugate variables.",
    "essence_ja": "非可換な作用素対の交換関係 [A, B]（あるいはフーリエ変換対のL^2広がり評価）から Δx·Δp ≥ ħ/2 を導き、いかなる量子状態も波動も互いに共役な2変数（位置と運動量、時間と周波数）で同時に鋭く局在できないことを示す普遍原理。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Stability of matter (preventing electrons from collapsing into atomic nuclei via zero-point kinetic energy), zero-point harmonic oscillator energy ½ħω (preventing liquid helium from freezing at atmospheric pressure), quantum tunneling, and squeezed-light quantum metrology.",
        "detail_ja": "物質の安定性（電子が原子核へ墜落しないゼロ点運動エネルギー）、液体ヘリウムが絶対零度付近でも凍結しないゼロ点振動 ½ħω、量子トンネル効果、およびスクイーズド光による量子計測限界の制御。"
      },
      {
        "domain": "earth_astro",
        "detail": "Degeneracy pressure supporting white dwarf stars (electron Pauli + Heisenberg momentum confinement) and neutron stars; quantum vacuum inflation fluctuations seeding cosmic large-scale galaxy structure; Hawking radiation near black hole horizons; LIGO gravitational-wave standard quantum limit (SQL) overcome via frequency-dependent squeezing.",
        "detail_ja": "白色矮星や中性子星を重力崩壊から支える縮退圧、宇宙初期インフレーションの量子揺らぎによる銀河大規模構造の種形成、およびLIGO/KAGRA重力波望遠鏡の標準量子限界（スクイーズド光技術の導入）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Gabor time-frequency resolution limit (Δt · Δf ≥ 1/(4π)) in Short-Time Fourier Transform (STFT) spectrograms, wavelet multi-resolution design (trading fine time resolution at high frequencies against fine frequency resolution at low frequencies), and radar range-Doppler ambiguity functions.",
        "detail_ja": "短時間フーリエ変換（STFT）スペクトログラムの時間・周波数分解能限界（ガボール限界 Δt·Δf ≥ 1/4π）、ウェーブレット多重解像度設計、およびレーダーの距離・ドップラー速度同時測定の曖昧性限界。"
      },
      {
        "domain": "phys_em",
        "detail": "Abbe diffraction limit in optical microscopy and EUV semiconductor photolithography (transverse beam waist Δx vs angular wavevector spread Δk_x); transform-limited femtosecond/attosecond laser pulse duration vs spectral bandwidth (Δt · Δν ≥ const).",
        "detail_ja": "光学顕微鏡や最先端EUV半導体露光装置における回折限界（ビーム絞り込み Δx と波数広がり Δk_x のトレードオフ）、およびフェムト秒・アト秒超短パルスレーザーのパルス幅とスペクトル帯域幅の積の限界。"
      },
      {
        "domain": "chem_mat",
        "detail": "Natural lifetime line-broadening (ΔE · Δt ≳ ħ/2) in atomic, NMR, Mössbauer, and ultrafast pump-probe femtosecond spectroscopy, linking excited-state decay lifetimes directly to spectral peak widths.",
        "detail_ja": "NMR（核磁気共鳴）、メスバウアー分光、フェムト秒超高速分光における励起状態の寿命 Δt とスペクトル線幅（自然幅）ΔE の反比例関係。"
      },
      {
        "domain": "art_music",
        "detail": "Psychoacoustics and digital audio processing (MP3/AAC MDCT window switching): short percussive transients (castanets, drums) have precise timing but broad pitch smear, whereas sustained low bass notes require long time windows to resolve pitch intervals.",
        "detail_ja": "音響心理学と音声圧縮（MP3/AACの可変長MDCT窓制御）：打楽器の鋭いアタック音は時刻が明確な代わりにピッチが広がり、低音楽器の正確な音程識別には長い時間窓が必要となる物理的理由。"
      },
      {
        "domain": "math_bridge",
        "detail": "Achieves equality precisely for Gaussian wavepackets (Gabor atoms/coherent states), inspiring symplectic capacity / Gromov non-squeezing, Hardy's uncertainty theorem, and Donoho–Stark compressed-sensing sparsity principles.",
        "detail_ja": "等号成立条件がガウス波束（コヒーレント状態）であることを示し、シンプレクティック幾何の非圧縮定理や、時間と周波数で同時スパースになれないことから圧縮センシングの復元理論（Donoho–Stark）を導いた。"
      }
    ]
  },
  "thm_653": {
    "essence": "Proves that every abstract C*-algebra defined solely by algebraic and norm axioms (‖a*a‖ = ‖a‖^2) can be concretely realized via the GNS construction as a norm-closed *-subalgebra of bounded linear operators on a Hilbert space.",
    "essence_ja": "代数的演算とノルム公理（‖a*a‖ = ‖a‖^2）だけで抽象的に定義されたいかなるC*環も、GNS構成法によってあるヒルベルト空間上の有界線形作用素の具体的な代数として等距離に実現できることを証明する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Unifies Heisenberg's matrix mechanics, Schrödinger's wave mechanics, and algebraic quantum mechanics: starting only from an abstract algebra of experimental observables and an expectation-value state ω, the GNS construction automatically builds the physical Hilbert space and state vector.",
        "detail_ja": "抽象的な観測物理量の代数と期待値汎関数（状態ω）だけから物理的なヒルベルト空間と状態ベクトルを自動構築するGNS構成法を与え、ハイゼンベルク行列力学・シュレーディンガー波動力学・代数的量子論を統合。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Quantum statistical mechanics in the thermodynamic limit (KMS equilibrium states, Tomita–Takesaki modular theory): enables distinct temperatures and symmetry-broken phases to live in unitarily inequivalent Hilbert-space representations of the same C*-algebra.",
        "detail_ja": "熱力学的極限（無限自由度）の量子統計力学において、同じ物理量C*環から異なる温度のKMS平衡状態や自発的対称性の破れた相を互いに非同値なヒルベルト空間表現として厳密に構成（冨田・竹崎理論の基礎）。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Haag–Kastler Algebraic Quantum Field Theory (AQFT) on curved spacetimes (such as Hawking radiation and the Unruh effect where no unique global vacuum Hilbert space exists prior to choosing a state) and Connes' Noncommutative Standard Model.",
        "detail_ja": "大域的な一意真空が存在しない曲がった時空上の場の量子論（ホーキング放射やウンルー効果の厳密定式化）における代数的場の量子論（AQFT）、およびコンヌの非可換幾何学による素粒子標準模型の構築。"
      },
      {
        "domain": "math_bridge",
        "detail": "Foundational theorem of operator algebras, launching noncommutative geometry, operator K-theory, and quantum probability / free probability (Voiculescu).",
        "detail_ja": "作用素環論の礎石として、非可換幾何学、作用素K理論、およびランダム行列と深く関わる自由確率論（ボイクレスク）を展開させた。"
      }
    ]
  },
  "thm_655": {
    "essence": "Extends orthogonal diagonalization to infinite-dimensional Hilbert spaces for all operators commuting with their adjoint (TT* = T*T, covering self-adjoint and unitary operators) via projection-valued spectral measures.",
    "essence_ja": "随伴作用素と可換な正規作用素（自己共役作用素およびユニタリ作用素を包含）に対する直交対角化を無限次元ヒルベルト空間へ拡張し、離散固有値と連続スペクトルを統一する射影値スペクトル測度分解を与える。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Mathematical foundation of quantum mechanics (von Neumann axioms): self-adjoint observables (Hamiltonian, momentum) simultaneously encompass discrete bound-state eigenvalues (atomic orbitals) and continuous scattering spectra (ionized electrons), while unitary time evolution U(t) = exp(-itH/ħ) is defined rigorously via functional calculus.",
        "detail_ja": "量子力学（フォン・ノイマン公理系）の数学的基盤：水素原子の束縛軌道（離散固有値）と電離散乱状態（連続スペクトル）を単一のスペクトル測度で統一記述し、ボルンの確率解釈およびユニタリ時間発展 U(t) = exp(-itH/ħ) を関数計算で厳密定義する。"
      },
      {
        "domain": "phys_classical",
        "detail": "Sturm–Liouville and Laplacian eigenfunction expansions for continuous vibrating membranes, acoustic cavities, and seismic normal modes of the Earth; unitary Koopman operator spectral analysis decomposing nonlinear dynamical systems into coherent oscillation frequencies.",
        "detail_ja": "連続膜の振動・音響共鳴室・地球自由振動のラプラシアン固有関数展開、および非線形力学系を無限次元線形ユニタリ作用素として周波数分解する「クープマン作用素（Koopman operator）」スペクトル解析。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Dynamic Mode Decomposition (DMD) and Koopman spectral analysis extracting coherent vortex-shedding frequencies and growth/decay modes from high-dimensional fluid-flow and plasma turbulence datasets.",
        "detail_ja": "高次元流体シミュレーションや実験流速場からカルマン渦放出などのコヒーレント構造・振動周波数を抽出する動的モード分解（DMD）・クープマン解析の理論基盤。"
      },
      {
        "domain": "eng_signal",
        "detail": "Spectral decomposition of unitary shift operators (time-delay and LTI systems), normal Toeplitz/circulant convolution operators diagonalized by DFT, and fractional Fourier / fractional Laplacian filter operators.",
        "detail_ja": "時間シフトユニタリ作用素や巡回畳み込み作用素の周波数スペクトル分解、および分数階ラプラシアン・分数次フーリエ変換フィルタの作用素関数計算。"
      },
      {
        "domain": "cs_ai",
        "detail": "Mercer/Hilbert–Schmidt integral operator theory in Reproducing Kernel Hilbert Spaces (RKHS), functional PCA on infinite-dimensional curve data, and graph neural network spectral filters g(L) defined via functional calculus.",
        "detail_ja": "再生核ヒルベルト空間（RKHS）における積分作用素のスペクトル解析、関数データ解析（Functional PCA）、および作用素関数計算 g(L) に基づくスペクトル型グラフニューラルネットワーク（ChebNet等）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Unifies finite-dimensional Hermitian/unitary matrix diagonalization, the Fourier and Mellin transforms, Stone's theorem on one-parameter unitary groups, and elliptic PDE resolvent theory.",
        "detail_ja": "エルミート行列・ユニタリ行列の同時対角化、フーリエ変換、1パラメータユニタリ群に関するストーンの定理、楕円型偏微分作用素のレゾルベント解析を一挙に統合する関数解析の基本定理。"
      }
    ]
  },
  "thm_688": {
    "essence": "Converts the global variational principle of stationary action or minimal energy (δ∫ L(x, q, q') dx = 0) into local differential equations of motion in arbitrary generalized coordinates, seamlessly encoding symmetries as conservation laws.",
    "essence_ja": "作用やエネルギーの汎関数が極値（停留値）をとるという大域的な変分原理（δ∫ L dx = 0）を、任意の一般化座標系で成り立つ局所的な微分方程式へと変換し、対称性から保存則（ネーターの定理）を自然に導き出す。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Analytical mechanics of constrained multi-body systems (double pendulums, gyroscopes, robotic linkages, Lagrange points in celestial mechanics) without computing constraint reaction forces; brachistochrone curve of fastest descent.",
        "detail_ja": "拘束抗力を陽に計算せず任意の一般化座標で運動方程式を立てられる解析力学（二重振り子、ジャイロスコープ、多リンク機構、天体力学のラグランジュ点、最速降下線問題）。"
      },
      {
        "domain": "phys_em",
        "detail": "Fermat's principle of least optical time yielding ray-tracing eikonal equations in gradient-index (GRIN) fiber optics and atmospheric mirages; covariant derivation of Maxwell's equations from the electromagnetic field Lagrangian density -¼ F_μν F^μν - J^μ A_μ.",
        "detail_ja": "フェルマーの最短時間原理からの屈折率分布型（GRIN）光ファイバや蜃気楼の光線追跡方程式の導出、および電磁場ラグランジアン密度 -¼ F_μν F^μν からのマクスウェル方程式の共変導出。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Geodesic equations of free-falling particles and light bending in curved spacetime; Einstein's gravitational field equations derived from the Einstein–Hilbert action ∫ R √(-g) d^4x; the entire Standard Model of particle physics (Yang–Mills, Dirac, Higgs) and Nambu–Goto/Polyakov string actions.",
        "detail_ja": "曲がった時空の測地線方程式、アインシュタイン・ヒルベルト作用の変分から導かれる重力場方程式、素粒子標準模型（ゲージ場・ディラック場・ヒッグス場）の全運動方程式、および弦理論の南部・後藤/ポリヤコフ作用。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Variational derivation of Euler's inviscid fluid equations, magnetohydrodynamics (MHD), nonlinear elasticity plate/beam buckling equations (Euler–Bernoulli and Kirchhoff plates), and Cahn–Hilliard / Allen–Cahn phase-field interface dynamics.",
        "detail_ja": "理想流体のオイラー方程式や磁気流体力学（MHD）、梁・薄板の弾性変形方程式、および合金や気液界面を記述するフェーズフィールド法（アレン・カーン方程式）の変分導出。"
      },
      {
        "domain": "eng_signal",
        "detail": "Total Variation (Rudin–Osher–Fatemi) edge-preserving image denoising, active contour 'snakes' segmentation, Horn–Schunck optical flow estimation, and trajectory optimization / Pontryagin optimal control for spacecraft and autonomous vehicles.",
        "detail_ja": "Total Variation（ROFモデル）エッジ保存画像ノイズ除去、動的輪郭モデル（Snakes）、オプティカルフロー動き推定、および宇宙機・自動運転車の最適軌道生成（最適制御）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Ramsey–Cass–Koopmans optimal macroeconomic growth models (intertemporal consumption vs capital accumulation Euler equation) and continuous-time optimal execution of large stock trades minimizing market-impact cost (Almgren–Chriss).",
        "detail_ja": "ラムゼー最適経済成長モデルにおける異時点間消費・資本蓄積のオイラー方程式、および市場インパクトコストを最小化する大口株式注文の最適執行スケジュール（Almgren–Chrissモデル）。"
      },
      {
        "domain": "art_music",
        "detail": "Minimal-surface soap-film architecture (Frei Otto's Munich Olympic Stadium tensile roofs) and catenary arches (Gaudí's Sagrada Família hanging-chain vaults and Gateway Arch) governed by area- and potential-energy-minimizing Euler–Lagrange equations.",
        "detail_ja": "石鹸膜の極小曲面を応用したフライ・オットーの張力膜構造建築（ミュンヘン五輪スタジアム）や、ガウディのサグラダ・ファミリアの逆さ吊り鎖（懸垂線カテナリーアーチ）の構造形態設計。"
      },
      {
        "domain": "math_bridge",
        "detail": "Core engine of the calculus of variations, Riemannian geodesic geometry, harmonic maps, and symplectic Hamiltonian mechanics (via Legendre transform) as well as Finite Element weak formulations.",
        "detail_ja": "変分法の中核としてリーマン幾何の測地線・極小部分多様体・調和写像を支配し、ルジャンドル変換によるハミルトン・シンプレクティック力学および有限要素法（FEM）の弱形式の基礎を与える。"
      }
    ]
  },
  "thm_702": {
    "essence": "Proves via energy dissipation inequalities and weak compactness that the 3D incompressible viscous Navier–Stokes equations admit global-in-time weak turbulent solutions for arbitrary finite-energy initial velocity fields.",
    "essence_ja": "エネルギー散逸不等式と弱コンパクト性議論を導入することで、3次元非圧縮粘性流体のナビエ・ストークス方程式が任意の有限エネルギー初期流速場に対して時間大域的な「弱解（乱流解）」をもつことを証明する。",
    "items": [
      {
        "domain": "phys_fluid",
        "detail": "Mathematical foundation of 3D hydrodynamic turbulence: Leray's energy inequality encodes viscous dissipation and permits potential localized vortex-stretching singularities dissipating kinetic energy even in the vanishing-viscosity limit (Onsager/Duchon–Robert anomalous dissipation).",
        "detail_ja": "3次元流体乱流の数学的基盤：ルレイのエネルギー不等式が粘性散逸とエネルギーカスケードを定式化し、粘性ゼロ極限での異常エネルギー散逸（オンサーガー予想・局所渦特異点）の解析枠組みを与えた。"
      },
      {
        "domain": "cs_algo",
        "detail": "Theoretical convergence foundation and inspiration for Computational Fluid Dynamics (CFD): Galerkin spectral projections, finite-element weak formulations, and Leray-alpha subgrid-scale regularization models underlying Large Eddy Simulation (LES) in aerospace and automotive aerodynamics.",
        "detail_ja": "数値流体力学（CFD）の理論的支柱：ガラーキン射影法や有限要素弱形式の基礎であるとともに、ルレイの平滑化正則化は航空機・自動車空力設計のラージ・エディ・シミュレーション（LES乱流モデル）の直接の原型となった。"
      },
      {
        "domain": "earth_astro",
        "detail": "Global existence theory adapted to geophysical rotating stratified Navier–Stokes / primitive ocean-atmosphere equations and viscous magnetohydrodynamics (MHD) modeling Earth's liquid-iron geodynamo and solar convection.",
        "detail_ja": "大気・海洋大循環を記述するプリミティブ方程式や、地球外核ダイナモ・太陽対流層を記述する粘性磁気流体力学（MHD）方程式の大域弱解存在理論への直接応用。"
      },
      {
        "domain": "bio_med",
        "detail": "Fluid-structure weak-solution modeling of pulsatile blood flow (hemodynamics) through compliant arteries, heart valves, and aneurysms where complex 3D vortex recirculation occurs.",
        "detail_ja": "心臓弁や動脈瘤内の拍動血流（複雑な3次元渦・剥離を伴う血管流体・構造連成シミュレーション）における弱形式数値解析の数学的裏づけ。"
      },
      {
        "domain": "math_bridge",
        "detail": "Pioneered Sobolev spaces and weak derivatives before distributions were formalized, and frames the Clay Millennium Prize Problem asking whether Leray weak solutions in 3D remain smooth and unique for all time.",
        "detail_ja": "超関数論に先駆けてソボレフ空間・弱微分の概念を創始し、「3次元ルレイ弱解は常に滑らかで一意か、それとも有限時間で爆発するか」というクレイ数学研究所ミレニアム懸賞問題を定式化した。"
      }
    ]
  },
  "thm_705": {
    "essence": "Proves that for an ergodic measure-preserving dynamical system, the infinite long-time average along almost every single trajectory equals the instantaneous spatial (ensemble) average over the entire state space.",
    "essence_ja": "エルゴード的な保測力学系において、ほとんどすべての単一軌道に沿った長時間平均が、状態空間全体にわたる空間平均（アンサンブル平均）と厳密に一致することを証明する。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Mathematical justification of Boltzmann and Gibbs' ergodic hypothesis in statistical mechanics: explains why experimental measurements taken over time on a single macroscopic sample match theoretical microcanonical/canonical ensemble averages.",
        "detail_ja": "ボルツマンとギブスの統計力学における「エルゴード仮説」の数学的定式化：単一の巨視的試料に対する時間平均測定値が、理論的なミクロカノニカル・カノニカル集団平均と一致する根拠を与える。"
      },
      {
        "domain": "cs_ai",
        "detail": "Convergence guarantee of Markov Chain Monte Carlo (MCMC—Metropolis–Hastings, Gibbs sampling, Hamiltonian Monte Carlo) in Bayesian machine learning, where correlated sequential chain samples converge almost surely to target posterior expectations without independent draws.",
        "detail_ja": "ベイズ機械学習のマルコフ連鎖モンテカルロ法（MCMC：メトロポリス法やHMC）において、互いに相関をもつ単一連鎖の時間平均サンプルが目標事後分布の期待値へ概収束することを保証。"
      },
      {
        "domain": "chem_mat",
        "detail": "Foundation of Molecular Dynamics (MD) simulations of proteins, liquids, and materials: allows computing macroscopic pressure, free energy, and diffusion coefficients by tracking one long trajectory of thousands of atoms.",
        "detail_ja": "タンパク質・液体・材料の分子動力学（MD）シミュレーションにおいて、1本の長い原子運動軌道の時間平均から圧力・拡散係数・熱容量などの巨視的物性値を算出できる根拠。"
      },
      {
        "domain": "eng_signal",
        "detail": "Single-realization autocorrelation and power-spectrum estimation in stationary signal processing (radar, speech, telecommunications) and Shannon–McMillan–Breiman asymptotic equipartition property (AEP) for lossless data compression (LZ77/gzip) of ergodic sources.",
        "detail_ja": "1本の受信信号波形からの時間平均による自己相関・スペクトル推定の正当化、およびエルゴード情報源に対するシャノン・マクミラン・ブレイマンの定理（gzip/LZ圧縮の理論限界達成）の基盤。"
      },
      {
        "domain": "econ_fin",
        "detail": "Long-run time-average logarithmic growth rate optimization (Kelly criterion and Peters' ergodicity economics distinguishing ensemble expected wealth from single-investor compound trajectory growth) and stationary econometric time-series inference.",
        "detail_ja": "単一投資家の複利資産成長率を最大化するケリー基準（集団期待値と単一軌道の時間平均成長率の乖離を扱うエルゴード経済学）および定常時系列計量経済学の推定一致性の保証。"
      },
      {
        "domain": "math_bridge",
        "detail": "Strictly generalizes Kolmogorov's Strong Law of Large Numbers from independent random variables to deterministic and dependent dynamical trajectories, and yields Borel's normal number theorem and Lyapunov exponent existence (Oseledets).",
        "detail_ja": "独立確率変数の大数の強法則を決定論的・従属的な力学系軌道へと大幅に一般化し、ボレルの正規数定理やカオスのリアプノフ指数の存在（オセレデッツの定理）を導く。"
      }
    ]
  },
  "thm_731": {
    "essence": "Transforms a purely combinatorial statement—that any subset of integers with positive upper density contains arbitrarily long arithmetic progressions—into a multiple recurrence theorem on measure-preserving dynamical systems.",
    "essence_ja": "正の上密度をもつ任意の自然数部分集合が任意の長さの等差数列を含むという純粋な組合せ論の命題を、保測力学系における「多重再帰定理」へと翻訳して証明し、構造とランダム性の二分法を明らかにした。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Inspired the structure-versus-pseudorandomness paradigm in theoretical computer science: property testing of graphs/functions, additive combinatorics in matrix multiplication bounds, and explicit construction of randomness extractors and Ramsey graphs.",
        "detail_ja": "理論計算機科学における「構造と擬似ランダム性の二分法」パラダイムを生み出し、グラフの性質テスト、通信複雑性、乱数抽出器（Extractor）の構成アルゴリズムへ広く応用。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Gowers uniformity norms—born directly out of Furstenberg's ergodic hierarchy and nilmanifold factors—govern correlation bounds against low-degree polynomials in coding theory (Reed–Muller local testing) and cryptographic stream-cipher pseudorandomness tests.",
        "detail_ja": "エルゴード的階層構造から生まれたガワーズ一様性ノルムを通じて、リード・マラー誤り訂正符号の局所テストやストリーム暗号の低次多項式相関に対する擬似乱数性評価を支える。"
      },
      {
        "domain": "math_bridge",
        "detail": "Inaugurated ergodic Ramsey theory and higher-order Fourier analysis on nilmanifolds (Host–Kra/Ziegler), providing the essential engine behind the Green–Tao theorem proving the prime numbers contain arbitrarily long arithmetic progressions.",
        "detail_ja": "エルゴード的ラムゼー理論とべき零多様体上の高次フーリエ解析を創始し、「素数の中に任意の長さの等差数列が存在する」というグリーン・タオの定理の証明に不可欠な中核エンジンを提供した。"
      }
    ]
  },
  "thm_739": {
    "essence": "Demonstrates via superlinearly convergent Newton-type canonical transformations that an individual non-degenerate Diophantine quasi-periodic torus persists undeformed in frequency under small Hamiltonian perturbations.",
    "essence_ja": "非退化な可積分ハミルトン系においてディオファントス非共鳴条件を満たす個々の準周期不変トーラスが、超一次収束するニュートン法的正準変換の反復によって微小摂動下でも同一振動数を保ったまま存続することを示す。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Constructive computation of quasi-periodic planetary, lunar, and artificial-satellite Halo/Lissajous orbits around Lagrange points (JWST and lunar gateway station-keeping) avoiding small-divisor divergence of classical Poincaré–Lindstedt series.",
        "detail_ja": "古典摂動級数の「小分母問題」による発散を克服し、惑星軌道やジェイムズ・ウェッブ宇宙望遠鏡（JWST）などが周回するラグランジュ点近傍の準周期リサジュー・ハロー軌道を構成的に計算。"
      },
      {
        "domain": "phys_classical",
        "detail": "Nonlinear lattice oscillations, quasi-periodic breathers in anharmonic mechanical chains, and rapid symplectic normal-form algorithms locating invariant phase-space tori in accelerator beam dynamics.",
        "detail_ja": "非調和機械格子における準周期振動モードの構成、および粒子加速器ビーム力学におけるシンプレクティック標準形アルゴリズムによる安定軌道領域の特定。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Existence of intact noble-ratio rotational-transform magnetic surfaces (such as golden-mean ι) acting as robust transport barriers against chaotic field-line wandering in stellarator and tokamak fusion reactors.",
        "detail_ja": "核融合炉（トカマク・ステラレータ）において、黄金比などの強い無理数回転変換角をもつ磁気面がカオス的磁力線拡散を食い止める強固な輸送障壁として生き残る原理。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Breakdown of global ergodicity in generic Hamiltonian systems: positive-measure families of Kolmogorov tori partition phase space (completely trapping trajectories in 2 degrees of freedom, and slowing Arnold diffusion in ≥ 3 degrees of freedom).",
        "detail_ja": "一般のハミルトン系が完全なエルゴード系にはならないことの証明（正の測度をもつ不変トーラス群が位相空間を占め、2自由度系では軌道を完全閉じ込めし3自由度以上でもアーノルド拡散を極端に遅らせる）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Pioneered the Nash–Moser hard implicit function theorem technique for overcoming 'loss of derivatives' from small divisors, transforming nonlinear PDEs (water waves, NLS breathers), circle diffeomorphisms (Herman), and symplectic geometry.",
        "detail_ja": "小分母問題に伴う「微分の損失」をニュートン法の二次収束でねじ伏せる手法を創始し、ナッシュ・モーザーの陰関数定理や非線形偏微分方程式（水面波・NLS方程式）の準周期解理論を切り拓いた。"
      }
    ]
  },
  "thm_762": {
    "essence": "Proves that integrating a local curvature differential form (the Pfaffian of the Riemann curvature tensor) over a closed even-dimensional manifold always yields a quantized global integer—its topological Euler characteristic χ(M).",
    "essence_ja": "偶数次元閉多様体上でリーマン曲率テンソルから作られる局所的な微分形式（パフィアン）を全空間積分すると、計量の連続変形に一切よらず大域的な位相整数であるオイラー標数 χ(M) に厳密に一致することを示す。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Topological quantization of the Integer Quantum Hall Effect (TKNN/Chern number σ_xy = (e^2/h) C_1): integrating local Berry curvature across the 2D Brillouin-zone torus yields an exact integer invariant immune to impurities and disorder, achieving metrological resistance standards.",
        "detail_ja": "整数量子ホール効果におけるホール伝導度の厳密量子化（TKNN不変量・チャーン数）：ブリルアンゾーン上の局所ベリー曲率の積分が大域整数不変量となるため試料の不純物に全く影響されず、電気抵抗の国際標準に採用。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Topological Gauss–Bonnet gravity terms in 4D Einstein–Hilbert actions (governing black-hole horizon topology and Euclidean gravitational instanton entropy) and Lovelock higher-curvature gravity in string-inspired extra dimensions.",
        "detail_ja": "4次元重力作用におけるガウス・ボネ位相項（ブラックホール事象の地平面のトポロジー制約や重力インスタントンエントロピーに寄与）および高次元時空のラブロック重力理論の基礎。"
      },
      {
        "domain": "eng_signal",
        "detail": "Discrete Gauss–Bonnet angle-deficit curvature on 3D triangle meshes in computer graphics and geometry processing (conformal parameterization, quad remeshing singularity placement, and LiDAR topological genus counting).",
        "detail_ja": "3DCG・形状処理における三角形メッシュ上の離散ガウス・ボネ定理（頂点角度欠損の総和＝2πχ）を利用した共形メッシュ展開、四角形リメッシュの特異点最適配置、点群の種数判定。"
      },
      {
        "domain": "bio_med",
        "detail": "Elastic bending energy of lipid bilayer cell membranes (Helfrich Hamiltonian ∫(2κH^2 + κ̄K) dA): Gauss–Bonnet shows the Gaussian saddle-splay energy ∫ K dA = 2πχ remains constant unless membrane fusion or fission (vesicle budding, endocytosis) changes topology.",
        "detail_ja": "生体脂質二重膜（細胞膜）のヘルフリッヒ曲げ弾性エネルギーにおいて、ガウス曲率項の積分が 2πχ で一定となるため、エンドサイトーシスや膜融合・分裂などトポロジー変化時のみエネルギー寄与が現れる生命物理法則。"
      },
      {
        "domain": "math_bridge",
        "detail": "Chern's intrinsic bundle proof launched modern characteristic classes (Chern, Pontryagin, Euler classes) and served as the prototype for the Atiyah–Singer Index Theorem and supersymmetric localization.",
        "detail_ja": "チャーンによる内在的ファイバー束証明は特性類（チャーン類・オイラー類）の現代的理論を確立し、アティヤ・シンガーの指数定理および超対称局所化の直接の原型となった。"
      }
    ]
  },
  "thm_780": {
    "essence": "Introduces statistical-mechanics-inspired F- and W-entropy functionals coupled to Ricci flow that evolve monotonically in time, ruling out breathers and finite-time local collapsing singularities in 3-manifold geometry.",
    "essence_ja": "リッチフローと共役熱方程式に統計力学的なF汎関数・Wエントロピーを導入し、それらが時間発展に沿って単調増加することを証明して呼吸解や局所崩壊特異点を排除し、ポアンカレ予想解決の決定打となった。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Renormalization-group (RG) beta-function flow of 2D nonlinear sigma models in string theory: Perelman's F-functional realizes Zamolodchikov's c-theorem / dilaton effective action monotonicity for target-space metric RG flow toward Einstein fixed points.",
        "detail_ja": "超弦理論の2次元非線形シグマ模型におけるくりこみ群（RG）ベータ関数フローとしてのリッチフロー解釈：ペレルマンのエントロピーがディラトン有効作用（RG単調性・c定理の標的空間版）を厳密に実現。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Deep synthesis of differential geometry with non-equilibrium thermodynamics and optimal transport (Otto–Villani–Lott–Sturm Wasserstein gradient flow of Boltzmann–Shannon relative entropy on curved Riemannian spaces).",
        "detail_ja": "微分幾何学と非平衡統計力学・最適輸送理論の融合（曲がったリーマン多様体上のワッサースタイン確率測度空間におけるエントロピー勾配流・Lott-Sturm-Villani曲率次元条件への展開）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Discrete surface and graph Ricci flow algorithms (Ollivier–Ricci and Forman–Ricci curvature flow) for community detection in complex networks, alleviating over-squashing bottlenecks in Graph Neural Networks, and conformal brain-surface registration.",
        "detail_ja": "グラフおよび曲面上の離散リッチフローによる複雑ネットワークのコミュニティ検出、グラフニューラルネットワーク（GNN）の情報ボトルネック（Over-squashing）解消、および大脳皮質メッシュの位置合わせへの応用。"
      },
      {
        "domain": "math_bridge",
        "detail": "Solved the centennial Poincaré Conjecture and Thurston's Geometrization Conjecture by taming 3D Ricci-flow neckpinch surgeries via κ-noncollapsing and canonical neighborhood classification.",
        "detail_ja": "κ-非崩壊定理と標準近傍定理を導いてリッチフロー手術を完成させ、長年の未解決問題であった「ポアンカレ予想」および「サーストンの幾何化予想」を解決に導いた幾何解析の中核定理。"
      }
    ]
  },
  "thm_783": {
    "essence": "Proves that every Haken (and atoroidal irreducible infinite-fundamental-group) closed 3-manifold admits a unique canonical hyperbolic geometry of constant negative curvature K = -1, turning 3D topology into hyperbolic geometry.",
    "essence_ja": "ハーケン多様体（およびトーラスを含まない既約な3次元閉多様体）が定負曲率（K = -1）の双曲幾何構造をもつことを証明し、3次元トポロジーの柔らかい変形問題を剛直な双曲幾何学へと変換した。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Cosmic topology models of a finite-volume negatively curved universe (such as the Weeks manifold or Picard horn), constraining cosmic microwave background (CMB) matched-circle signatures in observational cosmology.",
        "detail_ja": "有限体積の負曲率3次元宇宙モデル（ウィークス多様体など）による宇宙の大域トポロジー候補を提供し、宇宙マイクロ波背景放射（CMB）の円環相関パターン探索（観測的宇宙論）に応用。"
      },
      {
        "domain": "phys_relativity",
        "detail": "3D Chern–Simons SL(2, C) quantum gravity, hyperbolic black-hole/wormhole spatial slices in AdS_3/CFT_2 holography, and the Volume Conjecture linking quantum Jones polynomials of knots to hyperbolic volumes of knot complements.",
        "detail_ja": "3次元SL(2, C)チャーン・サイモンズ量子重力理論、AdS/CFTホログラフィーの双曲空間断面、および結び目の量子ジョーンズ多項式の漸近挙動と結び目補空間の双曲体積を結ぶ「体積予想」。"
      },
      {
        "domain": "cs_ai",
        "detail": "Hyperbolic representation learning (Poincaré ball and Lorentz hyperboloid embeddings by Nickel & Kiela) and hyperbolic graph neural networks that embed tree-like hierarchies, taxonomies, and scale-free networks with exponentially lower distortion than Euclidean space.",
        "detail_ja": "木構造や階層的知識グラフ、スケールフリーネットワークをユークリッド空間より圧倒的に低歪み・低次元で埋め込む「双曲深層学習（Poincaré Embeddings・双曲GNN）」の幾何学的基盤。"
      },
      {
        "domain": "math_bridge",
        "detail": "Transformed knot theory and 3-manifold topology (SnapPy software computes exact hyperbolic volumes to distinguish knots with millions of crossings) and inspired Thurston's full 8-geometry Geometrization Conjecture proved by Perelman.",
        "detail_ja": "結び目理論と3次元多様体論を一変させ（SnapPyによる双曲体積計算で複雑な結び目を瞬時に判別可能にし）、ペレルマンが完結させた8種のモデル幾何による「幾何化予想」を生んだ。"
      }
    ]
  },
  "thm_788": {
    "essence": "Detects fixed points of any continuous map f: X → X on a compact space from purely global algebraic data: if the alternating trace sum of induced homology linear maps L(f) ≠ 0, then f must leave at least one point fixed.",
    "essence_ja": "コンパクト空間から自身への連続写像が誘導するホモロジー群上の線形写像の交代トレース和（レフシェッツ数 L(f)）が非零であれば、写像の詳細によらず必ず少なくとも1つの不動点が存在することを示す。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Existence and index-sum counting of Arrow–Debreu general economic market equilibria and Nash equilibria in multi-player non-cooperative games (generalizing Brouwer's fixed-point theorem from convex balls to spaces with topological holes).",
        "detail_ja": "アロー・ドブリューの一般均衡理論における市場均衡価格の存在と個数（指数和）評価、およびナッシュ均衡の存在証明（ブラウワーの不動点定理を穴のある一般の空間へと拡張）。"
      },
      {
        "domain": "phys_classical",
        "detail": "Guaranteed existence and periodic-orbit counting of Poincaré return maps in nonlinear dynamical systems, celestial mechanics, and chaotic fluid mixing (Nielsen–Thurston surface homeomorphism mixing lower bounds).",
        "detail_ja": "非線形力学系や天体力学のポアンカレ断面写像における周期軌道の存在保証と数え上げ（ゼータ関数）、および2次元流体撹拌トポロジーの混合効率下界評価。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Supersymmetric Witten index Tr((-1)^F e^{-βH}) and Atiyah–Bott fixed-point localization formulas computing instanton partition functions (Nekrasov partition functions) in 4D gauge theories and string worldsheet orbifolds.",
        "detail_ja": "超対称量子力学のウィッテン指数およびアティヤ・ボット不動点局所化公式へと発展し、4次元超対称ゲージ理論のネクラソフ分配関数（インスタントン数え上げ）やオービフォールド弦理論の厳密計算を実現。"
      },
      {
        "domain": "math_bridge",
        "detail": "Directly generalizes Brouwer's fixed-point theorem and Poincaré–Hopf vector-field index theorem, while inspiring Grothendieck's étale cohomology and Deligne's proof of the Weil Conjectures counting solutions of polynomials over finite fields via Frobenius fixed points.",
        "detail_ja": "ブラウワーの不動点定理やポアンカレ・ホップの定理を統合するとともに、有限体上の代数多様体の有理点数をフロベニウス写像の不動点として数えるエタール・コホモロジーと「ヴェイユ予想」解決の原動力となった。"
      }
    ]
  },
  "thm_808": {
    "essence": "Establishes a 2-fold (complex) and 8-fold (real) periodic repetition in the homotopy groups of high-dimensional unitary and orthogonal matrix groups (π_{k+2}(U) ≅ π_k(U), π_{k+8}(O) ≅ π_k(O)) and topological K-theory.",
    "essence_ja": "十分大きな次元のユニタリ群および直交群のホモトピー群（したがって位相的K理論）が、複素数では周期2、実数では周期8という規則的な周期性をもって繰り返すことを示す。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "The 'Periodic Table of Topological Insulators and Superconductors' (Kitaev–Schnyder–Ryu–Furusaki–Ludwig Tenfold Way): classifies all gapped free-fermion phases across spatial dimensions d and time-reversal / particle-hole / chiral symmetries (2 complex + 8 real Altland–Zirnbauer classes) via Bott periodicity.",
        "detail_ja": "「トポロジカル絶縁体・超伝導体の周期表（10種分類：KitaevらのTenfold Way）」：時間反転・粒子正孔・カイラル対称性に応じた2種の複素クラスと8種の実クラスが空間次元ごとに周期2および周期8で現れる分類構造を決定する。"
      },
      {
        "domain": "chem_mat",
        "detail": "Prediction and materials discovery of protected gapless boundary/hinge states in quantum spin Hall materials (HgTe, Bi_2Se_3), Weyl/Dirac semimetals, and Majorana zero-modes in topological superconductors for fault-tolerant quantum qubits.",
        "detail_ja": "量子スピンホール絶縁体（Bi_2Se_3等）の表面エッジ状態やトポロジカル超伝導体のマヨラナ・ゼロモード（誤り耐性トポロジカル量子ビット候補）を空間次元と対称性から予言するマテリアル探索指針。"
      },
      {
        "domain": "phys_relativity",
        "detail": "K-theoretic classification of D-brane charges and Ramond–Ramond fluxes in Type IIA, Type IIB, and Type I (KO-theory) superstring theories (Witten–Sen tachyon condensation), predicting stable non-BPS D-branes in dimensions governed mod 2 and mod 8.",
        "detail_ja": "II型およびI型超弦理論においてDブレーン電荷がコホモロジーではなくK理論・KO理論で分類されること（ウィッテン）から、ボットの周期2・周期8に従って安定な非BPS Dブレーンの存在次元を予言。"
      },
      {
        "domain": "math_bridge",
        "detail": "Matches the 2- and 8-fold algebraic periodicity of complex and real Clifford algebras (spinors), making topological K-theory effectively computable and enabling the proof of the Atiyah–Singer Index Theorem and Adams' vector-fields-on-spheres theorem.",
        "detail_ja": "複素・実クリフォード代数（スピノル）の周期2・周期8構造と幾何学的に呼応し、K理論を計算可能にして球面上の独立ベクトル場の最大数決定（アダムスの定理）やアティヤ・シンガーの指数定理の証明を牽引した。"
      }
    ]
  },
  "thm_834": {
    "essence": "Proves that a finitely generated discrete group whose Cayley graph ball volume grows polynomially with radius must be virtually nilpotent—deriving smooth Lie-group algebraic structure purely from coarse large-scale metric geometry.",
    "essence_ja": "有限生成離散群のケイリーグラフにおいて半径Rの球内の元の個数がRの多項式オーダーで緩やかに増大するならば、その群は必ずべき零群を有限指数部分群として含むことを示し、大域的な距離の増大度だけから代数構造を決定する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Characterizes scalable locally routing-friendly network topologies, bounded-doubling metric spaces for fast nearest-neighbor search, and algorithmic decidability/complexity of group word and isomorphism problems on polynomial-growth networks.",
        "detail_ja": "多項式成長度をもつネットワーク（有界倍加次元距離空間）における高速最近傍探索・ルーティング設計、および多項式成長群における語の問題の効率的アルゴリズム可解性の理論基盤。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Random walks, heat-kernel decay P_t(x, x) ~ t^{-d/2}, and percolation critical thresholds on discrete lattices and graphs (Varopoulos' theorem characterizing transient vs recurrent random walks via volume growth d > 2).",
        "detail_ja": "離散格子・グラフ上のランダムウォークの再帰性／過渡性の判定（ヴァロプロスの定理）や熱核の長時間減衰指数 t^{-d/2}、パーコレーション臨界現象における有効空間次元の決定。"
      },
      {
        "domain": "chem_mat",
        "detail": "Crystallographic space groups (Bieberbach's theorem as the abelian/Euclidean special case) and sub-Riemannian Heisenberg-group symmetries in magnetic Bloch-electron translations.",
        "detail_ja": "結晶空間群の分類（ユークリッド多項式成長の特別な場合としてのビーバーバッハの定理）および一様磁場中のブロッホ電子磁気並進群（離散ハイゼンベルクべき零群）の対称性解析。"
      },
      {
        "domain": "math_bridge",
        "detail": "Founded Geometric Group Theory (viewing groups as metric spaces via Gromov–Hausdorff convergence of rescaled Cayley graphs to Carnot–Carathéodory sub-Riemannian Lie groups); Kleiner's new proof via harmonic functions also impacted differential geometry.",
        "detail_ja": "ケイリーグラフをスケール縮小極限（グロモフ・ハウスドルフ収束）で連続なサブ・リーマン多様体へ収束させる手法により「幾何学的群論」の出発点となった定理。"
      }
    ]
  },
  "thm_839": {
    "essence": "Proves that there exist finitely presented groups—defined by just finitely many generators and finite multiplication rules—for which no computer algorithm can ever decide whether a word simplifies to the identity element.",
    "essence_ja": "有限個の生成元と有限個の基本関係式で定義された群の中に、与えられた文字列（元の積）が単位元に等しいか否かを判定できるアルゴリズムが原理的に存在しないものがあることを証明する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Establishes fundamental algorithmic impossibility barriers in symbolic algebra, compiler term-rewriting equivalence, and computational topology: directly implies Markov's theorem that no algorithm can decide whether two 4-dimensional (or higher) triangulated manifolds are homeomorphic.",
        "detail_ja": "数式処理の項書き換え等価性判定における計算限界を示すとともに、計算トポロジーにおいて「与えられた2つの4次元以上の単体メッシュ多様体が同相（同じ形）かを判定する汎用アルゴリズムは存在しない（マルコフの定理）」ことを直接導く。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Geroch–Hartle undecidability phenomenon in 4D Euclidean Quantum Gravity path integrals over sum-over-topologies: summing over distinct 4-manifolds cannot be algorithmically enumerated without repeats because 4-manifold homeomorphism reduces to the group word problem.",
        "detail_ja": "4次元量子重力理論における「時空トポロジーの和（経路積分）」のゲロック・ハートル決定不能性問題：4次元多様体の同相判定が群の語の問題に帰着するため、重複なく全4次元時空トポロジーを列挙するアルゴリズムが存在しない物理的帰結。"
      },
      {
        "domain": "math_bridge",
        "detail": "Bridged Turing machines and recursive logic directly into mainstream algebra and differential geometry (Nabutovsky–Weinberger wild complexity of Riemannian metric spaces of bounded curvature on S^5).",
        "detail_ja": "チューリング機械の計算不能性を純粋群論・トポロジー・リーマン幾何学（5次元球面上の計量空間における極小値のフラクタル的複雑性：ナブトフスキー・ワインバーガー理論）の中心領域へと導入した。"
      }
    ]
  },
  "thm_841": {
    "essence": "Proves that in dimension n ≥ 3, the geometry of any closed hyperbolic manifold (distances, angles, and exact volume) is completely and uniquely rigid—determined entirely by its topological fundamental group π_1(M).",
    "essence_ja": "3次元以上（n ≥ 3）の有限体積双曲多様体においては、2次元リーマン面の柔らかいモジュライ変形とは対照的に、基本群 π_1(M)（純粋なトポロジー）が同型であれば長さ・角度・体積を含む計量幾何構造まで完全に一意に剛直に決まることを示す。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Observational cosmic topology: implies that a 3D negatively curved universe has no continuous shape moduli—its dimensionless spatial volume and closed geodesic length spectrum are strict topological constants fixed once π_1 is specified.",
        "detail_ja": "観測的宇宙論（宇宙の大域トポロジー）：もし我々の3次元宇宙空間が負曲率閉多様体であれば、曲率半径で規格化した宇宙の無次元体積や閉測地線長は連続変形パラメータを一切もたずトポロジーだけで一意に固定される。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Exact topological invariance of classical action and quantum loop corrections in 3D hyperbolic gravity and Chern–Simons knot/3-manifold invariants (making hyperbolic volume Vol(S^3 \\ K) an unambiguous knot invariant).",
        "detail_ja": "結び目補空間の「双曲体積」が曖昧さのない厳密な位相不変量（結び目不変量）となる根拠を与え、3次元量子重力およびSL(2, C)チャーン・サイモンズ理論の古典作用の一意性を保証。"
      },
      {
        "domain": "math_bridge",
        "detail": "Contrasts 2D Teichmüller space (dim = 6g - 6 continuous parameters) against ≥ 3D rigidity, launching Margulis superrigidity, boundary ergodic theory (quasi-conformal maps at infinity), and Gromov's simplicial volume.",
        "detail_ja": "6g - 6次元の連続変形自由度（タイヒミュラー空間）をもつ2次元曲面との明確な対比を示し、マルグリスの超剛性定理、無限遠境界の準共形写像・エルゴード理論、グロモフの単体的体積へと発展した。"
      }
    ]
  },
  "thm_878": {
    "essence": "Quantifies the exact exponential probability P(L_n ∈ A) ≈ exp(-n · inf_{Q ∈ A} D_KL(Q ‖ P)) of observing an atypical empirical distribution L_n in n independent trials, identifying Kullback–Leibler relative entropy as the universal rate function of rare events.",
    "essence_ja": "n回の独立試行で経験分布が本来の分布Pから大きく外れた稀な集合Aに落ちる確率が exp(-n · inf D_KL(Q ‖ P)) で指数減衰することを示し、カルバック・ライブラー情報量（相対エントロピー）を大偏差現象の普遍的レート関数として同定する。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Rigorous derivation of Boltzmann's entropy formula S = k_B ln W and the Gibbs canonical distribution: minimizing KL divergence D_KL(Q ‖ P) subject to a fixed macroscopic mean energy constraint yields the exact Maxwell–Boltzmann exponential factor exp(-βE).",
        "detail_ja": "統計力学における最大エントロピー原理とカノニカル分布の厳密導出：平均エネルギー一定の制約下で経験分布のKL情報量を最小化する最尤典型状態としてボルツマン因子 exp(-βE) と自由エネルギー変分原理が一意に導かれる。"
      },
      {
        "domain": "cs_ai",
        "detail": "Information projection (I-projection), Maximum Entropy modeling, PAC-Bayes generalization bounds, and Distributionally Robust Optimization (KL-divergence ambiguity balls protecting ML models against worst-case distribution shifts).",
        "detail_ja": "機械学習における情報射影（I-projection）・最大エントロピー法、PACベイズ汎化誤差限界、およびKLダイバージェンス球内の分布シフトに対して最悪リスクを抑える分布ロバスト最適化（DRO）の基盤。"
      },
      {
        "domain": "eng_signal",
        "detail": "Stein's lemma and optimal asymptotic false-alarm / missed-detection error exponents in radar target detection, sonar, and sequential statistical hypothesis testing.",
        "detail_ja": "レーダー目標検出や統計的仮説検定（ネイマン・ピアソン検定）において誤警報確率・見逃し確率の指数減衰率の限界を与えるシュタインの補題および最適誤り指数の導出。"
      },
      {
        "domain": "econ_fin",
        "detail": "Rare-event importance sampling for Monte Carlo estimation of catastrophic credit-portfolio defaults, systemic tail-risk stress testing, and insurance ruin probabilities where naive Monte Carlo requires trillions of trials.",
        "detail_ja": "通常のモンテカルロ法では何兆回試行しても捕捉できない金融危機・信用ポートフォリオ連鎖破綻・巨大災害保険破産などの極端なテールリスク確率を高速推定する「大偏差重点サンプリング」の最適測度設計。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Method of types (Csiszár–Körner) in Shannon information theory, determining exact finite-blocklength decoding error exponents (reliability functions) for noisy 5G/satellite communication channels and universal source coding.",
        "detail_ja": "情報理論における「タイプ（経験分布）の方法」の連続一般化として、通信路符号化の復号誤り確率の減衰指数（信頼性関数）およびユニバーサル情報源符号化の性能限界を決定。"
      }
    ]
  },
  "thm_889": {
    "essence": "Establishes that the L^2 variance of a stochastic Itô integral equals the expected time-integral of the squared integrand E[(∫ H_s dW_s)^2] = E[∫ H_s^2 ds], extending stochastic integration from simple step trades to all square-integrable processes.",
    "essence_ja": "ブラウン運動に関する伊藤確率積分の二乗平均（分散）が被積分過程の二乗の時間積分の期待値に厳密に一致する（E[(∫ H_s dW_s)^2] = E[∫ H_s^2 ds]）ことを示し、階段過程から一般の連続確率過程への確率積分の拡張を可能にする。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Computing exact profit-and-loss variance of dynamic delta-hedging trading strategies (∫ Δ_t dS_t), pricing variance/volatility swaps in equity derivatives markets, and proving uniqueness of Backward Stochastic Differential Equations (BSDEs) for recursive utility.",
        "detail_ja": "連続時間動的デルタヘッジ戦略の損益分散の厳密評価、株式市場のバリアンス・スワップ（分散スワップ）価格評価、および後向き確率微分方程式（BSDE）の解の存在・一意性証明の核。"
      },
      {
        "domain": "cs_ai",
        "detail": "Score-based Diffusion Generative Models (DDPM, Stable Diffusion, Sora): underpins denoising score-matching loss equivalence and variance-preserving / variance-exploding SDE discretization error bounds along forward and reverse Brownian trajectories.",
        "detail_ja": "画像・動画生成AIの拡散モデル（Score-based SDE / Stable Diffusion）において、順方向・逆方向SDEの分散保存（VP-SDE）設計および数値サンプラーのL^2離散化誤差上界証明に直結。"
      },
      {
        "domain": "eng_signal",
        "detail": "Continuous-time Kalman–Bucy filter covariance Riccati equations and minimum-mean-square-error (MMSE) state estimation for inertial navigation systems (INS/GPS fusion) and spacecraft attitude tracking under white sensor noise.",
        "detail_ja": "白色雑音を受ける慣性航法装置（INS/GPS統合）や宇宙機姿勢制御における連続時間カルマン・ビュシー・フィルタの誤差共分散リカッチ方程式の導出。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Langevin stochastic differential equations and fluctuation-dissipation variance calculations (Ornstein–Uhlenbeck velocity/position fluctuations of optically trapped colloidal beads in laser tweezers).",
        "detail_ja": "ランジュバン確率微分方程式（オルンシュタイン・ウーレンベック過程）に従う光ピンセット中のコロイド微粒子の位置・速度ゆらぎ分散と揺動散逸関係の厳密計算。"
      },
      {
        "domain": "math_bridge",
        "detail": "Cornerstone of Itô stochastic calculus: proves the Itô integral is a continuous square-integrable martingale, enables Picard iteration proofs of SDE existence/uniqueness, and generates the Wiener–Itô chaos expansion (Malliavin calculus).",
        "detail_ja": "伊藤確率解析の基礎定理：確率積分が連続L^2マルチンゲールとなることを保証し、確率微分方程式（SDE）のピカール逐次近似による解の構成およびウィーナー・カオス展開（マリアヴァン解析）を支える。"
      }
    ]
  },
  "thm_931": {
    "essence": "Establishes the ultimate physical speed limit of reliable communication C = max_{p(x)} I(X; Y): below capacity C, error probability can be driven arbitrarily close to zero via coding; above C, reliable transmission is impossible.",
    "essence_ja": "雑音のある通信路において誤り率を限りなくゼロに近づけて情報伝送できる最高速度（通信路容量 C = max I(X; Y)）を決定し、C未満では高信頼通信が必ず達成可能であり、Cを超えるとどんな符号化でも不可能であることを示す。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Benchmark guiding modern capacity-achieving error-correcting codes: Turbo codes (4G LTE), Low-Density Parity-Check (LDPC) codes (Wi-Fi 6/7, 5G data channels, SSD NAND flash controllers), and Arikan's Polar codes (5G NR control channels).",
        "detail_ja": "シャノン限界に漸近する現代誤り訂正符号（4Gのターボ符号、5GデータチャネルやWi-Fi・SSD記憶装置を支えるLDPC符号、5G制御チャネルに採用されたポーラ符号）の設計指針を与える。"
      },
      {
        "domain": "eng_signal",
        "detail": "Shannon–Hartley AWGN law C = B log_2(1 + SNR) and 'water-filling' power allocation across OFDM subcarriers and multi-antenna MIMO spatial streams in 5G, Starlink satellite links, fiber-optic coherent WDM, and NASA deep-space telemetry.",
        "detail_ja": "AWGN通信路の C = B log_2(1 + SNR) 公式およびOFDM・MIMO多アンテナ通信における「注水定理（Water-filling）」最適電力配分として、5G・衛星通信・光海底ケーブル・深宇宙探査通信の設計を支配。"
      },
      {
        "domain": "bio_med",
        "detail": "Computational neuroscience and systems biology: quantifying maximal bit-rates transmitted across noisy synaptic ion channels, retinal/auditory nerve spike trains, and gene-regulatory transcription factor signaling pathways.",
        "detail_ja": "計算論的神経科学・システム生物学において、雑音を伴う網膜・聴神経のスパイク列やシナプス伝達、細胞内シグナル伝達・遺伝子発現制御ネットワークが伝達できる情報量（ビット毎秒）の物理限界を定量化。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Generalized directly to the Holevo–Schumacher–Westmoreland (HSW) classical capacity and Lloyd–Shor–Devetak quantum capacity of noisy quantum optical fiber channels, quantum repeaters, and quantum key distribution (QKD).",
        "detail_ja": "量子光通信路や量子中継器におけるホレボ・シューマッハ・ウェストモーランド（HSW）古典容量および量子通信路容量定理へと拡張され、量子インターネットと量子鍵配送の通信限界を規定。"
      },
      {
        "domain": "cs_ai",
        "detail": "Information Bottleneck principle (Tishby), Mutual Information Neural Estimation (MINE), and rate-distortion variational representation learning (β-VAE and neural image compression codecs outperforming JPEG/BPG).",
        "detail_ja": "深層学習の「情報ボトルネック原理」や相互情報量最大化表現学習（InfoNCE / Contrastive Learning）、レート歪み理論に基づくニューラル画像・動画圧縮コーデックの理論基盤。"
      }
    ]
  },
  "thm_964": {
    "essence": "Proves that even among exponentially many bad events, if each bad event has small probability and depends on only a bounded local neighborhood of other events, then a desirable configuration avoiding all bad events simultaneously exists and can be found efficiently.",
    "essence_ja": "回避したい「悪い事象」が指数関数的に多数存在しても、各事象の確率が小さく他の少数の事象としか局所的に依存しないならば、すべての悪い事象を同時に回避する理想的な配置が正の確率で存在し、かつ高速探索できることを示す。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Moser–Tardos constructive algorithmic Local Lemma (resample-on-violation Las Vegas algorithm): finds satisfying assignments for sparse k-SAT formulas, conflict-free job/packet routing schedules (Leighton–Maggs–Rao O(C + D) packet routing), and hypergraph colorings in expected linear time.",
        "detail_ja": "モーザー・タルドシュの構成的局所補題アルゴリズム（違反節のみを再サンプリングする乱択法）により、疎なk-SAT充足解、通信網の無衝突パケットルーティング（Leighton-Maggs-Rao定理）、スケジューリングを線形期待時間で高速発見。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Conflict-free frequency/channel assignment in dense cellular and IoT wireless sensor networks, low-density parity-check code graph girth constructions without short cycles, and non-malleable hash/coding designs.",
        "detail_ja": "高密度セルラー基地局・IoT無線センサー網における無干渉チャネル周波数割当、およびLDPC誤り訂正符号のタナーグラフにおける短サイクル（ガース）回避設計。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Equivalent to Dobrushin–Shearer zero-free regions of the hard-core lattice-gas partition function (cluster expansion convergence in statistical mechanics), bridging algorithmic sampling thresholds with absence of physical phase transitions.",
        "detail_ja": "統計力学のハードコア格子気体の分配関数における零点不在領域（クラスター展開の収束条件：Shearer–Scott–Sokal対応）と数学的に同値であり、相転移の不在領域と高速サンプリング可能領域の一致を示す。"
      },
      {
        "domain": "math_bridge",
        "detail": "Central result of Erdős's probabilistic method in combinatorics: establishes sharp lower bounds on Ramsey numbers, list chromatic numbers, Latin transversals, and discrepancy theory where global union bounds fail.",
        "detail_ja": "単純な和集合上界（Union bound）が破綻する状況で機能する「確率論的手法」の代表的成果であり、ラムゼー数の下界、グラフ彩色数、ラテン方陣横断の存在証明を発展させた。"
      }
    ]
  },
  "thm_973": {
    "essence": "Equates an infinite q-hypergeometric sum counting integer partitions whose parts differ by at least 2 with an infinite periodic product counting partitions into parts congruent to ±1 (or ±2) modulo 5.",
    "essence_ja": "隣り合う数の差が2以上離れた整数分割の母関数（無限q超幾何級数）が、5で割って ±1（または ±2）余る数のみからなる整数分割の母関数（無限積）と恒等的に一致することを示すq級数恒等式。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Baxter's exact solution of the 2D Hard Hexagon lattice-gas model in statistical mechanics: in 1980 Baxter showed that the local corner-transfer-matrix density of non-adjacent particles on a triangular lattice is governed directly by the Rogers–Ramanujan identities.",
        "detail_ja": "統計力学における2次元「ハード・ヘキサゴン格子気体模型（三角格子上で隣接配置を禁じた粒子系）」のバクスターによる厳密解において、角転送行列の固有値和としてロジャーズ・ラマヌジャン恒等式がそのまま出現し相転移臨界指数を決定する。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Characters of the Lee–Yang non-unitary minimal model M(2, 5) in 2D Conformal Field Theory, Fractional Quantum Hall edge-mode quasiparticle counting, and Fibonacci anyon Hilbert-space dimensions (~φ^N) powering universal topological quantum computing.",
        "detail_ja": "2次元共形場理論のリー・ヤン極小模型 M(2, 5) の指標そのものとして現れ、分数量子ホール効果のエッジ準粒子状態数および万能量子計算を実現する「フィボナッチ・エニオン」の融合状態空間次元を決定。"
      },
      {
        "domain": "cs_algo",
        "detail": "Benchmark testbed for algorithmic q-series symbolic summation and automated identity proving (Wilf–Zeilberger WZ certification, Andrews–Paule MacMahon Omega calculus, and Riese's qMultiSum in computer algebra).",
        "detail_ja": "数式処理システムにおける超幾何・q級数恒等式の自動証明アルゴリズム（ウィルフ・ザイルバーガーのWZ理論やqMultiSumパッケージ）の最重要ベンチマークおよび発見エンジン。"
      },
      {
        "domain": "math_bridge",
        "detail": "Connects modular forms (Ramanujan's Rogers–Ramanujan continued fraction evaluated via golden ratio), Lepowsky–Wilson representation theory of affine Kac–Moody Lie algebras A_1^{(1)}, and knot invariants (colored Jones polynomials).",
        "detail_ja": "モジュラー形式（黄金比に収束するラマヌジャン連分数）、アフィン・カッツ・ムーディリー環の表現論（レポウスキー・ウィルソン理論）、および結び目の色付きジョーンズ多項式を結びつける。"
      }
    ]
  },
  "thm_978": {
    "essence": "Proves that the total number (or weighted sum) of all spanning trees in any graph—despite potentially exceeding astronomical counts—equals any single cofactor determinant of its n × n Laplacian matrix in O(n^3) time.",
    "essence_ja": "グラフの全域木（すべての頂点を閉路なしに結ぶ木）の総数や重み付き総和が、指数関数的な組合せ爆発を起こすにもかかわらず、n×n グラフラプラシアン行列の任意の1つの余因子行列式として O(n^3) の多項式時間で厳密に計算できることを示す。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Kirchhoff's original motivation: exact closed-form transfer functions, input impedances, and branch currents of arbitrary linear RLC resistor/electrical networks, where effective resistance between nodes equals the ratio of two-forest to spanning-tree counts.",
        "detail_ja": "キルヒホッフ自身の元来の動機である任意の線形電気回路網（抵抗・RLC回路網）の合成抵抗・伝達関数・枝電流の厳密公式（2頂点間の有効抵抗が全域森と全域木の重み和の比として決定される）。"
      },
      {
        "domain": "bio_med",
        "detail": "King–Altman / Hill diagram method in enzyme kinetics and Markov ion-channel gating: computes exact non-equilibrium steady-state probabilities of multi-state biochemical molecular motors (ATP synthase, kinesin) via directed arborescence (Tutte's directed Matrix-Tree) sums.",
        "detail_ja": "酵素反応速度論（キング・アルトマン法）およびイオンチャネル・分子モーター（ATP合成酵素やキネシン）の非平衡マルコフ状態遷移網において、有向行列木定理により定常状態確率を閉じた式で厳密に算出する。"
      },
      {
        "domain": "cs_ai",
        "detail": "Exact marginalization and gradient backpropagation over non-projective syntactic dependency parse trees in Natural Language Processing (Koo et al. dependency parsing via Tutte's directed Matrix-Tree theorem) and Bayesian structure learning over tree graphical models.",
        "detail_ja": "自然言語処理の非交差依存構造構文解析において指数個ある構文木全体の周辺確率・分配関数と勾配をO(n^3)行列式微分で厳密計算するアルゴリズム、および木構造グラフィカルモデルのベイズ構造学習。"
      },
      {
        "domain": "cs_algo",
        "detail": "Network reliability and all-terminal resilience metrics in internet/power-grid topology design, plus fast exact sampling of uniform random spanning trees (Wilson's loop-erased random walk and Aldous–Broder algorithms) for spectral graph sparsifiers.",
        "detail_ja": "通信網・電力網の連結信頼度（全域木数による耐障害性指標）の算出、一様ランダム全域木生成アルゴリズム、および大規模線形方程式を高速に解くスペクトル・グラフ疎化への応用。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Symanzik polynomials (first and second graph polynomials det L) governing multi-loop Feynman integral parametric denominators in perturbative Quantum Field Theory (QED, QCD, and Standard Model precision collider amplitudes).",
        "detail_ja": "場の量子論（QEDやQCDの高次摂動計算）における多ループ・ファインマン積分のファインマン・パラメータ表示分母を決定する「シマンジーク（Symanzik）グラフ多項式」の導出。"
      },
      {
        "domain": "chem_mat",
        "detail": "Enumeration of branched polymer architectures, dendrimer gelation statistics, and Abelian sandpile / self-organized criticality recurrent configurations (bijective with spanning trees via Dhar's burning algorithm).",
        "detail_ja": "分岐高分子ネットワークのトポロジー数え上げ、および自己組織化臨界現象の「アーベル砂山模型」における再帰的安定配置の総数決定（全域木との1対1対応）。"
      }
    ]
  },
  "thm_1000": {
    "essence": "Generalizes von Neumann's minimax theorem from finite bilinear payoffs to infinite-dimensional topological vector spaces and nonlinear quasi-convex–quasi-concave functions without requiring both strategy spaces to be compact.",
    "essence_ja": "フォン・ノイマンのミニマックス定理を有限次元双線形関数から無限次元位相ベクトル空間かつ非線形な「準凸・準凹関数」（しかも一方の空間のみのコンパクト性）へと大幅に一般化し、無限次元鞍点均衡の存在を保証する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Infinite-dimensional min-max duality in modern machine learning: Wasserstein Distributionally Robust Optimization (DRO), generative adversarial networks over function/measure spaces, kernelized adversarial training, and regret bounds for multi-armed bandits / online convex optimization.",
        "detail_ja": "関数空間・確率測度空間上の機械学習ミニマックス問題：ワッサースタイン分布ロバスト最適化（DRO）、連続空間GANの均衡解析、カーネル敵対的学習、およびオンライン最適化・バンディット問題のリグレット上界導出。"
      },
      {
        "domain": "econ_fin",
        "detail": "Infinite-strategy-space continuous auctions, robust dynamic asset pricing under knightian model uncertainty (multiple-priors Gilboa–Schmeidler maxmin expected utility), and continuous-goods optimal mechanism design.",
        "detail_ja": "連続戦略空間をもつオークションや価格競争ゲーム、ナイト流の不確実性（複数事前分布をもつマックスミニ期待効用）下のロバスト資産価格評価・動的ポートフォリオ選択における均衡存在証明。"
      },
      {
        "domain": "eng_signal",
        "detail": "Minimax statistical estimation over infinite-dimensional parameter spaces (nonparametric Huber robust regression, worst-case noise covariance Wiener/Kalman filtering) and robust Model Predictive Control (MPC) against bounded convex disturbances.",
        "detail_ja": "ノンパラメトリック統計推定や最悪雑音共分散に対するロバスト・カルマン／ウィーナーフィルタ設計、および有界凸外乱に対するロバストモデル予測制御（MPC）の鞍点最適性保証。"
      },
      {
        "domain": "cs_algo",
        "detail": "Strong Lagrangian duality in infinite-dimensional convex, conic, and Semidefinite Programming (SDP) optimization, plus randomized communication-complexity lower bounds over continuous input spaces.",
        "detail_ja": "半正定値計画問題（SDP）や無限次元錐最適化におけるラグランジュ強双対定理の簡潔な証明、および連続入力空間上の乱択アルゴリズム通信複雑性下界の導出。"
      },
      {
        "domain": "math_bridge",
        "detail": "Replaced linearity and metric convexity with purely topological intersection properties of level sets (Knaster–Kuratowski–Mazurkiewicz KKM lemma), unifying convex analysis, variational inequalities, and optimal transport duality.",
        "detail_ja": "線形性や計量を排して優水準集合の位相的交差性（KKM補題）のみからミニマックス等式を導き、凸解析・変分不等式論・最適輸送のカントロヴィッチ双対性を統一的に基礎づけた。"
      }
    ]
  }
};
