window.MATH_ATLAS_APPS_EXT_06 = {
  "chg_monotone_fn": {
    "essence": "Order-preserving functions guarantee directional consistency, cumulative irreversibility, and well-behaved one-sided limits without oscillation.",
    "essence_ja": "順序を保つ単調関数は逆戻りのない累積量や不可逆過程を記述し、振動のない安定した片側極限と分位点逆変換を保証する。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Macroscopic entropy S(t) as a non-decreasing monotone function along isolated thermodynamic evolutions; cumulative energy distribution functions across temperature.",
        "detail_ja": "孤立熱力学系の時間発展に沿って単調非減少となるエントロピー S(t) と、温度に対する累積エネルギー分布。"
      },
      {
        "domain": "econ_fin",
        "detail": "Monotone utility functions u'(c) ≥ 0 reflecting non-satiation of preferences; monotone hazard and cumulative default-probability curves in credit risk.",
        "detail_ja": "消費の非飽和性を表す単調増加効用関数と、信用リスク評価における累積デフォルト確率曲線。"
      },
      {
        "domain": "cs_ai",
        "detail": "Isotonic regression and monotonic neural network layers enforcing fairness or risk-ordering constraints; inverse-CDF quantile sampling via generalized monotone inverses.",
        "detail_ja": "単調回帰（アイソトニック回帰）や単調制約付きニューラル層によるリスク順序保証と、累積分布関数の一般化逆関数による乱数生成。"
      }
    ]
  },
  "chg_sigma_algebra": {
    "essence": "Sigma-algebras formalize observable information horizons and ensure countable set operations never escape the realm of measurable events.",
    "essence_ja": "σ-加法族は「観測・識別可能な事象の地平線」を定式化し、可算無限回の論理操作を繰り返しても測定可能性が破綻しないことを保証する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Information filtrations (ℱ_t)_{t≥0} in quantitative finance representing market history known up to time t, preventing look-ahead bias in trading strategies.",
        "detail_ja": "時刻 t までに市場で観測可能な情報の増大を表すフィルトレーション (ℱ_t) によるインサイダー（未来参照）戦略の排除。"
      },
      {
        "domain": "math_bridge",
        "detail": "Kolmogorov's axiomatization of probability spaces (Ω, ℱ, P) and resolution of Banach–Tarski non-measurable paradoxes in geometric integration.",
        "detail_ja": "コルモゴロフ確率空間 (Ω, ℱ, P) の公理的基盤の構築と、バナッハ＝タルスキー型の非可測集合の排除。"
      }
    ]
  },
  "chg_series": {
    "essence": "Infinite series synthesize complex waveforms, propagators, and partition functions by summing countable hierarchies of elementary contributions.",
    "essence_ja": "無限級数は基本成分の可算無限個の重ね合わせによって、複雑な波形・伝播関数・分配関数を厳密な有限値へと統合する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Perturbative Feynman-diagram series in coupling constants and Matsubara frequency summations in finite-temperature quantum field models.",
        "detail_ja": "結合定数に関するファインマン図摂動級数と、有限温度量子場における松原振動数の無限和。"
      },
      {
        "domain": "eng_signal",
        "detail": "Discrete-time Z-transform and impulse-response convolution sums y[n] = ∑_{k=0}^∞ h[k]x[n-k] for infinite-impulse-response (IIR) digital filters.",
        "detail_ja": "無限インパルス応答（IIR）デジタルフィルタの畳み込み無限和 y[n] = ∑ h[k]x[n-k] とZ変換設計。"
      },
      {
        "domain": "econ_fin",
        "detail": "Present-value discounting of perpetual annuities and dividend streams V = ∑_{t=1}^∞ C_t / (1 + r)^t in asset valuation.",
        "detail_ja": "永久債や株式配当割引モデルにおける将来キャッシュフローの現在価値無限級数 V = ∑ C_t / (1 + r)^t。"
      }
    ]
  },
  "chg_pointwise_conv": {
    "essence": "Pointwise convergence evaluates limiting behavior location by location, capturing local stabilization even when global convergence rates vary.",
    "essence_ja": "各点収束は空間や標本点ごとに極限到達を判定し、場所によって収束速度が不均一な近似列や大数の法則の定式化を担う。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Pointwise consistency of statistical estimators and empirical risk evaluations at fixed parameter configurations as sample size N → ∞.",
        "detail_ja": "標本サイズ N → ∞ における各パラメータ点ごとの経験損失および統計推定量の各点一致性。"
      },
      {
        "domain": "eng_signal",
        "detail": "Gibbs-phenomenon Fourier partial sums converging pointwise to the midpoint (f(x⁺)+f(x⁻))/2 at jump discontinuities of square-wave signals.",
        "detail_ja": "矩形波の不連続ジャンプ点においてフーリエ部分和が左右極限の中点へ各点収束する信号復元解析。"
      }
    ]
  },
  "chg_continuous_fn": {
    "essence": "Continuity guarantees that small measurement perturbations cause small output changes and that connected domains map without tearing.",
    "essence_ja": "連続性は入力の微小な計測誤差が出力の暴走を招かない安定性を保証し、連結な領域をちぎらずに写すことで中間値の存在を担保する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Continuous excess-demand functions on price simplices enabling general market-clearing equilibrium existence via fixed-point methods.",
        "detail_ja": "価格シンプレックス上の連続な超過需要関数による一般均衡（市場清算価格）の存在保証。"
      },
      {
        "domain": "cs_algo",
        "detail": "Root-bracketing bisection algorithms exploiting sign changes of continuous functions f(a)f(b) < 0 for guaranteed numerical zero-finding.",
        "detail_ja": "連続関数の符号変化 f(a)f(b) < 0 から零点の存在を確定し確実に解を絞り込む二分法アルゴリズム。"
      },
      {
        "domain": "eng_signal",
        "detail": "Continuous sensor calibration curves and spline motion trajectories preventing infinite-jerk discontinuities in robotic actuators.",
        "detail_ja": "センサー校正曲線およびロボット関節の急激な跳躍を防ぐ連続軌道補間。"
      }
    ]
  },
  "chg_semicontinuous_fn": {
    "essence": "Lower semicontinuity preserves lower bounds under limits, providing the minimal regularity needed for energy functionals to attain global minima.",
    "essence_ja": "下半連続性は極限操作のもとでエネルギーの下界を保持し、無限次元変分問題や不連続最適化において最小解の実在を保証する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Total-variation image denoising functionals J(u) that are lower semicontinuous in L¹, guaranteeing sharp-edged optimal reconstructed images exist.",
        "detail_ja": "L¹収束に関して下半連続な総変動（TV）画像ノイズ除去エネルギーによる、輪郭を保った最適復元画像の存在保証。"
      },
      {
        "domain": "econ_fin",
        "detail": "Lower semicontinuous cost and convex risk measures (CVaR/Expected Shortfall) ensuring optimal portfolio allocations exist even with transaction jumps.",
        "detail_ja": "取引コストの跳躍を含む下半連続な凸リスク尺度（期待ショートフォール等）における最適ポートフォリオの存在。"
      }
    ]
  },
  "chg_borel_algebra": {
    "essence": "The Borel sigma-algebra bridges open-set topology to measure, ensuring every continuous or semicontinuous physical observable is automatically measurable.",
    "essence_ja": "ボレルσ-加法族は開集合の位相と測度論を直結し、連続または半連続なあらゆる物理観測量が自動的に可測となる舞台を整える。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Projection-valued Borel spectral measures E(B) assigning quantum measurement probabilities to Borel energy intervals of self-adjoint observables.",
        "detail_ja": "自己随伴ハミルトニアンのボレル区間 B に対する射影値スペクトル測度 E(B) と量子測定確率の定式化。"
      },
      {
        "domain": "math_bridge",
        "detail": "Standard Borel spaces serving as the universal measurable arena for Polish topological spaces, stochastic processes, and descriptive set theory.",
        "detail_ja": "ポーランド空間上の確率過程や記述集合論の標準舞台となる標準ボレル空間の構成。"
      }
    ]
  },
  "chg_measurable_fn": {
    "essence": "Measurable functions form a limit-closed universe of observables and random variables whose level sets carry well-defined measure.",
    "essence_ja": "可測関数は極限操作で閉じた広大な観測量・確率変数のクラスをなし、あらゆる閾値スライスに対して確定した測度（確率）を与える。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Random variables X : (Ω, ℱ, P) → ℝ^d and measurable feature extractors in statistical learning theory and Borel–measurable Bayes optimal classifiers.",
        "detail_ja": "統計的学習理論における確率変数 X とベイズ最適識別器の可測写像としての定式化。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Coarse-grained macroscopic observables on microstate phase space whose level shells define microcanonical statistical ensembles.",
        "detail_ja": "ミクロ相空間上の粗視化マクロ物理量と、その等値可測集合としてのミクロカノニカル集団。"
      }
    ]
  },
  "chg_signed_measure": {
    "essence": "Signed measures generalize mass to polarized quantities with positive and negative regions, decomposing cleanly into opposing positive measures.",
    "essence_ja": "符号付き測度は正負の極性を持つ分布を記述し、ハーン＝ジョルダン分解によって正領域と負領域の測度差および全変動ノルムを与える。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Spatial electric charge distributions ρ(E) combining positive nuclei and negative electron clouds, including surface dipole layers.",
        "detail_ja": "正の原子核と負の電子雲が混在する空間電荷分布および表面電荷層の符号付き測度表現。"
      },
      {
        "domain": "cs_ai",
        "detail": "Total variation distance ‖P - Q‖_{TV} = sup_A |P(A) - Q(A)| via the signed difference measure P - Q for hypothesis testing and distribution shift detection.",
        "detail_ja": "2つの確率分布の差 P - Q（符号付き測度）の全変動ノルムによる分布ドリフト検知と仮説検定。"
      }
    ]
  },
  "chg_abs_conv_series": {
    "essence": "Absolute convergence grants unconditional summation stability, ensuring infinite multi-indexed sums yield identical results under any rearrangement.",
    "essence_ja": "絶対収束は和の順序変更に対する完全な不変性を保証し、多重インデックスの無限和や級数同士の積（コーシー積）を自在かつ安全にする。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Bounded-input bounded-output (BIBO) stability of discrete LTI systems characterized exactly by absolute summability ∑_{n=-∞}^∞ |h[n]| < ∞ of the impulse response.",
        "detail_ja": "インパルス応答の絶対総和可能性 ∑ |h[n]| < ∞ によるデジタル制御・信号処理系の有界入力有界出力（BIBO）安定性判定。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Trace-class density matrices ρ with ∑_n |λ_n| < ∞ ensuring basis-independent quantum expectation values Tr(ρA).",
        "detail_ja": "固有値が絶対収束するトレースクラス密度演算子 ρ による、基底の選び方に依存しない量子期待値 Tr(ρA) の保証。"
      }
    ]
  },
  "chg_power_series": {
    "essence": "Power series represent analytic functions and combinatorial sequences as infinite polynomials manipulable term by term inside a convergence disk.",
    "essence_ja": "べき級数は収束円内で項別微積分が自在な無限多項式として解析関数を表現し、母関数として離散数列や特殊関数を統括する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Ordinary and exponential generating functions ∑ a_n x^n solving recurrence relations and asymptotic complexity of tree and graph algorithms.",
        "detail_ja": "母関数べき級数 ∑ a_n x^n を用いた漸化式の求解と木・グラフアルゴリズムの計算量解析。"
      },
      {
        "domain": "phys_classical",
        "detail": "Frobenius power-series solutions near regular singular points producing Bessel, Legendre, and hypergeometric wavefunctions of mathematical physics.",
        "detail_ja": "確定特異点周りのフロベニウスべき級数解法によるベッセル関数・ルジャンドル多項式など数理物理特殊関数の導出。"
      }
    ]
  },
  "chg_uniform_cont": {
    "essence": "Uniform continuity provides a global worst-case precision guarantee across a domain, ensuring consistent discretization and extension to boundaries.",
    "essence_ja": "一様連続性は定義域全域で共通のサンプリング精度を保証し、有界領域の境界や完備化空間への一意な連続拡張を可能にする。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Uniform grid step-size selection in numerical quadrature where a single mesh width Δx < δ guarantees quadrature error < ε everywhere on [a,b].",
        "detail_ja": "数値積分において単一の刻み幅 Δx < δ で区間全域の関数近似誤差を ε 未満に抑える一様格子設計。"
      },
      {
        "domain": "math_bridge",
        "detail": "Unique continuous extension of dense-subspace operators (such as Fourier transforms from Schwartz functions to L² or metric completions).",
        "detail_ja": "稠密部分空間上で定義された一様連続写像（フーリエ変換や線形作用素）の完備空間全体への一意拡張。"
      }
    ]
  },
  "chg_asymptotic_expansion": {
    "essence": "Asymptotic expansions deliver high-precision multi-term approximations in extreme parameter regimes even when full infinite series diverge.",
    "essence_ja": "漸近展開は無限級数としては発散する場合であっても、最適項数での打ち切りによって極限パラメータ領域で高い数値近似精度を与える。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "WKB semiclassical expansions in powers of Planck's constant ħ and QED anomalous magnetic moment series achieving 12-digit experimental agreement.",
        "detail_ja": "プランク定数 ħ のべきによるWKB準古典展開と、実験値と12桁一致する量子電磁気学の異常磁気モーメント漸近級数。"
      },
      {
        "domain": "earth_astro",
        "detail": "Celestial perturbation expansions and boundary-layer matched asymptotic expansions in high-Reynolds-number atmospheric and aerodynamic flows.",
        "detail_ja": "天体摂動展開および高レイノルズ数気流における境界層接合漸近展開。"
      }
    ]
  },
  "chg_smooth_fn": {
    "essence": "Infinitely differentiable functions enable arbitrary-order differential geometry, bump-function localization, and spectral rapid decay.",
    "essence_ja": "無限回微分可能な C^∞ 関数は多様体論の滑らかな座標変換やコンパクト台の隆起関数（１の分割）を与え、フーリエ領域での急減少をもたらす。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "C^∞ window and bump functions (mollifiers) whose Fourier transforms decay faster than any inverse polynomial, suppressing spectral leakage.",
        "detail_ja": "フーリエ変換が任意の多項式より速く減衰する滑らかな窓関数・軟化子（モリファイア）によるスペクトル漏れ抑制。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Smooth spacetime manifold atlases and C^∞ metric fields required to compute Riemann curvature tensors and geodesic deviations.",
        "detail_ja": "リーマン曲率テンソルや測地線偏差の計算を支える一般相対論の滑らかな時空多様体構造。"
      }
    ]
  },
  "chg_partial_deriv": {
    "essence": "Partial derivatives isolate sensitivity with respect to individual coordinates or parameters while holding every other factor constant.",
    "essence_ja": "偏導関数は他の変数を固定した個別パラメータごとの限界感度を抽出し、多変数最適化と熱力学・経済学の偏効果分析を支える。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Thermodynamic response coefficients—temperature T = (∂U/∂S)_V, pressure P = -(∂F/∂V)_T, heat capacities, and Maxwell cross-derivative relations.",
        "detail_ja": "温度 T = (∂U/∂S)_V や圧力 P = -(∂F/∂V)_T、比熱、および偏微分交換から導かれる熱力学のマクスウェル関係式。"
      },
      {
        "domain": "econ_fin",
        "detail": "Option 'Greeks'—Delta (∂V/∂S), Vega (∂V/∂σ), Theta (∂V/∂t)—measuring isolated risk sensitivities for dynamic hedging desks.",
        "detail_ja": "デリバティブ価格の原資産感度デルタ ∂V/∂S・ボラティリティ感度ベガ ∂V/∂σ・時間減衰セータ ∂V/∂t によるリスクヘッジ。"
      },
      {
        "domain": "cs_ai",
        "detail": "Coordinate-wise parameter sensitivities ∂L/∂w_{ij} computed across billions of neural weights during backpropagation.",
        "detail_ja": "深層学習の誤差逆伝播法において各結合重み w_{ij} ごとに計算される損失関数の偏微分係数。"
      }
    ]
  },
  "chg_abs_cont_fn": {
    "essence": "Absolute continuity characterizes exact integrals of L¹ rate functions, restoring the Fundamental Theorem of Calculus in full Lebesgue generality.",
    "essence_ja": "絶対連続関数は可積分な瞬間変化率 f' ∈ L¹ の厳密な積分として特徴づけられ、ルベーグ積分における微積分学の基本定理を完全復元する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "State trajectories x(t) = x(0) + ∫_0^t f(x(s), u(s)) ds of Carathéodory control systems driven by discontinuous switching control inputs u(t).",
        "detail_ja": "不連続なスイッチング制御入力 u(t) を持つカラテオドリ制御系の絶対連続な状態軌道 x(t) の解析。"
      },
      {
        "domain": "math_bridge",
        "detail": "One-dimensional Sobolev spaces W^{1,1}([a,b]) coinciding modulo null sets with absolutely continuous functions.",
        "detail_ja": "1次元ソボレフ空間 W^{1,1}([a,b]) の連続代表元としての絶対連続関数の特徴づけ。"
      }
    ]
  },
  "chg_lebesgue_measure": {
    "essence": "Lebesgue measure equips Euclidean space with complete, translation-invariant volume immune to countable point removals and fractal boundaries.",
    "essence_ja": "ルベーグ測度はユークリッド空間に平行移動不変かつ完備な体積を与え、可算集合やフラクタル集合を含む極限図形の体積を確定させる。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Liouville 6N-dimensional phase-space volume d^{3N}q d^{3N}p underlying classical statistical mechanics partition integrals and entropy counts.",
        "detail_ja": "古典統計力学の分配関数とエントロピー計算の基盤となる 6N 次元相空間上のルベーグ体積要素。"
      },
      {
        "domain": "cs_algo",
        "detail": "Monte Carlo high-dimensional volume integration estimating Lebesgue measures of complex convex bodies and radiative transfer domains.",
        "detail_ja": "高次元凸体や複雑形状のルベーグ体積を乱数サンプリングで算出するモンテカルロ積分アルゴリズム。"
      }
    ]
  },
  "chg_ae_property": {
    "essence": "Holding 'almost everywhere' filters out measure-zero exceptions, creating equivalence classes on which normed function spaces become complete.",
    "essence_ja": "「ほとんど至るところ（a.e.）」の概念は測度 0 の例外集合を捨象し、L^p 関数空間の完備性と確率 1（概収束）の厳密な論理を確立する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Wavefunctions ψ ∈ L²(ℝ³) defined only up to Lebesgue-null sets, since physical detection probabilities ∫_E |ψ|² dx vanish on any zero-volume set.",
        "detail_ja": "体積 0 の集合上では存在確率 ∫_E |ψ|² dx が 0 となるため、零集合上の値の違いを同一視して定義される量子波動関数 ψ ∈ L²。"
      },
      {
        "domain": "cs_ai",
        "detail": "ReLU neural networks being differentiable Lebesgue-almost-everywhere despite affine hinge creases, justifying stochastic gradient descent.",
        "detail_ja": "折れ線ヒンジ集合のルベーグ測度が 0 であることによりほとんど至るところ微分可能となるReLUニューラル網の勾配学習。"
      }
    ]
  },
  "chg_lebesgue_integral": {
    "essence": "By partitioning codomain values rather than domain intervals, the Lebesgue integral achieves complete L^p spaces and robust limit-integral exchange.",
    "essence_ja": "値域側を分割して測度で重み付けするルベーグ積分は、関数空間を完備化し極限と積分の順序交換の適用範囲を大きく広げる。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Expectation E[X] = ∫_Ω X dP of general payoffs unifying discrete coin-toss sums, continuous densities, and mixed jump-diffusion options in one integral.",
        "detail_ja": "離散分布・連続密度・ジャンプ混合分布の金融ペイオフ期待値を単一の式 E[X] = ∫_Ω X dP で統一する確率積分。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Completeness of the Hilbert space L²(ℝ^n) of square-Lebesgue-integrable wavefunctions, indispensable for spectral decomposition of quantum observables.",
        "detail_ja": "量子力学のスペクトル分解に不可欠な2乗ルベーグ可積分ヒルベルト空間 L²(ℝ^n) の完備性の実現。"
      }
    ]
  },
  "chg_radon_measure": {
    "essence": "Radon measures pair seamlessly with continuous test functions via Riesz duality, representing concentrated point masses, surface layers, and diffuse densities alike.",
    "essence_ja": "ラドン測度はコンパクト近似性と連続関数空間との双対性（リースの表現）を備え、連続密度から点電荷や界面集中測度までを統一表現する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Sparse super-resolution spike recovery minimizing the Radon total-variation norm over signed measures instead of discrete grid approximations.",
        "detail_ja": "離散格子を使わず連続領域上のラドン測度の全変動ノルム最小化によって点音源や超解像スパイク位置を復元する信号処理。"
      },
      {
        "domain": "chem_mat",
        "detail": "Varifold and BV derivative Radon measures representing sharp grain boundaries, crystal facets, and fracture cracks in continuum materials.",
        "detail_ja": "結晶粒界や材料の亀裂面のような低次元に集中した界面エネルギーを記述する有界変動勾配ラドン測度。"
      }
    ]
  },
  "chg_abs_cont_measure": {
    "essence": "Absolute continuity of measures guarantees no singular events occur where the baseline measure assigns zero probability, enabling measure-change reweighting.",
    "essence_ja": "測度の絶対連続性 ν ≪ μ は零事象の一致を保証し、基準測度に対する確率測度の変換や重要度サンプリングの前提条件を与える。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Equivalent risk-neutral martingale measures Q ≪ P (and P ≪ Q) characterizing absence of arbitrage in asset-pricing markets.",
        "detail_ja": "実確率 P と互いに絶対連続なリスク中立確率測度 Q の存在による金融市場の無裁定条件の特徴づけ。"
      },
      {
        "domain": "cs_ai",
        "detail": "KL-divergence D_{KL}(P ‖ Q) and importance-sampling off-policy reinforcement learning requiring target policy P to be absolutely continuous wrt behavior Q.",
        "detail_ja": "KL情報量の有限性およびオフポリシー強化学習の重要度サンプリングを成立させる方策分布間の絶対連続条件。"
      }
    ]
  },
  "chg_lipschitz_fn": {
    "essence": "Lipschitz continuity imposes a uniform speed limit on output changes, preventing gradient explosion and guaranteeing unique differential trajectories.",
    "essence_ja": "リプシッツ連続性は入力変化に対する出力変化の倍率に上限 L を課し、勾配爆発の抑制と微分方程式の解の一意性を同時に保証する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "1-Lipschitz discriminator networks (spectral normalization) in Wasserstein GANs and certified adversarial robustness bounds against input perturbations.",
        "detail_ja": "スペクトル正規化による1-リプシッツ識別器（Wasserstein GAN）と、敵対的摂動に対するニューラル網の保証付き頑健性評価。"
      },
      {
        "domain": "cs_algo",
        "detail": "Linear convergence rate guarantees O((1 - μ/L)^k) of gradient descent on L-smooth (L-Lipschitz gradient) convex objective functions.",
        "detail_ja": "勾配が L-リプシッツ連続な凸目的関数に対する勾配降下法のステップ幅設計と収束速度保証。"
      }
    ]
  },
  "chg_holder_fn": {
    "essence": "Hölder continuity quantifies fractional regularity 0 < α ≤ 1, capturing rough stochastic paths and providing compact Schauder spaces for nonlinear PDEs.",
    "essence_ja": "ヘルダー連続性は 0 < α ≤ 1 の分数次の滑らかさを定量化し、ランダムな粗い経路の解析と非線形偏微分方程式のシャウダー評価を担う。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Brownian motion and fractional Brownian volatility paths exhibiting Hölder regularity α < 1/2 (or α < H) in rough-volatility option models.",
        "detail_ja": "ラフ・ボラティリティ金融モデルにおけるブラウン運動および非整数ブラウン運動経路のヘルダー指数 α による粗さ解析。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Onsager's turbulence threshold α = 1/3: weak Euler velocity fields with Hölder exponent α > 1/3 conserve kinetic energy while α < 1/3 permits anomalous dissipation.",
        "detail_ja": "オンサーガーの乱流閾値 α = 1/3 による非粘性流体速度場のヘルダー滑らかさと異常エネルギー散逸の境界特徴づけ。"
      }
    ]
  },
  "chg_total_diff": {
    "essence": "The total differential linearizes nonlinear multivariable maps across all directions simultaneously, grounding error propagation and manifold tangent maps.",
    "essence_ja": "全微分は多変数非線形写像を全方位一斉に最良線形近似し、計測誤差の伝播解析や陰関数・逆関数局所可逆性の土台を与える。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "First-order multivariable uncertainty propagation Δf ≈ ∑ (∂f/∂x_i) Δx_i in precision metrology and experimental error budgets.",
        "detail_ja": "精密計測工学において複数の独立測定誤差 Δx_i が最終算出量 Δf へどう伝播するかを線形評価する誤差伝播則。"
      },
      {
        "domain": "earth_astro",
        "detail": "Extended Kalman Filter (EKF) state updates linearizing nonlinear orbital and GPS navigation dynamics around current state estimates.",
        "detail_ja": "衛星軌道推定やGPS航法の拡張カルマンフィルタ（EKF）における非線形観測・状態遷移モデルの全微分線形化。"
      }
    ]
  },
  "chg_gradient": {
    "essence": "The gradient points along maximum local increase of a scalar landscape, driving physical potential forces and large-scale numerical optimization.",
    "essence_ja": "勾配ベクトル場はスカラー場の最大上昇方向と傾きを与え、自然界の保存力場と現代数理最適化・機械学習の探索方向を決定する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Stochastic gradient descent w_{t+1} = w_t - η ∇L(w_t) and Adam optimizers steering billion-parameter foundation models down high-dimensional loss valleys.",
        "detail_ja": "損失関数 L(w) の負の勾配方向 -∇L へ重みを更新し巨大基盤モデルを学習させる確率的勾配降下法（SGD/Adam）。"
      },
      {
        "domain": "phys_em",
        "detail": "Electrostatic field E = -∇φ pointing from high to low electric potential and pressure-gradient winds -∇p/ρ driving atmospheric weather systems.",
        "detail_ja": "電位から静電場を導く E = -∇φ、および気圧配置から風を駆動する気圧傾度力 -∇p/ρ。"
      },
      {
        "domain": "eng_signal",
        "detail": "Sobel and Canny image intensity gradients ∇I(x,y) detecting sharp object edges and surface normals in computer vision.",
        "detail_ja": "画像の輝度勾配ベクトル ∇I(x,y) によるエッジ検出（Sobel/Canny法）と3次元形状の法線推定。"
      }
    ]
  }
