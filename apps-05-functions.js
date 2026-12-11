window.MATH_ATLAS_APPS_05 = {
  "functions": {
    "essence": "Functions formalize deterministic input-to-output laws and wave superpositions, turning physical states, signals, and dynamical evolutions into geometric objects inside infinite-dimensional spaces.",
    "essence_ja": "入力から出力への決定論的な対応法則と波の重ね合わせを定式化し、物理状態・信号・時間発展を無限次元空間内の幾何学的対象へと昇華させる普遍言語。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Equations of motion x(t) for trajectories; acoustic pressure waves and vibrating string modes; potential energy landscapes V(x) governing conservative forces.",
        "detail_ja": "運動軌道 x(t) の時間発展記述、音波の圧力波形や弦の固有振動モード、保存力を決定するポテンシャルエネルギー地形 V(x)。"
      },
      {
        "domain": "phys_em",
        "detail": "Time-varying electromagnetic wave fields E(r,t) and B(r,t); frequency-domain transfer functions H(ω) of RLC filters, antennas, and optical waveguides.",
        "detail_ja": "時空間を変動する電磁波場 E(r,t)・B(r,t)、RLCフィルタ・アンテナ・光導波路の周波数応答を表す伝達関数 H(ω)。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Complex-valued Schrödinger wavefunctions ψ(r,t) encoding probability amplitudes; spectral decompositions of observable operators in Hilbert space.",
        "detail_ja": "確率振幅を符号化するシュレーディンガー波動関数 ψ(r,t)、およびヒルベルト空間上の物理量作用素のスペクトル分解。"
      },
      {
        "domain": "eng_signal",
        "detail": "Continuous-to-discrete sampling of audio/video waveforms; digital filter impulse responses; feedback control transfer functions in robotics and aviation.",
        "detail_ja": "音声・映像波形の連続・離散サンプリング、デジタルフィルタのインパルス応答、航空機やロボットのフィードバック制御伝達関数。"
      },
      {
        "domain": "cs_ai",
        "detail": "Deep neural networks as universal function approximators mapping high-dimensional pixel, text, or sensor inputs to structured predictions and latent representations.",
        "detail_ja": "高次元の画像・テキスト・センサー入力を予測値や潜在表現へ写す「普遍関数近似器」としての深層ニューラルネットワーク。"
      },
      {
        "domain": "econ_fin",
        "detail": "Production and utility functions in microeconomics; yield curves, option payoff profiles, and stochastic discount factors across maturity horizons.",
        "detail_ja": "ミクロ経済学の生産関数・効用関数、満期構造にわたるイールドカーブ（金利期間構造）やオプション損益関数。"
      },
      {
        "domain": "bio_med",
        "detail": "Dose-response curves in pharmacology; action-potential waveforms in Hodgkin-Huxley neurons; hemodynamic response functions in functional MRI.",
        "detail_ja": "薬理学の用量反応曲線、ホジキン＝ハクスリー神経モデルの活動電位波形、fMRIの血流動態応答関数（HRF）。"
      }
    ]
  },
  "fn_mappings": {
    "essence": "By abstracting any unambiguous assignment f: X → Y regardless of algebraic formula, mappings unify lookup tables, state transitions, sensors, and type transformations under composition and invertibility.",
    "essence_ja": "数式の有無を問わず「入力 X に対し出力 Y を一意に定める規則 f: X → Y」を抽象化することで、変換表・状態遷移・センサー計測・プログラムの型変換を合成と逆写像の言葉で統一する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Pure functions in functional programming (Haskell, Rust, TypeScript); hash tables and key-value stores; finite-state machine transition tables and compiler AST mappings.",
        "detail_ja": "関数型プログラミングの純粋関数、ハッシュテーブルやKey-Valueストアの辞書写像、有限オートマトンの状態遷移表とコンパイラの構文木変換。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Cryptographic one-way functions (easy to compute, infeasible to invert); S-box lookup tables in AES; collision-resistant SHA-256 hash mappings and bijective block-cipher permutations.",
        "detail_ja": "暗号学的一方向性関数（順方向は高速だが逆算が困難）、AES暗号のSボックス置換表、衝突耐性を持つSHA-256ハッシュ写像と全単射ブロック暗号。"
      },
      {
        "domain": "eng_signal",
        "detail": "Sensor calibration curves mapping raw ADC voltages to physical temperature or pressure; color-space lookup tables (3D LUTs) in cinema cameras and displays.",
        "detail_ja": "A/D変換器の生電圧を温度・圧力へ変換するセンサー校正マップ、シネマカメラやディスプレイの色空間変換テーブル（3D LUT）。"
      },
      {
        "domain": "bio_med",
        "detail": "The genetic code as a surjective non-injective mapping from 64 mRNA codons to 20 amino acids and stop signals, providing fault tolerance against point mutations.",
        "detail_ja": "64種のmRNAコドンから20種のアミノ酸と終止コドンへの全射・非単射写像としての遺伝暗号（縮重による点突然変異への耐性）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Tax bracket schedules, credit-scoring rules mapping borrower attributes to default tiers, and auction allocation mechanisms mapping bid vectors to winners and prices.",
        "detail_ja": "累進課税の税率テーブル、借り手属性から信用格付けへのスコアリング写像、入札ベクトルから落札者と価格を定めるオークション配分規則。"
      }
    ]
  },
  "fn_poly": {
    "essence": "Polynomials and rational power laws require only addition and multiplication, making them fast to evaluate, closed under differentiation/integration, and the canonical local Taylor models of smooth physical laws.",
    "essence_ja": "加減乗除のみで計算でき微分・積分で閉じているため、高速計算が可能であり、あらゆる滑らかな自然法則の局所テイラー近似およびスケーリング則の基準モデルとなる。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Galilean parabolic projectile trajectories under uniform gravity; Hooke's linear spring force F = -kx and quadratic elastic energy U = ½kx²; inverse-square gravitational laws.",
        "detail_ja": "一様重力下の放物線軌道、フックの比例法則 F = -kx と二次弾性エネルギー U = ½kx²、万有引力の逆二乗則。"
      },
      {
        "domain": "phys_em",
        "detail": "Ohm's linear law V = IR and quadratic Joule heating P = I²R; parabolic dish reflectors focusing parallel radio/light rays to a single focal feed; Coulomb inverse-square electrostatic force.",
        "detail_ja": "オームの比例則 V = IR と二次関数としてのジュール熱 P = I²R、平行電波を焦点に集めるパラボラアンテナ反射鏡、クーロンの逆二乗則。"
      },
      {
        "domain": "eng_signal",
        "detail": "Bézier curves, B-splines, and NURBS surfaces in 3D CAD, font rendering (TrueType/PostScript), and Pixar/Unreal animation paths; Savitzky-Golay polynomial smoothing filters.",
        "detail_ja": "3D CAD・フォント描画・CGアニメーション軌道を構成するベジェ曲線やB-スプライン（区分多項式）、サビツキー＝ゴーレイ多項式平滑化フィルタ。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Shamir's Secret Sharing (reconstructing a secret key via Lagrange polynomial interpolation over finite fields); Reed-Solomon polynomial error-correcting codes in QR codes, Blu-ray, and deep-space probes.",
        "detail_ja": "有限体上のラグランジュ多項式補間を用いたシャミアの秘密分散法、QRコード・Blu-ray・深宇宙通信を支えるリード＝ソロモン多項式誤り訂正符号。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Hagen-Poiseuille parabolic velocity profile across laminar pipe flow; aerodynamic drag scaling quadratically with speed (F_d ∝ v²) and wind-turbine power scaling cubically (P ∝ v³).",
        "detail_ja": "円管内層流のハーゲン＝ポアズイユ放物線速度分布、速度の2乗に比例する空気抵抗 (F_d ∝ v²) と速度の3乗に比例する風力発電出力 (P ∝ v³)。"
      },
      {
        "domain": "econ_fin",
        "detail": "Linear cost/revenue breakeven models, quadratic portfolio variance optimization (Markowitz), and duration-convexity second-order polynomial bond price approximations.",
        "detail_ja": "線形費用・収益の損益分岐モデル、マルコビッツの二次ポートフォリオ分散最適化、債券価格のデュレーション・コンベクシティ二次多項式近似。"
      }
    ]
  },
  "fn_exp_log": {
    "essence": "Because d/dt(e^{kt}) = k e^{kt} makes instantaneous rate of change proportional to current state, exponentials govern all memoryless growth, decay, and relaxation processes, while logarithms invert multiplicative scales into additive information and perceptual units.",
    "essence_ja": "変化率が現在値に比例する微分方程式 y' = ky の唯一解であるため記憶のない成長・減衰・緩和過程をすべて支配し、その逆関数である対数は「掛け算のスケール」を「足し算の情報量・感覚量」へと変換する。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Boltzmann factor e^{-E/k_BT} governing thermal equilibrium occupancy; Boltzmann-Gibbs entropy S = k_B ln Ω turning multiplicative microstates into additive entropy; Newton's exponential cooling law.",
        "detail_ja": "熱平衡分布を支配するボルツマン因子 e^{-E/k_BT}、微視的状態数の積を加法的なエントロピーへ変える S = k_B ln Ω、ニュートンの指数冷却法則。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Radioactive nuclear decay N(t) = N_0 e^{-λt} and carbon-14 dating; exponential quantum tunneling transmission e^{-2κL} in scanning tunneling microscopes (STM) and alpha decay; Beer-Lambert photon attenuation.",
        "detail_ja": "放射性原子核の指数崩壊 N(t) = N_0 e^{-λt} と炭素14年代測定、走査型トンネル顕微鏡（STM）の量子トンネル透過率 e^{-2κL}、ランベルト＝ベールの光吸収則。"
      },
      {
        "domain": "phys_em",
        "detail": "RC and RL circuit transient charging/discharging e^{-t/RC}; Shockley diode equation I = I_S(e^{qV/k_BT} - 1); decibel (dB) logarithmic gain/attenuation scales in RF and fiber-optic engineering.",
        "detail_ja": "RC・RL回路の過渡充放電 e^{-t/RC}、半導体ダイオードのショックレー指数電流特性、無線・光ファイバ通信におけるデシベル（dB）対数減衰・利得スケール。"
      },
      {
        "domain": "chem_mat",
        "detail": "Arrhenius reaction-rate law k = A e^{-E_a/RT}; first-order chemical kinetics; logarithmic pH = -log10[H+] acidity scale and Nernst electrochemical potential equation.",
        "detail_ja": "化学反応速度のアレニウスの式 k = A e^{-E_a/RT}、一次反応カイネティクス、水素イオン濃度の対数指標 pH と電気化学のネルンストの式。"
      },
      {
        "domain": "cs_ai",
        "detail": "Softmax activation e^{z_i}/Σe^{z_j} turning logits into probabilities; cross-entropy log-loss -Σ y_i log p_i and Kullback-Leibler divergence; Shannon information content -log_2 p in bits.",
        "detail_ja": "ロジットを確率分布へ変換するSoftmax関数 e^{z_i}/Σe^{z_j}、交差エントロピー対数損失とKL情報量、ビット単位のシャノン自己情報量 -log_2 p。"
      },
      {
        "domain": "cs_algo",
        "detail": "O(log n) binary search, balanced B-trees/red-black trees, and divide-and-conquer algorithms; exponential backoff in TCP/Ethernet congestion control.",
        "detail_ja": "二分探索や平衡木（B木・赤黒木）の O(log n) 計算量アルゴリズム、TCPやネットワーク輻輳制御における指数バックオフ再送制御。"
      },
      {
        "domain": "bio_med",
        "detail": "Unconstrained bacterial/epidemic exponential growth phase (R_0); pharmacokinetic drug clearance half-lives in blood plasma; Weber-Fechner logarithmic human perception of loudness and brightness.",
        "detail_ja": "細菌増殖や感染症初期の指数関数的拡大、血中薬物濃度の指数関数的クリアランス（半減期）、音の大きさや明るさに対するウェーバー＝フェヒナーの対数知覚則。"
      },
      {
        "domain": "econ_fin",
        "detail": "Continuous compounding e^{rt} in Black-Scholes option pricing and bond discounting; log-returns ln(S_t/S_{t-1}) ensuring time-additivity; logarithmic utility functions modeling diminishing marginal utility of wealth.",
        "detail_ja": "ブラック＝ショールズ式や割引債における連続複利 e^{rt}、時間加法性を持つ対数収益率 ln(S_t/S_{t-1})、限界効用逓減を表す対数効用関数。"
      },
      {
        "domain": "earth_astro",
        "detail": "Barometric formula P(h) = P_0 e^{-Mgh/RT} for atmospheric pressure vs. altitude; Richter/moment seismic magnitude logarithmic energy scale; Pogson logarithmic stellar magnitude scale.",
        "detail_ja": "高度に対する大気圧の指数減少（測高公式）、地震エネルギーを対数で表すモーメント・マグニチュード、恒星の明るさを表すポグソンの対数等級。"
      }
    ]
  },
  "fn_trig": {
    "essence": "Sine and cosine project uniform circular rotation onto orthogonal axes and serve as the unique eigenfunctions of second-order translation-invariant operators (y'' = -ω²y), making them the universal atomic building blocks of every linear oscillation, propagating wave, rotation, and orthogonal frequency decomposition.",
    "essence_ja": "等速円運動の直交軸への射影であると同時に、空間・時間並進不変な2階微分作用素の固有関数（y'' = -ω²y）であるため、あらゆる線形振動・波動伝播・空間回転・直交周波数分解を構成する「宇宙の最小波動パーツ」として機能する。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Simple harmonic motion of pendulums and mass-spring oscillators; normal-mode diagonalization of coupled oscillators and vibrating crystal lattices; Coriolis deflection 2m(Ω × v) scaling with latitude sin φ; acoustic standing waves, resonance, and beat interference cos(ω_1 t) + cos(ω_2 t).",
        "detail_ja": "振り子やバネ振動子の単振動、連成振動子や結晶格子の基準振動モード分解、緯度 sin φ に依存するコリオリの力、音響の定在波・共鳴および「うなり」干渉。"
      },
      {
        "domain": "phys_em",
        "detail": "AC circuit voltage/current waveforms, impedance phasors, and three-phase power transmission (120° phase shifts); sinusoidal electromagnetic plane-wave solutions to Maxwell's equations; Snell's refraction law n_1 sin θ_1 = n_2 sin θ_2; Bragg/Fraunhofer diffraction gratings and Malus's cos²θ polarization law.",
        "detail_ja": "交流回路の電圧・電流波形とフェーザインピーダンス解析および三相交流送電（120°位相差）、マクスウェル方程式の平面電磁波解、スネルの屈折の法則 n_1 sin θ_1 = n_2 sin θ_2、回折格子と偏光板のマルスの cos²θ 法則。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Stationary Schrödinger eigenstates ψ_n(x) = √(2/L) sin(nπx/L) in potential wells and quantum dots; double-slit matter-wave phase interference; Bloch periodic wavefunctions in solids; Rabi sinusoidal oscillations between qubit states |0⟩ and |1⟩ under resonant laser or microwave drive.",
        "detail_ja": "井戸型ポテンシャルや量子ドットの定常状態固有関数 sin(nπx/L)、物質波の二重スリット干渉、結晶内電子のブロッホ周期波、共鳴マイクロ波照射下の量子ビットにおけるラビ振動。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Fourier's spatial sine/cosine modes sin(nπx/L) e^{-α(nπ/L)²t} governing heat conduction decay in solids; seasonal soil temperature penetration depth with phase lag; Debye phonon density of states.",
        "detail_ja": "固体内熱伝導方程式の空間正弦・余弦フーリエモード減衰 sin(nπx/L) e^{-α(nπ/L)²t}、地中の季節温度変化の位相遅れと浸透深さ、デバイ模型の格子振動状態密度。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Plus (h_+) and cross (h_×) quadrupolar gravitational-wave strain oscillations cos(2ωt) detected by LIGO/Virgo/KAGRA interferometers; relativistic Doppler and aberration angle formulas; post-Newtonian orbital harmonics of binary black holes and pulsars.",
        "detail_ja": "LIGO/KAGRA干渉計が捉える重力波のプラス（h_+）・クロス（h_×）四重極偏光振動 cos(2ωt)、相対論的光行差とドップラー角公式、連星ブラックホール公転の高調波波形。"
      },
      {
        "domain": "eng_signal",
        "detail": "Discrete Cosine Transform (DCT) compressing JPEG images and H.264/HEVC video; Modified DCT in MP3/AAC audio coding; 3D rotation matrices, Euler angles, and Denavit-Hartenberg inverse kinematics in robotic arms and real-time 3D graphics engines.",
        "detail_ja": "JPEG画像・H.264/HEVC動画圧縮の核となる離散コサイン変換（DCT）、MP3/AAC音声圧縮のMDCT、3DCG描画やロボットアーム逆運動学における3次元回転行列。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Quadrature Amplitude Modulation (QAM) using orthogonal I/Q carriers cos(ωt) and sin(ωt); Orthogonal Frequency-Division Multiplexing (OFDM) powering Wi-Fi 6/7, 4G LTE, and 5G NR wireless subcarriers without inter-channel interference.",
        "detail_ja": "直交する cos(ωt)（I軸）と sin(ωt)（Q軸）に情報を載せる直交振幅変調（QAM）、およびWi-Fi・4G/5G無線通信でサブキャリア間干渉をゼロにする直交周波数分割多重（OFDM）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Sinusoidal positional encodings and Rotary Position Embeddings (RoPE) injecting relative token distances into Transformer LLMs; periodic SIREN activation networks for neural radiance fields (NeRFs) and implicit 3D geometry.",
        "detail_ja": "Transformer大規模言語モデルにトークン間の相対位置を埋め込む正弦波位置エンコーディングおよび回転位置埋め込み（RoPE）、周期活性化関数SIRENによる3D神経場表現。"
      },
      {
        "domain": "bio_med",
        "detail": "Radon-transform filtered back-projection across projection angles θ in X-ray CT reconstruction; RF spin-tipping pulses and k-space spatial frequencies in MRI; spectral rhythm decomposition of EEG brainwaves (alpha/beta/gamma bands) and ECG heart-rate variability; circadian clock modeling.",
        "detail_ja": "X線CT画像再構成における投影角 θ のラドン逆投影フィルタ、MRIのRFスピン歳差パルスとk空間周波数再構成、脳波（EEGのα波・β波・γ波）や心電図リズムの周波数解析、概日リズムモデル。"
      },
      {
        "domain": "earth_astro",
        "detail": "Doodson harmonic tidal prediction summing lunar/solar sinusoidal constituents; P- and S-wave seismic ray tracing and focal sphere mechanisms; geodesic triangulation, GPS spherical/ellipsoidal trigonometry, and Milankovitch orbital insolation cycles.",
        "detail_ja": "月・太陽の起潮力を数十個の正弦波成分に分解する潮汐調和解析（潮位予測）、地震波（P波・S波）の走時曲線と屈折追跡、三角測量・GPS球面三角法とミランコビッチ日射周期。"
      },
      {
        "domain": "art_music",
        "detail": "Additive and FM synthesizer sound design (Yamaha DX7 sin(ω_c t + I sin ω_m t)); harmonic overtone series determining instrument timbre; integer frequency ratios governing musical consonance, beats, and concert hall acoustic wave diffusion.",
        "detail_ja": "加算合成およびFM音源シンセサイザー（sin(ω_c t + I sin ω_m t) による金属音・楽器音生成）、倍音構成による楽器の音色決定、整数周波数比による和音の協和とコンサートホール音響設計。"
      }
    ]
  },
  "fn_periodic": {
    "essence": "Linearity of wave equations allows arbitrary periodic waveforms f(t + T) = f(t) to be synthesized as superpositions of integer-multiple harmonics nω_0, translating complex repeating patterns into discrete spectral fingerprints.",
    "essence_ja": "波動方程式の線形性により、あらゆる周期波形 f(t + T) = f(t) を基本周波数 ω_0 の整数倍（倍音 nω_0）の重ね合わせとして合成・分解でき、複雑な反復パターンを離散的な周波数指紋へと翻訳する。",
    "items": [
      {
        "domain": "art_music",
        "detail": "Instrument timbre differentiation (pure flute fundamental vs. odd-harmonic clarinet square-like wave vs. full-harmonic violin sawtooth slip-stick motion); harmonic consonance of octaves (2:1) and fifths (3:2); organ pipe mixture stops.",
        "detail_ja": "楽器の音色決定（基本波に近いフルート、奇数倍音が卓越し矩形波に近いクラリネット、全倍音を含むバイオリンのノコギリ波的擦弦振動）、オクターブ（2:1）や完全五度（3:2）の和音協和。"
      },
      {
        "domain": "phys_em",
        "detail": "Total Harmonic Distortion (THD) analysis of non-sinusoidal currents drawn by power inverters and switching power supplies; optical frequency combs generating millions of phase-locked equidistant laser lines for atomic clocks.",
        "detail_ja": "インバータやスイッチング電源の非正弦波電流に対する全高調波歪み（THD）解析、原子時計や精密分光を支える光周波数コム（等間隔に並ぶ数百万本のレーザー倍音列）。"
      },
      {
        "domain": "chem_mat",
        "detail": "Periodic crystal lattice potentials V(r + R) = V(r) decomposed over reciprocal lattice vectors G in X-ray diffraction crystallography and electronic band-structure calculations.",
        "detail_ja": "結晶格子の周期ポテンシャル V(r + R) = V(r) の逆格子ベクトル展開によるX線結晶構造解析および半導体・金属の電子バンド構造計算。"
      },
      {
        "domain": "eng_signal",
        "detail": "Pulse-Width Modulation (PWM) square-wave motor/LED driving where duty cycle controls the DC fundamental while low-pass inductance filters out high-frequency harmonics; speech pitch and formant synthesis.",
        "detail_ja": "パルス幅変調（PWM）矩形波によるモーター・LED制御（デューティ比で基本成分を制御し高次高調波をローパス除去）、音声合成における声帯基本周期とフォルマント倍音包絡。"
      },
      {
        "domain": "bio_med",
        "detail": "Pulsatile arterial blood-pressure and Doppler ultrasound flow waveforms analyzed via Womersley harmonic impedance modes to diagnose vascular stiffness and valve stenosis.",
        "detail_ja": "拍動する動脈血圧・超音波ドップラー血流波形をウォマズリー高調波インピーダンス成分へ分解することによる血管硬化度や心臓弁狭窄の診断。"
      },
      {
        "domain": "earth_astro",
        "detail": "Exoplanet transit and radial-velocity periodic light curves folded over orbital period T; Cepheid variable star pulsation harmonics calibrating the extragalactic cosmic distance ladder.",
        "detail_ja": "系外惑星のトランジット光度曲線・視線速度の周期折り畳み検出、宇宙の距離梯子を校正するセファイド変光星の脈動周期・高調波解析。"
      }
    ]
  },
  "fn_complex": {
    "essence": "Complex differentiability (the Cauchy-Riemann equations) imposes an extraordinarily rigid 2D curl-free and divergence-free constraint, forcing holomorphic functions to be infinitely smooth, analytic, harmonic in both components, and globally determined by local or boundary data.",
    "essence_ja": "複素微分可能性（コーシー＝リーマン方程式）は2次元平面上で「渦なし」かつ「湧き出しなし」という極めて強い剛性条件を課すため、正則関数は自動的に無限回微分可能かつ調和となり、局所や境界の情報だけで大域的挙動が決定される。",
    "items": [
      {
        "domain": "phys_fluid",
        "detail": "2D incompressible irrotational potential flow modeled via complex potential Φ(z) = φ(x,y) + iψ(x,y), simultaneously yielding velocity potential φ, streamlines ψ = const, stagnation points, and Kutta-Joukowski airfoil lift.",
        "detail_ja": "複素速度ポテンシャル Φ(z) = φ + iψ による2次元非圧縮・渦なし流の完全記述（等ポテンシャル線 φ と流線 ψ の直交網、よどみ点、およびクッタ＝ジュコーフスキーの翼揚力定理）。"
      },
      {
        "domain": "phys_em",
        "detail": "2D electrostatic potentials and magnetic field lines around conductors, transmission lines, and capacitor edges; complex refractive index n + iκ unifying phase velocity dispersion and absorption via Kramers-Kronig holomorphicity.",
        "detail_ja": "導線・伝送線路・コンデンサ端部周囲の2次元静電ポテンシャルと電気力線の同時解析、複素屈折率 n + iκ とクラマース＝クローニッヒ関係式（正則性による分散と吸収の結合）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Bargmann-Fock holomorphic representation of quantum harmonic oscillators and coherent laser states; analyticity of scattering S-matrix amplitudes in the complex momentum/energy plane enforcing relativistic causality.",
        "detail_ja": "量子調和振動子やレーザーコヒーレント状態のバーグマン＝フォック正則関数表現、因果律から導かれる散乱S行列振幅の複素エネルギー平面における解析性。"
      },
      {
        "domain": "eng_signal",
        "detail": "Laplace s-plane H(s) and discrete z-plane H(z) transfer functions unifying system gain and phase response; analytic signals x(t) + i H[x](t) via Hilbert transform for single-sideband modulation and instantaneous envelope/phase tracking.",
        "detail_ja": "連続系 s 平面 H(s)・離散系 z 平面 H(z) の複素伝達関数による利得・位相特性の統一設計、ヒルベルト変換による解析信号構成と瞬時振幅・瞬時位相抽出。"
      },
      {
        "domain": "phys_relativity",
        "detail": "2D conformal field theory (CFT) on string worldsheets where chiral currents and Virasoro stress-energy tensor T(z) depend holomorphically on z; Penrose twistor theory encoding 4D massless fields into complex analytic data.",
        "detail_ja": "超弦理論のワールドシート上の2次元共形場理論（正則なエネルギー運動量テンソル T(z) とヴィラソロ代数）、4次元質量ゼロ場を複素解析幾何へ翻訳するペンローズのツイスター理論。"
      },
      {
        "domain": "phys_classical",
        "detail": "Kolosov-Muskhelishvili complex potential method in 2D linear elasticity for computing stress concentrations and fracture-mechanics stress intensity factors around cracks and holes in plates.",
        "detail_ja": "2次元弾性力学におけるコロソフ＝ムスヘリシヴィリの複素応力関数法（平板の穴や亀裂先端における応力集中および破壊力学の応力拡大係数の厳密計算）。"
      }
    ]
  },
  "fn_conformal": {
    "essence": "Holomorphic functions with f'(z) ≠ 0 preserve local intersection angles and map solutions of Laplace's equation to solutions of Laplace's equation, allowing engineers and physicists to transplant boundary-value problems from complicated geometries onto simple disks or half-planes.",
    "essence_ja": "f'(z) ≠ 0 を満たす正則写像は曲線の交角を局所的に保ちラプラス方程式を不変に保つため、複雑な境界形状上の物理問題を単純な円板や半平面へと「角度と物理法則を壊さずに」移植して厳密解を導ける。",
    "items": [
      {
        "domain": "phys_fluid",
        "detail": "Joukowski transformation w = z + a²/z mapping uniform flow with circulation around a circle onto flow around a cambered aircraft wing profile to compute pressure distribution and lift; free-streamline jet and cavity flows.",
        "detail_ja": "円柱周りの循環流をキャンバー（反り）と鋭い後縁を持つ航空機翼型周りの流れへと写し揚力・圧力分布を導くジュコーフスキー変換 w = z + a²/z、自由流線ジェット解析。"
      },
      {
        "domain": "phys_em",
        "detail": "Smith chart Möbius transformation Γ = (z - 1)/(z + 1) mapping the right-half impedance plane onto the unit reflection disk for RF/microwave antenna matching; conformal design of coplanar waveguides, microstrip impedance, and transformation-optics cloaking.",
        "detail_ja": "複素インピーダンス右半平面を反射係数の単位円板へ等角写像する高周波・アンテナ設計の「スミスチャート」（メビウス変換）、コプレーナ導波路の特性インピーダンス計算と変換光学メタマテリアル。"
      },
      {
        "domain": "earth_astro",
        "detail": "Mercator projection (preserving compass rhumb-line bearings for marine navigation), Universal Transverse Mercator (UTM) topographic grid zones, and stereographic polar star charts.",
        "detail_ja": "羅針盤の等角航路を直線に写すメルカトル図法、世界の地形図・GISの標準であるユニバーサル横メルカトル（UTM）図法、極地や星図に用いられる平射図法。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Exact 2D steady-state heat conduction isotherms and heat-flux streamlines in cooling fins and turbine blades; conformal invariance of 2D critical phase transitions (Ising, percolation, SLE curves) at criticality.",
        "detail_ja": "放熱フィンや複雑断面内の2次元定常熱伝導の等温線・熱流束線の厳密計算、および臨界点における2次元相転移（イジング模型・パーコレーション・SLE曲線）の共形不変性。"
      },
      {
        "domain": "bio_med",
        "detail": "Retinotopic log-polar conformal mapping from the human retina onto primary visual cortex (V1); conformal cortical surface flattening of folded brain MRI meshes onto spheres or disks for functional brain mapping.",
        "detail_ja": "網膜から一次視覚野（V1）への対数極座標型の等角神経投射マップ、複雑に折り畳まれた大脳皮質MRIメッシュを歪みなく球面・平面へ展開する等角脳マッピング。"
      },
      {
        "domain": "eng_signal",
        "detail": "Bilinear Tustin transform s = (2/T)(z - 1)/(z + 1) mapping analog s-plane filters conformally into stable digital IIR z-plane filters; angle-preserving UV texture parameterization of 3D triangle meshes in computer graphics.",
        "detail_ja": "アナログフィルタ（左半 s 平面）を安定なデジタルIIRフィルタ（単位 z 円板内）へ写す双一次変換（タスティン変換）、3DCGポリゴンメッシュの角度歪みを最小化する等角UVテクスチャ展開。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Penrose-Carter conformal diagrams compactifying infinite Minkowski, Schwarzschild black-hole, and expanding FLRW spacetimes onto finite diagrams while preserving 45° causal light-cone angles.",
        "detail_ja": "光の因果構造（45°の光円錐角）を保ったまま無限遠を含むブラックホール時空や膨張宇宙を有限領域へコンパクト化して事象の地平面を可視化するペンローズ図。"
      }
    ]
  },
  "fn_operators": {
    "essence": "Treating differentiation, integration, convolution, and time-evolution as linear matrices acting on infinite-dimensional function vectors unlocks spectral diagonalization, Green's function inversion, and perturbation theory for continuous systems.",
    "essence_ja": "微分・積分・畳み込み・時間発展を「関数という無限次元ベクトルに作用する線形行列」と見なすことで、連続系に対しても固有値対角化・グリーン関数による逆行列計算・摂動論を一挙に適用可能にする。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Physical observables as linear operators on wavefunctions: momentum p̂ = -iℏ∇, Hamiltonian Ĥ = -ℏ²/(2m)∇² + V(x), ladder creation/annihilation operators â†, â, and canonical commutation [x̂, p̂] = iℏ.",
        "detail_ja": "波動関数に作用する線形作用素としての物理量（運動量作用素 p̂ = -iℏ∇、ハミルトニアン Ĥ、生成・消滅演算子 â†・â）と正準交換関係 [x̂, p̂] = iℏ。"
      },
      {
        "domain": "eng_signal",
        "detail": "Linear Time-Invariant (LTI) systems characterized completely by convolution operators; edge-detection Laplacian/Sobel differential operators and deblurring inverse operators in image restoration.",
        "detail_ja": "畳み込み作用素として完全に記述される線形時不変（LTI）システム、画像処理におけるエッジ抽出微分作用素（ラプラシアン・ソーベル）およびピンぼけ復元（逆問題）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Neural Operators (Fourier Neural Operator FNO, DeepONet) learning mappings directly between infinite-dimensional PDE function spaces for ultra-fast weather forecasting and aerodynamic surrogate modeling; Koopman linear operators lifting nonlinear dynamics.",
        "detail_ja": "関数空間から関数空間への作用素を直接学習し気象予測や流体シミュレーションを数千倍高速化するニューラル作用素（Fourier Neural Operator / DeepONet）、非線形力学系を線形化するクープマン作用素。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Fokker-Planck, Langevin, and Perron-Frobenius transfer operators evolving probability density functions in Brownian motion, chemical master equations, and non-equilibrium statistical mechanics.",
        "detail_ja": "ブラウン運動や非平衡統計力学において確率密度関数の時間発展を記述するフォッカー＝プランク作用素およびペロン＝フロベニウス転送作用素。"
      },
      {
        "domain": "bio_med",
        "detail": "Forward projection operators (Radon transform in CT, sensitivity-encoded Fourier operator in MRI, point-spread blur in fluorescence microscopy) inverted to reconstruct internal 3D anatomy.",
        "detail_ja": "CTのラドン投影作用素・MRIの空間感度フーリエ作用素・顕微鏡の点像分布ぼけ作用素に対する線形逆作用素構成としての3次元生体断層再構成。"
      }
    ]
  },
  "fn_fourier": {
    "essence": "The Fourier transform diagonalizes all translation-invariant differential and convolution operators—turning ∂/∂x into multiplication by iξ and convolution into pointwise product—while decomposing arbitrary signals and fields into orthogonal frequency modes.",
    "essence_ja": "あらゆる並進不変な微分作用素（∂/∂x → iξ の乗算）と畳み込み（f*g → F̂·Ĝ の各点積）を同時対角化し、任意の波形や場を直交する周波数モードへと無損失で分解・再合成する調和解析の基本変換。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Cooley-Tukey Fast Fourier Transform (FFT, O(N log N)) powering real-time audio spectrum analyzers, noise-canceling headphones, radar Doppler pulse compression, sonar beamforming, and vibration fault diagnostics.",
        "detail_ja": "高速フーリエ変換（FFT, O(N log N)）によるリアルタイム音声スペクトル解析、ノイズキャンセリング制御、レーダー・ソナーのパルス圧縮とドップラー計測、回転機械の振動異常診断。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Unitary duality between position wavefunction ψ(x) and momentum wavefunction φ(p) = (2πℏ)^{-1/2} ∫ ψ(x)e^{-ipx/ℏ}dx, directly yielding Heisenberg's uncertainty relation Δx Δp ≥ ℏ/2; Feynman diagram loop integrals in momentum space.",
        "detail_ja": "位置表示の波動関数 ψ(x) と運動量表示 φ(p) を結ぶユニタリ変換（ハイゼンベルクの不確定性関係 ΔxΔp ≥ ℏ/2 の直接的帰結）、素粒子ファインマン図の運動量空間プロパゲータ計算。"
      },
      {
        "domain": "phys_em",
        "detail": "Fourier optics where a converging lens physically computes the 2D spatial Fourier transform of an aperture field at its focal plane (Fraunhofer diffraction); spatial filtering, phase-contrast microscopy, holography, and radio-astronomy aperture synthesis (Event Horizon Telescope).",
        "detail_ja": "凸レンズの焦点面に開口場の2次元空間フーリエ変換（フラウンホーファー回折像）が物理的に結像するフーリエ光学、位相差顕微鏡、ホログラフィー、電波干渉計（ブラックホール撮影EHT）の開口合成。"
      },
      {
        "domain": "bio_med",
        "detail": "MRI raw data acquired directly in 2D/3D Fourier k-space and reconstructed into anatomical slices via inverse FFT; Fourier-slice theorem connecting 1D X-ray CT projections to radial lines in 2D Fourier space; cryo-EM 3D protein reconstruction.",
        "detail_ja": "k空間（フーリエ空間）で直接計測した磁気共鳴信号を逆FFTして断層像を得るMRI撮像原理、X線CTの中核である投影切断面定理、クライオ電子顕微鏡によるタンパク質の3次元立体構造再構成。"
      },
      {
        "domain": "chem_mat",
        "detail": "Fourier-Transform Infrared Spectroscopy (FTIR), FT-NMR (nuclear magnetic resonance), and FT-ICR mass spectrometry extracting ultra-sharp molecular fingerprints from interferograms; X-ray crystallography electron-density synthesis from Bragg reflections.",
        "detail_ja": "フーリエ変換赤外分光（FTIR）・FT-NMR（核磁気共鳴）・FT-ICR質量分析による高精度分子構造同定、X線回折斑点からの逆フーリエ合成による結晶内電子密度マップの決定。"
      },
      {
        "domain": "cs_crypto",
        "detail": "IFFT/FFT hardware engines modulating and demodulating thousands of orthogonal subcarriers in every Wi-Fi router, 4G/5G smartphone, and fiber-optic coherent transceiver; Number-Theoretic Transform (NTT) accelerating post-quantum lattice cryptography (ML-KEM/Kyber, ML-DSA/Dilithium).",
        "detail_ja": "すべてのWi-Fiルーターや5GスマートフォンのOFDM変復調を担うIFFT/FFT専用回路、および耐量子格子暗号（ML-KEM/Kyber等）の多項式乗算を高速化する数論変換（NTT：有限体上のFFT）。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Pseudo-spectral Navier-Stokes solvers computing Kolmogorov k^{-5/3} turbulent energy cascades; ocean wave directional spectra; dispersion relations ω(k) of gravity-capillary water waves and plasma waves.",
        "detail_ja": "擬スペクトル法によるナビエ＝ストークス乱流シミュレーションとコルモゴロフの k^{-5/3} エネルギーカスケード解析、海洋波浪スペクトルとプラズマ波動の分散関係 ω(k)。"
      },
      {
        "domain": "cs_ai",
        "detail": "FFT-accelerated large-kernel convolutions; Fourier Neural Operators solving PDE families in milliseconds; spectral bias analysis of deep networks (learning low frequencies before high-frequency details); audio Whisper log-Mel spectrograms.",
        "detail_ja": "FFTによる大カーネル畳み込みの高速化、偏微分方程式を瞬時に解くFourier Neural Operator、深層学習のスペクトルバイアス理論（低周波成分からの優先学習）、音声認識のメルスペクトログラム特徴量。"
      },
      {
        "domain": "econ_fin",
        "detail": "Carr-Madan FFT option pricing evaluating entire strike chains in milliseconds from the characteristic function (Fourier transform of log-asset density) under Heston stochastic-volatility and Lévy jump models.",
        "detail_ja": "資産価格対数分布の特性関数（フーリエ変換）を用いてヘストン確率ボラティリティ模型やレヴィ過程下のオプション価格列をミリ秒で一括算出するCarr-MadanのFFTオプション評価法。"
      }
    ]
  },
  "fn_analytic_cont": {
    "essence": "Because a holomorphic function is uniquely determined across its entire connected domain by values on any tiny arc, extending it into the complex plane reveals isolated poles and residues that encode decay rates, resonances, exact real integrals, and physical observables beyond divergent series.",
    "essence_ja": "正則関数は微小領域の値だけで連結領域全体へ一意に延長（解析接続）でき、複素平面上に現れる孤立した「極」の位置と「留数」が、物理系の共鳴寿命・減衰率・実定積分の厳密値・発散級数の背後にある有限の物理量を一挙に暴き出す。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Unstable quantum resonances and radioactive particle states appearing as complex poles E = E_0 - iΓ/2 of the scattering S-matrix on the unphysical Riemann sheet (Breit-Wigner resonance width Γ = ℏ/τ); contour evaluation of Feynman propagators.",
        "detail_ja": "散乱S行列を複素エネルギー平面の第2リーマン面へ解析接続した際に極 E = E_0 - iΓ/2 として現れる不安定共鳴粒子（ブライト＝ウィグナー共鳴幅 Γ と寿命 τ = ℏ/Γ）、ファインマン伝播関数の留数積分。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Wick rotation t → -iτ analytically continuing Lorentzian quantum field theory to Euclidean statistical path integrals and deriving Hawking black-hole temperature from Euclidean horizon periodicity; zeta-function and dimensional regularization (d = 4 - ε) of vacuum Casimir energy.",
        "detail_ja": "時間軸を虚時間へ解析接続するウィック回転（ミンコフスキー場の理論とユークリッド統計力学の統合、ブラックホールのホーキング温度導出）、ゼータ関数正則化・次元正則化によるカシミール真空エネルギーの有限値抽出。"
      },
      {
        "domain": "eng_signal",
        "detail": "Bromwich contour inversion of Laplace transforms via residue theorem to compute exact time-domain step/impulse responses; s-plane and z-plane pole locations determining natural oscillation frequency Im(s) and exponential damping Re(s) in aircraft and circuit control.",
        "detail_ja": "留数定理を用いたブロムウィッチ積分による逆ラプラス変換（回路・制御系の過渡応答の厳密計算）、伝達関数の複素極配置による固有振動数と減衰安定性の設計。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Matsubara imaginary-time frequency summation evaluated via contour residues of Fermi-Dirac/Bose-Einstein functions in finite-temperature condensed matter; Lee-Yang zeros of the partition function in the complex fugacity/magnetic-field plane pinpointing phase transitions.",
        "detail_ja": "有限温度物性物理における松原周波数和の留数定理による評価、分配関数を複素磁場・複素活量平面へ解析接続した際のリー＝ヤンの零点分布による相転移の厳密特徴づけ。"
      },
      {
        "domain": "math_bridge",
        "detail": "Exact closed-form evaluation of definite real integrals and infinite series via Cauchy's residue calculus; analytic continuation of L-functions and generating functions in analytic number theory and asymptotic combinatorics.",
        "detail_ja": "実軸上の難解な定積分や無限級数を複素閉路の留数計算へ帰着させる厳密計算法、解析的整数論のL関数や組合せ論の母関数の解析接続による漸近評価。"
      }
    ]
  },
  "fn_hilbert": {
    "essence": "Completeness under an inner-product norm upgrades infinite-dimensional function spaces with Euclidean geometry—angles, orthogonality, best approximations, and Riesz duals—while Banach norms encompass non-quadratic geometries like L¹, L^∞, and total variation.",
    "essence_ja": "内積が定める距離に関して完備であることにより、無限次元の関数空間に「角度・直交性・最短射影」というユークリッド幾何を導入し、さらにバナッハ空間の一般ノルムが L¹ スパース性や L^∞ 最悪誤差評価までを包摂する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Dirac-von Neumann axioms of quantum mechanics: pure states are unit rays |ψ⟩ in a complex separable Hilbert space, Born transition probabilities are squared inner products |⟨φ|ψ⟩|², and composite entangled systems live in Hilbert tensor products H_A ⊗ H_B.",
        "detail_ja": "量子力学のディラック＝フォン・ノイマン公理系（純粋状態＝複素ヒルベルト空間の単位ベクトル |ψ⟩、遷移確率＝内積の2乗 |⟨φ|ψ⟩|²、量子もつれ複合系＝テンソル積ヒルベルト空間 H_A ⊗ H_B）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Reproducing Kernel Hilbert Spaces (RKHS) powering Support Vector Machines (SVMs), Gaussian Process regression, Kernel PCA, and Neural Tangent Kernels (NTK) via the kernel trick K(x,y) = ⟨Φ(x), Φ(y)⟩_H without explicit infinite-dimensional coordinates.",
        "detail_ja": "再生核ヒルベルト空間（RKHS）とカーネルトリック K(x,y) = ⟨Φ(x), Φ(y)⟩_H によるサポートベクターマシン（SVM）、ガウス過程回帰、および深層学習の理論解析を支えるニューラル接カーネル（NTK）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Finite-energy signal space L²(ℝ), bandlimited Paley-Wiener/Shannon sampling spaces, Wiener minimum mean-square error (MMSE) filtering as orthogonal Hilbert projection, and H^∞ Banach-space robust control minimizing worst-case disturbance gain.",
        "detail_ja": "有限エネルギー信号空間 L²(ℝ) とシャノン標本化空間、ヒルベルト直交射影としてのウィーナー最適フィルタ（最小平均二乗誤差推定）、最悪外乱ゲインを最小化する H^∞ バナッハ空間ロバスト制御。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Sobolev Hilbert spaces H¹(Ω), H_0¹(Ω) forming the mathematical foundation of Finite Element Methods (FEM) in structural mechanics, computational fluid dynamics (CFD), and crash/aerodynamic simulations.",
        "detail_ja": "構造力学・数値流体力学（CFD）・衝突解析における有限要素法（FEM）の厳密な数学的基盤をなすソボレフ・ヒルベルト空間 H¹(Ω)。"
      },
      {
        "domain": "econ_fin",
        "detail": "L²(Ω, F, P) Hilbert space of square-integrable random payoffs where conditional expectation E[X | F_t] is orthogonal projection and the Hansen-Jagannathan bound / stochastic discount factor follows directly from Riesz representation.",
        "detail_ja": "二乗可積分な金融ペイオフ空間 L²(P) における直交射影としての条件付き期待値 E[X | F_t]、およびリース表現定理から導かれる確率的割引ファクター（資産価格付け基本定理）とハンセン＝ジャガナサン境界。"
      }
    ]
  },
  "fn_distributions": {
    "essence": "By defining generalized functions via their pairing ⟨T, φ⟩ against smooth test functions, Schwartz distributions make impulsive point sources, shock fronts, and discontinuous fields infinitely differentiable via integration by parts.",
    "essence_ja": "滑らかなテスト関数 φ との積分ペアリング ⟨T, φ⟩ によって関数概念を拡張することで、点インパルス・点電荷・衝撃波の不連続面に対しても部分積分を通じて任意高階の微分とフーリエ変換を厳密に定義可能にする。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Point charges ρ(r) = Σ q_i δ(r - r_i), electric dipoles -p·∇δ(r), and Green's functions G(r, r') solving Poisson's equation -∇²G = δ(r - r')/ε_0 and retarded electromagnetic radiation wave equations.",
        "detail_ja": "点電荷密度 ρ(r) = Σ q_i δ(r - r_i) や電気双極子 -p·∇δ(r) の厳密表現、およびポアソン方程式や遅延電磁波方程式 -□G = δ を解くグリーン関数法。"
      },
      {
        "domain": "eng_signal",
        "detail": "Dirac delta impulse δ(t) defining LTI impulse response h(t) so output is y = h * x; Dirac comb Ш_T(t) = Σ δ(t - nT) formalizing ideal analog-to-digital sampling and aliasing via Fourier duality.",
        "detail_ja": "インパルス入力 δ(t) に対する応答 h(t) による線形システムの特徴づけ、およびくし型超関数（ディラック・コム Σ δ(t - nT)）によるアナログ・デジタル標本化定理とエイリアシングの厳密定式化。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Continuous-spectrum position and momentum eigenstates normalized as ⟨x|x'⟩ = δ(x - x'); causal Feynman propagators, principal-value distributions P(1/x) + iπδ(x) (Sokhotski-Plemelj formula), and operator-valued quantum fields φ̂(x) smeared by test functions.",
        "detail_ja": "連続スペクトル固有状態の規格化 ⟨x|x'⟩ = δ(x - x')、ソホツキー＝プレメリ公式 1/(x - i0) = P(1/x) + iπδ(x) による散乱・吸収の分離、テスト関数で平滑化された作用素値超関数としての場の量子論（ワイトマン公理系）。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Weak distributional solutions to hyperbolic conservation laws capturing supersonic shock waves (Rankine-Hugoniot jump conditions arising directly from distributional derivatives across discontinuities) and concentrated point vortices.",
        "detail_ja": "超音速衝撃波などの不連続面を含む双曲型保存則の「超関数（弱）解」（不連続面の超関数微分から直接導かれるランキン＝ユゴニオ衝撃波接続条件）および点渦モデルの記述。"
      },
      {
        "domain": "phys_classical",
        "detail": "Concentrated point loads F δ(x - x_0) and bending moments δ'(x - x_0) on Euler-Bernoulli structural beams; impulsive hammer strikes transferring finite momentum Δp in vanishing duration.",
        "detail_ja": "建築・橋梁のオイラー＝ベルヌーイ梁における集中荷重 F δ(x - x_0) と集中モーメント荷重 δ'(x - x_0)、撃力 F(t) = J δ(t - t_0) による瞬間運動量変化の解析。"
      }
    ]
  },
  "fn_zeta": {
    "essence": "Euler's product Π_p (1 - p^{-s})^{-1} bridges additive integers ∑ n^{-s} with multiplicative prime numbers, while its functional equation and complex zeros govern prime-number fluctuations, quantum chaos statistics, and vacuum spectral regularizations.",
    "essence_ja": "オイラー積 Π_p (1 - p^{-s})^{-1} によって自然数の「和」と素数の「積」を複素解析の橋で結び、その関数等式と非自明零点のスペクトルが素数分布の揺らぎ・量子カオス統計・真空エネルギー正則化を同時に統御する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Prime Number Theorem π(x) ~ x / ln x and Riemann's explicit formula expressing prime-counting oscillations directly as a sum over complex zeta zeros ρ; blueprint for Dirichlet L-functions, Dedekind zeta functions, and the Langlands program.",
        "detail_ja": "素数定理 π(x) ~ x / ln x の証明と非自明零点 ρ の和として素数分布の微細な振動を表すリーマンの明示公式、ディリクレL関数やラングランズ計画全体の原型。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Exact critical temperature and condensate fraction of 3D Bose-Einstein condensation proportional to ζ(3/2) ≈ 2.612; Stefan-Boltzmann blackbody radiation constant σ ∝ ζ(4) = π⁴/90 and photon number density ∝ ζ(3).",
        "detail_ja": "3次元ボース＝アインシュタイン凝縮（BEC）の臨界温度を決定する ζ(3/2) ≈ 2.612、黒体放射のシュテファン＝ボルツマン定数に現れる ζ(4) = π⁴/90 と宇宙背景放射光子数密度の ζ(3)。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Montgomery-Odlyzko law showing nontrivial zeta-zero spacings match the Gaussian Unitary Ensemble (GUE) eigenvalue statistics of chaotic quantum Hamiltonians and heavy atomic nuclei; Gutzwiller trace formula connecting periodic classical orbits to quantum spectra.",
        "detail_ja": "ゼータ関数の非自明零点間隔が量子カオス系や重原子核のランダム行列（GUE）固有値統計と一致するモンゴメリ＝オドリズコ法則、古典周期軌道と量子スペクトルを結ぶグッツウィラー跡公式との対応。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Hawking's spectral zeta-function regularization det(-∇²) = exp(-ζ'_{-∇²}(0)) for curved-spacetime quantum determinants; Casimir attractive force between conducting plates using ζ(-1) = -1/12 and ζ(-3) = 1/120 (also yielding critical dimension D=26 of bosonic string theory).",
        "detail_ja": "曲がった時空の経路積分行列式を定義するホーキングのスペクトル・ゼータ関数正則化、ζ(-1) = -1/12 や ζ(-3) = 1/120 を用いたカシミール効果の真空引力計算およびボソン弦理論の臨界次元 D=26 の導出。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Deterministic polynomial-time primality testing bounds (Miller-Rabin under Generalized Riemann Hypothesis) and prime-density estimates calibrating RSA, Diffie-Hellman, and elliptic-curve key generation parameters.",
        "detail_ja": "一般リーマン予想（GRH）のもとでのミラー＝ラビン素数判定法の決定論的多項式時間保証、およびRSA暗号・楕円曲線暗号の鍵生成における素数密度・計算量評価。"
      }
    ]
  },
  "fn_modular": {
    "essence": "Invariance under the infinite discrete modular group SL_2(ℤ) on the upper half-plane imposes such strong symmetry that the space of modular forms of fixed weight is finite-dimensional, yielding exact identities among arithmetic Fourier coefficients, lattices, and partition counts.",
    "essence_ja": "上半平面上の無限離散群 SL_2(ℤ) に対する不変性という強い対称性により、所定の重さのモジュラー形式の空間が有限次元に制限され、フーリエ係数・格子点の数え上げ・分割数の間に厳密な算術恒等式が成立する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Wiles's proof of Fermat's Last Theorem via the Modularity Theorem linking elliptic curves over ℚ to weight-2 cusp forms; Hardy-Ramanujan asymptotic partition formula via Dedekind's η(τ) function; Viazovska's Fields-Medal proof of optimal sphere packing in dimensions 8 (E_8) and 24 (Leech lattice).",
        "detail_ja": "有理数体上の楕円曲線と重さ2のモジュラー形式を結ぶ谷山＝志村予想（モジュラリティ定理）によるフェルマーの最終定理の証明、デデキント η 関数による分割数公式、ヴィアゾフスカによる8次元（E_8格子）・24次元（リーチ格子）最密球充填問題の解決。"
      },
      {
        "domain": "phys_relativity",
        "detail": "One-loop torus partition functions Z(τ) of 2D conformal field theories and superstrings, where modular invariance under τ → -1/τ and τ → τ + 1 cancels ultraviolet anomalies; Strominger-Vafa microstate entropy counting of extremal black holes via mock modular/Siegel forms.",
        "detail_ja": "超弦理論の1ループ・トーラス分配関数 Z(τ) におけるモジュラー不変性（紫外発散の相殺と整合性条件）、モジュラー形式・モックモジュラー形式によるブラックホールの微視的状態数（ベッケンシュタイン＝ホーキング・エントロピー）の精密計算。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Kramers-Wannier high-temperature/low-temperature duality and exact torus partition functions of 2D critical Ising, Potts, and dimer lattice statistical mechanics models expressed via Jacobi theta and Dedekind eta modular functions.",
        "detail_ja": "2次元臨界イジング模型やポッツ模型のトーラス上分配関数の厳密解、およびヤコビ・テータ関数／デデキント・エータ関数のモジュラー変換 τ → -1/τ として現れる高温・低温双対性。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Schoof-Elkies-Atkin (SEA) point-counting algorithm using modular polynomials to construct secure elliptic curves for TLS/ECC; lattice theta series quantifying shortest-vector distributions in coding theory and post-quantum lattice security.",
        "detail_ja": "モジュラー多項式を用いて暗号用楕円曲線の位数を高速計算するSchoof-Elkies-Atkin（SEA）アルゴリズム、誤り訂正符号や耐量子格子暗号の最短ベクトル分布を記述する格子のテータ級数。"
      }
    ]
  },
  "fn_elliptic_fn": {
    "essence": "Doubly periodic meromorphic functions on ℂ parameterize complex tori ℂ/Λ (elliptic curves) and satisfy nonlinear differential equations (℘')² = 4℘³ - g_2℘ - g_3, providing exact closed-form solutions to large-amplitude nonlinear oscillations and integrable solitons.",
    "essence_ja": "複素平面上の二重周期有理型関数は複素トーラス ℂ/Λ（楕円曲線）を座標化し、非線形微分方程式 (℘')² = 4℘³ - g_2℘ - g_3 を満たすため、線形近似を超えた大振幅振動や可積分ソリトン波の厳密解を与える。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Exact finite-amplitude nonlinear pendulum oscillations θ(t) via Jacobi elliptic sn/cn functions (where period increases with amplitude); torque-free asymmetric Euler rigid-body top precession and buckling elastica rods.",
        "detail_ja": "微小角近似を外した大振幅単振り子のヤコビ楕円関数 sn, cn による厳密解（振幅依存周期）、非対称剛体（オイラー独楽）の自由歳差運動および弾性棒の大変形座屈曲線（エラスティカ）。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Cnoidal shallow-water surface waves solving the Korteweg-de Vries (KdV) equation via cn²(x - ct; k), smoothly interpolating between small-amplitude sinusoidal waves (k→0) and solitary sech² tsunami solitons (k→1).",
        "detail_ja": "KdV方程式の周期厳密解である浅水波の「クノイダル波」cn²(x - ct; k)（楕円母数 k→0 の正弦波と k→1 の孤立波ソリトン sech² を連続的に結ぶ非線形波動）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Cauer (elliptic) analog and digital filters using Jacobi elliptic rational functions to achieve the sharpest possible passband-to-stopband transition cutoff for a given filter order by equalizing ripple in both bands.",
        "detail_ja": "通過域と阻止域の双方で等リップル特性を実現し、同じ次数で最も急峻な周波数遮断特性を達成するカウアー（楕円）フィルタ設計。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Klein's j-invariant classifying isomorphism classes of elliptic curves in isogeny-based cryptography, Complex Multiplication (CM) curve construction, and pairing-based cryptography.",
        "detail_ja": "楕円曲線の同型類を分類するクラインの j 不変量を用いた虚数乗法（CM）法による暗号曲線生成、および同種写像（アイソジェニー）暗号グラフの構成。"
      },
      {
        "domain": "math_bridge",
        "detail": "Uniformization of cubic algebraic curves y² = 4x³ - g_2x - g_3 via (℘(z), ℘'(z)); Monstrous Moonshine correspondence connecting Fourier coefficients of j(τ) - 744 = q⁻¹ + 196884q + … to representations of the Monster sporadic simple group and vertex operator algebras.",
        "detail_ja": "ワイエルシュトラス (℘(z), ℘'(z)) による楕円曲線の一意化、および j(τ) のフーリエ係数 196884 = 1 + 196883 がモンスター単純群の既約表現次元と一致する「モンストラス・ムーンシャイン」と頂点作用素代数。"
      }
    ]
  },
  "fn_spectral_ops": {
    "essence": "Self-adjointness guarantees real eigenvalues and a complete orthogonal spectral measure, while elliptic regularity ensures smooth eigenmodes and discrete vibration spectra on bounded domains—unifying quantum energy levels, drum harmonics, geometric Laplacians, and PDE stability.",
    "essence_ja": "自己随伴性が「固有値の実数性」と「完全な直交スペクトル分解」を保証し、楕円型微分作用素の正則性が有界領域上の滑らかな固有振動モードと離散スペクトルを生むことで、量子エネルギー準位・太鼓の倍音・多様体幾何・PDE安定性を統一する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "von Neumann's spectral theorem guaranteeing real measurement outcomes and unitary probability-preserving evolution e^{-iHt/ℏ} for self-adjoint Hamiltonians H = H*; discrete bound-state atomic spectra (hydrogen Rydberg series) alongside continuous scattering spectra.",
        "detail_ja": "自己随伴ハミルトニアン H = H* に対する観測値の実数性と時間発展 e^{-iHt/ℏ} の確率保存を保証するスペクトル定理、水素原子の離散束縛準位（リュードベリ系列）と連続散乱スペクトルの統一記述。"
      },
      {
        "domain": "phys_classical",
        "detail": "Eigenvalues of the Dirichlet/Neumann Laplacian -∇² governing resonant natural frequencies of drumheads (Kac's inverse spectral problem of hearing the shape of a drum), architectural room acoustics, and bridge/aircraft structural modal vibration analysis.",
        "detail_ja": "太鼓の膜の固有振動数（「太鼓の音から形が聴き取れるか」カッツの問題）、建築室内音響モード、橋梁や航空機翼の固有振動モードを決めるラプラシアン -∇² のスペクトル解析。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Atiyah-Singer Index Theorem equating the analytical Fredholm index of elliptic Dirac operators on curved manifolds to topological characteristic classes, explaining chiral fermion anomalies in gauge theories, instantons, and string compactifications.",
        "detail_ja": "曲がった時空上の楕円型ディラック作用素の解析的指数とトポロジー特性類を等置するアティヤ＝シンガーの指数定理（素粒子ゲージ理論のカイラル量子異常、インスタントン、超弦コンパクト化の世代数決定）。"
      },
      {
        "domain": "chem_mat",
        "detail": "Kohn-Sham self-consistent elliptic eigenvalue equations in Density Functional Theory (DFT) computing molecular orbitals, semiconductor bandgaps, and topological insulator Dirac boundary states.",
        "detail_ja": "密度汎関数理論（DFT）におけるコーン＝シャム自己無撞着固有値方程式（分子軌道・半導体バンドギャップ計算）、およびトポロジカル絶縁体表面のディラック境界固有状態。"
      },
      {
        "domain": "eng_signal",
        "detail": "Laplace-Beltrami eigenfunctions ('manifold harmonics') on curved 3D triangle meshes powering shape matching, spectral mesh smoothing, and heat-kernel signatures in computer graphics and CAD.",
        "detail_ja": "3DCG曲面メッシュ上のラプラス＝ベルトラミ楕円型作用素の固有関数（「多様体調和関数」）を用いた3D形状検索・スペクトル平滑化・熱核シグネチャ解析。"
      },
      {
        "domain": "cs_ai",
        "detail": "Graph Laplacians and spectral clustering approximating continuum manifold Laplace-Beltrami operators; Spectral Graph Neural Networks (ChebNet, GCN) filtering node features in the orthogonal eigenbasis.",
        "detail_ja": "連続多様体のラプラス＝ベルトラミ作用素を離散近似するグラフラプラシアンによるスペクトラルクラスタリングと拡散マップ、および固有基底上で特徴量を畳み込むスペクトル型グラフニューラルネットワーク（GCN）。"
      },
      {
        "domain": "earth_astro",
        "detail": "Helioseismology and terrestrial normal-mode seismology reconstructing the deep radial density and sound-speed profile inside the Sun and Earth's core from observed spherical-harmonic acoustic eigenfrequencies.",
        "detail_ja": "太陽振動学（ヘリオセイスモロジー）および地球自由振動の球面調和固有周波数スペクトルから太陽内部や地球コアの深部密度・音速構造を逆推定するスペクトル地球惑星科学。"
      }
    ]
  },
  "fn_automorphic": {
    "essence": "Lifting classical modular forms to infinite-dimensional irreducible representations of reductive adelic groups G(𝔸) unifies all arithmetic L-functions, harmonic analysis on locally symmetric spaces, and non-abelian gauge/Galois dualities under the Langlands correspondence.",
    "essence_ja": "古典的なモジュラー形式をアデール簡約群 G(𝔸) の無限次元既約表現へと昇華させることで、あらゆる数論的L関数・局所対称空間上の調和解析・ガロア表現をラングランズ対応の巨大な屋根の下に統合する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "The Langlands Program matching automorphic representations of GL_n(𝔸_ℚ) with n-dimensional Galois representations, driving proofs of Sato-Tate equidistribution, Ramanujan-Petersson conjectures, and Ngo's Fundamental Lemma.",
        "detail_ja": "GL_n(𝔸_ℚ) の保型表現と n 次元ガロア表現を対応させるラングランズ計画の中核として、佐藤＝テイト予想（楕円曲線の素数法分布）の解決やゴ・バオ・チャウの基本補題証明を駆動。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Kapustin-Witten discovery that Geometric Langlands duality arises physically as electromagnetic S-duality (Montonen-Olive duality) of 4D N=4 supersymmetric Yang-Mills gauge theory compactified on a Riemann surface; U-duality automorphic forms counting string scattering amplitudes.",
        "detail_ja": "4次元 N=4 超対称ヤン＝ミルズゲージ理論の電磁S双対性（モントネン＝オリーブ双対性）として幾何学的ラングランズ双対性を導出したカプスティン＝ウィッテン理論、および超弦理論の非摂動散乱振幅を支配するU双対保型形式。"
      },
      {
        "domain": "cs_algo",
        "detail": "Lubotzky-Phillips-Sarnak (LPS) Ramanujan expander graphs constructed via proven Ramanujan-Petersson bounds on automorphic representations of PGL_2, yielding optimal sparse communication networks and low-density error-correcting codes.",
        "detail_ja": "PGL_2 保型表現のラマヌジャン予想評価から構成される「ラマヌジャン・エクスパンダーグラフ」（最小の配線数で最大の接続拡散性を持つ最適通信ネットワークトポロジーおよび量子・古典LDPC誤り訂正符号）。"
      }
    ]
  },
  "fn_cstar": {
    "essence": "Gel'fand duality identifies every commutative C*-algebra with continuous functions C_0(X) on a locally compact space, so dropping commutativity (ab ≠ ba) creates 'noncommutative spaces' capable of describing quantum phase spaces, disordered topological matter, and Planck-scale geometry.",
    "essence_ja": "ゲルファント双対性により可換C*環は局所コンパクト空間上の連続関数環 C_0(X) と完全に同一視されるため、積の可換性（ab = ba）を外した一般のC*環は「量子的な非可換空間そのもの」の幾何学となる。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Haag-Kastler algebraic quantum field theory (AQFT) assigning local observable C*-algebras A(O) to spacetime regions; KMS (Kubo-Martin-Schwinger) C*-dynamical states defining thermal equilibrium directly in the infinite-volume thermodynamic limit.",
        "detail_ja": "時空領域ごとに局所観測量のC*環を割り当てる代数的場の量子論（ハーグ＝カストラー公理系）、および無限体積の熱力学的極限において熱平衡状態を厳密に定義するKMS状態。"
      },
      {
        "domain": "chem_mat",
        "detail": "Bellissard's noncommutative Brillouin zone C*-algebra and K-theory proving that the Integer Quantum Hall conductance is topologically quantized to exact integer multiples of e²/h even in strongly disordered crystals without Bloch translational symmetry.",
        "detail_ja": "不純物乱れにより結晶の並進対称性（ブロッホの定理）が崩壊した強磁場系でも整数量子ホール伝導度が e²/h の厳密な整数倍に量子化されることを証明したベリサールの非可換ブリルアン帯C*環とK理論。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Connes-Chamseddine Noncommutative Geometry deriving the full Einstein-Hilbert gravitational action coupled to the Standard Model Higgs and gauge bosons from the spectral action Tr f(D/Λ) on an almost-commutative product spacetime.",
        "detail_ja": "アラン・コンヌの非可換幾何学（連続時空と有限非可換空間の積多様体上のディラック作用素スペクトル作用から、アインシュタイン重力場と標準模型ヒッグス粒子・ゲージ場を統一的に導出）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Completely positive trace-preserving (CPTP) maps (Kraus operators / Stinespring dilation on matrix C*-algebras) modeling noisy quantum channels, quantum error-correcting codes, and entanglement capacity.",
        "detail_ja": "行列C*環上の完全正値トレース保存写像（CPTP写像・シュタインスプリング表現）による量子通信路ノイズ、量子誤り訂正符号、および量子暗号プロトコルの厳密定式化。"
      }
    ]
  },
  "fn_inverse_implicit": {
    "essence": "Whenever the local linear approximation (Jacobian matrix Df) is invertible, a nonlinear system f(x, y) = 0 can be locally inverted or solved smoothly as y = g(x), turning nonlinear constraint equations into smooth manifolds and tractable Newton iterations.",
    "essence_ja": "局所的な線形近似（ヤコビ行列 Df）が逆行列を持ちさえすれば、どれほど複雑な非線形連立方程式 f(x, y) = 0 も局所的に滑らかな関数 y = g(x) として解け、拘束条件を滑らかな多様体とニュートン反復計算へと変換できる。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Robotic arm and humanoid inverse kinematics computing joint angles θ from desired hand pose x = f(θ) via Jacobian inversion dθ = J⁻¹dx (avoiding kinematic singularities where det J = 0); implicit surface ray-tracing f(x,y,z) = 0 in 3D CAD/CG.",
        "detail_ja": "ロボットアームの手先目標位置 x = f(θ) から関節角 θ を逆算する逆運動学（ヤコビアン逆行列 dθ = J⁻¹dx と det J = 0 の特異姿勢回避）、3DCG・CADにおける陰関数曲面 f(x,y,z) = 0 のレイトレーシング描画。"
      },
      {
        "domain": "econ_fin",
        "detail": "Comparative statics in Walrasian general equilibrium and macroeconomics: differentiating implicit market-clearing equations F(prices, policy) = 0 to measure ∂(prices)/∂(tax or interest rate); computing Black-Scholes implied volatility σ_imp by inverting option price C(σ) = C_mkt.",
        "detail_ja": "一般均衡理論・マクロ経済学の比較静学（市場清算条件 F(価格, 政策) = 0 に陰関数定理を適用して税率・金利変更の波及効果を算出）、市場オプション価格から逆関数で算出するインプライド・ボラティリティ（予想変動率）。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Thermodynamic equations of state f(P, V, T) = 0 yielding cyclic Maxwell/triple-product partial derivative identities (∂P/∂T)_V (∂T/∂V)_P (∂V/∂P)_T = -1; critical liquid-gas opalescence occurring precisely where ∂P/∂V = 0 violates invertibility.",
        "detail_ja": "状態方程式 f(P, V, T) = 0 から陰関数微分で導かれる熱力学偏微分恒等式 (∂P/∂T)_V (∂T/∂V)_P (∂V/∂P)_T = -1、およびヤコビアン ∂P/∂V = 0 となって陰関数の一意性が破れる気液臨界点・相転移。"
      },
      {
        "domain": "cs_ai",
        "detail": "Deep Equilibrium Models (DEQs) and Neural Implicit Layers differentiating analytically through fixed-point equations z* = f_θ(z*, x) in O(1) memory via the implicit function theorem without backpropagating through unrolled iterations; Normalizing Flows using invertible bijections and log|det J|.",
        "detail_ja": "不動点層 z* = f_θ(z*, x) の勾配を反復履歴を保存せず陰関数定理で直接逆伝播するDeep Equilibrium Models（省メモリ深層学習）、および可逆変換とヤコビ行列式 log|det J| で確率密度を生成する正規化フロー。"
      },
      {
        "domain": "earth_astro",
        "detail": "Iterative Newton-Raphson solution of Kepler's transcendental equation M = E - e sin E to determine satellite and planetary orbital positions from time; nonlinear GPS pseudorange trilateration.",
        "detail_ja": "ケプラーの超越方程式 M = E - e sin E を陰関数・逆関数として解き人工衛星や惑星の時刻ごとの軌道位置を求める天体力学計算、GPS衛星測位の非線形連立方程式求解。"
      }
    ]
  },
  "fn_gamma": {
    "essence": "Uniquely extending n! to complex numbers via Γ(z+1) = zΓ(z) and log-convexity (Bohr-Mollerup), the Gamma function supplies exact volumes of high-dimensional spheres, normalizes continuous probability families, and regularizes quantum loop integrals across continuous dimensions.",
    "essence_ja": "Γ(z+1) = zΓ(z) と対数凸性により階乗 n! を複素領域へ一意に滑らかに拡張することで、任意次元球の体積公式、連続確率分布の正規化定数、さらには非整数次元での量子ループ積分を一手に引き受ける。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Normalization of Gamma, Beta, Dirichlet, Student-t, Chi-squared, and Wishart distributions powering Bayesian conjugate inference, Latent Dirichlet Allocation (LDA) topic models, A/B testing Beta priors, and multi-armed bandit Thompson sampling.",
        "detail_ja": "ベータ分布・ディリクレ分布・ガンマ分布・スチューデントt分布・カイ二乗分布の正規化定数を構成し、ベイズ統計推論、トピックモデル（LDA）、A/Bテスト、バンディット探索（トンプソン抽出）を支える基盤。"
      },
      {
        "domain": "phys_relativity",
        "detail": "'t Hooft-Veltman dimensional regularization in particle physics evaluating divergent 4D Feynman loop integrals in d = 4 - 2ε continuous dimensions, where ultraviolet divergences isolate cleanly as simple poles of Γ(ε) = 1/ε - γ + O(ε); Veneziano string amplitude B(s,t) = Γ(-α(s))Γ(-α(t))/Γ(-α(s)-α(t)).",
        "detail_ja": "素粒子標準模型のファインマン・ループ積分を連続次元 d = 4 - 2ε で計算し紫外発散を Γ(ε) ≈ 1/ε の極として綺麗に分離するトフーフト＝フェルトマンの次元正則化、および弦理論誕生の契機となったベネチアノ散乱振幅公式。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Volume of the N-dimensional phase-space hypersphere V_N(R) = π^{N/2} R^N / Γ(N/2 + 1) and Stirling's asymptotic approximation ln Γ(N+1) ≈ N ln N - N deriving the Sackur-Tetrode ideal-gas entropy and canonical ensemble thermodynamics for N ~ 10²³ particles.",
        "detail_ja": "N次元超球の体積公式 π^{N/2} R^N / Γ(N/2 + 1) とスターリングの漸近公式 ln N! ≈ N ln N - N による N ~ 10²³ 粒子系の位相空間体積・ザックール＝テトロード理想気体エントロピーの導出。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Caputo and Riemann-Liouville fractional derivatives D^α f (defined via convolution with t^{-α}/Γ(1-α)) modeling anomalous sub-diffusion in porous rocks, viscoelastic polymer memory, and fractional turbulence.",
        "detail_ja": "ガンマ関数を核とする非整数階微積分（カプト微分・リーマン＝リウヴィル微分）による粘弾性高分子材料の記憶緩和特性および多孔質媒質内の異常拡散現象のモデリング。"
      },
      {
        "domain": "econ_fin",
        "detail": "Variance-Gamma and CGMY pure-jump Lévy stochastic processes capturing heavy tails and skewness in equity returns and credit derivatives; Weibull survival/reliability lifetimes E[T] = λ Γ(1 + 1/k) in actuarial science.",
        "detail_ja": "株価急落のファットテールを捉える分散ガンマ（Variance-Gamma）過程オプションモデル、および保険数理・機械寿命工学におけるワイブル分布の平均故障寿命 λ Γ(1 + 1/k)。"
      }
    ]
  },
  "fn_wavelets": {
    "essence": "Unlike pure sine waves that stretch forever in time, wavelets ψ_{a,b}(t) = |a|^{-1/2} ψ((t-b)/a) localize simultaneously in both time/space and frequency/scale, providing a mathematical zoom lens that isolates sharp edges, transients, and self-similar multiscale structures sparsely.",
    "essence_ja": "時間全体に広がる正弦波とは異なり、縮小・平行移動した局在波 ψ_{a,b}(t) を基底とすることで「場所（時刻）」と「周波数（スケール）」を同時に捉える多重解像度解析を実現し、不連続なエッジや突発的過渡変動を疎（スパース）に表現する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "CDF 9/7 and 5/3 biorthogonal Daubechies wavelets powering JPEG 2000 medical/satellite image compression and Digital Cinema Initiatives (DCI) 4K movie theatrical projection; Donoho-Johnstone wavelet shrinkage denoising of audio and LiDAR signals.",
        "detail_ja": "JPEG 2000画像圧縮（医療・衛星画像）や映画館のデジタルシネマ（DCI 4K配給規格）に採用されるドブシー双直交ウェーブレット変換、およびウェーブレット縮退しきい値処理による強力なノイズ除去。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Climenhaga-Necula coherent Wavelet-Domain (cWB) burst search pipeline that enabled LIGO's historic first direct detection of binary black-hole merger gravitational waves (GW150914) by tracking rapid upward frequency 'chirp' tracks in time-frequency scalograms.",
        "detail_ja": "ブラックホール連星合体に伴い周波数が急上昇する「チャープ重力波信号」を時間-周波数スカログラム上で高感度に検出し、LIGOによる史上初の重力波直接観測（GW150914）に貢献したコヒーレント・ウェーブレット解析。"
      },
      {
        "domain": "bio_med",
        "detail": "Automated detection of transient QRS complexes and arrhythmias in wearable ECG monitors; epileptic seizure spike localization in multi-channel EEG; compressed-sensing sparse wavelet acceleration making clinical MRI scans 4–8× faster.",
        "detail_ja": "心電図（ECG）の鋭いQRS波ピークや不整脈の自動検出、脳波（EEG）のてんかん発作スパイク時刻同定、ウェーブレット空間でのスパース性を活用してMRI撮像時間を数分の一に短縮する圧縮センシングMRI。"
      },
      {
        "domain": "earth_astro",
        "detail": "Morlet continuous wavelet analysis tracking non-stationary El Niño–Southern Oscillation (ENSO) climate shifts over decades; seismic P/S arrival-time picking for earthquake early warning; multiscale galaxy cluster and cosmic-web filament separation.",
        "detail_ja": "非定常なエルニーニョ南方振動（ENSO）の周期変動追跡、緊急地震速報におけるP波・S波到達時刻の精密自動検知、天文観測画像からのマルチスケール銀河団・宇宙大規模構造抽出。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Coherent vortex extraction in Adaptive Wavelet Navier-Stokes solvers, separating localized intermittent turbulent eddies (which occupy <5% of wavelet coefficients) from incoherent background noise.",
        "detail_ja": "発達乱流場の中から空間的に局在するコヒーレント渦構造を少数のウェーブレット係数のみで分離・適応格子計算するウェーブレット乱流解析。"
      },
      {
        "domain": "cs_ai",
        "detail": "Mallat's Wavelet Scattering Transform providing translation-invariant, deformation-stable multiscale feature representations for low-data quantum chemistry and audio classification; wavelet-packet tokenizers in vision/time-series foundation models.",
        "detail_ja": "並進不変性と変形安定性を数学的に保証するマラーの「ウェーブレット散乱変換」（少数データでの分子エネルギー予測・音響識別）および時系列・画像AIのマルチスケール特徴抽出。"
      },
      {
        "domain": "phys_quantum",
        "detail": "MERA (Multi-scale Entanglement Renormalization Ansatz) tensor networks found to be structurally isomorphic to discrete orthogonal wavelet filter banks, capturing critical scale-invariant quantum ground states and holographic AdS/CFT geometry.",
        "detail_ja": "離散直交ウェーブレット多重解像度フィルタバンクと数学的に同型なMERA（マルチスケール量子もつれくりこみテンソルネットワーク）による臨界量子多体系とAdS/CFTホログラフィー空間の構成。"
      }
    ]
  },
  "fn_riemann_surf": {
    "essence": "Gluing complex coordinate charts together resolves multi-valued branch cuts (like √z and log z) into single-valued functions on higher-genus 1D complex manifolds, while Uniformization equips every topological surface with a canonical spherical, Euclidean, or hyperbolic geometry.",
    "essence_ja": "多価関数（√z や log z）の分岐切断を貼り合わせて高種数の1次元複素多様体へと解消することで完全な一価解析を実現し、さらに一意化定理があらゆる曲面に標準的な球面・平坦・双曲幾何を授ける。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Polyakov perturbative string theory where g-loop quantum particle Feynman diagrams are replaced by conformal path integrals over the moduli space M_g of genus-g Riemann surfaces (worldsheets), naturally eliminating point-particle UV divergences.",
        "detail_ja": "素粒子の g ループ・ファインマン図を「穴が g 個開いたリーマン面（弦のワールドシート）のモジュライ空間 M_g 上の積分」に置き換え、点粒子の紫外発散を自然に解消する超弦理論の摂動展開。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Seiberg-Witten exact low-energy solution of 4D N=2 supersymmetric Yang-Mills gauge theory encoded by periods ∫ λ along homology cycles of an auxiliary family of genus-1 or higher-genus Riemann curves; Berry phase around non-Hermitian exceptional branch points.",
        "detail_ja": "4次元 N=2 超対称ヤン＝ミルズ理論の強結合低エネルギー有効作用を補助的なリーマン面（ザイバーグ＝ウィッテン曲線）の周期積分で厳密決定する理論、および非エルミート量子光学の例外点（分岐点）周回に伴う状態交換。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Finite-gap algebro-geometric integration (Krichever-Novikov theory) constructing exact multi-phase quasi-periodic soliton solutions to KdV, KP, and nonlinear Schrödinger fiber-optic wave equations via theta functions on higher-genus Riemann surfaces.",
        "detail_ja": "高種数リーマン面上のアーベル写像とテータ関数を用いてKdV浅水波方程式や光ファイバ非線形シュレーディンガー方程式の多相準周期ソリトン厳密解を構成する代数幾何的可積分系理論。"
      },
      {
        "domain": "eng_signal",
        "detail": "Computational conformal geometry applying discrete uniformization (Ricci flow / Yamabe equations) to map arbitrary genus-g 3D scanned meshes onto canonical Poincaré hyperbolic polygons or spheres for medical organ registration and seamless 3D texturing.",
        "detail_ja": "離散一意化定理（離散リッチフロー）を用いて任意の複雑な種数 g の3Dスキャン形状を標準的な球面やポアンカレ双曲円板へ等角展開する計算共形幾何学（医療臓器の位置合わせ・3DCGテクスチャ生成）。"
      }
    ]
  },
  "fn_microlocal": {
    "essence": "By lifting analysis into phase space (the cotangent bundle T*M), wavefront sets track not only *where* a singularity sits in space, but *in which frequency direction* it points—revealing that PDE singularities propagate precisely along classical Hamiltonian light rays.",
    "essence_ja": "位置と運動量（周波数方向）を合わせた余接束（相空間 T*M）へ解析を引き上げることで、特異点が「どこにあるか」だけでなく「どの方向へ尖っているか（波面集合）」を追跡し、特異性が古典ハミルトン力学の光線（バイキャラクタリスティック）に沿って伝播することを解明する。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Microlocal Radon-transform inversion theory in X-ray CT proving which tissue boundaries are stably reconstructible ('visible singularities' tangent to X-ray beams) and which cause streak artifacts in limited-angle dental/breast tomosynthesis.",
        "detail_ja": "X線CTおよび乳房トモシンセシス（制限角度CT）において「どの方向の臓器境界エッジが鮮明に復元でき、どの境界がストリークアーチファクトを生むか」を波面集合で完全解明する超局所断層画像理論。"
      },
      {
        "domain": "earth_astro",
        "detail": "Generalized Radon transforms and Fourier Integral Operators (FIOs) powering Kirchhoff/reverse-time seismic imaging to map sharp subterranean fault planes and sub-salt hydrocarbon reservoirs from reflected earthquake and acoustic waves.",
        "detail_ja": "フーリエ積分作用素（FIO）と超局所解析を用いて反射地震波の特異性を地下へ逆伝播させ、地殻の断層面や岩塩層下の地下構造を鮮明に結像する地震波マイグレーション探査。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Radzikowski's microlocal spectrum condition replacing global positive-frequency vacuum selection (impossible in generic curved spacetimes without time-translation symmetry) to rigorously renormalize Hawking radiation and quantum fields around black holes.",
        "detail_ja": "時間並進対称性のない一般の曲がった時空上で「真空状態（アダマール状態）」を波面集合の正周波数条件として一意に特徴づけ、ブラックホール周辺の場の量子論のくりこみを厳密化した超局所スペクトル条件。"
      },
      {
        "domain": "math_bridge",
        "detail": "Sato-Kashiwara-Kawai algebraic analysis (hyperfunctions as boundary jumps of holomorphic functions, microfunctions, and D-modules) unifying linear PDE systems, Riemann-Hilbert correspondence, and geometric representation theory.",
        "detail_ja": "正則関数の境界値ギャップとしての佐藤超関数・マイクロ関数とD加群（代数解析）による線形偏微分方程式系のコホモロジー的分類およびリーマン＝ヒルベルト対応。"
      }
    ]
  },
  "fn_cauchy_integral": {
    "essence": "Cauchy's integral formula f^(n)(a) = (n! / 2πi) ∮ f(z)/(z-a)^{n+1} dz computes every interior value and arbitrarily high derivative solely from a boundary contour integral, giving numerically stable derivative evaluation and strict Cauchy bounds against high-order blowup.",
    "essence_ja": "境界上の線積分ひとつで内部のあらゆる関数値と任意高階の導関数 f^(n)(a) を一挙に決定するため、数値微分の桁落ち誤差を完全に回避し、導関数の増大に対する厳密なコーシー評価をもたらす。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Fornberg-Lyness contour-integral numerical differentiation and complex-step differentiation f'(x) ≈ Im f(x + ih)/h achieving full 16-digit IEEE floating-point accuracy without catastrophic cancellation error in aerodynamic sensitivity and engineering optimization.",
        "detail_ja": "実数値の差分微分で不可避な「桁落ち誤差」をゼロにし倍精度16桁の機械精度で高階微分を計算する複素ステップ微分法 Im f(x + ih)/h および台形則複素周回積分アルゴリズム。"
      },
      {
        "domain": "chem_mat",
        "detail": "FEAST and Sakurai-Sugiura contour-integral eigensolvers projecting million-dimensional sparse Kohn-Sham DFT Hamiltonians onto spectral windows via P = (2πi)⁻¹ ∮ (zI - H)⁻¹ dz in massively parallel electronic-structure supercomputing.",
        "detail_ja": "複素平面の周回積分射影作用素 (2πi)⁻¹ ∮ (zI - H)⁻¹ dz を並列計算して数百万次元の疎行列ハミルトニアンの特定エネルギー帯固有値のみを超高速抽出する櫻井＝杉浦法・FEAST法（大規模第一原理物質計算）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Exact computation of matrix functions f(A) = (2πi)⁻¹ ∮ f(z)(zI - A)⁻¹ dz (such as matrix exponential e^{At}, matrix square root, and sign function) in state-space control systems and lattice QCD.",
        "detail_ja": "状態空間制御や格子ゲージ計算における行列関数 f(A) = (2πi)⁻¹ ∮ f(z)(zI - A)⁻¹ dz（行列指数関数 e^{At} や行列平方根）の高精度数値評価。"
      },
      {
        "domain": "phys_em",
        "detail": "Boundary-to-interior evaluation of 2D electrostatic, magnetostatic, and elastostatic fields in Boundary Element Methods (BEM), reducing 2D area meshes to 1D boundary contours.",
        "detail_ja": "境界上の電位・磁場データのみから内部の場と勾配を高精度に求める2次元複素境界要素法（BEM）による電磁界・弾性応力解析。"
      }
    ]
  },
  "fn_laurent": {
    "essence": "Expanding a function on an annulus into both positive and negative powers ∑_{n=-∞}^∞ c_n (z - a)^n cleanly separates regular behavior from singular principal parts, while Identity Uniqueness guarantees that two analytic laws agreeing on any convergent sequence must coincide everywhere.",
    "essence_ja": "円環領域上で正べきと負べきの双方 ∑_{n=-∞}^∞ c_n (z - a)^n に展開することで「正則部分」と「特異点（主要部）」を完全に分離し、さらに一致の定理が集積点を持つ集合上の観測から大域法則を一意に確定させる。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Two-sided Z-transform X(z) = ∑_{n=-∞}^∞ x[n] z^{-n} as a Laurent series where the annular Region of Convergence (ROC) relative to the unit circle |z|=1 simultaneously determines whether a digital filter is causal, anti-causal, and BIBO stable.",
        "detail_ja": "両側Z変換 X(z) = ∑ x[n] z^{-n} としてのローラン級数（円環状の収束領域 ROC が単位円 |z|=1 を含むか外側から広がるかによってデジタルフィルタの因果性とBIBO安定性を完全に判定）。"
      },
      {
        "domain": "phys_em",
        "detail": "2D multipole expansion of electrostatic, magnetic, and gravitational fields outside localized sources ∑ c_{-n} z^{-n} (monopole 1/z, dipole 1/z², quadrupole 1/z³), forming the core engine of Greengard-Rokhlin O(N) Fast Multipole Methods (FMM).",
        "detail_ja": "局在する電荷・電流・質量分布の外部場を単極子・双極子・四重極子 ∑ c_{-n} z^{-n} へ展開する多重極展開、および N 体重力・電磁シミュレーションを O(N² ) から O(N) へ大幅に高速化する高速多重極法（FMM）。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Operator Product Expansion (OPE) A(z)B(w) = ∑ C_k (z - w)^k in 2D Conformal Field Theory and string worldsheet vertex operators, turning singular short-distance operator collisions into algebraic Virasoro/Kac-Moody commutators via Laurent modes L_n = ∮ z^{n+1} T(z) dz.",
        "detail_ja": "2次元共形場理論および弦理論における演算子積展開（OPE）と、エネルギー運動量テンソル T(z) のローラン展開係数 L_n として定義されるヴィラソロ無限次元対称性代数。"
      },
      {
        "domain": "bio_med",
        "detail": "Uniqueness of inverse boundary-value tomography (analytic continuation / identity theorem guaranteeing that external biomagnetic MEG/EEG or impedance fields outside the head uniquely determine multipole moments and restrict non-radiating sources).",
        "detail_ja": "一致の定理に基づく生体磁気計測（MEG脳磁図・心磁図）の外部場一意接続性と電流多重極モーメント推定の数学的保証。"
      }
    ]
  },
  "fn_max_modulus_schwarz": {
    "essence": "Because |f(z)| cannot attain a strict interior peak for non-constant holomorphic functions, worst-case gains and amplitudes can always be audited solely along the domain boundary, while Schwarz-Pick bounds strictly constrain how fast bounded analytic responses can vary.",
    "essence_ja": "定数でない正則関数の絶対値 |f(z)| は領域内部で極大値を絶対にとれないため、最悪ケースの増幅率や誤差を「境界上の検査だけ」で100%保証でき、シュワルツの補題が有界な解析的応答の変動速度に厳格な上限を課す。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "H^∞ robust control theory: by the Maximum Modulus Principle, the worst-case disturbance/error gain sup_{Re(s)>0} |T(s)| over the entire unstable right half-plane equals its peak sup_ω |T(iω)| along the imaginary frequency axis (Bode plot); Nevanlinna-Pick interpolation via Schwarz's lemma for broadband impedance matching.",
        "detail_ja": "H^∞ ロバスト制御理論における最大値原理の活用（右半平面全体の最悪ゲインが虚軸上の周波数応答ボード線図のピーク値 sup_ω |T(iω)| に完全に一致）、およびシュワルツ＝ピック補題に基づくネヴァンリンナ＝ピック広帯域インピーダンス整合限界。"
      },
      {
        "domain": "phys_em",
        "detail": "Earnshaw's electrostatic theorem (no stable free-space trap for static charges because harmonic potentials lack interior extrema, motivating oscillating Paul ion traps for quantum computers); Bode-Fano fundamental bandwidth-reflection bound in antenna and stealth radar-absorber design.",
        "detail_ja": "調和・正則ポテンシャルが内部極値を持たないことから導かれる静電場アーンショーの定理（イオントラップ量子コンピュータが交流電場ポールトラップを必須とする理由）、およびアンテナ・電波吸収体の広帯域限界。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Froissart-Martin high-energy scattering bound σ_tot(s) ≤ C (ln s)² in relativistic particle physics, proved using boundedness and Phragmén-Lindelöf / Three-Circles convexity of analytic scattering amplitudes.",
        "detail_ja": "散乱振幅の解析性と最大値原理（フラグメン＝リンデレーフ／アダマール三円定理）を用いて素粒子高エネルギー衝突の全断面積の上限 σ_tot(s) ≤ C (ln s)² を厳密に証明したフロワサール＝マルタン境界。"
      },
      {
        "domain": "math_bridge",
        "detail": "Liouville's theorem giving the cleanest proof of the Fundamental Theorem of Algebra; Schwarz-Pick lemma proving that complex automorphisms of the unit disk are exact isometries of the Poincaré hyperbolic metric; Hadamard Three-Circles driving Riesz-Thorin operator interpolation.",
        "detail_ja": "リウヴィルの定理による代数学の基本定理の最短証明、シュワルツ＝ピック補題によるポアンカレ双曲計量の等長性証明、およびアダマールの三円定理を核とするリース＝ソリン作用素補間定理の証明。"
      }
    ]
  },
  "fn_rouche_argument": {
    "essence": "Counting zeros minus poles inside a region via a topological boundary winding number (1/2πi) ∮ (f'/f) dz turns fragile root-finding into robust integer topology, guaranteeing via Rouché and Hurwitz that small parameter perturbations cannot suddenly create or destroy roots inside a contour.",
    "essence_ja": "領域内部の「零点の個数 − 極の個数」を境界一周の位相的な回転数（整数）として数え上げることで、ルーシェの定理により摂動やモデル誤差の下でも解の個数がジャンプせず不変であることをトポロジカルに保証する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Nyquist stability criterion in feedback control systems (autopilots, power grids, op-amps, phase-locked loops): plotting the open-loop contour 1 + L(iω) around -1 uses Cauchy's Argument Principle to count unstable right-half-plane closed-loop poles without ever factoring high-order or time-delay transfer functions.",
        "detail_ja": "航空機オートパイロット・電力網・オペアンプ設計の要である「ナイキストの安定判別法」（偏角の原理により、開ループ周波数軌跡 L(iω) が点 -1 を回る回数を見るだけで閉ループ系の不安定極の個数を高次方程式を解かずに完全判定）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Delves-Lyness contour root-finding algorithms locating all eigenvalues or nonlinear transcendental roots inside a spectral box; Rouché's theorem proving zero-free stability disks (Gershgorin/Pellet bounds) and queueing-theory Markov chain stationary distributions (M/G/1 Pollaczek-Khinchine roots).",
        "detail_ja": "偏角の原理を用いた非線形超越方程式の領域内全根探索アルゴリズム（Delves-Lyness法）、および待ち行列理論（通信ルーターのバッファ解析）において確率母関数が単位円内に一意解を持つことのルーシェの定理による証明。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Penrose electrostatic plasma instability criterion and Nyquist contour analysis of hydrodynamic dispersion relations D(k, ω) = 0 to detect unstable growing wave modes in fusion tokamaks and shear flows.",
        "detail_ja": "核融合プラズマの分散関係式 D(k, ω) = 0 に偏角の原理を適用してビーム不安定性の発生条件を厳密判定するペンローズ安定条件。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Hurwitz's theorem explaining how isolated complex Lee-Yang zeros of finite-volume partition functions Z_N(z) pinch the real positive physical parameter axis in the thermodynamic limit N → ∞ to trigger non-analytic phase transitions.",
        "detail_ja": "有限系の分配関数 Z_N(z) は実軸上に零点を持たないにもかかわらず N → ∞ の熱力学的極限で複素零点が実軸へ集積して相転移の特異性を生むメカニズムを厳密に統制するフルヴィッツの定理。"
      }
    ]
  },
  "fn_normal_picard": {
    "essence": "Montel's compactness theorem and Picard's omission theorems establish a sharp global dichotomy: any family of holomorphic maps avoiding two values in ℂ is equicontinuous (normal and stable), whereas near an essential singularity or Julia boundary, maps take almost every complex value infinitely often.",
    "essence_ja": "複素平面上の2つの値を避ける正則関数族は自動的に正規族（一様安定）となり、その安定性が破れる場所（真性特異点やジュリア集合）では高々1値を除くすべての複素数値を無限回とる（ピカールの定理）という明確な二分法を与える。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Fatou-Julia complex dynamical systems where the Fatou set is defined precisely as the maximal domain where iterates {f^n} form a Montel normal family (stable basins), while its complement—the fractal Julia set / Mandelbrot boundary—is where normality fails and chaotic sensitivity erupts.",
        "detail_ja": "複素力学系において反復合成族 {f^n} がモンテル正規族をなす安定領域（ファトゥ集合）と、正規性が破綻しバタフライ効果と自己相似フラクタルが出現するカオス境界（ジュリア集合・マンデルブロ集合）の厳密定義。"
      },
      {
        "domain": "math_bridge",
        "detail": "Crucial compactness step in the proof of the Riemann Mapping Theorem (extracting a convergent extremal conformal map via Montel's theorem); Brody hyperbolicity characterizing Kobayashi-hyperbolic complex manifolds in algebraic geometry by absence of entire curves.",
        "detail_ja": "リーマンの写像定理の証明において極値単葉関数列から収束部分列を取り出す決定的なコンパクト性議論（モンテルの定理）、および高次元複素多様体の小林双曲性を整関数の非存在で判定するブロディの定理。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Renormalization-group flow dynamics on complex coupling spaces where Julia sets of hierarchical lattice partition mappings coincide with accumulations of Fisher/Lee-Yang phase-transition zeros.",
        "detail_ja": "階層格子上の統計力学モデルのくりこみ群変換において、分配関数の零点集合（相転移境界）が複素力学系のジュリア集合（正規族性の破綻集合）と一致する現象の解析。"
      }
    ]
  },
  "fn_univalent": {
    "essence": "Injective conformal maps from the disk onto arbitrary simply connected regions distort geometry in tightly controlled universal ways (Koebe 1/4 theorem) and admit explicit integral formulas onto polygons (Schwarz-Christoffel), turning sharp-cornered industrial domains into exact analytic calculations.",
    "essence_ja": "単位円板から任意の単連結領域への単射等角写像は、形状に依らない普遍的な歪み限界（ケーベの1/4定理）に従うとともに、多角形領域に対しては明示的なシュワルツ＝クリストッフェル積分公式を持ち、角張った実用構造物の厳密場解析を可能にする。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Schwarz-Christoffel conformal mapping computing exact fringing electric fields at parallel-plate capacitor edges, slot/air-gap magnetic permeance in electric vehicle motors (Carter's coefficient), microstrip PCB impedance, and Hall-effect semiconductor resistance (van der Pauw method).",
        "detail_ja": "シュワルツ＝クリストッフェル変換による平行平板コンデンサ端部の漏れ電界、EVモーター鉄心スロット空隙の磁気パーミアンス（カーター係数）、プリント基板マイクロストリップ線路、および半導体抵抗率測定（ファン・デル・パウ法）の厳密解析。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Exact groundwater seepage potential under concrete dams with sheet piles, channel step contractions, and Loewner evolution equations describing 2D Laplacian viscous fingering and crack growth.",
        "detail_ja": "止水矢板を持つダム基礎地盤内の浸透流・揚圧力分布や急縮小水路流れのシュワルツ＝クリストッフェル厳密解、および単葉関数のレーヴナー発展方程式による2次元粘性フィンガリング成長記述。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Schramm-Loewner Evolution (SLE_κ), driving univalent conformal slit maps by 1D Brownian motion via Loewner's differential equation to give Fields-Medal-winning exact scaling exponents for 2D critical percolation, Ising spin cluster boundaries, and self-avoiding polymers.",
        "detail_ja": "単葉関数のレーヴナー微分方程式を1次元ブラウン運動で駆動するシュラム＝レーヴナー発展（SLE_κ）による、2次元臨界パーコレーション・イジング界面・自己回避高分子鎖の厳密フラクタル次元決定。"
      },
      {
        "domain": "earth_astro",
        "detail": "Peirce quincuncial and Adams world-in-a-square conformal map projections mapping the sphere onto tileable squares via Schwarz-Christoffel elliptic integrals with minimal areal distortion except at four isolated corners.",
        "detail_ja": "シュワルツ＝クリストッフェル楕円積分を用いて地球球面を隙間なくタイル張り可能な正方形へ等角投影するパース五点形図法（全地球気象・海洋可視化マップ）。"
      }
    ]
  },
  "fn_entire_products": {
    "essence": "Just as polynomials factor over their roots and rational functions split into partial fractions, Weierstrass-Hadamard infinite products and Mittag-Leffler pole expansions reconstruct global transcendental functions across ℂ directly from their discrete spectrum of zeros and poles.",
    "essence_ja": "多項式の因数分解と有理関数の部分分数分解を無限個の零点・極を持つ超越関数へと完全拡張し、零点（振動ノード）や極（共鳴モード）の離散データだけから大域的な物理応答関数を再構成する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Mittag-Leffler pole expansion of nuclear/atomic scattering R-matrices and resolvents (zI - H)⁻¹ = ∑ |ψ_n⟩⟨ψ_n|/(z - E_n) over resonant eigenstates; Fredholm determinants and zeta-regularized functional determinants factored over quantum energy eigenvalues via Weierstrass products.",
        "detail_ja": "原子・原子核反応における散乱R行列やグリーン関数 (zI - H)⁻¹ の共鳴極に関するミッタク＝レフラー展開、および量子エネルギー固有値にわたるワイエルシュトラス無限積としての機能行列式。"
      },
      {
        "domain": "phys_em",
        "detail": "Foster's reactance theorem and pole-zero synthesis of lossless microwave waveguides, optical Fabry-Pérot cavities, and distributed transmission-line filters via Mittag-Leffler partial-fraction expansions of cot(ωL/c) and tan(ωL/c).",
        "detail_ja": "無損失マイクロ波導波管・光ファブリ＝ペロー共振器・分布定数伝送線路のインピーダンス cot(ωL/c) を無限個の部分分数和（共振LC直並列回路の直列接続）で表すフォスターのリアクタンス展開。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Veneziano dual-resonance scattering amplitude factored via Gamma/Weierstrass products to reveal an infinite tower of linear Regge-trajectory spin resonances, directly sparking the birth of string theory; doubly periodic Weierstrass ℘ parametrizing Schwarzschild/Kerr photon orbits.",
        "detail_ja": "ベネチアノ振幅の無限積・極分解から無限個のスピン共鳴粒子（レッジェ軌道）を読み取ったことによる弦理論の発見、およびシュワルツシルト／カー・ブラックホール周辺の光子測地線のワイエルシュトラス ℘ 関数による厳密解。"
      },
      {
        "domain": "math_bridge",
        "detail": "Hadamard's product factorization of Riemann's completed ξ(s) function over its nontrivial zeros ρ—the essential analytical engine driving the Prime Number Theorem and explicit prime-counting formulas; Euler's sin(πz)/(πz) = ∏(1 - z²/n²) yielding Basel's ∑ 1/n² = π²/6.",
        "detail_ja": "リーマンの完備ゼータ関数 ξ(s) を非自明零点 ρ にわたるアダマール無限積に因数分解する素数定理証明の中核エンジン、および sin(πz) の無限積展開によるバーゼル問題 ζ(2) = π²/6 のオイラー解法。"
      }
    ]
  },
  "fn_harmonic_poisson": {
    "essence": "Harmonic functions (∇²u = 0) satisfy the exact mean-value equilibrium property—every interior value is the average of its neighbors—so the Poisson kernel reconstructs smooth interior equilibrium fields from noisy boundary data while Hardy spaces H^p govern causal boundary limits.",
    "essence_ja": "調和関数（∇²u = 0）は「各点の値が周囲の球面平均に一致する」平均値の性質を満たすため、ポアソン核積分が境界データから内部の定常場を滑らかに復元し、ハーディ空間 H^p が因果律を満たす信号の境界極限を統制する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Exact electrostatic potential φ(r, θ) inside cylindrical/spherical shields and vacuum chambers computed from boundary electrode voltages via Poisson's integral formula; Kramers-Kronig dispersion relations arising as Hardy-space H² Hilbert-transform boundary values.",
        "detail_ja": "円筒・球状真空チェンバーや静電シールド内部の電位分布を境界電極電位から直接求めるポアソン積分公式、およびハーディ空間 H² の境界値（ヒルベルト変換）として導かれる光学クラマース＝クローニッヒ分散関係式。"
      },
      {
        "domain": "eng_signal",
        "detail": "Poisson image editing ('seamless cloning' in Photoshop/computational photography) solving ∇²u = div v with boundary conditions to blend pasted objects seamlessly into new lighting; Hardy spaces H² and H^∞ forming the mathematical state/transfer space of all causal stable LTI filters and controllers.",
        "detail_ja": "Photoshop等の画像合成で境界の照明差を自然に馴染ませる「ポアソン画像編集」（∇²u = div v の境界値解法）、およびすべての因果的安定フィルタ・制御器の伝達関数空間としてのハーディ空間 H²・H^∞。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Steady-state temperature distributions ∇²T = 0 in solids without internal heat sources; Kakutani's probabilistic connection showing the Poisson kernel P(x, y) is the exact exit-location probability density of Brownian motion starting at x and hitting boundary point y.",
        "detail_ja": "熱源のない固体内の定常温度分布 ∇²T = 0、および「内部点 x から出発したブラウン運動粒子が境界上の点 y に最初に到達する確率密度」とポアソン核が完全一致する角谷の確率論的ポテンシャル理論。"
      },
      {
        "domain": "earth_astro",
        "detail": "Upward continuation of geomagnetic and gravitational potential anomalies measured at Earth's surface or sea level to satellite altitudes (GRACE/GOCE gravity missions) via spherical Poisson kernels.",
        "detail_ja": "地表や海面で計測された重力異常・地磁気ポテンシャルを球面ポアソン積分核によって人工衛星軌道高度（GRACE重力衛星等）へと上方接続する測地学解析。"
      }
    ]
  },
  "fn_fourier_conv": {
    "essence": "Sharp discontinuities trigger persistent ~9% Gibbs ringing overshoot under raw Dirichlet frequency truncation, whereas Fejér's Cesàro averaging replaces oscillating Dirichlet kernels with positive Fejér kernels to eliminate overshoot, and Carleson's theorem guarantees almost-everywhere L² convergence.",
    "essence_ja": "不連続点でフーリエ級数を単純打ち切り（ディリクレ核）すると約9%のギブズ振動オーバーシュートが永久に残るのに対し、チェザロ平均（正値のフェイェール核）が振動を完全に消し去り、カールソンの定理が L² 信号の概収束を保証する。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Suppression of Gibbs 'truncation ringing' artifacts in clinical brain and spine MRI (where k-space truncation near sharp skull-CSF edges can mimic spinal cord syrinx lesions) using Fejér/Lanczos/Hamming apodization windows.",
        "detail_ja": "臨床MRI画像において頭蓋骨と脳脊髄液の急峻な境界から生じ脊髄空洞症などの誤診原因となる「ギブズ・リンギング偽像」を、フェイェール／ハミング窓関数（総和核平滑化）で除去する画像再構成技術。"
      },
      {
        "domain": "eng_signal",
        "detail": "FIR digital filter design mitigating Gibbs passband/stopband ripple via Kaiser, Hann, and Fejér windowing; alias-free bandlimited audio wavetable synthesis avoiding harsh metallic ringing near square/sawtooth jumps.",
        "detail_ja": "FIRデジタルフィルタ設計におけるギブズ・リップル抑制のための窓関数法（フェイェール・ハン・カイザー窓）、およびシンセサイザーの矩形波・ノコギリ波合成におけるリンギング防止。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Spectral viscosity and Gottlieb-Shu Gegenbauer/Fejér filtering in high-order spectral CFD simulations of supersonic shock waves, eliminating spurious Gibbs oscillations that otherwise cause negative pressures and solver blowup.",
        "detail_ja": "超音速衝撃波のスペクトル法流体シミュレーションにおいて、非物理的な負の圧力や計算発散を引き起こすギブズ振動を抑制するスペクトル粘性・フェイェール型フィルタリング。"
      },
      {
        "domain": "math_bridge",
        "detail": "Fejér's positive kernel giving a constructive proof of Weierstrass trigonometric approximation; Carleson's monumental time-frequency phase-space tree decomposition (1966) proving L² almost-everywhere convergence and founding modern time-frequency analysis.",
        "detail_ja": "正値フェイェール核によるワイエルシュトラス三角多項式近似定理の構成的証明、および現代の時間周波数解析（ウェーブレット・パケット木分解）の源流となったカールソンの L² 概収束定理。"
      }
    ]
  },
  "fn_convolution_poisson": {
    "essence": "Convolution models every shift-invariant blurring, filtering, and sum-of-random-variables operation, while Poisson Summation ∑ f(nT) = (1/T) ∑ f̂(k/T) dualizes discrete spatial/temporal lattices into reciprocal frequency lattices so fast decay in one domain forces rapid convergence in the other.",
    "essence_ja": "畳み込みはあらゆる並進不変な「ぼけ・フィルタ応答・確率変数の和」を記述し、ポアソン和公式 ∑ f(nT) = (1/T) ∑ f̂(k/T) は実空間格子と逆空間（周波数）格子を双対で結び、一方での遅い収束を他方での超高速収束へと反転させる。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Convolutional Neural Networks (CNNs: ResNet, ConvNeXt, U-Net) exploiting translation-equivariant convolution layers to detect edges, textures, and organs across medical and autonomous-driving imagery.",
        "detail_ja": "平行移動同変な畳み込み層を重ねてエッジ・テクスチャ・物体を抽出する畳み込みニューラルネットワーク（CNN：ResNet・医療画像セグメンテーションU-Net・自動運転視覚）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Nyquist-Shannon sampling theorem proved in one line via Poisson summation: sampling every T seconds replicates the analog spectrum f̂(ω) at intervals 2π/T, pinpointing exact anti-aliasing filter cutoffs (44.1/48 kHz audio, digital cameras, SDR radio).",
        "detail_ja": "ポアソン和公式から一行で導かれるナイキスト＝シャノンの標本化定理（時間間隔 T のサンプリングが周波数スペクトルを 1/T 周期で複製するため、折り返し雑音を防ぐアンチエイリアス遮断周波数が厳密に決定）。"
      },
      {
        "domain": "chem_mat",
        "detail": "Ewald summation in molecular dynamics (GROMACS, LAMMPS, AMBER): splitting slowly conditionally convergent 1/r Coulomb crystal sums into rapidly decaying real-space short-range and reciprocal-space Poisson-summed long-range terms for proteins, batteries, and ionic liquids.",
        "detail_ja": "タンパク質・電池電解質・イオン結晶の分子動力学計算において、収束の遅い 1/r クーロン相互作用和をポアソン和公式で実空間短距離項と逆格子長距離項に分割し超高速計算する「エワルド和（PME法）」。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Discrete Gaussian sampling over Euclidean lattices in post-quantum cryptography (Regev's Learning With Errors LWE security reductions and Falcon lattice signatures), where Poisson summation controls the smoothing parameter η_ε(Λ).",
        "detail_ja": "耐量子格子暗号（LWE問題の最悪時→平均時安全性帰着やFalcon格子署名）において、ユークリッド格子上の離散ガウス分布の平滑化パラメータ η_ε(Λ) を厳密評価するポアソン和公式。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Jacobi theta-function modular transformation θ(1/t) = √t θ(t) derived via Poisson summation, accelerating heat-kernel trace computations at short times and proving functional equations of partition and zeta functions.",
        "detail_ja": "ポアソン和公式から直ちに導かれるヤコビ・テータ関数の変換公式 θ(1/t) = √t θ(t)（短時間熱核トレースの漸近展開、統計力学分配関数の双対性、およびゼータ関数の関数等式の証明）。"
      }
    ]
  },
  "fn_uncertainty_paley": {
    "essence": "Fourier duality imposes two unbreakable physical laws: no nonzero wave can be sharply localized in both time/position and frequency/momentum (Uncertainty Principle), and causal support t ≥ 0 or compact spatial bandwidth corresponds bijectively to holomorphic exponential growth bounds in complex frequency (Paley-Wiener).",
    "essence_ja": "フーリエ双対性は「時間（位置）と周波数（運動量）を同時に一点へ局在させることは絶対に不可能（不確定性原理）」という限界と、「時間的な因果律や有限帯域性が複素周波数平面での正則性と指数増大度に完全対応する（ペイリー＝ウィーナー定理）」という二大法則を課す。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Heisenberg's position-momentum uncertainty Δx Δp ≥ ℏ/2 (with Gaussian coherent states saturating equality) stabilizing atoms against electron collapse into the nucleus and governing laser shot-noise / squeezed-light gravitational-wave metrology.",
        "detail_ja": "ハイゼンベルクの位置・運動量不確定性原理 ΔxΔp ≥ ℏ/2（電子が原子核へ墜落せず原子が安定に存在する根拠、および重力波望遠鏡で用いられるスクイーズド光量子計測の最小不確定ガウス状態）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Gabor time-frequency resolution limit Δt Δf ≥ 1/(4π) dictating STFT spectrogram window trade-offs in speech/radar processing (short windows resolve drum transients; long windows resolve bass pitch); Paley-Wiener criterion characterizing causal realizable filters.",
        "detail_ja": "音声・レーダーの短時間フーリエ解析におけるガボールの時間・周波数分解能トレードオフ限界 ΔtΔf ≥ 1/(4π)、および物理的に因果実装可能なフィルタを特徴づけるペイリー＝ウィーナー条件。"
      },
      {
        "domain": "cs_ai",
        "detail": "Bochner's theorem characterizing every shift-invariant positive-definite kernel K(x - y) as the Fourier transform of a non-negative spectral measure—the direct foundation of Rahimi-Recht Random Fourier Features scaling Gaussian Processes and Kernel SVMs to millions of points, plus Matérn spatial kernels.",
        "detail_ja": "並進不変な正定値カーネル K(x - y) を非負スペクトル測度のフーリエ変換として完全特徴づけるボホナーの定理（ガウス過程やカーネル法を数百万データへ高速化するRandom Fourier Featuresおよび空間統計マテルン・カーネルの理論基盤）。"
      },
      {
        "domain": "bio_med",
        "detail": "Candes-Tao-Donoho Discrete Uncertainty Principle proving that sparse spikes cannot also be sparse in Fourier space, enabling Compressed Sensing MRI to reconstruct full diagnostic images from severely undersampled k-space measurements.",
        "detail_ja": "実空間でスパースな信号はフーリエ空間で決してスパースになり得ないという離散不確定性原理に基づき、間引いたk空間計測から完全な断層画像を復元する圧縮センシング高速MRI。"
      },
      {
        "domain": "phys_em",
        "detail": "Ultrashort femtosecond/attosecond laser pulse bandwidth relation Δτ Δν ≥ K (Nobel Prize attosecond electron dynamics require octave-spanning broadband spectra); Paley-Wiener proof that relativistic causality (front velocity ≤ c) forces complex refractive index analyticity in the upper half-plane.",
        "detail_ja": "フェムト秒・アト秒超短パルスレーザーにおいてパルス幅を縮めるほど広帯域スペクトルが不可欠となる時間帯域幅積、および光速を超えない因果律から複素屈折率の上半平面解析性を導くペイリー＝ウィーナー定理。"
      }
    ]
  },
  "fn_lp_spaces": {
    "essence": "Varying the exponent p in (∫ |f|^p)^{1/p} tunes how a norm penalizes sparsity versus extreme spikes—from sparsity-inducing L¹, through Euclidean energy L², to worst-case peak L^∞—while Hölder duality (1/p + 1/q = 1) and Young's convolution bounds guarantee sharp energy and stability estimates.",
    "essence_ja": "指数 p を変えることで「疎（スパース）性を促す L¹」「エネルギーの L²」「最大ピーク誤差を抑える L^∞」と評価尺度を自在に切り替え、ヘルダーの双対性（1/p + 1/q = 1）とヤングの畳み込み不等式が厳密な安定性評価を与える。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "L¹ Lasso regularization and compressed sensing (inducing exact zero weights for feature selection because the L¹ unit ball has sharp corners), L² Ridge weight decay, elastic-net hybrids, and L^∞ adversarial robustness perturbations (PGD attacks bounded in ||δ||_∞ ≤ ε).",
        "detail_ja": "L¹ノルムの尖った単位球形状により不要な重みを厳密にゼロにするLasso回帰・特徴選択、L²リッジ正則化、および画像認識AIに対する L^∞ ノルム制約敵対的摂動（アドバーサリアル攻撃・防御）の定式化。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Strichartz, Ladyzhenskaya, and Prodi-Serrin L^p_t L^q_x energy-integrability criteria governing regularity vs. blowup of the 3D Navier-Stokes equations and nonlinear dispersive Schrödinger/wave equations via Hölder and Young convolution inequalities.",
        "detail_ja": "ヘルダー不等式とヤングの畳み込み不等式を駆使して3次元ナビエ＝ストークス方程式の解の滑らかさ判定（プロディ＝セリン条件）や非線形分散波動のストリッカーツ評価を導く流体・偏微分方程式解析。"
      },
      {
        "domain": "econ_fin",
        "detail": "Dual representation of coherent risk measures (Artzner-Delbaen Expected Shortfall / CVaR) on L^p payoff spaces via L^q pricing density duals (1/p + 1/q = 1); Wasserstein optimal-transport p-distances measuring distributional shift.",
        "detail_ja": "金融リスク管理におけるコヒーレント・リスク尺度（期待ショートフォール CVaR）の L^p - L^q 双対表現、および確率分布間の距離を測る p-ワッサースタイン最適輸送距離。"
      },
      {
        "domain": "eng_signal",
        "detail": "Bounded-Input Bounded-Output (BIBO) filter stability ||h * x||_∞ ≤ ||h||_1 ||x||_∞ (a direct case of Young's inequality requiring L¹ impulse response), Total Variation (L¹ of gradient) edge-preserving image denoising, and perceptual L^p audio/image error metrics.",
        "detail_ja": "ヤングの不等式 ||h * x||_∞ ≤ ||h||_1 ||x||_∞ に直結するデジタルフィルタのBIBO安定条件（インパルス応答の L¹ 可積分性）、および勾配の L¹ ノルムを最小化してエッジを保ったままノイズを消す全変動（TV）画像復元。"
      }
    ]
  },
  "fn_singular_integrals": {
    "essence": "Even though singular kernels like 1/|x|^n fail to be integrable at the origin, subtle directional sign cancellations (Calderón-Zygmund theory) and Riesz-Thorin interpolation rescue boundedness across 1 < p < ∞, enabling sharp derivative recovery from elliptic and fluid equations.",
    "essence_ja": "原点で 1/|x|^n のように発散し絶対可積分でない特異積分核であっても、方向による符号の絶妙な打ち消し合い（カルデロン＝ジグムント理論）と作用素補間定理により 1 < p < ∞ で有界性が成立し、場のソースから最高階導関数の滑らかさを回収できる。",
    "items": [
      {
        "domain": "phys_fluid",
        "detail": "Biot-Savart velocity recovery u = K * ω and pressure-velocity Riesz transforms ∇p = -R_i R_j (u_i u_j) in incompressible Euler and Navier-Stokes fluid dynamics, where Calderón-Zygmund L^p bounds control vorticity stretching and boundary shear.",
        "detail_ja": "非圧縮ナビエ＝ストークス・オイラー流体方程式において渦度から速度場を復元するビオ＝サバール特異積分および速度から圧力を消去・評価するリース変換 R_i R_j の L^p 有界性解析。"
      },
      {
        "domain": "phys_em",
        "detail": "Hilbert transform (1D prototype Calderón-Zygmund singular integral P.V. ∫ f(y)/(x-y) dy) relating real and imaginary parts of causal dielectric permittivity ε(ω) (Kramers-Kronig) and surface integral equations in computational electromagnetics (Method of Moments).",
        "detail_ja": "1次元特異積分の原型であるヒルベルト変換 P.V. ∫ f(y)/(x-y) dy による誘電率の実部（屈折）と虚部（吸収）の結合、およびアンテナ電磁界解析（モーメント法）の超特異境界積分方程式。"
      },
      {
        "domain": "eng_signal",
        "detail": "2D Riesz transforms (isotropic generalization of the Hilbert transform via Calderón-Zygmund operators) computing monogenic signals for orientation-aware local phase, edge, and fingerprint ridge analysis; Hausdorff-Young Fourier bounds proved via Riesz-Thorin interpolation.",
        "detail_ja": "ヒルベルト変換を2次元等方的に拡張したリース変換（モノジェニック信号）による指紋・医療画像の局所位相・方向エッジ抽出、およびリース＝ソリン補間定理によるフーリエ変換のハウスドルフ＝ヤング評価。"
      },
      {
        "domain": "math_bridge",
        "detail": "Calderón-Zygmund L^p elliptic regularity ||D²u||_{L^p} ≤ C ||Δu||_{L^p} guaranteeing that knowing the Laplacian in L^p controls *all* individual second partial derivatives; Hardy-Littlewood maximal function proving Lebesgue differentiation almost everywhere.",
        "detail_ja": "ラプラシアン Δu の L^p ノルムだけで個々のすべての2階偏導関数 D²u の L^p ノルムを押さえ込む楕円型偏微分方程式のカルデロン＝ジグムント正則性評価、およびハーディ＝リトルウッド最大関数によるルベーグ微分定理。"
      }
    ]
  },
  "fn_cont_spaces": {
    "essence": "Stone-Weierstrass guarantees that any point-separating algebra of simple building blocks can approximate arbitrary continuous laws uniformly on compact sets, while Arzelà-Ascoli pinpoints equicontinuity + uniform boundedness as the exact compactness recipe needed to extract convergent solutions.",
    "essence_ja": "ストーン＝ワイエルシュトラスの定理が「点を分離する単純な関数の代数であらゆる連続法則を一様近似できる」ことを保証し、アルツェラ＝アスコリの定理が「一様有界かつ同程度連続な近似列から必ず収束解を取り出せる」コンパクト性の鍵を与える。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Universal Approximation Theorems for multilayer neural networks (Cybenko, Hornik), DeepSets, and Graph Neural Networks proved directly via Stone-Weierstrass by showing neuron compositions form dense subalgebras in C(K).",
        "detail_ja": "多層ニューラルネットワークの「普遍近似定理」（隠れ層を増やせばコンパクト集合上の任意の連続関数を任意の精度で一様近似可能）や点群深層学習DeepSetsの表現力を直接証明するストーン＝ワイエルシュトラスの定理。"
      },
      {
        "domain": "cs_algo",
        "detail": "Chebyshev polynomial minimax approximations (Remez algorithm) implemented inside CPU/GPU hardware math libraries (`libm`, CUDA `sin`/`exp`/`erf`) to guarantee worst-case uniform ||f - p||_∞ulp accuracy across intervals.",
        "detail_ja": "CPUやGPUの標準数学ライブラリ（sin, exp, log のハードウェア・ソフトウェア実装）において区間内の最悪一様誤差 ||f - p||_∞ を最小化するチェビシェフ多項式近似（レメズ・アルゴリズム）。"
      },
      {
        "domain": "phys_classical",
        "detail": "Peano's existence theorem for nonlinear ODEs x' = f(t, x) and existence of shortest geodesic curves on Riemannian manifolds proved by constructing piecewise-linear Euler approximations and extracting a uniformly convergent trajectory via Arzelà-Ascoli.",
        "detail_ja": "折れ線オイラー近似列からアルツェラ＝アスコリの定理で一様収束する部分列を抽出することによる、非線形常微分方程式の解の存在定理（ペアノの定理）および多様体上の最短測地線の存在証明。"
      },
      {
        "domain": "econ_fin",
        "detail": "Dynamic programming Bellman value-function iteration V_{k+1} = T(V_k) on the Banach space (C(K), ||·||_∞) where completeness under the supremum norm guarantees uniform convergence to optimal consumption, inventory, and reinforcement-learning policies.",
        "detail_ja": "一様ノルムで完備な連続関数空間 (C(K), ||·||_∞) 上の縮小写像不動点として、経済動学の最適消費計画や強化学習のベルマン価値関数反復の大域的一様収束を保証。"
      }
    ]
  },
  "fn_banach_pillars": {
    "essence": "Completeness of a normed space unlocks three structural miracles: Hahn-Banach separates convex sets with hyperplanes, Open Mapping guarantees bounded inverses for bijective operators (well-posedness), and Uniform Boundedness explains why pointwise-bounded numerical schemes can still blow up violently.",
    "essence_ja": "ノルム空間の完備性から「凸集合を超平面で分離するハーン＝バナッハ」「全単射連続作用素の逆作用素の連続性（適切性）を保証する開写像定理」「各点有界な近似列の共振爆発を暴く一様有界性原理」の三大構造定理が一斉に立ち上がる。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "First Fundamental Theorem of Asset Pricing (Dalang-Morton-Willinger / Kreps): using Hahn-Banach hyperplane separation in Banach payoff spaces to prove that absence of arbitrage is equivalent to the existence of a risk-neutral martingale pricing measure; Second Welfare Theorem supporting prices.",
        "detail_ja": "ハーン＝バナッハの超平面分離定理によって「市場に裁定機会（濡れ手で粟）が存在しないこと」と「リスク中立マルチンゲール価格付け測度が存在すること」の同値性を証明する資産価格付けの基本定理、および厚生経済学の均衡価格存在証明。"
      },
      {
        "domain": "cs_algo",
        "detail": "Banach-Steinhaus Uniform Boundedness Principle explaining Runge's phenomenon (divergent equidistant polynomial interpolation) and proving the Lax Equivalence Theorem (consistency + uniform stability ⇔ convergence of finite-difference PDE solvers).",
        "detail_ja": "等間隔ラグランジュ補間が振動発散するルンゲ現象の必然性を一様有界性原理で解明するとともに、偏微分方程式の差分スキームにおいて「整合性＋一様安定性 ⇔ 収束性」を保証するラックスの同値定理の証明。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Hellinger-Toeplitz theorem (from Closed Graph / Open Mapping) proving that any everywhere-defined symmetric observable like position x̂ or momentum p̂ *must* be unbounded—explaining why domain subtleties and dense subspaces are physically unavoidable in quantum mechanics.",
        "detail_ja": "閉グラフ定理から導かれるヘリンジャー＝テプリッツの定理（ヒルベルト空間全体で定義された対称作用素は必ず有界となるため、位置や運動量などの非有界量子物理量は必然的に稠密な定義域制限を伴うことの厳密な物理的説明）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Bounded Inverse Theorem guaranteeing continuous dependence on data ||u|| ≤ C ||f|| whenever an elliptic or integral operator is bijective; Hahn-Banach duality founding optimal control Pontryagin multipliers and infinite-dimensional convex optimization.",
        "detail_ja": "偏微分・積分作用素が全単射でありさえすれば解がデータに対し連続に依存する（アダマールの適切性 ||u|| ≤ C ||f||）ことを保証する有界逆写像定理、および無限次元凸最適化・最適制御の双対ラグランジュ乗数の存在保証。"
      }
    ]
  },
  "fn_weak_topologies": {
    "essence": "In infinite dimensions closed unit balls fail to be norm-compact because functions can oscillate ever faster; coarsening to weak/weak-* topologies restores compactness (Banach-Alaoglu), allowing variational energy minimizers, optimal controls, and equilibrium measures to be extracted from bounded sequences.",
    "essence_ja": "無限次元空間では高速振動モードのせいで有界閉球がノルム・コンパクトにならないが、弱位相・弱スター位相へ緩めることでコンパクト性が復活（バナッハ＝アラオグルの定理）し、エネルギー最小解や最適制御解の存在を確実に抽出できる。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Direct Method in the Calculus of Variations for nonlinear elasticity, crystal microstructure twinning, and liquid-crystal Landau-de Gennes free energy: extracting weakly convergent minimizing sequences in reflexive Sobolev spaces W^{1,p} via Banach-Alaoglu + weak lower semicontinuity.",
        "detail_ja": "超弾性ゴムの大変形、形状記憶合金の微細双晶構造、液晶の自由エネルギー最小化において、反射的ソボレフ空間 W^{1,p} の有界最小化列から弱収束部分列を取り出して安定平衡解の存在を証明する変分法の直接法。"
      },
      {
        "domain": "cs_ai",
        "detail": "Weak-* compactness of probability measures P(K) = C(K)* (Prokhorov / Banach-Alaoglu) guaranteeing existence of optimal transport couplings (Wasserstein GANs / Sinkhorn), mean-field neural network limits, and Nash equilibria in continuous action games.",
        "detail_ja": "連続関数空間の双対としての確率測度空間の弱スター・コンパクト性（バナッハ＝アラオグル定理）による、最適輸送カップリング（Wasserstein距離）、連続ゲーム理論の混合戦略ナッシュ均衡、および平均場ニューラルネット極限の存在保証。"
      },
      {
        "domain": "eng_signal",
        "detail": "Total Variation (BV space) and sparse Radon-measure super-resolution recovery (Candès-Fernandez-Granda spike deconvolution in microscopy and astronomy) relying on weak-* compactness of bounded measures where reflexive L^p fails at p = 1.",
        "detail_ja": "L¹ が反射的でない限界を乗り越え、有界変動関数空間（BV）やラドン測度空間の弱スター・コンパクト性を活用して回折限界を超えた点光源を復元する超解像顕微鏡・天文スパース逆問題。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Leray's global weak solutions to the 3D incompressible Navier-Stokes equations and Young measures capturing rapid sub-grid oscillations in turbulent and multiphase continuum flows via weak-* limits.",
        "detail_ja": "弱コンパクト性を用いて構成された3次元非圧縮ナビエ＝ストークス方程式の大域的な「ルレイの弱解」、および急激な微細振動の極限分布を弱スター収束で捉えるヤング測度理論。"
      }
    ]
  },
  "fn_hilbert_proj": {
    "essence": "Every closed convex set in a Hilbert space possesses a unique nearest point characterized by orthogonality of the residual error, while Riesz duality identifies dual functionals with inner-product vectors and Parseval orthonormal bases turn infinite-dimensional calculus into Pythagorean coordinate sums.",
    "essence_ja": "ヒルベルト空間の閉部分空間への最短点（最良近似）は「誤差ベクトルが部分空間と直交すること」で一意に決まり、リース表現定理と正規直交基底（パーセバルの等式）が無限次元の微積分をピタゴラスの座標二乗和へと還元する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Kalman filtering and Wiener optimal denoising derived directly from the Hilbert Orthogonality Principle (estimation error X - X̂ must be orthogonal to all past observations); orthogonal spherical-harmonic Ambisonics 3D spatial audio in VR/AR headsets.",
        "detail_ja": "「最適推定値と真値の誤差は過去のすべての観測データと直交する」というヒルベルト直交射影原理から直接導かれるカルマンフィルタ（航空宇宙・自動運転推定）とウィーナーフィルタ、およびVR空間音響アンビソニックスの直交球面調和基底。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Chorins-Temam Helmholtz-Hodge orthogonal projection P(u) onto divergence-free vector fields (∇·u = 0) at every time step of incompressible Navier-Stokes CFD solvers (and smoke/water fluid effects in cinema VFX); Lax-Milgram / Riesz theorem founding Galerkin Finite Element Methods.",
        "detail_ja": "非圧縮流体CFDや映画VFXの煙・水シミュレーションにおいて速度場を毎ステップ「発散ゼロ（∇·u = 0）の部分空間」へ直交射影して圧力を求める射影法（ヘルムホルツ＝ホッジ分解）、およびリース表現定理に基づく有限要素法の解の一意存在。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Dirac bra-ket notation |ψ⟩ ↔ ⟨ψ| justified rigorously in infinite dimensions by the Riesz Representation Theorem; projective quantum measurement collapsing |ψ⟩ onto eigensubspace P_m |ψ⟩ / ||P_m |ψ⟩|| and Parseval completeness ∑ |ψ_n⟩⟨ψ_n| = I.",
        "detail_ja": "ディラックのブラ ⟨ψ| とケット |ψ⟩ の一対一対応を無限次元で厳密に正当化するリースの表現定理、量子測定に伴う固有部分空間への直交射影仮説、および正規直交基底の完全性関係 ∑ |ψ_n⟩⟨ψ_n| = I。"
      },
      {
        "domain": "cs_ai",
        "detail": "Proper Orthogonal Decomposition (POD / Karhunen-Loève expansion) finding the optimal finite orthonormal basis capturing maximum variance of high-dimensional fluid/climate fields; projected gradient descent onto convex constraint sets.",
        "detail_ja": "高次元の気象・流体データからエネルギー（分散）を最大捕捉する最適正規直交基底を抽出する固有直交分解（POD／カルーネン＝レーヴ展開）、および凸制約集合への直交射影勾配降下法。"
      },
      {
        "domain": "earth_astro",
        "detail": "Zernike orthonormal disk polynomials decomposing optical wavefront aberrations in adaptive-optics giant telescopes (Subaru, ELT, James Webb Space Telescope mirror phasing) and laser eye surgery (LASIK).",
        "detail_ja": "すばる望遠鏡の補償光学やジェイムズ・ウェッブ宇宙望遠鏡の鏡面位相制御、および眼科レーシック手術の角膜収差解析に用いられる円板上の直交基底「ゼルニケ多項式」。"
      }
    ]
  },
  "fn_compact_fredholm": {
    "essence": "Compact integral operators smooth out infinite-dimensional inputs so strongly that they behave almost like finite matrices: their nonzero eigenvalues are discrete and accumulate only at 0, and (I - K)u = f is uniquely solvable if and only if the homogeneous equation has no resonant zero mode (Fredholm Alternative).",
    "essence_ja": "コンパクト積分作用素は無限次元ベクトルを強力に平滑化するため有限次元行列とほぼ同じ振る舞いを示し、「斉次方程式 (I - K)u = 0 が非自明な共鳴解を持たなければ非斉次方程式 (I - K)u = f は必ず一意安定に解ける（フレドホルム交代定理）」という明快な原理を与える。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Boundary Integral Equations (Method of Moments / Fast Multipole BEM) for radar scattering, stealth aircraft cross-sections, and acoustic radiation formulated as second-kind Fredholm equations (I - K)J = J_inc, avoiding artificial 3D mesh truncation of infinite exterior space.",
        "detail_ja": "無限遠まで広がる空間をメッシュ分割せず物体表面上の第2種フレドホルム積分方程式 (I - K)J = J_inc へと次元圧縮してステルス機のレーダー反射断面積や音響放射を高精度計算する境界要素法・モーメント法。"
      },
      {
        "domain": "cs_ai",
        "detail": "Mercer's theorem diagonalizing compact positive-definite integral kernel operators T_K f(x) = ∫ K(x,y)f(y)dy into countable orthonormal eigenfunctions ∑ λ_n φ_n(x)φ_n(y), underpinning Gaussian Processes, Kernel PCA, and Neural Tangent Kernel learning rates.",
        "detail_ja": "コンパクト積分核作用素を可算個の直交固有関数と 0 へ減衰する固有値 ∑ λ_n φ_n(x)φ_n(y) へスペクトル分解するマーサーの定理（ガウス過程・カーネル主成分分析・深層学習の収束速度解析の基盤）。"
      },
      {
        "domain": "bio_med",
        "detail": "Ill-posedness of image deblurring and medical optical/diffuse tomography explained by Riesz-Schauder theory: because forward blurring K is a compact smoothing operator, its eigenvalues λ_n → 0, so naive inversion 1/λ_n explodes high-frequency noise and requires Tikhonov regularization.",
        "detail_ja": "ピンぼけ画像復元や生体光トモグラフィにおいて、順方向の「ぼけ作用素 K」がコンパクトであるため固有値 λ_n → 0 となり、単純逆算 1/λ_n が高周波ノイズを無限増幅させてしまう悪条件性の本質解明（ティホノフ正則化の理論的必然性）。"
      },
      {
        "domain": "phys_classical",
        "detail": "Solvability compatibility conditions (Fredholm alternative: external driving force must be orthogonal to rigid-body / resonant zero modes) in linear elasticity, acoustics inside closed rooms, and weakly nonlinear multiscale homogenization.",
        "detail_ja": "密閉室内の音響共鳴や境界が自由な弾性体力学において「外力が剛体変位・共鳴ゼロモードと直交するとき、かつそのときに限り定常解が存在する」ことを示すフレドホルム可解条件とマルチスケール均質化法。"
      }
    ]
  },
  "fn_banach_alg_gns": {
    "essence": "Blending Banach norms with algebraic multiplication links algebraic invertibility directly to complex analytic spectra (Beurling-Gelfand r(a) = lim ||a^n||^{1/n}), while the GNS construction manufactures concrete quantum Hilbert spaces and von Neumann operator algebras out of abstract expectation states.",
    "essence_ja": "完備ノルムと代数の積を融合させることで元の逆元存在・漸近増大率 r(a) = lim ||a^n||^{1/n} を複素スペクトル解析へ翻訳し、さらにGNS構成が「抽象的な期待値汎関数（状態）」から具体的な量子ヒルベルト空間とフォン・ノイマン環を自動生成する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Gelfand-Naimark-Segal (GNS) construction rebuilding distinct physical Hilbert spaces for inequivalent phases (spontaneous symmetry breaking, superconductors, curved-spacetime Unruh/Hawking thermal vacua) and von Neumann Type III_1 factors characterizing local quantum field entanglement.",
        "detail_ja": "自発的対称性の破れ・超伝導凝縮相・ブラックホール熱的真空など互いにユニタリ非同値な量子相のヒルベルト空間を状態から構成するGNS構成、および局所場の量子もつれ構造を特徴づけるIII_1型フォン・ノイマン因子環。"
      },
      {
        "domain": "eng_signal",
        "detail": "Wiener's Tauberian / 1/f Banach-algebra lemma guaranteeing that a stable L¹ digital deconvolution filter exists whenever the frequency response H(e^{iω}) never vanishes (by maximal ideal spectrum theory of the Wiener convolution algebra L¹(ℤ)).",
        "detail_ja": "ウィーナー畳み込みバナッハ環 L¹(ℤ) のゲルファント極大イデアル理論により、「周波数応答 H(e^{iω}) が単位円上で零点を持たなければ逆フィルタも必ず L¹ 安定（絶対総和可能）になる」ことを保証するウィーナーの 1/f 定理。"
      },
      {
        "domain": "cs_algo",
        "detail": "Gelfand spectral radius formula r(A) = lim_{k→∞} ||A^k||^{1/k} governing asymptotic convergence rates of Jacobi/Gauss-Seidel/Krylov iterative linear solvers, Markov-chain mixing, and joint spectral radius stability of switched autonomous systems.",
        "detail_ja": "スペクトル半径公式 r(A) = lim ||A^k||^{1/k} による大規模連立一次方程式の反復解法（ヤコビ法・ガウス＝ザイデル法）の漸近収束率決定、および切り替え制御システムの結合スペクトル半径安定解析。"
      }
    ]
  },
  "fn_semigroups": {
    "essence": "Extending the scalar exponential e^{at} to unbounded differential generators A via T(t) = e^{tA} turns time-dependent PDEs du/dt = Au into rigorous dynamical flows—with Stone's theorem governing reversible unitary waves (A = -iH) and Hille-Yosida / Lumer-Phillips governing dissipative diffusion (Re⟨Au, u⟩ ≤ 0).",
    "essence_ja": "指数関数 e^{at} を非有界微分作用素 A が生成する強連続半群 T(t) = e^{tA} へと拡張することで偏微分発展方程式 du/dt = Au を統一的に解き、ストーンの定理が可逆な量子・波動保存系を、ヒレ＝吉田／ルーマー＝フィリップス定理が熱・粘性散逸系を完全に支配する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Stone's theorem establishing a strict 1-to-1 correspondence between strongly continuous unitary time-evolution groups U(t) = e^{-iHt/ℏ} (probability conservation + time-translation symmetry) and self-adjoint Hamiltonian generators H; Lindblad-Gorini-Kossakowski-Sudarshan quantum Markov semigroups for open decohering qubits.",
        "detail_ja": "量子系の確率保存・連続時間発展ユニタリ群 U(t) = e^{-iHt/ℏ} と自己随伴ハミルトニアン H の一対一対応を確立するストーンの定理、および量子コンピュータのデコヒーレンスを記述する開放系リンドブラッド量子マルコフ半群。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Contraction heat and diffusion semigroups e^{tΔ} and Markov/Feller transition semigroups (P_t f)(x) = E_x[f(X_t)] generated by elliptic Kolmogorov/Fokker-Planck operators via Hille-Yosida; Trotter-Kato product formula justifying Suzuki-Trotter path-integral and quantum circuit time-slicing.",
        "detail_ja": "ヒレ＝吉田の定理による熱拡散縮小半群 e^{tΔ} およびブラウン運動・拡散過程のマルコフ＝フェラー遷移半群の構成、さらには経路積分や量子シミュレーションの時間分割（鈴木＝トロッター分解）を正当化するトロッター＝加藤の積公式。"
      },
      {
        "domain": "eng_signal",
        "detail": "Infinite-dimensional distributed-parameter control of flexible space structures, chemical tubular reactors, and transmission lines with boundary delays modeled via C_0-semigroups and Lumer-Phillips dissipative boundary damping.",
        "detail_ja": "柔軟宇宙構造物の振動抑制、化学プラント管型反応器、時間遅れを含む分布定数系を C_0 半群とルーマー＝フィリップス消散境界条件によって安定化設計する無限次元制御理論。"
      },
      {
        "domain": "econ_fin",
        "detail": "Pricing semigroups generated by Black-Scholes-Merton and Lévy jump-diffusion infinitesimal generators on Banach spaces of option payoffs, unifying stochastic SDEs (Feynman-Kac) with parabolic pricing PDEs.",
        "detail_ja": "ブラック＝ショールズやレヴィ・ジャンプ拡散の無限小生成作用素が生成する価格付け半群により、確率微分方程式の期待値（ファインマン＝カッツ公式）と偏微分方程式の初期値問題を統合。"
      }
    ]
  },
  "fn_monotone_ops": {
    "essence": "Monotonicity ⟨Ax - Ay, x - y⟩ ≥ 0 generalizes both non-decreasing scalar functions and convex subgradients ∂f to non-smooth set-valued operators, so Minty's theorem guarantees unconditionally stable resolvents J_A = (I + λA)⁻¹ (proximal operators) for splitting non-smooth optimization and contact physics.",
    "essence_ja": "単調増加性と凸関数の劣微分 ∂f を集合値作用素の単調性 ⟨Ax - Ay, x - y⟩ ≥ 0 へと一般化することで、ミンティの定理が常に一価かつ非拡大安定なリゾルベント J_A = (I + λA)⁻¹（近接作用素）の存在を保証し、微分不可能な最適化と接触物理を解く普遍エンジンとなる。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Proximal splitting algorithms—ADMM, Douglas-Rachford, Primal-Dual Chambolle-Pock, and Proximal Gradient (ISTA/FISTA)—all built directly from resolvents (I + λ∂f)⁻¹ and Moreau decomposition to train non-smooth L¹/nuclear-norm models and stabilize saddle-point GANs/min-max RL.",
        "detail_ja": "微分不可能な L¹ スパース正則化・核ノルム最適化・画像復元・GAN鞍点問題を高速かつ安定に解く近接勾配法（ISTA/FISTA）・ADMM・ダグラス＝ラックフォード分割法の数学的本体としての最大単調作用素リゾルベント (I + λ∂f)⁻¹ とモロー分解。"
      },
      {
        "domain": "phys_classical",
        "detail": "Moreau's sweeping process and nonsmooth contact/friction mechanics (Signorini unilateral rigid-body impact, Coulomb dry friction, elastoplastic yield surfaces) simulated in robotics and video-game physics engines via maximal monotone complementarity inclusions 0 ∈ Au.",
        "detail_ja": "ロボット歩行シミュレーションやゲーム物理エンジンにおける剛体の非貫通衝突・クーロン乾性摩擦・弾塑性降伏など、滑らかに微分できない接触力学を変分不等式と最大単調包含関係 0 ∈ Au として無条件安定に解くモローの非平滑力学。"
      },
      {
        "domain": "phys_em",
        "detail": "Nonlinear circuit theory with ideal diodes, Zener switches, and ferromagnetic hysteresis loops modeled as maximal monotone current-voltage relations where Minty's surjectivity theorem guarantees a unique well-posed DC/transient operating point.",
        "detail_ja": "理想ダイオードやスイッチング素子、強磁性ヒステリシスを含む非線形電気回路において、電圧・電流特性を最大単調グラフとして定式化しミンティの全射定理で動作点の一意存在を保証する非線形回路解析。"
      },
      {
        "domain": "econ_fin",
        "detail": "Infinite-dimensional Variational Inequalities governing American option early-exercise free boundaries (obstacle problem), traffic network Wardrop equilibria, and monotone Nash games.",
        "detail_ja": "アメリカン・オプションの早期権利行使境界（自由境界障害物問題）、都市交通網のウォードロップ均衡、および単調ゲーム均衡を支配する変分不等式と近接点アルゴリズム。"
      }
    ]
  }
};
