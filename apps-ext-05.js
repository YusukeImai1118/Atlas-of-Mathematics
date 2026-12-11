window.MATH_ATLAS_APPS_EXT_05 = {
  "fn_injective": {
    "essence": "Injectivity guarantees zero collisions between distinct inputs, making lossless data recovery, unique addressing, and collision-free state identification mathematically possible.",
    "essence_ja": "異なる入力が決して同じ出力へ衝突しないことを保証し、無損失データ復元・一意な識別子割当・情報の非消失性を数学的に担保する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Unique primary keys in relational databases, UUID/ULID generation, and lossless prefix-free Huffman/arithmetic encodings that admit unique decoding.",
        "detail_ja": "データベースの主キー制約や一意ID設計、および一意復号可能性を保証するハフマン符号・算術圧縮などの無損失符号化。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Collision-resistance design goals in cryptographic commitments and digital signatures, where finding any violation of injectivity x₁ ≠ x₂ with H(x₁) = H(x₂) breaks authenticity.",
        "detail_ja": "電子署名やコミットメント方式における衝突耐性（異なるメッセージが同じダイジェストに衝突する単射性の破れを計算量的に封じる設計）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Identifiability in sensor arrays and inverse tomography: forward measurement maps must be injective on sparse or structured signal classes so distinct objects cannot cast identical measurements.",
        "detail_ja": "センサー計測や医用断層撮影におけるモデルの識別可能性（異なる内部構造が同一の観測データを生まないための単射条件）。"
      }
    ]
  },
  "fn_surjective": {
    "essence": "Surjectivity ensures full reachability across a target state space—guaranteeing that every desired output configuration, control state, or quotient class can actually be realized.",
    "essence_ja": "目標とする空間のあらゆる状態に必ず到達できる「完全到達可能性（可制御性）」を保証し、漏れのない分類や冗長性のある耐故障表現を支える。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Controllability of robotic arms, spacecraft thrusters, and linear state-space systems: the input-to-state map must be surjective onto the target state space so every posture is reachable.",
        "detail_ja": "ロボットアームや宇宙機姿勢制御における可制御性（制御入力から状態空間への到達写像が全射であり、任意の目標姿勢を実現できる条件）。"
      },
      {
        "domain": "bio_med",
        "detail": "Degeneracy of the genetic code: a surjective map from 64 mRNA nucleotide triplets onto 20 amino acids and stop signals buffers proteins against single-base point mutations.",
        "detail_ja": "64種のコドンから20種のアミノ酸への全射写像としての遺伝暗号（複数の入力が同じアミノ酸を出力する縮重性が突然変異への耐性を生む）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Canonical quotient projections X → X/∼ partitioning spaces into equivalence classes, orbifolds, and gauge orbits across topology and algebra.",
        "detail_ja": "同値関係による商空間への標準射影 X → X/∼（位相空間の貼り合わせ、商群、物理のゲージ軌道を構成する普遍的な全射）。"
      }
    ]
  },
  "fn_bijection": {
    "essence": "Bijections establish exact lossless equivalence between two representations, allowing reversible encryption, coordinate transformations, and conservation of combinatorial information.",
    "essence_ja": "2つの集合や表現の間に情報の欠落も重複もない完全な同型対応を確立し、可逆暗号・座標変換・組合せ論的数え上げを可能にする。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Block ciphers such as AES acting as keyed bijections (permutations) on {0,1}¹²⁸ so every ciphertext decrypts uniquely back to its exact plaintext.",
        "detail_ja": "128ビット空間上の鍵付き全単射（置換）として設計されるAESブロック暗号（すべての暗号文が曖昧さなくただ一つの平文へ復号可能）。"
      },
      {
        "domain": "phys_classical",
        "detail": "Liouville phase-space time-evolution maps φ_t : (q_0, p_0) ↦ (q_t, p_t) in Hamiltonian mechanics, forming smooth volume-preserving bijections (diffeomorphisms) expressing microscopic reversibility.",
        "detail_ja": "ハミルトン力学の相空間における時間発展写像（初期状態と時刻 t の状態を1対1に結ぶ体積保存全単射であり、微視的可逆性を体現）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Normalizing Flows (RealNVP, Glow) in generative AI constructing trainable bijections between simple Gaussian noise and complex image/molecular distributions with exact tractable likelihoods.",
        "detail_ja": "単純なガウス分布と複雑な画像・分子分布を可逆なニューラル全単射で結び、厳密な尤度計算を可能にする生成AI「正規化フロー」。"
      }
    ]
  },
  "fn_implicit_fn": {
    "essence": "Whenever a constraint Jacobian is nonsingular, implicit functions locally convert coupled equilibrium equations F(x, y) = 0 into smooth response curves y = g(x) and computable sensitivities.",
    "essence_ja": "拘束条件のヤコビ行列が正則である限り、複雑に絡み合った釣り合い式 F(x, y) = 0 を局所的に滑らかな応答関数 y = g(x) と感度微分へ変換する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Comparative statics in general equilibrium and macroeconomics: differentiating implicit market-clearing equations F(prices, policy) = 0 to measure how tax or interest-rate shifts move equilibrium prices.",
        "detail_ja": "一般均衡理論・マクロ経済学の比較静学（市場清算条件 F(価格, 政策) = 0 から陰関数微分によって税率や金利変更に対する均衡価格の感度を算出）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Deep Equilibrium Models (DEQs) and implicit differentiation through optimization layers, computing exact backpropagation gradients without storing unrolled solver iterations in GPU memory.",
        "detail_ja": "深層均衡モデル（DEQ）や最適化層の陰関数微分による逆伝播（反復ソルバーの途中経過をメモリ保存せずに不動点方程式から厳密勾配を直接計算）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Signed Distance Functions (SDFs) and implicit CAD/level-set surfaces F(x,y,z) = 0 representing smooth 3D industrial parts, fluid interfaces, and neural implicit surfaces.",
        "detail_ja": "陰関数曲面 F(x,y,z) = 0（符号付き距離関数 SDF やレベルセット法）による高精度3D CADモデリング・流体界面追跡・神経陰関数表現。"
      }
    ]
  },
  "fn_rational_fn": {
    "essence": "Quotients of polynomials capture poles, zeros, and asymptotic saturation using only elementary arithmetic, making them the universal language of system transfer functions and Padé approximants.",
    "essence_ja": "四則演算のみで「零点（遮断）」と「極（共鳴）」および漸近飽和を表現できるため、線形システムの伝達関数や高精度有理近似の普遍言語となる。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "IIR digital filters and analog RLC control transfer functions H(s) = P(s)/Q(s), where numerator roots block unwanted frequencies and denominator poles shape resonant response.",
        "detail_ja": "アナログRLC回路・IIRデジタルフィルタ・自動制御系の伝達関数 H(s) = P(s)/Q(s)（分子の零点で特定周波数を遮断し、分母の極で共振・応答速度を設計）。"
      },
      {
        "domain": "bio_med",
        "detail": "Michaelis-Menten enzyme kinetics v = V_max [S]/(K_m + [S]) and Hill receptor-binding curves modeling saturating biological reactions.",
        "detail_ja": "酵素反応速度のミカエリス＝メンテン式 v = V_max [S]/(K_m + [S]) や受容体結合のヒル式など、飽和現象を持つ生化学反応の基本モデル。"
      },
      {
        "domain": "eng_signal",
        "detail": "NURBS (Non-Uniform Rational B-Splines) in aerospace and automotive CAD, where rational weights allow exact representation of circles, cylinders, and conic sections impossible with pure polynomials.",
        "detail_ja": "航空機・自動車設計の標準であるNURBS曲面（多項式だけでは厳密に描けない真円や円錐曲線を、有理関数の重み付き商によって誤差ゼロで表現）。"
      }
    ]
  },
  "fn_logarithm": {
    "essence": "Logarithms turn multiplication into addition and compress vast multi-order-of-magnitude ranges into linear additive units of information, entropy, and human sensory perception.",
    "essence_ja": "掛け算を足し算に変換し、何桁にもわたる巨大なスケール差を人間やアルゴリズムが扱える加法的な情報量・エントロピー・感覚尺度へと線形圧縮する。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Boltzmann-Gibbs-Shannon entropy S = k_B ln W and -∑ p_i log p_i, ensuring that two independent systems with W₁ · W₂ microstates have strictly additive total entropy S₁ + S₂.",
        "detail_ja": "独立な複合系の状態数の積 W₁・W₂ を加法的なエントロピー和 S₁ + S₂ へと変換するボルツマンの式 S = k_B ln W とシャノン情報量。"
      },
      {
        "domain": "cs_ai",
        "detail": "Log-likelihood maximization and cross-entropy loss in machine learning, preventing numerical underflow across products of millions of probabilities while convexifying exponential families.",
        "detail_ja": "機械学習における対数尤度最大化と交差エントロピー損失（数百万個の確率の積による数値アンダーフローを防ぎ、和の勾配計算へ帰着）。"
      },
      {
        "domain": "bio_med",
        "detail": "Weber-Fechner psychophysical scaling of human hearing (decibels) and vision (stellar magnitudes), alongside chemical pH = -log₁₀[H⁺] physiological buffering.",
        "detail_ja": "音の大きさ（デシベル）や明るさに対する人間の対数的感覚特性（ウェーバー＝フェヒナー則）、および血液や溶液の水素イオン指数 pH。"
      }
    ]
  },
  "fn_hyperbolic": {
    "essence": "Hyperbolic functions govern hanging cables, relativistic velocity addition, boundary-layer decay, and smooth saturating switches by blending growing and decaying exponentials symmetrically.",
    "essence_ja": "増大する指数関数と減衰する指数関数を対称に組み合わせることで、重力下の懸垂線・相対論のローレンツ変換・孤立波・滑らかな飽和スイッチを記述する。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Catenary curve y = a cosh(x/a) of hanging power lines and suspension cables, inverted in Gaudí's Sagrada Família and the Gateway Arch to bear pure compression with zero bending torque.",
        "detail_ja": "送電線や吊り鎖が描く懸垂線 y = a cosh(x/a)、およびそれを上下反転させて曲げモーメントをゼロにしたガウディ建築やゲートウェイ・アーチの構造設計。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Lorentz boosts parameterized as hyperbolic rotations via rapidity φ (v/c = tanh φ, γ = cosh φ), making relativistic collinear velocity composition simple rapidity addition φ₁ + φ₂.",
        "detail_ja": "特殊相対性理論におけるラピディティ φ を用いたローレンツ変換の双曲回転表示（v/c = tanh φ とおくことで相対論的速度合成が単純な足し算 φ₁ + φ₂ になる）。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Dispersion relation ω² = gk tanh(kh) of ocean surface waves from deep to shallow water, and exact sech²(x − ct) solitary tsunami/optical KdV soliton profiles.",
        "detail_ja": "水深 h を考慮した海洋波の分散関係式 ω² = gk tanh(kh)、および波形を崩さず長距離伝播するKdV孤立波（ソリトン）の厳密波形 sech²。"
      },
      {
        "domain": "cs_ai",
        "detail": "tanh(x) gating activations in LSTMs/GRUs and mean-field Ising magnetization equation m = tanh(βJm) in statistical physics and Boltzmann machines.",
        "detail_ja": "ニューラルネットワーク（LSTM等）の有界ゼロ中心活性化関数 tanh(x)、および強磁性体イジング模型の平均場自己無撞着方程式 m = tanh(βJm)。"
      }
    ]
  },
  "fn_fourier_series": {
    "essence": "Fourier series diagonalize periodic boundary-value problems into discrete harmonic modes, compressing smooth periodic signals into rapidly decaying spectral coefficients.",
    "essence_ja": "周期境界条件を持つ微分方程式や反復波形を離散的な倍音モードへ対角化し、滑らかな周期現象を少数のフーリエ係数へと高効率に凝縮する。",
    "items": [
      {
        "domain": "art_music",
        "detail": "Harmonic overtone spectrum determining acoustic timbre across string, wind, and vocal instruments, as well as additive digital synthesizer tone generation.",
        "detail_ja": "弦楽器・管楽器・歌声の音色を決定づける整数次倍音の振幅スペクトル構造、および加算合成シンセサイザーの音響生成。"
      },
      {
        "domain": "chem_mat",
        "detail": "3D Fourier series synthesis of crystal electron density ρ(r) = V⁻¹ ∑_G F_G e^{iG·r} from discrete X-ray diffraction Bragg reflections in structural biology and materials science.",
        "detail_ja": "X線結晶構造解析において離散的なブラッグ回折斑点データ F_G から結晶内の3次元電子密度分布 ρ(r) を復元するフーリエ級数合成。"
      },
      {
        "domain": "earth_astro",
        "detail": "Harmonic tidal prediction summing lunar/solar periodic constituents, and seasonal/diurnal climate cycle decomposition in meteorology and oceanography.",
        "detail_ja": "月や太陽の公転・自転周期に対応する調和分潮の重ね合わせによる港湾の潮位予測、および気候データの年周期・日周期成分抽出。"
      }
    ]
  },
  "fn_dirichlet_kernel": {
    "essence": "The Dirichlet kernel embodies ideal brick-wall frequency truncation, explaining both diffraction interference patterns from periodic slits and Gibbs overshoot ringing near sharp edges.",
    "essence_ja": "理想的な矩形周波数打ち切りを実空間で表す積分核であり、回折格子の干渉縞強度分布と不連続エッジ近傍のギブズ振動現象の双方を厳密に説明する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "N-slit optical diffraction grating and phased-array radar antenna radiation pattern |D_N(k d sin θ)|², producing razor-sharp principal interference peaks of height (2N+1)² flanked by sidelobes.",
        "detail_ja": "N本のスリットを持つ光学回折格子やフェーズドアレイ・レーダーアンテナの指向性放射パターン（主極大の鋭い干渉ピークとサイドローブ構造がディリクレ核の二乗と完全一致）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Origin of the ~8.95% Gibbs overshoot when ideal low-pass brick-wall filters truncate sharp step signals, guiding engineers toward windowed filter design.",
        "detail_ja": "理想ローパスフィルタでステップ波形を周波数打ち切りした際に約9%のオーバーシュート（ギブズ現象）が生じる数学的メカニズムの解明。"
      }
    ]
  },
  "fn_approx_identity": {
    "essence": "Approximate identities (mollifiers) provide a controlled multiscale smoothing knob ε → 0⁺ that regularizes noisy or discontinuous data into infinitely smooth fields without losing faithfulness in the limit.",
    "essence_ja": "スケール幅 ε → 0⁺ で元のデータへ収束する滑らかな軟化子（モリファイア）の畳み込みにより、不連続場やノイズ混じりの観測値を物理量を保存したまま滑らかに正則化する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Gaussian scale-space pyramid convolution G_σ * I in computer vision (SIFT/Canny edge detection) and score-based diffusion generative models smoothing data across noise scales.",
        "detail_ja": "コンピュータビジョンのガウス多重スケール空間表現 G_σ * I、および拡散モデル（画像生成AI）におけるデータ分布の連続平滑化過程。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Smoothed Particle Hydrodynamics (SPH) in astrophysics and VFX fluid simulation, replacing singular point masses by smooth mollifier kernels W_h(x − x_j) to compute pressure gradients.",
        "detail_ja": "天体衝突やCG流体計算で用いられるSPH法（粒子法：離散粒子に近似単位元カーネル W_h を畳み込んで連続的な密度場と圧力勾配を安定計算）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Friedrichs mollifiers ρ_ε * u proving density of smooth C_c^∞ functions inside L^p and Sobolev spaces W^{k,p} for partial differential equation weak-solution theory.",
        "detail_ja": "フリードリヒスの軟化子 ρ_ε * u による弱解の滑らかな近似（L^p 空間やソボレフ空間において C^∞ 関数が稠密であることの構成的証明）。"
      }
    ]
  },
  "fn_bandlimited": {
    "essence": "Bandlimited functions bridge continuous analog physics with discrete digital computation: bounded frequency support prevents rapid inter-sample oscillations so discrete samples capture 100% of the continuous wave.",
    "essence_ja": "周波数が有限帯域に制限されていることでサンプル点間の予測不能な激変が封じられ、アナログ連続波形を離散デジタル標本列へと情報損失ゼロで完全変換できる。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Digital audio (CD/studio PCM), digital photography anti-aliasing optical low-pass filters, and 5G/Wi-Fi baseband sinc-interpolation DAC reconstruction.",
        "detail_ja": "デジタルオーディオ（PCM録音）・無線ベースバンド通信・デジタルカメラ光学ローパスフィルタにおける標本化と sinc 補間によるアナログ波形の完全復元。"
      },
      {
        "domain": "earth_astro",
        "detail": "Diffraction-limited astronomical telescopes and optical microscopy (Abbe limit), where finite lens aperture strictly bandlimits spatial frequencies of recorded celestial and cellular images.",
        "detail_ja": "望遠鏡や光学顕微鏡の有限開口による空間周波数の厳密な帯域制限（アッベの回折限界）とナイキスト・ピクセル設計。"
      }
    ]
  },
  "fn_pos_def_func": {
    "essence": "Positive-definite functions characterize every valid shift-invariant covariance and similarity kernel via non-negative spectral density, uniting stochastic processes, spatial geostatistics, and kernel machine learning.",
    "essence_ja": "非負のパワースペクトル密度に対応することで、物理的に矛盾のないあらゆる定常共分散関数およびシフト不変類似度カーネルを完全に特徴づける。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Gaussian RBF, Matérn, and Random Fourier Feature kernels in Gaussian Process regression and Support Vector Machines, guaranteeing convex quadratic optimization.",
        "detail_ja": "ガウス過程回帰やSVMにおけるRBFカーネル・マテルンカーネルおよびRandom Fourier Features（グラム行列の半正定値性と最適化の凸性を保証）。"
      },
      {
        "domain": "earth_astro",
        "detail": "Kriging spatial interpolation in geostatistics, meteorology, and mineral exploration, requiring positive-definite variogram/covariance models so predicted variance is never negative.",
        "detail_ja": "気象データ同化や地下資源探査の空間統計「クリギング補間」（予測誤差分散が決して負にならないための共分散関数の正定値条件）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Wiener-Khinchin autocorrelation functions R_X(τ) = E[X(t+τ)X*(t)] of wide-sense stationary random noise in radar, communications, and optical coherence interferometry.",
        "detail_ja": "通信・レーダー雑音や光干渉計測における定常確率過程の自己相関関数 R_X(τ)（ウィーナー＝ヒンチン関係により非負パワースペクトルと双対）。"
      }
    ]
  },
  "fn_tempered_dist": {
    "essence": "Tempered distributions extend the Fourier transform beyond integrable decays to constants, pure sinusoids, periodic Dirac combs, and polynomially growing quantum propagators.",
    "essence_ja": "無限遠で減衰しない定数・純粋正弦波・周期デルタ列・多項式増大する場に対しても、シュワルツ空間との双対性によって厳密なフーリエ変換を一挙に可能にする。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Fourier transform of pure carrier waves cos(2πf_0 t) into frequency-domain Dirac delta pairs and of periodic sampling combs Ш_T into reciprocal frequency combs Ш_{1/T}.",
        "detail_ja": "減衰しない純粋搬送波 cos(2πf_0 t) のフーリエ変換（周波数軸上のデルタ対）およびサンプリングくし型関数の周波数くし型関数への変換の厳密な数学的正当化。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Momentum-space Feynman propagators (p² − m² + i0)⁻¹ and Wightman correlation functions in relativistic quantum field theory formulated rigorously as tempered distributions.",
        "detail_ja": "場の量子論におけるファインマン伝播関数 (p² − m² + i0)⁻¹ および真空期待値（ワイトマン関数）の緩増加超関数としての厳密な定式化。"
      },
      {
        "domain": "math_bridge",
        "detail": "Fundamental solutions E ∈ 𝒮'(ℝⁿ) of constant-coefficient linear PDEs P(D)E = δ constructed by dividing 1/P(iξ) in tempered distributional Fourier space.",
        "detail_ja": "定数係数偏微分方程式の基本解 P(D)E = δ を緩増加超関数のフーリエ空間における割り算によって構成する現代PDE解析の基礎。"
      }
    ]
  },
  "fn_complex_fn": {
    "essence": "Encoding two real degrees of freedom—amplitude and phase, or 2D planar coordinates—into a single complex-valued function simplifies oscillatory algebra, impedance phasors, and wave interference.",
    "essence_ja": "「振幅と位相」または「平面の2座標」を1つの複素数値関数に統合することで、三角関数の煩雑な合成を指数演算へ還元し波動干渉や交流解析を簡潔化する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Complex AC impedance Z(ω) = R + iX and complex electric-field phasors E(r)e^{-iωt} unifying resistance, inductance, capacitance, and optical interference.",
        "detail_ja": "交流回路の複素インピーダンス Z(ω) = R + iX とフェーザ表示（抵抗・コイル・コンデンサの位相差や光の干渉を複素数の四則演算だけで統一計算）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Complex probability-amplitude wavefunctions ψ(x,t) = |ψ|e^{iS/ℏ}, where complex phase gradients drive probability current and Aharonov-Bohm interference.",
        "detail_ja": "量子力学の複素波動関数 ψ(x,t)（絶対値の二乗が確率密度を与え、複素位相の空間勾配が粒子流と量子干渉縞を生み出す）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Complex baseband I/Q (In-phase / Quadrature) signal representation x_I(t) + i x_Q(t) inside every software-defined radio, smartphone modem, and coherent Doppler radar.",
        "detail_ja": "スマートフォン無線機やドップラーレーダーの内部で直交2成分を1つの複素波形として処理する複素ベースバンド I/Q 信号表現。"
      }
    ]
  },
  "fn_power_series": {
    "essence": "Complex power series reveal why real Taylor expansions mysterious stop converging (e.g., 1/(1+x²) at x = ±1 because of invisible complex poles at ±i) while powering high-precision numerical evaluation and generating functions.",
    "essence_ja": "実軸上では滑らかに見える 1/(1+x²) の級数が x=±1 で発散する理由を複素平面の極 ±i までの収束円として完全に解明し、母関数や高精度関数計算の基盤を与える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Analytic combinatorics extracting exact asymptotic runtime and tree/graph counts from the radius of convergence R and dominant complex singularity of ordinary/exponential generating power series.",
        "detail_ja": "母関数（べき級数）の収束半径 R と複素平面上の支配的特異点の位置から、アルゴリズムの平均計算量や木・グラフの漸近個数を精密導出する解析的組合せ論。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Virial and high-temperature cluster series expansions of thermodynamic partition functions, where the disk of convergence bounds the phase-transitionfree gas regime.",
        "detail_ja": "統計力学における気体のビリアル展開や高温級数展開（べき級数の収束半径が相転移を起こさない一様気体相の領域を画定）。"
      },
      {
        "domain": "earth_astro",
        "detail": "Perturbative power-series solutions in orbital eccentricity e for Keplerian planetary motion and celestial ephemeris tables.",
        "detail_ja": "惑星軌道の離心率 e に関するべき級数摂動展開による天体暦および人工衛星軌道の高精度計算。"
      }
    ]
  },
  "fn_isolated_singularity": {
    "essence": "Classifying isolated complex singularities into removable pinholes, algebraic-rate poles, and chaotic essential singularities distinguishes tame physical resonances from non-perturbative tunneling instabilities.",
    "essence_ja": "孤立特異点を「除去可能」「極」「真性特異点」に三分することで、見かけの座標特異点・物理系の共鳴極・摂動展開が不可能な非摂動効果を明確に判別する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Poles of rational transfer functions H(s) governing exponential modes e^{p_k t} vs. essential singularity e^{-sT} at ∞ representing pure transport time delay.",
        "detail_ja": "線形制御系における伝達関数の「極」（減衰・振動モード e^{p_k t}）と、無限遠で「真性特異点」をなすむだ時間要素 e^{-sT} の本質的な挙動差の解析。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Non-perturbative quantum instanton tunneling amplitudes e^{-1/g²} possessing an essential singularity at zero coupling g = 0, explaining why Feynman perturbation series in powers of g² cannot capture tunneling.",
        "detail_ja": "結合定数 g = 0 に真性特異点を持つ量子トンネル・インスタントン効果 e^{-1/g²}（g のべき級数摂動展開が恒等的に 0 となり非摂動解析が不可欠となる理由）。"
      }
    ]
  },
  "fn_residue": {
    "essence": "Residues condense global contour integrals down to local algebraic coefficients at isolated poles, transforming intractable real definite integrals, inverse transforms, and infinite lattice sums into elementary residue arithmetic.",
    "essence_ja": "大域的な周回積分を孤立特異点における −1 次係数の局所代数計算へと帰着させ、実定積分・逆変換・無限級数和を厳密に評価する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Inverse Laplace and inverse Z-transforms computed via sum of residues at system poles to obtain closed-form transient circuit and filter responses.",
        "detail_ja": "極における留数の和をとるだけで逆ラプラス変換・逆Z変換を実行し、電気回路やデジタルフィルタの時間応答波形を閉じた式で導出。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Particle propagator contour integrals in quantum field theory where the residue at the mass-shell pole p² = m² gives the physical wave-function renormalization constant Z.",
        "detail_ja": "素粒子場の理論におけるプロパゲータ積分の評価（質量殻の極 p² = m² における留数が物理粒子の波動関数くりこみ定数 Z と生成確率を直接与える）。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Matsubara discrete frequency sums T ∑_n g(iω_n) in superconductivity and condensed-matter physics evaluated exactly by contour residues against the Fermi-Dirac pole comb.",
        "detail_ja": "超伝導や物性理論における有限温度の松原周波数無限和を、フェルミ分布関数の極の留数和へと置き換えて厳密計算する標準技法。"
      }
    ]
  },
  "fn_entire": {
    "essence": "Entire functions remain singularity-free across the whole complex plane, linking growth rate at infinity directly to zero density and characterizing every bandlimited or compactly supported Fourier wave.",
    "essence_ja": "全複素平面で一切の極を持たないため、無限遠での増大度と零点の密度が直結し、有限時間パルスや帯域制限信号のフーリエ像を完全に特徴づける。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Optical phase retrieval in X-ray diffraction imaging and crystallography, where Fourier transforms of compactly supported objects are entire functions constrained by zero factorizations.",
        "detail_ja": "有限サイズの物体の回折像が複素周波数空間上の整関数になる性質を利用した、X線コヒーレント回折イメージングの位相回復アルゴリズム。"
      },
      {
        "domain": "phys_quantum",
        "detail": " Segal-Bargmann coherent-state space realizing quantum harmonic oscillator states as Gaussian-square-integrable entire holomorphic functions on phase space ℂⁿ.",
        "detail_ja": "量子光学のレーザー・コヒーレント状態を複素相空間 ℂⁿ 上のガウス重み二乗可積分な「整関数」として表現するシーガル＝バーグマン表示。"
      }
    ]
  },
  "fn_poisson_kernel": {
    "essence": "The Poisson kernel solves the Dirichlet boundary-value problem explicitly by expressing interior equilibrium fields as weighted harmonic averages of boundary sensors.",
    "essence_ja": "境界上の観測値に重み付き平均を施すだけで内部のラプラス方程式を厳密に解き、ノイズを含む境界データから滑らかな内部ポテンシャル場を再構成する。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Spherical Poisson kernel upward/downward continuation translating satellite gravity and geomagnetic field maps (GRACE/Swarm) to terrestrial and core-mantle boundary potentials.",
        "detail_ja": "人工衛星が計測した地球重力場・地磁気データを球面ポアソン核積分によって地表やコア・マントル境界のポテンシャル分布へ接続する地球物理学的解析。"
      },
      {
        "domain": "phys_em",
        "detail": "Closed-form electrostatic potential and electric-field calculation inside circular/spherical ion traps, particle-beam pipes, and coaxial shields from boundary electrode voltages.",
        "detail_ja": "粒子加速器ビームパイプや円筒・球状電極チェンバー内部の静電ポテンシャルを境界電極電圧のポアソン核積分で即座に算出する電磁設計。"
      },
      {
        "domain": "cs_ai",
        "detail": "Poisson Surface Reconstruction turning unstructured 3D LiDAR/photogrammetry point clouds with oriented normals into watertight 3D meshes, plus seamless Poisson image blending.",
        "detail_ja": "3Dスキャナの点群データから水密な3Dポリゴン曲面を生成するポアソン曲面再構成および画像合成のポアソン・ブレンディング。"
      }
    ]
  },
  "fn_hardy_space": {
    "essence": "Hardy spaces H^p unite complex function theory inside the disk/half-plane with causal L^p signals on the boundary, forming the rigorous mathematical home of stable causal filters and robust H^∞ control.",
    "essence_ja": "領域内部の正則関数と境界上の因果的信号（負の時刻または負の周波数がゼロの関数）を一体で捉え、安定な因果システムとロバスト制御の厳密な舞台を築く。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "H² and H^∞ control synthesis in aerospace flight control and precision lithography stages, optimizing energy gain (H² norm) and worst-case uncertainty margin (H^∞ norm) over causal stable transfer functions.",
        "detail_ja": "航空宇宙の姿勢制御や半導体露光装置の超精密位置決めを支える H² / H^∞ 制御設計（因果的安定伝達関数の成すハーディ空間上で外乱抑制性能を最適化）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Inner-outer Beurling factorization in H² decomposing arbitrary causal filters into a lossless all-pass phase delay (inner function) times a minimum-phase invertible filter (outer function) for seismic deconvolution and audio equalization.",
        "detail_ja": "H² 関数の内関数・外関数分解による「最小位相フィルタ」と「全域通過位相遅れ」の分離（地震波反射のデコンボリューションや音響逆フィルタ設計の基盤）。"
      }
    ]
  },
  "fn_mobius": {
    "essence": "Möbius transformations map circles and lines onto circles and lines conformally while unifying 2D hyperbolic geometry, RF impedance charts, relativistic celestial aberration, and projective perspective.",
    "essence_ja": "円と直線を円と直線へ等角に写すリーマン球面の基本対称群であり、高周波回路のスミスチャート・双曲幾何・特殊相対論の天球光行差をたった1つの式で統一する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "The RF/microwave Smith Chart Γ = (Z − Z_0)/(Z + Z_0), mapping every passive impedance Re(Z) ≥ 0 conformally inside the unit reflection circle for antenna and 5G amplifier matching.",
        "detail_ja": "高周波・アンテナ設計の必須ツール「スミスチャート」（メビウス変換 Γ = (Z − Z_0)/(Z + Z_0) により無限に広がる右半インピーダンス平面を単位円内へ等角圧縮）。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Isomorphism PSL_2(ℂ) ≅ SO⁺(1,3): relativistic aberration of starlight observed from a near-light-speed spacecraft acts on the celestial Riemann sphere as an exact Möbius transformation.",
        "detail_ja": "ローレンツ群 SO⁺(1,3) とメビウス変換群 PSL_2(ℂ) の同型により、亜光速で飛ぶ宇宙船から見た星空の歪み（相対論的光行差）が天球リーマン球面上のメビウス変換と完全一致。"
      },
      {
        "domain": "eng_signal",
        "detail": "Bilinear (Tustin) transform s = (2/T)(z − 1)/(z + 1) converting continuous analog s-plane Butterworth/Chebyshev filters into guaranteed-stable discrete IIR digital filters.",
        "detail_ja": "左半 s 平面を単位 z 円板内部へ過不足なく写す双一次変換（タスティン変換）による、安定性を100%保ったアナログフィルタからデジタルIIRフィルタへの変換。"
      }
    ]
  },
  "fn_meromorphic": {
    "essence": "Meromorphic functions extend holomorphicity globally to the Riemann sphere by treating poles as smooth hits of ∞, governing rational-like resonances, Padé approximations, and algebraic curve function fields.",
    "essence_ja": "極をリーマン球面の無限遠点 ∞ への正則な到達とみなすことで複素関数論を大域化し、物理系の散乱行列・パデ近似・代数曲線上の関数体を支配する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Meromorphic structure of quantum scattering S-matrix elements in the complex momentum plane, where bound states sit on the imaginary axis and decaying resonances appear as poles in the lower half-plane.",
        "detail_ja": "量子散乱S行列の複素運動量平面における有理型構造（虚軸上の極が安定な束縛状態を表し、下半平面の極が有限寿命の共鳴状態を表す統一記述）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Padé approximants and AAA rational barycentric approximation accelerating divergent perturbation series and reduced-order simulation of large electromagnetic/structural finite-element models.",
        "detail_ja": "有理型関数の局所構造を捉えるパデ近似およびAAA有理近似アルゴリズム（発散摂動級数の再総和や大規模電磁界・構造FEMモデルの超高速次数低減）。"
      }
    ]
  },
  "fn_cusp_form": {
    "essence": "Vanishing at all cusps makes the space of cusp forms a finite-dimensional Hilbert space whose Hecke eigenforms correspond directly to elliptic curves, Galois representations, and optimal expander graphs.",
    "essence_ja": "すべての尖点で消えることで有限次元ヒルベルト空間をなし、そのヘッケ固有形式が楕円曲線・ガロア表現・最適通信網ラマヌジャングラフと1対1に対応する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Modularity of elliptic curves over ℚ matching each elliptic curve E with a weight-2 Hecke eigen-cusp form f_E ∈ S_2(Γ_0(N)) sharing identical L-function coefficients a_p—completing Fermat's Last Theorem.",
        "detail_ja": "有理数体上のすべての楕円曲線が重さ2の尖点形式 S_2(Γ_0(N)) と同じL関数を持つことを示したモジュラリティ（谷山＝志村）対応とフェルマーの最終定理の解決。"
      },
      {
        "domain": "cs_algo",
        "detail": "Deligne's Ramanujan bound |τ(p)| ≤ 2p^{11/2} on Fourier coefficients of weight-2/weight-12 cusp forms powering optimal spectral gaps in Ramanujan expander networks and cryptographic isogeny walks.",
        "detail_ja": "尖点形式のフーリエ係数に対するドリーニュ＝ラマヌジャン評価を直接用いた最適エクスパンダー通信網（ラマヌジャン・グラフ）の構成。"
      }
    ]
  },
  "fn_modular_j": {
    "essence": "The modular j-invariant classifies every complex torus (elliptic curve) by a single complex coordinate while generating algebraic integers for class fields and bridging modular symmetry to the Monster simple group.",
    "essence_ja": "あらゆる複素楕円曲線の同型類をたった1つの複素数値で完全分類し、虚数乗法論による類体構成・暗号曲線生成・モンスター群のムーンシャイン現象を結ぶ。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Supersingular isogeny graphs where vertices are labeled by j-invariants in 𝔽_{p²} and edges are prime-degree isogenies, alongside Complex Multiplication (CM) generation of pairing-friendly elliptic curves.",
        "detail_ja": "有限体 𝔽_{p²} 上の j 不変量を頂点とする超特異楕円曲線同種写像グラフ、および虚数乗法（CM）法とヒルベルト類多項式によるペアリング暗号用楕円曲線の設計。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Partition function Z(τ) = J(τ) = j(τ) − 744 of pure 3D AdS quantum gravity / extremal 2D chiral conformal field theory (Witten) and Monstrous Moonshine vertex operator algebra.",
        "detail_ja": "2次元極限カイラル共形場理論および3次元純粋AdS量子重力理論の分配関数として現れる J(τ) = j(τ) − 744 と頂点作用素代数（ムーンシャイン加群）。"
      }
    ]
  },
  "fn_function_space": {
    "essence": "Viewing entire signals, images, fields, or policies as single vectors in an infinite-dimensional function space lets linear algebra and geometry solve differential, optimization, and learning problems globally.",
    "essence_ja": "波形・画像・物理場・制御方策の1つひとつを無限次元ベクトル空間の「1点」と見なすことで、幾何学と線形代数の直感を連続系の微分方程式や学習問題へ一挙に持ち込む。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Function-space view of deep learning, Gaussian processes, and Reinforcement Learning policy/value optimization, searching directly over hypothesis spaces of continuous mappings.",
        "detail_ja": "深層学習・ガウス過程・強化学習における「仮説関数空間上の最適化」視点（パラメータではなく関数空間内の軌道として汎化誤差や自然勾配を解析）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Galerkin and Finite Element Methods approximating an infinite-dimensional solution vector u in a PDE function space by projecting onto finite-dimensional spline or polynomial subspaces.",
        "detail_ja": "無限次元関数空間内の真の物理場 u を有限次元の区分多項式部分空間へ射影して近似計算するガラーキン法・有限要素法（FEM）の基本枠組み。"
      }
    ]
  },
  "fn_test_function": {
    "essence": "Compactly supported C^∞ bump functions localize measurements cleanly in bounded spacetime regions with zero boundary leakage, enabling rigorous weak formulations and smooth cutoffs.",
    "essence_ja": "有界領域の外側で完全にゼロでありながら無限回微分可能な「滑らかな窓・局所プローブ」を提供し、境界項を出さない弱形式定式化や局所切り出しを可能にする。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Local quantum field operators φ̂(f) = ∫ φ̂(x)f(x) d⁴x smeared against compactly supported spacetime test functions f ∈ C_c^∞(ℝ⁴) to enforce Einstein microcausality [φ̂(f), φ̂(g)] = 0 at spacelike separation.",
        "detail_ja": "場の量子論において有界な時空領域のテスト関数 f ∈ C_c^∞(ℝ⁴) で場を平均化した局所観測量 φ̂(f)（空間的に離れた領域間の交換子ゼロによるアインシュタイン因果律の厳密表現）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Smooth partitions of unity ∑ ψ_i(x) ≡ 1 built from C_c^∞ bump functions, gluing local coordinate calculations into global Riemannian metrics and manifold integrals.",
        "detail_ja": "テスト関数（バンプ関数）から構成される「1の分割」∑ ψ_i ≡ 1（多様体上の局所座標パッチごとの微積分やリーマン計量を大域的に滑らかに貼り合わせる必須装置）。"
      }
    ]
  },
  "fn_dirac_delta": {
    "essence": "The Dirac delta idealizes any concentrated unit source whose spatial/temporal extent is far smaller than the system's scale, serving as the universal impulse input whose response unlocks every linear response via superposition.",
    "essence_ja": "空間的・時間的な広がりが無視できる極限の単位集中源を厳密に表現し、このインパルス1発に対する応答（グリーン関数）を知るだけで重ね合わせにより任意の入力への応答が求まる。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Point charges q δ(r − r_0) in electrostatics and impulsive Green's functions solving Maxwell's and Poisson's equations for antennas and semiconductor devices.",
        "detail_ja": "電磁気学における点電荷密度 q δ(r − r_0) の記述と、点源が作る電位（グリーン関数）の重ね合わせによる任意電荷分布の電磁界計算。"
      },
      {
        "domain": "eng_signal",
        "detail": "Room acoustic impulse response h(t) measured from a sharp balloon pop or swept sine (approximating δ(t)), allowing convolution reverb to simulate cathedrals and concert halls in real time.",
        "detail_ja": "コンサートホールでインパルス音 δ(t) に対する応答 h(t) を計測し、任意の演奏音に畳み込むことでホールの響きを完全再現するコンボリューション・リバーブ。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Fermi's Golden Rule transition rate Γ ∝ |M_{fi}|² δ(E_f − E_i − ℏω) enforcing exact energy conservation in laser absorption, photoelectric emission, and particle decay.",
        "detail_ja": "光吸収や素粒子崩壊の遷移確率を与えるフェルミの黄金律 Γ ∝ |M|² δ(E_f − E_i − ℏω) において厳密なエネルギー保存則を強制するデルタ因子。"
      }
    ]
  },
  "fn_wavefront_set": {
    "essence": "By lifting singularities into cotangent phase space (position × frequency direction), the wavefront set tracks how sharp edges, caustics, and seismic/medical wave reflections propagate along geometric rays.",
    "essence_ja": "特異点を「位置 x」と「振動方向 ξ」の余接相空間へ持ち上げることで、衝撃波・エッジ・反射波が幾何光学の光線（バイキャラクタリスティック）に沿ってどう伝わるかを完全追跡する。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Quinto's microlocal tomography theory in X-ray CT and ultrasound: characterizing exactly which organ boundary edges (wavefront directions) are stably reconstructed vs. invisible from limited-angle scans.",
        "detail_ja": "X線CT（少数角度撮影や歯科・乳房トモシンセシス）において、「どの方向を向いた臓器境界エッジ（波面集合）が鮮明に復元でき、どのエッジが消えるか」を完全に予測する超局所断層再構成理論。"
      },
      {
        "domain": "earth_astro",
        "detail": "Seismic reflection imaging (Reverse-Time Migration) mapping wavefront sets of recorded surface seismograms back along ray bicharacteristics to pinpoint subterranean fault planes and oil/geothermal reservoirs.",
        "detail_ja": "地表で観測された地震波形の波面集合を地下の走時光線に沿って逆伝播させ、断層面や地熱・資源層の境界位置と傾きを映像化する地震波マイグレーション探査。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Radzikowski's microlocal spectral condition replacing Hadamard states in Quantum Field Theory on Curved Spacetime by constraining the wavefront set WF(W_2) of vacuum two-point functions to positive-energy lightcones.",
        "detail_ja": "ブラックホール等の曲がった時空の場の量子論において、物理的に健全な真空状態（アダマール状態）を2点相関関数の波面集合が未来光円錐方向に制限される条件で定式化し、くりこみを可能にした理論。"
      }
    ]
  },
  "fn_normed_space": {
    "essence": "Choosing a norm defines what 'small error' or 'low complexity' means—shaping whether an algorithm suppresses average energy, worst-case spikes, or non-sparse noise.",
    "essence_ja": "「どのような誤差や複雑さを小さいとみなすか」という評価尺度そのものを設計する枠組みであり、選ぶノルムの単位球の幾何形状が最適化や近似の振る舞いを決定する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Choice of vector and matrix norms (L¹, L², L^∞, nuclear trace norm ‖W‖_*) steering sparse recovery, low-rank matrix completion (Netflix/recommender systems), and weight regularization.",
        "detail_ja": "機械学習におけるノルム設計（スパース解を生む L¹、滑らかな L²、行列補完・推薦システムで低ランク構造を誘導する核ノルム ‖W‖_*）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Backward and forward numerical stability bounds in matrix linear solvers (condition number κ(A) = ‖A‖ ‖A⁻¹‖ measuring worst-case relative error magnification under floating-point rounding).",
        "detail_ja": "科学技術計算の誤差解析における行列条件数 κ(A) = ‖A‖ ‖A⁻¹‖（浮動小数点丸め誤差が解に最大何桁増幅されるかをノルムで厳密評価）。"
      }
    ]
  },
  "fn_inner_product_space": {
    "essence": "Inner products measure directional alignment (correlation and phase overlap) between signals or feature vectors, generalizing cosine similarity and Pythagoras' theorem to any dimension.",
    "essence_ja": "高次元や無限次元のデータ・波形どうしが「どれだけ同じ向きを向いているか（相関・類似度）」と「直交（無相関）」を定義し、ピタゴラスの定理をあらゆる次元で成立させる。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Scaled dot-product attention softmax(QKᵀ/√d)V in Transformer LLMs and cosine similarity search across billion-vector embedding databases (RAG / semantic search).",
        "detail_ja": "大規模言語モデル（Transformer）の中核である内積アテンション機構 QKᵀ/√d、および意味ベクトル検索データベースにおけるコサイン類似度計算。"
      },
      {
        "domain": "eng_signal",
        "detail": "Matched filtering in radar, sonar, GPS, and LIGO gravitational-wave detection: maximizing signal-to-noise ratio via Cauchy-Schwarz by correlating noisy data against known waveform templates ⟨x, s⟩.",
        "detail_ja": "GPS測位・レーダー・重力波検出LIGOにおける整合フィルタ（コーシー＝シュワルツの性質により、既知の波形テンプレートとの内積相関をとることでSN比を理論最大化）。"
      }
    ]
  },
  "fn_orthonormal_basis": {
    "essence": "An orthonormal basis decouples a coupled high-dimensional signal or physical field into completely independent, non-redundant coordinates where energy splits additively without cross-terms.",
    "essence_ja": "複雑に絡み合った信号や場を互いに干渉・重複の一切ない独立な直交成分へと分解し、エネルギー保存（パーセバル等式）のもとで圧縮・雑音除去・高速計算を実現する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Orthonormal DCT-II basis blocks in JPEG/MPEG compression and orthonormal Daubechies wavelet bases in JPEG2000, concentrating 99% of image energy into a handful of basis coefficients.",
        "detail_ja": "JPEG/動画圧縮の直交コサイン基底（DCT）およびJPEG2000のドブシー正規直交ウェーブレット基底（画像エネルギーを少数の直交係数へ集中させて高圧縮を実現）。"
      },
      {
        "domain": "earth_astro",
        "detail": "Spherical harmonics Y_ℓ^m(θ, φ) forming an orthonormal basis on the sphere S² for cosmic microwave background (Planck CMB) power spectra, Earth's EGF2008 geoid, and global weather models.",
        "detail_ja": "球面上の正規直交基底である球面調和関数 Y_ℓ^m（宇宙マイクロ波背景放射の角度パワースペクトル解析、地球重力ジオイドモデル、全球数値気象予報の基盤）。"
      },
      {
        "domain": "chem_mat",
        "detail": "Atomic and molecular orbital basis expansions (spherical harmonics × radial orbitals / plane-wave bases) in quantum chemistry and solid-state electronic structure codes.",
        "detail_ja": "量子化学計算および第一原理バンド計算における正規直交基底展開（平面波基底や原子軌道直交化によるシュレーディンガー方程式の行列化）。"
      }
    ]
  },
  "fn_rkhs": {
    "essence": "Reproducing Kernel Hilbert Spaces allow nonlinear learning algorithms to operate implicitly in infinite-dimensional smooth function spaces using only n × n pairwise kernel evaluations K(x_i, x_j).",
    "essence_ja": "無限次元の滑らかな特徴空間における内積と点評価を 2点カーネル関数 K(x_i, x_j) の計算だけへと還元（カーネルトリック）し、有限サンプルから最適な滑らかさの非線形関数を学習する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Support Vector Machines (SVMs), Kernel Ridge Regression, Gaussian Process posterior mean prediction (via the Representer Theorem), and Maximum Mean Discrepancy (MMD) two-sample statistical tests.",
        "detail_ja": "表現定理により無限次元最適化を有限個のカーネル重み和へ帰着させるSVM・ガウス過程回帰、および2つの高次元データ分布の一致を検定する最大平均不一致度（MMD）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Neural Tangent Kernel (NTK) theory analyzing infinite-width deep neural network training dynamics as kernel gradient descent inside an architecture-determined RKHS.",
        "detail_ja": "無限幅深層ニューラルネットワークの学習ダイナミクスと汎化性能を再生核ヒルベルト空間上のカーネル回帰として厳密解析するニューラル接カーネル（NTK）理論。"
      }
    ]
  },
  "fn_banach_space": {
    "essence": "Completeness of a Banach space ensures that iterative numerical solvers, contraction fixed-point loops, and infinite series actually converge to a valid solution inside the space.",
    "essence_ja": "ノルムに関する完備性により、反復近似アルゴリズムや級数展開のコーシー列が「空間の外へ抜け落ちず必ず真の解へ収束する」ことを保証する解析学と数値計算の土台。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Convergence of Reinforcement Learning Bellman optimality operators under the L^∞ supremum norm on Banach value-function spaces, guaranteeing existence of optimal policies.",
        "detail_ja": "強化学習における価値関数空間（上限ノルムを備えるバナッハ空間）上のベルマン作用素の縮小写像収束と最適方策の存在保証。"
      },
      {
        "domain": "phys_classical",
        "detail": "Picard-Lindelöf iterative trajectory construction for nonlinear differential equations in C([0,T], ℝⁿ) and Newton-Kantorovich convergence guarantees for nonlinear engineering solvers.",
        "detail_ja": "連続関数バナッハ空間における反復法による非線形微分方程式の解の構成、および無限次元ニュートン＝カントロヴィッチ法の大域収束保証。"
      }
    ]
  },
  "fn_equicontinuous": {
    "essence": "Equicontinuity tames infinite families of approximations with a shared uniform smoothness bound, preventing high-frequency blowup so convergent solutions can be extracted.",
    "essence_ja": "近似関数列全体に共通の滑らかさ上限を課して高周波振動への散逸を封じ込め、離散近似列から真の連続解を確実に抽出することを可能にする。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Lipschitz-constrained / spectral-normalized neural networks in Wasserstein GANs and certified adversarial robustness, enforcing equicontinuity across learned critic functions so gradients cannot explode.",
        "detail_ja": "Wasserstein GANや敵対的ロバスト学習におけるスペクトル正規化（識別器関数族を同程度連続な1-リプシッツ族に制限することで勾配爆発を防ぎ学習を安定化）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Uniform stability of adaptive filters and spline interpolation families across changing sampling meshes without spurious Runge-type inter-sample oscillations.",
        "detail_ja": "適応フィルタやスプライン補間列においてサンプリング間隔を細かくした際にルンゲ現象のような激しい振動を起こさず一様収束するための安定条件。"
      }
    ]
  },
  "fn_maximal_fn": {
    "essence": "The Hardy-Littlewood maximal function dominates multiscale local averages, providing the universal quantitative ceiling that justifies differentiating integrals and taking boundary limits almost everywhere.",
    "essence_ja": "あらゆる半径スケールの局所移動平均を一挙に上から支配する「最大包絡ゲージ」として、積分の微分可能性や境界極限の概収束を統御する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Weak-(1,1) and L^p bounds on Mf driving the Lebesgue Differentiation Theorem (local pixel/voxel averages converge to true point density a.e.) and Fatou non-tangential boundary convergence.",
        "detail_ja": "微小領域の空間平均を縮めた極限が元の密度関数をほとんど至るところ復元するルベーグ微分定理および調和関数の非接境界収束の証明エンジン。"
      },
      {
        "domain": "eng_signal",
        "detail": "Multiscale peak-envelope and local contrast detection across variable window radii in 1D audio transient detection and 2D biomedical image background normalization.",
        "detail_ja": "複数の窓スケールにわたる局所平均の最大値を追跡することによる信号のマルチスケール包絡強度評価と適応的コントラスト正規化。"
      }
    ]
  },
  "fn_hilbert_transform": {
    "essence": "The Hilbert transform shifts phases by 90° without altering amplitudes—constructing complex analytic envelopes for demodulation and enforcing causal Kramers-Kronig dispersion laws across physics.",
    "essence_ja": "振幅を変えずに全周波数の位相だけを90度シフトさせることで、実信号から瞬時振幅・瞬時周波数を抽出し、さらに物理系の因果律から実部と虚部の分散関係式を導く。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Analytic signal z(t) = x(t) + i(Hx)(t) extracting instantaneous amplitude envelope and instantaneous phase/frequency in Single-Sideband (SSB) radio, ultrasound B-mode envelope imaging, and Hilbert-Huang EEG/seismic analysis.",
        "detail_ja": "実信号 x(t) から解析信号 x(t) + i(Hx)(t) を構成することによる医用超音波エコー包絡線検波、単側波帯（SSB）通信、および脳波・地震波の瞬時周波数解析。"
      },
      {
        "domain": "phys_em",
        "detail": "Kramers-Kronig relations in optics, dielectrics, and impedance spectroscopy: causality requires refractive index n(ω) − 1 to equal the Hilbert transform of the absorption coefficient κ(ω).",
        "detail_ja": "光学および誘電体・電池インピーダンス分光におけるクラマース＝クローニッヒ関係式（因果律により「屈折率の周波数分散」が「光吸収スペクトルのヒルベルト変換」と厳密に一致）。"
      }
    ]
  },
  "fn_dual_space": {
    "essence": "The continuous dual space X* formalizes all linear observations, shadow prices, and separating hyperplanes on a state space X, turning constrained primal problems into tractable dual optimizations.",
    "essence_ja": "状態空間 X 上の「線形観測・シャドウプライス（潜在価格）・分離超平面」の全体空間であり、複雑な主問題を双対空間上の最適化や裁定価格理論へと鮮やかに変換する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Fundamental Theorem of Asset Pricing and linear programming duality: absence of arbitrage guarantees a positive continuous linear pricing functional φ ∈ X* (state-price density / martingale measure) separating replicable payoffs.",
        "detail_ja": "資産価格付けの基本定理および線形計画双対性（無裁定条件からハーン＝バナッハ分離によって正の連続線形価格汎関数＝状態価格密度・リスク中立測度の存在を導出）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Minimum-norm optimal control and compressed sensing where dual functionals (Lagrange multipliers / dual certificates in X*) certify optimality and exact sparse reconstruction.",
        "detail_ja": "最適制御の最小ノルム問題および圧縮センシングにおいて、主問題の最適性とスパース解の厳密復元を保証する「双対証明書（Dual Certificate ∈ X*）」。"
      }
    ]
  },
  "fn_weak_star": {
    "essence": "Because closed balls in dual spaces X* (including spaces of Radon measures and L^∞ controls) are always weak-* compact, sequences of spread-out or bang-bang approximations always converge to generalized optimal measures or controls.",
    "essence_ja": "双対空間（特にラドン測度空間や L^∞ 制御空間）の有界閉球が弱スター位相で常にコンパクトになるため、激しく振動する制御列や測度列から必ず極限の最適解を抽出できる。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Existence of time-optimal 'bang-bang' rocket and robotic controls in L^∞([0,T]) = (L¹)*, where bounded control sequences admit weak-* convergent subsequences.",
        "detail_ja": "ロケットやロボットの最短時間制御における有界入力空間 L^∞ = (L¹)* の弱スター・コンパクト性を用いた最適制御解の存在証明。"
      },
      {
        "domain": "cs_ai",
        "detail": "Prokhorov / weak-* convergence of probability measures in C_0(X)* underpinning Optimal Transport (Wasserstein geometry), overparameterized mean-field neural network limits, and Bayesian MCMC convergence.",
        "detail_ja": "連続関数空間の双対 C_0(X)* としての確率測度空間における弱スター収束（最適輸送理論の解の存在や平均場ニューラルネットワーク極限の基礎）。"
      },
      {
        "domain": "chem_mat",
        "detail": "Young measures (parameterized weak-* limits) modeling fine-scale twinning microstructures in shape-memory alloys and crystal martensitic phase transitions where classical energy minimizers oscillate infinitely finely.",
        "detail_ja": "形状記憶合金のマルテンサイト相変態などで微視的な双晶縞模様が無限に細かく振動する現象を、弱スター極限（ヤング測度）として厳密記述する材料数理。"
      }
    ]
  },
  "fn_reflexive_space": {
    "essence": "In reflexive Banach spaces (such as L^p and Sobolev W^{1,p} for 1 < p < ∞), bounded energy automatically guarantees weakly convergent subsequences, guaranteeing minimizers for nonlinear physical energies.",
    "essence_ja": "エネルギーが有界な近似列から必ず弱収束する極限を取り出せるため（1 < p < ∞ の L^p やソボレフ空間）、非線形弾性体や変分問題のエネルギー最小解の存在を一手に保証する。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "John Ball's existence theory for 3D nonlinear hyperelasticity (rubber, biological soft tissue) minimizing polyconvex stored-energy integrals over reflexive Sobolev spaces W^{1,p}(Ω).",
        "detail_ja": "ゴムや生体軟組織の大変形を記述する3次元非線形超弾性体力学において、反射的ソボレフ空間 W^{1,p}(Ω) の弱コンパクト性から平衡変形解の存在を保証するジョン・ボールの理論。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Existence of steady flows of non-Newtonian power-law fluids (blood, polymers, glacier ice governed by the p-Laplacian with 1 < p < ∞) via coercive minimization in reflexive Banach spaces.",
        "detail_ja": "血液・高分子融液・氷河流動などの非ニュートンべき乗則流体（p-ラプラシアン方程式）における反射的バナッハ空間上の変分解の存在保証。"
      }
    ]
  },
  "fn_open_linear_map": {
    "essence": "Open linear maps guarantee stability of inverse problems: whenever a bounded linear forward model between Banach spaces is bijective, openness ensures its inverse cannot amplify tiny measurement noise infinitely.",
    "essence_ja": "バナッハ空間の間の連続全単射な順モデルが必ず開写像（逆作用素も有界連続）になるため、観測データの微小誤差で解が爆発しない「適切性（安定可逆性）」を保証する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Well-posedness of linear boundary-value PDEs Lu = f: proving L : X → Y is bounded and bijective between Banach/Sobolev spaces automatically yields a priori stability ‖u‖_X ≤ C‖f‖_Y without explicitly computing L⁻¹.",
        "detail_ja": "線形偏微分方程式 Lu = f において有界全単射さえ示せば、逆作用素を具体的に計算しなくても解のアプリオリ安定評価 ‖u‖_X ≤ C‖f‖_Y が自動的に従う適切性原理。"
      },
      {
        "domain": "eng_signal",
        "detail": "Diagnosis of ill-posed inverse problems (deblurring, CT, heat backward continuation): because compact forward operators on infinite-dimensional spaces cannot have open images, Tikhonov regularization is mathematically required.",
        "detail_ja": "ピンぼけ復元や逆熱伝導などの無限次元コンパクト順作用素が「開写像になり得ない（値域が閉じない）」ことから、ティコノフ正則化が数学的に不可欠であることの厳密証明。"
      }
    ]
  },
  "fn_fredholm_op": {
    "essence": "Fredholm operators carry an integer topological index ind(T) = dim ker T − dim coker T that remains completely immune to continuous deformations, connecting PDE solvability to topological invariants and chiral quantum anomalies.",
    "essence_ja": "連続変形や低階摂動に対して微動だにしない整数「フレドホルム指数」を持つことで、無限次元方程式の解の個数差を空間や束のトポロジー不変量から直接決定する。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Bulk-boundary correspondence in topological insulators, superconductors, and quantum Hall systems: the chiral edge-mode count equals the Fredholm index of a Toeplitz/Wiener-Hopf projection operator, rendering edge currents robust against crystal defects.",
        "detail_ja": "トポロジカル絶縁体や量子ホール効果において、結晶欠陥や不純物で決して消えないエッジ電流モードの個数をテプリッツ作用素のフレドホルム指数として厳密保証。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Atiyah-Singer Index of chiral Dirac operators in Yang-Mills gauge backgrounds counting zero-energy fermion modes minus antifermion modes around instantons and magnetic monopoles.",
        "detail_ja": "素粒子ヤン＝ミルズ・インスタントン背景場におけるディラック作用素のフレドホルム指数による、右巻き・左巻きゼロ質量フェルミオン数の差（カイラル量子異常）の厳密決定。"
      },
      {
        "domain": "phys_em",
        "detail": "Boundary Integral Equations of the second kind (I + K)u = g in acoustic and electromagnetic scattering (radar cross-section BEM solvers), having Fredholm index 0 so uniqueness implies existence.",
        "detail_ja": "電磁波・音響散乱シミュレーション（境界要素法）の第2種境界積分方程式 (I + K)u = g（フレドホルム指数 0 により「解の一意性」を示すだけで「解の存在」が自動保証）。"
      }
    ]
  },
  "fn_spectrum": {
    "essence": "The spectrum of an operator unifies discrete resonant frequencies and quantized atomic bound states (point spectrum) with continuous propagation/conduction bands (continuous spectrum) and hydrodynamic stability thresholds.",
    "essence_ja": "飛び飛びの束縛準位や固有振動（点スペクトル）と、結晶の伝導帯や自由散乱波（連続スペクトル）、さらに系の安定・不安定境界を単一の集合 σ(T) ⊆ ℂ で統一記述する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Atomic emission/absorption spectral lines (discrete negative eigenvalues of the Coulomb Hamiltonian) together with ionization continuum [0, ∞), forming the physical fingerprint of chemical elements across stars.",
        "detail_ja": "原子の輝線・吸収線を与える負の離散点スペクトルと電離状態の正の連続スペクトル [0, ∞)（恒星の元素組成を特定する分光天文学の物理的根拠）。"
      },
      {
        "domain": "chem_mat",
        "detail": "Electronic band spectrum of periodic crystals separating metals (continuous spectrum crossing the Fermi level) from semiconductors and insulators (spectral band gap).",
        "detail_ja": "周期結晶内ハミルトニアンの連続バンド・スペクトルとスペクトルギャップによる、金属・半導体・絶縁体およびフォトニック結晶の物性分類。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Linearized Navier-Stokes and Orr-Sommerfeld operator spectra (and pseudospectra) predicting laminar-to-turbulent transition in pipe, boundary-layer, and airfoil flows.",
        "detail_ja": "線形化ナビエ＝ストークス（オール＝ゾンマーフェルト）作用素のスペクトルと擬スペクトルによる、航空機翼や管内流の層流から乱流への遷移予測。"
      }
    ]
  },
  "fn_resolvent": {
    "essence": "The resolvent R(z, T) = (zI − T)⁻¹ translates linear dynamics and spectral problems into complex-analytic contour integrals and Green's functions, measuring sensitivity to perturbations near resonances.",
    "essence_ja": "作用素を複素平面上の正則関数 (zI − T)⁻¹ へ変換することで、グリーン関数による定常応答・複素周回積分による固有空間射影・共鳴感度の定量的評価を実現する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Energy-domain quantum Green's function G(E) = (E + i0 − H)⁻¹ yielding local density of states ρ(x, E) = −π⁻¹ Im G(x, x; E) directly measured by Scanning Tunneling Microscopy (STM).",
        "detail_ja": "量子系のエネルギーグリーン関数（リゾルベント）G(E) = (E + i0 − H)⁻¹ の虚部として得られ、走査型トンネル顕微鏡（STM）で直接画像化される局所状態密度。"
      },
      {
        "domain": "phys_fluid",
        "detail": "McKeon's Resolvent Analysis of turbulent shear flows: SVD of the Navier-Stokes resolvent (iωI − L)⁻¹ identifies exact coherent vortex structures and optimal actuator placement for aerodynamic drag reduction.",
        "detail_ja": "乱流のナビエ＝ストークス・リゾルベント解析（作用素 (-iωI - L)⁻¹ の最大特異モードから乱流中のコヒーレント渦構造と抵抗低減アクチュエータの最適配置を特定）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Contour-integral parallel eigensolvers (FEAST / Sakurai-Sugiura) integrating R(z, A) along complex loops on supercomputers to extract interior eigenvalues of million-by-million sparse matrices.",
        "detail_ja": "スパコン上でリゾルベント (zI − A)⁻¹ を複素閉曲線に沿って並列数値積分し、巨大疎行列の指定領域内固有値のみを超高速計算する櫻井＝杉浦法・FEAST法。"
      }
    ]
  },
  "fn_von_neumann_alg": {
    "essence": "Von Neumann algebras act as 'noncommutative measure spaces' classified into Types I, II, and III—providing the mathematical bedrock for infinite-degree-of-freedom quantum statistical mechanics, black-hole generalized entropy, and knot invariants.",
    "essence_ja": "非可換な測度論（非可換 L^∞ 空間）として I・II・III 型因子へ分類され、無限自由度の量子統計力学・ブラックホールのエンタングルメントエントロピー・結び目不変量を統合する。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Witten-Chandrasekaran-Longo-Penington result showing that gravitational perturbative corrections turn Type III₁ local QFT horizon algebras into Type II_∞/II₁ von Neumann algebras equipped with well-defined generalized black-hole and de Sitter entropy traces.",
        "detail_ja": "重力摂動を加えることでブラックホール事象の地平面の局所場の量子論（III₁型フォン・ノイマン環）が有限トレースを持つ II型環へとクロス積変換され、一般化エントロピーが厳密定義される構造定理。"
      },
      {
        "domain": "math_bridge",
        "detail": "Vaughan Jones's index theory of Type II₁ subfactors N ⊂ M unexpectedly birthing the Jones Polynomial of 3D knots, applied to DNA topoisomerase unknotting and topological quantum computation.",
        "detail_ja": "II₁型フォン・ノイマン部分因子のジョーンズ指数理論から見出された結び目の「ジョーンズ多項式」（DNA組換え酵素の結び目解消解析やトポロジカル量子計算へ応用）。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Tomita-Takesaki modular theory generating intrinsic thermal time evolution σ_t^ω directly from a quantum equilibrium state ω on a Type III von Neumann algebra.",
        "detail_ja": "冨田＝竹崎のモジュラー理論（III型フォン・ノイマン環上の量子状態そのものから自然な熱的時間発展フローが内発的に生成される非可換統計力学の根幹）。"
      }
    ]
  },
  "fn_infinitesimal_gen": {
    "essence": "The infinitesimal generator A captures the instantaneous local transition or diffusion law du/dt = Au that uniquely determines the global continuous-time evolution semigroup T(t) = e^{tA}.",
    "essence_ja": "連続時間の発展過程 T(t) の「瞬間的な局所遷移・拡散ルール」を単一の閉作用素 A として凝縮し、ミクロな時間変化則からマクロな時間発展を一意に生成する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Infinitesimal generator Lf = μ ∂_x f + ½σ² ∂²_x f of Itô diffusion processes transforming stochastic asset paths directly into the Black-Scholes and Kolmogorov backward pricing PDEs.",
        "detail_ja": "伊藤拡散過程の無限小生成作用素 Lf = μf' + ½σ²f''（ランダムな株価変動の瞬間法則からブラック＝ショールズ偏微分方程式とコルモゴロフ後向き方程式を直接導出）。"
      },
      {
        "domain": "bio_med",
        "detail": "Continuous-time Markov chain Q-matrix generators governing ion-channel gating kinetics in neuroscience, phylogenetic DNA substitution models, and compartmental epidemic transitions.",
        "detail_ja": "神経細胞イオンチャネルの開閉遷移、分子系統樹のDNA塩基置換モデル、感染症流行動態を支配する連続時間マルコフ過程の生成作用素（遷移率行列 Q）。"
      }
    ]
  },
  "fn_closed_operator": {
    "essence": "Closedness of the operator graph is the indispensable substitute for continuity when dealing with unbounded differential operators—ensuring well-defined spectra, adjoints, and convergent approximations.",
    "essence_ja": "連続（有界）になり得ない微分作用素や量子運動量作用素に対して「極限の整合性」を保証する連続性の代替条件であり、スペクトル解析や随伴構成の大前提となる。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Closability and canonical closure of unbounded differential observables (momentum -iℏ∇, Schrödinger/Dirac Hamiltonians with singular Coulomb 1/r potentials) so their resolvents and spectral decompositions exist rigorously.",
        "detail_ja": "クーロン 1/r 特異ポテンシャルを含む非有界なシュレーディンガー・ディラック作用素を閉作用素として厳密に定義（閉包構成）することによるスペクトルと時間発展の正当化。"
      },
      {
        "domain": "math_bridge",
        "detail": "Closed Graph Theorem principle: any closed linear operator actually defined on an entire Banach space X must automatically be bounded—proving instantly why universal differentiation cannot be continuous on C[0,1] or L².",
        "detail_ja": "バナッハ空間全域で定義された閉作用素は自動的に有界連続になる（閉グラフ原理）ため、非有界な微分作用素を扱う際にはソボレフ空間などの適切な定義域設計が不可欠であることの指針。"
      }
    ]
  },
  "fn_adjoint_op": {
    "essence": "The adjoint operator T* reverses linear information flow across an inner product—enabling sensitivity gradients of million-parameter PDE simulations at the cost of a single backward adjoint solve.",
    "essence_ja": "内積を介して線形作用の流れを逆転させることで、数百万個の設計変数に対する偏微分方程式シミュレーションの感度勾配を「たった1回の随伴方程式の逆向き計算」で一括算出する。",
    "items": [
      {
        "domain": "phys_fluid",
        "detail": "Adjoint-state aerodynamic and structural topology optimization in aircraft wing design, Formula 1 aerodynamics, and photonics: solving one adjoint PDE L*λ = ∂J/∂u yields exact gradients with respect to millions of surface mesh nodes.",
        "detail_ja": "航空機翼・F1空力・メタレンズ光学設計における「随伴変数法（トポロジー最適化）」（随伴作用素 L* を1回解くだけで数百万個の形状パラメータに対する揚抗比感度を同時取得）。"
      },
      {
        "domain": "earth_astro",
        "detail": "4D-Var (Four-Dimensional Variational) weather data assimilation at ECMWF/JMA, using the adjoint of atmospheric fluid dynamics operators to propagate satellite observations backward in time to optimal initial weather states.",
        "detail_ja": "気象庁や欧州中期予報センターの「4次元変分法（4D-Var）データ同化」（大気モデル作用素の随伴作用素を用いて観測誤差を時間逆向きに伝播させ、最適な初期気象場を推定）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Reverse-mode Automatic Differentiation (Backpropagation) in deep learning and Neural ODEs, realized directly as the sequential composition of local Jacobian adjoint operators (Df)*.",
        "detail_ja": "深層学習の誤差逆伝播法（バックプロパゲーション）およびNeural ODEの学習（本質的に各層の局所ヤコビ線形作用素の「随伴作用素 (Df)*」を出力側から順に適用する演算そのもの）。"
      }
    ]
  },
  "fn_unitary_op": {
    "essence": "Unitary operators preserve inner products, lengths, and total probability/energy with zero dissipation or noise amplification, governing reversible quantum gates, lossless wave scattering, and orthogonal transforms.",
    "essence_ja": "内積とノルム（全エネルギー・全確率 1）を1ビットの散逸もなく完全保存する可逆変換であり、量子コンピュータの論理ゲート・無損失波動伝播・高速直交変換を支配する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Quantum logic gates (Hadamard, CNOT, Phase, Quantum Fourier Transform) acting as unitary operators U ∈ U(2ⁿ) on n-qubit Hilbert spaces in superconducting, trapped-ion, and neutral-atom quantum computers.",
        "detail_ja": "量子コンピュータにおけるすべての量子論理ゲートと量子回路（n量子ビットのヒルベルト空間上で確率振幅の二乗和＝1を保ちながら干渉を操るユニタリ作用素 U）。"
      },
      {
        "domain": "phys_em",
        "detail": "Lossless optical multiport interferometers (Mach-Zehnder photonic meshes for optical AI accelerators) and unitary scattering S-matrices enforcing photon/particle flux conservation.",
        "detail_ja": "光量子計算や光AIアクセラレータに用いられる無損失マッハ＝ツェンダー光干渉計メッシュ、およびエネルギー・粒子数保存を表す散乱S行列のユニタリ性 SS* = I。"
      },
      {
        "domain": "cs_ai",
        "detail": "Unitary and orthogonal recurrent/state-space matrices preventing vanishing and exploding gradients over ultra-long sequences by keeping all eigenvalues strictly on the unit circle |λ| = 1.",
        "detail_ja": "すべての固有値が単位円 |λ| = 1 上に乗る性質を利用して超長系列学習での勾配消失・勾配爆発を根絶するユニタリ／直交重み行列ニューラルネットワーク。"
      }
    ]
  },
  "fn_diff_operator": {
    "essence": "Linear differential operators express local physical laws—connecting rates of change in time and space into wave, diffusion, electromagnetic, and elastic field equations across arbitrary coordinates.",
    "essence_ja": "時間と空間の局所的な変化率を線形に結びつけることで、熱伝導・波動・電磁気・量子力学など自然界の連続場法則を座標に依らず定式化する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Maxwell curl operators, the d'Alembertian wave operator □ = c⁻²∂²_t − ∇², and Helmholtz operators (∇² + k²) governing antennas, optical fibers, and photonic resonators.",
        "detail_ja": "マクスウェル回転作用素、電磁波伝播を支配するダランベール波動作用素 □、および光ファイバやアンテナ共振を記述するヘルムホルツ微分作用素 (∇² + k²)。"
      },
      {
        "domain": "eng_signal",
        "detail": "Discrete stencil approximations of gradient, divergence, Laplacian, and biharmonic differential operators in image sharpening, edge detection, and finite-difference physics engines.",
        "detail_ja": "画像処理のエッジ強調・シャープ化フィルタ（ラプラシアンフィルタ）および物理シミュレーションの差分ステンシルとして実装される線形微分作用素。"
      }
    ]
  },
  "fn_elliptic_op": {
    "essence": "Pseudodifferential symbol calculus multiplies localized Fourier components by smooth phase-space symbols p(x, ξ)—uniting differential operators, fractional Laplacians, and elliptic parametrices into one algebraic calculus.",
    "essence_ja": "余接空間の表象関数 p(x, ξ) をフーリエ空間で作用させる擬微分作用素代数は、微分作用素とその近似逆作用素（パラメトリックス）および分数階微分を単一の代数計算へと統一する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Kohn–Nirenberg and Hörmander symbol calculus constructing elliptic parametrices and K-theoretic symbol classes for the Atiyah–Singer index theorem on manifolds.",
        "detail_ja": "楕円型作用素の近似逆作用素を構成し、多様体上のアティヤ＝シンガー指数定理における主表象の位相的指数を記述する表象解析の心臓部。"
      },
      {
        "domain": "bio_med",
        "detail": "Filtered backprojection ramp filter |ξ| = (−Δ)^{1/2} in X-ray CT tomography and microlocal artifact analysis as order-1 pseudodifferential operators.",
        "detail_ja": "X線CTスキャンのフィルタ補正逆投影法（FBP）におけるランプフィルタ |ξ| = (-Δ)^{1/2}（1階の擬微分作用素）による断層エッジ復元。"
      },
      {
        "domain": "earth_astro",
        "detail": "One-way wave equation square-root operators √(ω²/c(x)² + Δ_⊥) for seismic wavefield migration imaging of deep Earth subsurface reflectors.",
        "detail_ja": "地下深部構造や石油層を可視化する地震波マイグレーション探査における片方向波動方程式の平方根擬微分作用素。"
      }
    ]
  }
};