,
  "chg_divergence": {
    "essence": "Divergence quantifies local source and sink flux density, expressing every physical conservation law via ∂_t ρ + ∇·J = 0.",
    "essence_ja": "発散は各点における流束の湧き出し・吸い込み密度を定量化し、連続の式 ∂_t ρ + ∇·J = 0 によって質量・電荷・エネルギーの局所保存則を記述する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Gauss's laws ∇·E = ρ/ε_0 and ∇·B = 0 linking electric flux out of closed surfaces to enclosed charge and ruling out isolated magnetic monopoles.",
        "detail_ja": "電場の湧き出しを電荷密度に結びつけるガウスの法則 ∇·E = ρ/ε_0 と、磁気単極子の非存在を表す ∇·B = 0。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Incompressibility constraint ∇·u = 0 in liquid hydrodynamics and Eulerian mass continuity ∂_t ρ + ∇·(ρu) = 0 in compressible aerodynamics.",
        "detail_ja": "液体力学における非圧縮条件 ∇·u = 0 と、圧縮性流体における質量保存の連続方程式 ∂_t ρ + ∇·(ρu) = 0。"
      }
    ]
  },
  "chg_curl": {
    "essence": "Curl captures infinitesimal rotational circulation, governing fluid vorticity, magnetic induction, and electromagnetic wave coupling.",
    "essence_ja": "回転（curl）はベクトル場の局所的な渦循環を取り出し、流体の渦度力学と電磁誘導・電磁波伝播の結合メカニズムを記述する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Faraday's law ∇×E = -∂_t B and Ampère–Maxwell's law ∇×B = μ_0 J + μ_0 ε_0 ∂_t E interlocking curling electric and magnetic fields into light waves.",
        "detail_ja": "ファラデーの誘導則 ∇×E = -∂_t B とアンペール＝マクスウェル則 ∇×B = μ_0 J + μ_0 ε_0 ∂_t E の連鎖による電磁波（光）の生成。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Vorticity ω = ∇×u tracking wingtip aircraft vortices, cyclones, and turbulent vortex-tube stretching.",
        "detail_ja": "速度場の回転としての渦度 ω = ∇×u による航空機翼端渦・台風サイクロン・乱流渦管引き伸ばしの解析。"
      }
    ]
  },
  "chg_improper_integral": {
    "essence": "Improper integrals tame unbounded domains and integrable singularities, enabling continuous Fourier/Laplace transforms and long-range potentials.",
    "essence_ja": "広義積分は無限遠領域や特異点近傍の積分を極限として確定させ、積分変換・正規分布全確率・長距離ポテンシャル計算を可能にする。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Escape-velocity gravitational work ∫_R^∞ (GMm/r²) dr = GMm/R and Coulomb potential energy referenced to spatial infinity.",
        "detail_ja": "地表 R から無限遠までの重力仕事 ∫_R^∞ (GMm/r²) dr = GMm/R の算出による宇宙脱出速度の決定。"
      },
      {
        "domain": "bio_med",
        "detail": "Pharmacokinetic total drug exposure AUC = ∫_0^∞ C(t) dt measuring complete bioavailability from dosing to full metabolic clearance.",
        "detail_ja": "薬物動態学において投与から完全消失までの血中濃度曲線下面積 AUC = ∫_0^∞ C(t) dt を計算する生物学的利用能評価。"
      }
    ]
  },
  "chg_transport_plan": {
    "essence": "Transport plans relax rigid one-to-one assignments into joint coupling measures, turning optimal resource matching into convex linear programming.",
    "essence_ja": "輸送計画は厳格な1対1写像を直積空間上の結合測度へと緩和し、質量分割を含む最適マッチング問題を凸線形計画問題へ変換する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Supply-chain logistics and Kantorovich linear-programming matching between multi-factory production capacities μ and multi-city demands ν.",
        "detail_ja": "複数工場の供給分布 μ から複数都市の需要分布 ν へ総輸送コストを最小化するサプライチェーン最適配分計画。"
      },
      {
        "domain": "cs_ai",
        "detail": "Sinkhorn entropic-regularized transport plans aligning unpaired word embeddings across languages and single-cell developmental trajectories.",
        "detail_ja": "シンクホーン正則化輸送計画を用いた教師なし多言語単語埋め込みアライメントおよび単一細胞発生軌跡の対応付け。"
      }
    ]
  },
  "chg_ae_diff": {
    "essence": "Almost-everywhere differentiability guarantees that Lipschitz and bounded-variation models admit classical tangent linearizations outside negligible creases.",
    "essence_ja": "概微分可能性は折れ角を持つリプシッツ関数や単調モデルが零集合を除き古典的接空間を持つことを保証し、非滑らか最適化と幾何測度論を支える。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Justification of gradient-based training and automatic differentiation on piecewise-smooth deep architectures (ReLU, MaxPool, LeakyReLU).",
        "detail_ja": "ReLUやMaxPoolを含む区分的リプシッツ深層ニューラル網において確率 1 で勾配計算が有効であることの理論保証。"
      },
      {
        "domain": "econ_fin",
        "detail": "Almost-everywhere existence of marginal shadow prices on concave value functions and Lipschitz payoff envelopes in dynamic programming.",
        "detail_ja": "動的計画法のリプシッツ価値関数や凹効用包絡線においてほとんど至るところ限界潜在価格（微分）が存在することの保証。"
      }
    ]
  },
  "chg_real_analytic_fn": {
    "essence": "Real-analyticity enforces global rigidity: local Taylor coefficients in any tiny region uniquely determine the field throughout connected space.",
    "essence_ja": "実解析関数は局所と大域を強固に結びつけ、微小領域でのテイラー展開データだけから連結領域全体の場を一意に決定（解析接続）する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Analyticity of electrostatic and gravitational potentials in source-free vacuum, enabling multipole expansions and unique continuation from boundary sensors.",
        "detail_ja": "電荷のない真空領域での静電・重力ポテンシャルの実解析性に基づく多重極展開と逆問題の一意接続。"
      },
      {
        "domain": "eng_signal",
        "detail": "Bandlimited Paley–Wiener signals being entire real-analytic functions, allowing extrapolation and super-resolution beyond observed time windows.",
        "detail_ja": "帯域制限信号が実軸上で実解析関数となる性質を利用した観測区間外への信号外挿とサンプリング復元。"
      }
    ]
  },
  "chg_jacobian": {
    "essence": "The Jacobian matrix encodes multivariable local sensitivity and volume distortion, driving inverse kinematics, Newton solvers, and normalizing flows.",
    "essence_ja": "ヤコビ行列は多変数写像の局所感度と体積変化率を一括記述し、ロボット逆運動学・非線形連立方程式求解・確率密度変数変換を駆動する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Robotic manipulator Jacobian J(θ) mapping joint angular velocities θ̇ to end-effector 3D velocities v = J(θ)θ̇ and identifying kinematic singularities.",
        "detail_ja": "ロボットアームの関節角速度を先端速度へ変換するマニピュレータ・ヤコビ行列 v = J(θ)θ̇ と特異姿勢の検出。"
      },
      {
        "domain": "cs_ai",
        "detail": "Exact log-likelihood training of generative Normalizing Flows via the change-of-variables log-determinant log |det J_f(x)|.",
        "detail_ja": "生成AIの正規化フロー（Normalizing Flows）における変数変換のヤコビ行列式対数 log |det J_f(x)| を用いた厳密対数尤度計算。"
      },
      {
        "domain": "cs_algo",
        "detail": "Multidimensional Newton–Raphson iteration x_{k+1} = x_k - J_F(x_k)^{-1} F(x_k) for power-grid load flow and chemical equilibrium solvers.",
        "detail_ja": "ヤコビ行列の線形求解 J_F Δx = -F を反復する多変数ニュートン法による電力潮流計算・化学平衡ソルバー。"
      }
    ]
  },
  "chg_elliptic_op": {
    "essence": "Elliptic differential operators model steady-state spatial equilibrium, smoothing rough source terms instantaneously in every direction.",
    "essence_ja": "楕円型微分作用素は空間的な定常釣合いを記述し、粗い外力や不均質媒質に対しても内部で解を全方位へ滑らかに均質化する。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Electrical Impedance Tomography (EIT) governed by the variable-conductivity elliptic operator -∇·(σ(x)∇u) = 0 for non-invasive lung ventilation imaging.",
        "detail_ja": "生体内の導電率分布 σ(x) を持つ楕円型方程式 -∇·(σ(x)∇u) = 0 の境界計測から肺換気画像を非侵襲再構成する電気インピーダンスCT。"
      },
      {
        "domain": "earth_astro",
        "detail": "Darcy groundwater seepage -∇·(K(x)∇h) = f through heterogeneous porous rock aquifers in hydrogeology and reservoir simulation.",
        "detail_ja": "不均質透水係数テンソル K(x) を持つ多孔質帯水層内の地下水定常浸透流を支配する楕円型ダルシー方程式。"
      }
    ]
  },
  "chg_heat_eq": {
    "essence": "The heat equation governs diffusive equalization across nature, finance, and data science, erasing high-frequency jaggedness irreversibly over time.",
    "essence_ja": "熱伝導方程式は温度・分子濃度・確率密度の拡散均質化を支配し、高周波の激しい凹凸を時間とともに不可逆的に平滑化する。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Thermal conduction in semiconductor heat sinks, turbine blades, and planetary crust cooling governed by Fourier diffusion ∂_t T = κ ΔT.",
        "detail_ja": "半導体チップの放熱設計、タービン翼の熱応力解析、地球地殻の冷却年代推定を担うフーリエ熱拡散 ∂_t T = κΔT。"
      },
      {
        "domain": "econ_fin",
        "detail": "Black–Scholes option-pricing PDE transforming under logarithmic stock-price coordinates directly into the classical 1D heat equation.",
        "detail_ja": "対数株価への変数変換によって1次元熱伝導方程式そのものへ帰着されるブラック＝ショールズ・オプション価格方程式。"
      },
      {
        "domain": "eng_signal",
        "detail": "Gaussian scale-space image pyramids and anisotropic Perona–Malik diffusion smoothing noise while preserving structural boundaries.",
        "detail_ja": "画像を熱拡散時間 t で段階的にぼかすガウス・スケールスペース解析と異方性拡散ノイズ除去。"
      }
    ]
  },
  "chg_wave_eq": {
    "essence": "The wave equation propagates energy and information coherently at finite speed c, enforcing relativistic causality and acoustic resonance.",
    "essence_ja": "波動方程式は有限速度 c でエネルギーと情報をコヒーレントに伝播させ、音響共鳴・地震探査・相対論的因果律のすべてを統べる。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Full-waveform seismic inversion solving 3D elastic and acoustic wave equations ∂_t² u = c(x)² Δu to map Earth's mantle and oil reservoirs.",
        "detail_ja": "3次元波動方程式の逆解析によって地球内部マントル構造や地下資源層を可視化する地震波フルウェーブフォーム・インバージョン。"
      },
      {
        "domain": "art_music",
        "detail": "Concert-hall architectural acoustics and musical instrument standing-wave resonances governed by d'Alembert's wave equation.",
        "detail_ja": "コンサートホールの音響残響シミュレーションおよび弦楽器・管楽器の倍音定在波設計。"
      },
      {
        "domain": "phys_em",
        "detail": "Free-space electromagnetic wave equations ∂_t² E = c² ΔE with c = 1/√(μ_0 ε_0) underpinning radio, radar, optical fiber, and laser physics.",
        "detail_ja": "光速 c = 1/√(μ_0 ε_0) を導き無線通信・レーダー・レーザー光学を支える電磁波の波動方程式。"
      }
    ]
  },
  "chg_weak_deriv": {
    "essence": "Weak derivatives extend calculus via test-function duality to kinked interfaces, shock waves, and finite-element meshes where classical derivatives fail.",
    "essence_ja": "弱導関数は試験関数との部分積分双対性によって折れ角や界面を持つ場へ微分を拡張し、有限要素法（FEM）シミュレーションの基礎を与える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Piecewise-linear hat basis functions in Finite Element Method (FEM) structural solvers, which lack classical 2nd derivatives yet possess square-integrable weak gradients.",
        "detail_ja": "建築・機械構造解析の有限要素法（FEM）で用いられる区分線形テント基底関数（古典2階微分を持たずL²弱勾配を持つ）による数値計算。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Rankine–Hugoniot shock-wave jump conditions in supersonic aerodynamics derived directly from weak distributional derivatives of conservation laws.",
        "detail_ja": "超音速衝撃波の不連続面におけるランキン＝ユゴニオ接続条件の弱微分（保存則の超関数微分）からの導出。"
      }
    ]
  },
  "chg_equilibrium_pt": {
    "essence": "Equilibrium points define the steady operating states of physical, biological, and economic systems around which feedback control operates.",
    "essence_ja": "平衡点は物理・生体・経済システムが変化せず静止する定常動作点を与え、あらゆる線形化設計とフィードバック制御の基準点となる。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Five Lagrange equilibrium points (L1–L5) of the restricted three-body problem where James Webb Space Telescope stations with minimal fuel.",
        "detail_ja": "太陽・地球の重力と遠心力が釣り合う制限三体問題のラグランジュ平衡点（ジェイムズ・ウェッブ宇宙望遠鏡が駐留するL2点など）。"
      },
      {
        "domain": "bio_med",
        "detail": "Disease-free vs. endemic equilibria of SIR epidemiological models separated by the basic reproduction threshold R_0 = 1.",
        "detail_ja": "感染症数理モデルにおいて基本再生産数 R_0 = 1 を境に切り替わる「感染終息平衡点」と「エンデミック（常在）平衡点」。"
      }
    ]
  },
  "chg_periodic_orbit": {
    "essence": "Periodic orbits capture closed cyclic dynamics, enabling orbital mission design, frequency synchronization, and Floquet stability analysis.",
    "essence_ja": "周期軌道は閉じた反復サイクルを記述し、宇宙探査機のハロ軌道設計・概日リズム同期・フロケ乗数による周期安定性解析を可能にする。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Three-dimensional periodic Halo and Near-Rectilinear Halo Orbits (NRHO) used by lunar gateway spacecraft around Earth–Moon Lagrange points.",
        "detail_ja": "月周回有人拠点ゲートウェイなどで利用される地球―月系三体問題の3次元周期ハロ軌道（NRHO）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Gutzwiller periodic-orbit trace theory reconstructing quantum energy spectra of chaotic billiards and atoms from classical periodic orbits.",
        "detail_ja": "古典力学系の周期軌道の和から量子カオス系のエネルギー準位密度を復元するグッツヴィラー周期軌道理論。"
      }
    ]
  },
  "chg_strange_attractor": {
    "essence": "Chaotic attractors explain how simple deterministic laws generate bounded yet aperiodic, long-term unpredictable fractal dynamics.",
    "essence_ja": "カオス・アトラクタは少自由度の決定論的方程式から有界かつ非周期的で長期予測不可能なフラクタル変動が生まれる機構を解明する。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Lorenz's convective atmospheric attractor demonstrating fundamental ~2-week deterministic weather predictability limits and motivating ensemble forecasting.",
        "detail_ja": "大気対流のローレンツ・アトラクタによる決定論的気象予測の限界解明とアンサンブル気象予報への転換。"
      },
      {
        "domain": "phys_em",
        "detail": "Chua's chaotic electronic circuit and chaotic laser cavities exploited for physical hardware random-number generation and optical secure communications.",
        "detail_ja": "チュアのカオス電子回路やカオス半導体レーザーを用いた高速物理乱数生成と光カオス秘匿通信。"
      }
    ]
  },
  "chg_measure_preserving": {
    "essence": "Measure-preserving transformations model conservative dynamics and stationary stochastic shifts where statistical equilibrium probabilities remain invariant.",
    "essence_ja": "保測変換は相空間体積や定常確率分布を不変に保つ時間発展を定式化し、保存力学系と定常時系列解析の共通言語を与える。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Hamiltonian microstate evolution preserving Gibbs canonical equilibrium measure exp(-βH) dq dp across statistical mechanics.",
        "detail_ja": "ギブスのカノニカル平衡測度 exp(-βH) dq dp を時間不変に保つハミルトン相空間フロー。"
      },
      {
        "domain": "cs_algo",
        "detail": "Symplectic volume-preserving integrators (leapfrog/Verlet) preventing artificial energy drift in million-year planetary simulations and Hamiltonian Monte Carlo (HMC).",
        "detail_ja": "超長期惑星軌道計算やベイズ推論のハミルトニアン・モンテカルロ法（HMC）で数値的体積膨張を防ぐ保測リープフロッグ積分器。"
      }
    ]
  },
  "chg_laplace_transform": {
    "essence": "The Laplace transform converts linear differential/convolution systems into rational s-domain transfer functions, powering modern feedback control.",
    "essence_ja": "ラプラス変換は線形微分方程式と畳み込み積分を s 領域の有理伝達関数 H(s) へと代数化し、現代制御工学と回路過渡解析を駆動する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Transfer-function pole-zero placement H(s) = Y(s)/U(s) ensuring closed-loop stability (poles in Re(s) < 0) in autopilot and industrial PID controllers.",
        "detail_ja": "伝達関数 H(s) の極配置（複素左半平面 Re(s) < 0）による航空機オートパイロットや産業用PIDフィードバック制御系の安定設計。"
      },
      {
        "domain": "phys_em",
        "detail": "Symbolic s-domain impedance Z(s) (R, sL, 1/sC) solving RLC transient surges and switching power-electronics responses algebraically.",
        "detail_ja": "複素インピーダンス（R, sL, 1/sC）を用いた電気回路のスイッチング過渡応答とサージ電圧の代数的解析。"
      }
    ]
  },
  "chg_euler_lagrange_op": {
    "essence": "The Euler–Lagrange operator extracts governing field and motion equations automatically from any symmetry-invariant action or energy integral.",
    "essence_ja": "オイラー＝ラグランジュ作用素は対称性を持つ単一のエネルギー・作用汎関数から運動方程式や場の方程式を座標系を問わず自動導出する。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Einstein's gravitational field equations, Maxwell's equations, and Yang–Mills gauge equations all arising as Euler–Lagrange stationarity of action functionals.",
        "detail_ja": "アインシュタイン＝ヒルベルト作用やヤン＝ミルズ作用のオイラー＝ラグランジュ停留条件としての重力場方程式と素粒子ゲージ場方程式の統一導出。"
      },
      {
        "domain": "eng_signal",
        "detail": "Robotic multi-body dynamics in generalized joint coordinates q derived systematically from kinetic-minus-potential Lagrangian L = T - V without constraint forces.",
        "detail_ja": "拘束力を消去した一般化関節座標 q で多関節ロボットの運動方程式を自動生成するオイラー＝ラグランジュ力学モデリング。"
      }
    ]
  },
  "chg_exterior_deriv": {
    "essence": "The exterior derivative unifies vector differential operators coordinate-independently while d² = 0 encodes conservation laws, gauge potentials, and cohomology.",
    "essence_ja": "外微分 d は勾配・回転・発散を多様体上で座標不変に統合し、d² = 0 によってゲージポテンシャルの存在と空間のトポロジー不変量を導く。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Covariant 4D spacetime formulation of Maxwell's equations into two compact exterior equations: dF = 0 (yielding F = dA) and d(*F) = μ_0 J.",
        "detail_ja": "4次元時空の電磁場2形式 F を用いてマクスウェル4方程式を dF = 0（電磁ポテンシャル F = dA）と d(*F) = μ_0 J の2式へ凝縮する共変定式化。"
      },
      {
        "domain": "eng_signal",
        "detail": "Discrete Exterior Calculus (DEC) on triangle/tetrahedral 3D meshes preserving exact d² = 0 conservation properties in computer graphics and electromagnetics.",
        "detail_ja": "3DCG曲面メッシュや数値電磁界解析において d² = 0 の幾何学的保存則を離散格子のまま厳密保持する離散外微分（DEC）。"
      }
    ]
  },
  "chg_harmonic_fn": {
    "essence": "Harmonic functions represent equilibrium potentials free of internal sources, linking Laplace boundary problems, conformal maps, and random walks.",
    "essence_ja": "調和関数は内部に湧き出しを持たない完全釣合いポテンシャルを表し、境界値問題・複素正則関数・ランダムウォーク到達確率を直結する。",
    "items": [
      {
        "domain": "phys_fluid",
        "detail": "Irrotational incompressible potential flow u = ∇φ around airfoils where velocity potential φ satisfies Laplace's harmonic equation Δφ = 0.",
        "detail_ja": "翼周りの渦なし非圧縮ポテンシャル流 u = ∇φ における調和速度ポテンシャル Δφ = 0 による揚力・流線解析。"
      },
      {
        "domain": "eng_signal",
        "detail": "3D mesh harmonic parameterization, Poisson image seamless cloning/editing, and harmonic collision-free robot path planning.",
        "detail_ja": "ポアソン画像合成（シームレス編集）、3Dポリゴンメッシュの調和UV展開、および局所極小に陥らない調和ポテンシャル自律移動経路計画。"
      }
    ]
  },
  "chg_soliton": {
    "essence": "Solitons harness exact balance between nonlinear steepening and dispersion to transmit ultra-stable localized pulses across vast distances.",
    "essence_ja": "ソリトンは非線形効果と分散効果の完全な均衡によって波形崩壊を防ぎ、長距離光ファイバー通信や浅水津波の孤立波伝播を支配する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Optical solitons of the nonlinear Schrödinger equation balancing Kerr refractive nonlinearity against chromatic dispersion in transoceanic fiber-optic cables.",
        "detail_ja": "光ファイバーのカー非線形性と波長分散を相殺させて大陸間海底ケーブルでパルス波形劣化なしに伝送する光ソリトン通信。"
      },
      {
        "domain": "earth_astro",
        "detail": "KdV hydrodynamic solitary waves modeling long-distance tsunami propagation, internal ocean waves, and atmospheric morning-glory roll clouds.",
        "detail_ja": "大洋を波形を保ったまま横断する津波孤立波や海洋内部波を記述するKdV流体ソリトンモデル。"
      }
    ]
  },
  "chg_lyapunov_fn": {
    "essence": "Lyapunov functions certify nonlinear stability and regions of attraction algebraically via energy decay without integrating trajectories.",
    "essence_ja": "リアプノフ関数は非線形軌道を解くことなくエネルギー減少条件 ∇V·f < 0 のみから漸近安定性と吸引領域（安全動作範囲）を数学的に証明する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Control-Lyapunov Functions (CLFs) and sum-of-squares (SOS) safety certificates guaranteeing autonomous drones, rockets, and walking robots recover from gusts.",
        "detail_ja": "制御リアプノフ関数（CLF）を用いた自律飛行ドローン・二足歩行ロボット・ロケット姿勢制御の非線形安定化保証。"
      },
      {
        "domain": "phys_em",
        "detail": "Transient stability assessment of continental AC power grids certifying synchronous generators resynchronize safely after lightning faults.",
        "detail_ja": "落雷故障後の広域交流電力系統において同期発電機が脱調せず安定平衡へ復帰できる臨界遮断時間を判定するエネルギーリアプノフ法。"
      }
    ]
  },
  "chg_hyperbolic_eq": {
    "essence": "Hyperbolic equilibria guarantee that local nonlinear phase portraits are topologically conjugate to their linearized Jacobian flows.",
    "essence_ja": "双曲型平衡点は線形化固有値が虚軸上に乗らない構造決定的状態であり、非線形系の局所挙動がヤコビ行列の線形フローと位相共役になることを保証する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Justification of Jacobian state-space linearization ẋ = Ax + Bu around operating trim points in flight control and chemical reactor stabilization.",
        "detail_ja": "航空機の巡航トリム点や化学反応器の定常動作点が双曲型であることに基づく状態空間線形化制御設計の妥当性保証。"
      },
      {
        "domain": "chem_mat",
        "detail": "Transition-state saddle points (index-1 hyperbolic equilibria) on molecular potential energy surfaces governing Arrhenius chemical reaction rates.",
        "detail_ja": "分子ポテンシャルエネルギー曲面上の指数1双曲型鞍点（遷移状態）による化学反応経路と反応速度定数の決定。"
      }
    ]
  },
  "chg_lyapunov_exp": {
    "essence": "Lyapunov exponents measure asymptotic exponential divergence of nearby trajectories, setting the hard time horizon of predictability in chaotic systems.",
    "essence_ja": "リアプノフ指数は隣接軌道の指数的乖離率を定量化し、カオス判定の厳密指標と決定論的予測可能時間 T ≈ (1/λ_max) ln(Δ/ε) を与える。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Leading Lyapunov exponents of global weather models (~0.35–0.5 day⁻¹) quantifying error doubling every ~1.5–2 days and breeding ensemble perturbations.",
        "detail_ja": "数値気象予報モデルの最大リアプノフ指数による初期誤差倍増時間（約1.5〜2日）の定量化とアンサンブル摂動生成。"
      },
      {
        "domain": "cs_ai",
        "detail": "Edge-of-chaos initialization (λ_max ≈ 0) in recurrent neural networks and reservoir computing preventing both vanishing and exploding backpropagated gradients.",
        "detail_ja": "リカレントニューラル網やリザバー計算において勾配消失（λ < 0）と勾配爆発（λ > 0）の境界（λ ≈ 0：カオスの縁）を狙う重み初期化。"
      }
    ]
  },
  "chg_maximal_fn": {
    "essence": "Vitali fine coverings extract pairwise-disjoint small balls capturing full Lebesgue measure, forming the geometric engine behind almost-everywhere differentiation and multi-scale density theorems.",
    "essence_ja": "ヴィタリ細密被覆から互いに素な小球族を抽出して測度を漏れなく捉える構成は、ルベーグ微分定理・密度定理・マルチスケール実解析の幾何学エンジンとなる。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Vitali and Besicovitch covering lemmas proving Lebesgue's differentiation theorem, Rademacher's a.e. differentiability of Lipschitz maps, and weak-(1,1) maximal bounds.",
        "detail_ja": "ルベーグの微分定理、リプシッツ写像のラデマッハー概微分可能性、および弱 (1,1) 型極大評価を導く実解析の基盤被覆構成。"
      },
      {
        "domain": "eng_signal",
        "detail": "Multi-scale adaptive ball decompositions and non-overlapping local patch selection in geometric measure reconstruction and image denoising.",
        "detail_ja": "幾何学的測度復元や適応パッチ画像処理において、局所特徴スケールに応じた互いに重ならない代表球を抽出するマルチスケール分解。"
      }
    ]
  }
};
