window.MATH_ATLAS_APPS_EXT_07 = {
  "chn_sample_space": {
    "essence": "Explicitly specifying the exhaustive set Ω of mutually exclusive elementary outcomes prevents hidden modeling blind spots in statistical physics microstates, quantum measurement bases, and fault-tree engineering.",
    "essence_ja": "起こり得る互いに排反な根元事象の全体集合 Ω を漏れなく定義することは、統計力学のミクロ状態空間・量子測定基底・安全性解析における見落としを防ぐ数理モデリングの出発点となる。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Phase-space microstate ensembles Ω = {(q_i, p_i)} in classical statistical mechanics and spin-configuration spaces {−1, +1}^N in lattice magnets.",
        "detail_ja": "古典統計力学における相空間ミクロ状態集合 Ω = {(q_i, p_i)} および磁性体格子模型のスピン配置空間 {−1, +1}^N の定式化。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Orthonormal Hilbert-space eigenbases defining the exhaustive outcome space of projective quantum measurements on multi-qubit registers, Ω = {0, 1}^n.",
        "detail_ja": "n 量子ビットレジスタの射影測定における網羅的な測定結果空間 Ω = {0, 1}^n を規定するヒルベルト空間の正規直交固有基底。"
      },
      {
        "domain": "cs_ai",
        "detail": "Token vocabulary spaces V and autoregressive sequence spaces V* defining the support of Large Language Model next-token distributions.",
        "detail_ja": "大規模言語モデル（LLM）の出力分布の台を定めるトークン語彙集合 V と系列標本空間 V* の設計。"
      }
    ]
  },
  "chn_self_information": {
    "essence": "Logarithmic surprisal −log₂ p converts multiplicative probabilities of independent clues into additive bit scores, directly driving neural cross-entropy losses, anomaly detection, and lexical surprisal in psycholinguistics.",
    "essence_ja": "対数自己情報量 −log₂ p は独立事象の確率の積を情報ビットの足し算へと変換し、深層学習の対数損失・異常検知スコア・人間の言語処理予測負荷を直接定量化する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Next-token negative log-likelihood loss −ln p_θ(x_t | x_{<t}) (perplexity exponent) used to train all modern autoregressive Transformer language models.",
        "detail_ja": "現代のあらゆる自己回帰型Transformer言語モデルの学習目的関数である次トークン負の対数尤度（自己情報量損失・パープレキシティ）。"
      },
      {
        "domain": "bio_med",
        "detail": "Cognitive ERP N400 brainwave amplitudes scaling linearly with word surprisal −log p(w_t | context) during human reading comprehension.",
        "detail_ja": "人間の読解時における脳波（N400成分）振幅が文脈下の単語の自己情報量 −log p(w_t | 文脈) に比例するという計算論的精神言語学の発見。"
      },
      {
        "domain": "cs_algo",
        "detail": "Out-of-distribution anomaly scoring and rare-intrusion flagging in cybersecurity logs via extreme event self-information thresholds.",
        "detail_ja": "サイバーセキュリティ監査ログやセンサー監視において、高い自己情報量閾値を用いて稀な侵入や異常事象を即時検知するスコアリング。"
      }
    ]
  },
  "chn_strategic_game": {
    "essence": "Formalizing multi-agent interdependence via player sets, strategy spaces, and payoff mappings provides the mathematical architecture for auction rules, network routing protocols, and multi-agent reinforcement learning.",
    "essence_ja": "複数の意思決定主体の戦略集合と利得関数を定式化する戦略形ゲームは、オークション制度設計・通信網ルーティング・マルチエージェント強化学習の数理骨格を与える。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Cournot/Bertrand oligopoly competition models and electromagnetic spectrum auction mechanism design (FCC incentive auctions).",
        "detail_ja": "クールノー／ベルトラン寡占市場競争モデル、および電波周波数帯オークション（FCCインセンティブ・オークション）の制度設計。"
      },
      {
        "domain": "cs_algo",
        "detail": "Selfish packet routing on decentralized internet graphs and Price of Anarchy bounds comparing decentralized equilibria against social optimum.",
        "detail_ja": "分散型インターネット経路制御における利己的ルーティングと、全体最適に対する分権的均衡の効率損失（無秩序の代償：Price of Anarchy）解析。"
      },
      {
        "domain": "cs_ai",
        "detail": "Multi-agent reinforcement learning (MARL) environments for autonomous vehicle intersection negotiation and strategic game-playing agents.",
        "detail_ja": "自動運転車の交差点協調・交渉や戦略ゲームAIを支えるマルチエージェント強化学習（MARL）環境の定式化。"
      }
    ]
  },
  "chn_event": {
    "essence": "Representing compound logical conditions as measurable subsets closed under Boolean set operations underpins reliability fault trees, database query selectivity, and trigger filtering in particle colliders.",
    "essence_ja": "複合的な論理条件を集合演算で閉じた標本空間の部分集合（事象）として表現することで、システム信頼性の故障木解析や素粒子実験のトリガー選別が厳密に計算可能になる。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Aerospace and nuclear safety Fault Tree Analysis (FTA) expressing catastrophic system failure as Boolean unions and intersections of component failure events.",
        "detail_ja": "航空宇宙・原子力安全工学のフォルトツリー解析（FTA）における、部品故障事象の和集合・共通部分としてのシステム重大事故確率計算。"
      },
      {
        "domain": "phys_quantum",
        "detail": "CERN Large Hadron Collider (LHC) multi-level hardware/software event triggers filtering 40 million proton collisions per second down to rare Higgs decay events.",
        "detail_ja": "CERN大型ハドロン衝突型加速器（LHC）において毎秒4000万回の衝突から希少なヒッグス粒子崩壊事象を選別する多段トリガー判定。"
      },
      {
        "domain": "econ_fin",
        "detail": "Credit-default basket derivatives and catastrophe reinsurance treaties triggered by compound multi-peril threshold events.",
        "detail_ja": "複数企業の信用事由や複合自然災害の閾値事象によって支払いが発動するバスケット信用デリバティブおよび災害再保険契約。"
      }
    ]
  },
  "chn_zero_sum_game": {
    "essence": "Strict payoff opposition u₁ + u₂ = 0 creates saddle-point minimax duality, powering superhuman chess/Go search trees, generative adversarial networks, and worst-case robust control.",
    "essence_ja": "利得の完全対立 u₁ + u₂ = 0 はミニマックス鞍点双対性を生み出し、将棋・囲碁AIの探索木、敵対的生成ネットワーク（GAN）、最悪ケースに耐えるロバスト制御を駆動する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Minimax alpha-beta pruning and Monte Carlo Tree Search in AlphaZero (chess, shogi, Go), as well as adversarial robustness training min_θ max_{‖δ‖≤ε} L(θ, x+δ).",
        "detail_ja": "AlphaZero（チェス・将棋・囲碁）のミニマックス探索、および敵対的摂動に対する深層学習のロバスト学習 min_θ max_δ L(θ, x+δ)。"
      },
      {
        "domain": "eng_signal",
        "detail": "H-infinity (H_∞) minimax robust flight and spacecraft control treating atmospheric disturbances as an opposing zero-sum player.",
        "detail_ja": "外乱やモデル誤差を「最悪の手を打つ敵対プレイヤー」とみなして安定性を保証する航空宇宙工学の H∞ ロバスト制御。"
      },
      {
        "domain": "econ_fin",
        "detail": "Bilateral financial futures, options, and swaps clearing where mark-to-market long gains identically match short losses before transaction fees.",
        "detail_ja": "買い方の評価益と売り方の評価損が厳密に相殺される先物・オプション・スワップ清算取引の損益構造。"
      }
    ]
  },
  "chn_mixed_strategy": {
    "essence": "Deliberate randomization over pure actions convexifies non-convex decision spaces into probability simplices, preventing opponent exploitation in cybersecurity patrols, sports, and online learning.",
    "essence_ja": "純粋戦略上に確率分布を導入する混合戦略は離散的な選択空間を凸単体へと拡張し、警備パトロール・スポーツ戦術・オンライン学習において相手に裏をかかれない最適行動を実現する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Stackelberg randomized security games (ARMOR/PROTECT systems deployed at airports, ports, and wildlife parks) randomizing patrol schedules against observant adversaries.",
        "detail_ja": "空港・港湾・野生動物保護区の警備システムで実用化されている、監視する攻撃者にパターンを読ませないランダム化パトロール計画。"
      },
      {
        "domain": "cs_algo",
        "detail": "Multiplicative Weights Update and adversarial bandit algorithms (Exp3) using mixed strategies to guarantee low regret against arbitrary worst-case inputs.",
        "detail_ja": "最悪ケースの敵対的入力に対しても後悔量（リグレット）を最小化する乗法的重み更新法および敵対的バンディット（Exp3）乱択アルゴリズム。"
      },
      {
        "domain": "econ_fin",
        "detail": "Empirical verification of mixed-strategy randomization in professional soccer penalty kicks, tennis serves, and randomized tax-audit enforcement.",
        "detail_ja": "プロサッカーのPKコース選択やテニスのサーブ配球、税務調査のランダム抽出監査における混合戦略行動の実証と最適化。"
      }
    ]
  },
  "chn_cond_prob": {
    "essence": "Renormalizing probability upon observing partial evidence quantifies diagnostic risk factors, conditional survival hazards, and context-dependent transition probabilities across science.",
    "essence_ja": "部分的な事象の観測にもとづき確率を再正規化する条件付き確率は、医療リスク評価・生存ハザード解析・文脈依存の予測モデルすべての基礎演算となる。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Disease penetrance P(Phenotype | Genotype), clinical test sensitivity P(+ | Disease) and specificity P(− | Healthy), and Kaplan-Meier conditional survival probabilities.",
        "detail_ja": "遺伝子型が与えられた疾患浸透率 P(発症 | 遺伝子型)、臨床検査の感度・特異度、および生存時間解析における条件付き生存確率。"
      },
      {
        "domain": "cs_ai",
        "detail": "n-gram and Transformer conditional token distributions P(w_t | w_1, …, w_{t-1}) powering machine translation, speech recognition, and code generation.",
        "detail_ja": "機械翻訳・音声認識・コード生成を支える文脈条件付きトークン確率 P(w_t | w_1, …, w_{t-1}) の連鎖則分解。"
      },
      {
        "domain": "econ_fin",
        "detail": "Conditional credit default probabilities given macroeconomic recession indicators and Conditional Value-at-Risk (CVaR / Expected Shortfall).",
        "detail_ja": "マクロ景気後退指標を条件付けた企業の条件付きデフォルト確率、および閾値超過下の損失を測る条件付きVaR（期待ショートフォール）。"
      }
    ]
  },
  "chn_independence": {
    "essence": "Factorization of joint probabilities into marginal products allows high-dimensional intractable systems to decouple into parallel channels, independent error modes, and mean-field approximations.",
    "essence_ja": "同時確率が周辺確率の積へと分解される統計的独立性は、爆発的な高次元問題を並列チャネル・独立故障モード・平均場近似へと切り離して計算可能にする。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Independent Component Analysis (ICA) blind source separation unscrambling overlapping cocktail-party voices and removing blink artifacts from multi-channel EEG.",
        "detail_ja": "非ガウス信号の統計的独立性を最大化して混ざり合った音声や脳波（EEG）ノイズを分離する独立成分分析（ICA）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Cryptographic true random bit stream certification (NIST SP 800-22) requiring strict serial independence so past bits leak zero advantage on future keys.",
        "detail_ja": "過去の出力ビットから未来の鍵ビットが一切予測できない統計的独立性を検証する暗号用乱数検定（NIST SP 800-22）。"
      },
      {
        "domain": "bio_med",
        "detail": "Mendel's independent assortment of unlinked chromosomal loci and linkage-equilibrium baselines in Genome-Wide Association Studies (GWAS).",
        "detail_ja": "異なる染色体上の遺伝子座におけるメンデルの独立の法則、およびゲノムワイド関連解析（GWAS）の連鎖平衡ベースライン。"
      }
    ]
  },
  "chn_random_variable": {
    "essence": "Modeling physical observables and uncertain payoffs as measurable real-valued functions on an underlying probability space connects experimental measurements directly to Lebesgue integration and functional analysis.",
    "essence_ja": "不確かな観測値や利得を確率空間上の可測関数（確率変数）として定式化することで、現実の計測データをルベーグ積分や関数解析の厳密な演算体系へ接続する。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Macroscopic thermodynamic observables (energy, magnetization, pressure) defined as measurable phase-space functions X : Ω → ℝ over microscopic states.",
        "detail_ja": "エネルギー・磁化・圧力などの巨視的熱力学量を、ミクロ相空間 Ω 上の実数値可測関数 X : Ω → ℝ として定義する統計力学の枠組み。"
      },
      {
        "domain": "econ_fin",
        "detail": "Contingent financial claims and insurance liabilities modeled as F_T-measurable payoff random variables X(ω) on terminal market scenarios.",
        "detail_ja": "満期時点の市場シナリオ ω に応じて支払額が決まるデリバティブや保険金債務の可測確率変数 X(ω) としての表現。"
      },
      {
        "domain": "cs_algo",
        "detail": "Indicator random variables 1_A(ω) ∈ {0, 1} decomposing complex combinatorial counts (hash collisions, graph triangles, quicksort comparisons) into simple sums.",
        "detail_ja": "複雑な組合せ構造（ハッシュ衝突数・グラフの三角形数・比較回数）を 0/1 の指示確率変数の和へ分解する乱択アルゴリズム解析技法。"
      }
    ]
  },
  "chn_filtration": {
    "essence": "Nested σ-algebras {F_t} rigorously enforce causal non-anticipation—preventing look-ahead bias in financial backtesting, real-time control loops, and sequential clinical trials.",
    "essence_ja": "単調増大する部分 σ-加法族の族 {F_t} は「時刻 t には時刻 t までの情報しか使えない」という因果律を厳格に強制し、金融取引やリアルタイム制御の未来覗き見バイアスを排除する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Enforcing F_t-adaptedness of trading portfolios in quantitative finance to guarantee strategies never exploit future price look-ahead bias.",
        "detail_ja": "クオンツ投資戦略やデリバティブ動的ヘッジにおいて、未来の価格情報を不正に参照するルックアヘッド・バイアスを数学的に禁じる適合条件。"
      },
      {
        "domain": "eng_signal",
        "detail": "Causal Wiener and Kalman real-time radar/navigation filters constrained to project state estimates onto the past observation filtration σ(Y_s : s ≤ t).",
        "detail_ja": "時刻 t までの観測履歴 σ(Y_s : s ≤ t) のみから現在の状態を推定する因果的カルマンフィルタおよびリアルタイム航法制御。"
      },
      {
        "domain": "cs_ai",
        "detail": "Causal attention masks in autoregressive Transformers enforcing lower-triangular information flow equivalent to discrete-time filtrations.",
        "detail_ja": "自己回帰型Transformerにおいて未来トークンへの情報漏洩を遮断する下三角因果アテンションマスクの情報構造。"
      }
    ]
  },
  "chn_stochastic_process": {
    "essence": "Treating time-indexed or space-indexed randomness as probability laws on infinite-dimensional path spaces unifies noisy signal waveforms, turbulent velocity fields, and generative diffusion trajectories.",
    "essence_ja": "時間や空間に沿って変動する不確実性を「軌道空間上の確率法則」として捉える確率過程は、雑音波形・乱流場・生成AIの拡散軌道を統一的に記述する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Wide-sense stationary noise waveforms, fading wireless MIMO channels, and speech signals analyzed via autocorrelation functions and spectral densities.",
        "detail_ja": "無線MIMO通信のフェージング変動や音声・雑音波形を自己相関関数とパワースペクトル密度で解析する連続・離散時間確率過程。"
      },
      {
        "domain": "earth_astro",
        "detail": "Stochastic climate oscillators (El Niño–Southern Oscillation, Hasselman red-noise ocean-atmosphere models) and solar sunspot time series.",
        "detail_ja": "大気の高速揺らぎを海洋が積分するハッセルマンの確率気候モデル（エルニーニョ現象）や太陽黒点変動の時系列モデリング。"
      },
      {
        "domain": "bio_med",
        "detail": "Birth-death population dynamics, SIR stochastic epidemic branching trajectories, and single-molecule ion-channel current recordings.",
        "detail_ja": "感染症流行の確率的SIR出生死滅過程や、パッチクランプ法で計測される単一イオンチャネル電流の開閉時系列。"
      }
    ]
  },
  "chn_prob_dist": {
    "essence": "Pushforward probability laws abstract away implementation details of random experiments, allowing generative AI models, physical ensembles, and Monte Carlo samplers to target exact geometric distributions in ℝ^d.",
    "essence_ja": "押し出し測度としての確率分布は背後の実験装置の違いを捨象し、物理アンサンブル・モンテカルロ法・生成AIが ℝ^d 上の目標分布そのものを学習・変換することを可能にする。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Normalizing Flows and Optimal Transport Flow Matching learning invertible neural diffeomorphisms T_θ pushing a base Gaussian onto complex image distributions (T_θ)_* P₀.",
        "detail_ja": "正規化フロー（Normalizing Flows）やFlow Matchingにおいて、単純な基底分布を可逆ニューラル写像の押し出し測度 (T_θ)_* P₀ で複雑な画像・分子分布へ変換する生成AI。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Microcanonical, canonical, and grand-canonical probability distributions fully determining macroscopic equations of state.",
        "detail_ja": "ミクロカノニカル・カノニカル・グランドカノニカル分布による熱平衡系の巨視的状態方程式の決定。"
      },
      {
        "domain": "chem_mat",
        "detail": "Molecular weight distributions (polydispersity index) in industrial polymer synthesis and particle-size distributions in aerosol/colloid science.",
        "detail_ja": "高分子合成における分子量分布（多分散度）およびエアロゾル・コロイド科学における粒径分布の制御。"
      }
    ]
  },
  "chn_conv_prob": {
    "essence": "Convergence in probability guarantees that large-sample statistical estimators, randomized approximation algorithms, and communication decoders hit arbitrary precision with vanishing failure probability.",
    "essence_ja": "確率収束は、サンプル数や試行回数を増やしたときに統計的推定量・乱択近似アルゴリズム・通信復号器の誤差が閾値を超える失敗確率を確実にゼロへと収束させる。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Streaming frequency/cardinality sketch estimators (Count-Min Sketch, HyperLogLog) guaranteeing relative error < ε with probability 1 − δ → 1.",
        "detail_ja": "巨大データストリームの要素数・頻度を極小メモリで近似し、誤差 ε 超過確率を 0 へ収束させるスケッチアルゴリズム。"
      },
      {
        "domain": "econ_fin",
        "detail": "Weak consistency of econometric instrumental-variable (IV) and Generalized Method of Moments (GMM) estimators across large cross-sectional surveys.",
        "detail_ja": "計量経済学の操作変数法（IV）や一般化モーメント法（GMM）において、標本サイズ増大とともに真の経済構造パラメータへ確率収束する一致性保証。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Shannon block-code decoding error probability P_e^(n) → 0 as blocklength n → ∞ below channel capacity.",
        "detail_ja": "通信路容量未満の符号化レートにおいて符号長 n → ∞ とともに復号誤り確率を 0 へ収束させる高信頼通信符号。"
      }
    ]
  },
  "chn_stopping_time": {
    "essence": "Causal threshold-hitting and optimal-exercise rules modeled as stopping times govern American financial derivatives, sequential factory/clinical quality testing, and neural decision accumulation.",
    "essence_ja": "未来を覗き見ない閾値到達時刻としての停止時刻は、アメリカン・オプションの最適権利行使、逐次臨床試験の早期中止、脳の意思決定反応時間を厳密に定式化する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "American option pricing V = sup_τ 𝔼_ℚ[e^{−rτ} g(S_τ)] optimizing early exercise over all F_t-stopping times τ ≤ T, and structural first-passage credit default models.",
        "detail_ja": "満期前のあらゆる停止時刻 τ にわたって期待割引価値を最大化するアメリカン・オプション価格決定、および資産価値の閾値初到達によるデフォルト・モデル。"
      },
      {
        "domain": "bio_med",
        "detail": "Wald's Sequential Probability Ratio Test (SPRT) and group-sequential clinical trial interim stopping rules halting trials early when treatment efficacy or toxicity crosses a boundary.",
        "detail_ja": "新薬の有効性または重篤な副作用が早期に境界を超えた時点で治験を倫理的に打ち切るウォルド逐次確率比検定（SPRT）と中間解析ルール。"
      },
      {
        "domain": "bio_med",
        "detail": "Ratcliff Drift-Diffusion Models in cognitive neuroscience modeling human reaction time as the first-passage stopping time of noisy cortical evidence accumulation.",
        "detail_ja": "認知神経科学において人間の判断・反応時間を「ノイズを伴う神経証拠蓄積が閾値に初到達する停止時刻」として説明するドリフト拡散モデル。"
      }
    ]
  },
  "chn_submartingale": {
    "essence": "Upward-drifting adapted processes arise naturally whenever convex loss/payoff functions act on fair martingales, bounding peak financial drawdowns and driving potential theory via Doob-Meyer decomposition.",
    "essence_ja": "公平なマルチンゲールに凸関数を施すと自然に現れる劣マルチンゲールは、資産の最大変動幅の評価やドゥーブ＝マイヤー分解による確率ポテンシャル論を支える。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Convex call-option payoffs (S_t − K)⁺ on martingale assets forming submartingales—establishing mathematically why non-dividend American calls are never optimally exercised early.",
        "detail_ja": "配当のない原資産マルチンゲールに対する凸なコールオプション価値が劣マルチンゲールとなることから導かれる「満期前の早期権利行使が最適にならない」定理。"
      },
      {
        "domain": "math_bridge",
        "detail": "Composition u(W_t) of subharmonic functions Δu ≥ 0 with Brownian motion producing submartingales, unifying classical harmonic potential theory with stochastic analysis.",
        "detail_ja": "劣調和関数（Δu ≥ 0）にブラウン運動を代入した u(W_t) が劣マルチンゲールになる対応を介した、古典ポテンシャル論と確率解析の融合。"
      },
      {
        "domain": "cs_algo",
        "detail": "Doob's submartingale maximal inequality bounding worst-case running-time excursions and queue backlog peaks across entire time horizons.",
        "detail_ja": "通信待ち行列の最大滞留長や乱択アルゴリズムの時間区間全体にわたる最悪逸脱確率を抑える劣マルチンゲール最大値評価。"
      }
    ]
  },
  "chn_levy_process": {
    "essence": "Combining continuous Brownian diffusion with discontinuous Poisson jumps in stationary-increment processes captures sudden financial flash crashes, anomalous turbulent transport, and laser-cooling trapping times.",
    "essence_ja": "連続なブラウン揺らぎと不連続なポアソン・ジャンプを併せ持つレヴィ過程は、金融市場のフラッシュクラッシュ・乱流中の異常拡散・レーザー冷却の捕捉時間を精密に記述する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Merton jump-diffusion, Variance Gamma, and CGMY Lévy asset models reproducing implied-volatility smiles and sudden market crashes impossible under pure Brownian Black-Scholes.",
        "detail_ja": "純粋なブラウン運動では説明できない市場の急落ジャンプやボラティリティ・スマイルを再現するマートン・ジャンプ拡散およびCGMYレヴィ金融モデル。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Anomalous superdiffusion and Lévy flights of tracer particles in rotating geostrophic fluid vortices and turbulent plasmas.",
        "detail_ja": "回転流体渦や乱流プラズマ中において粒子が長距離ジャンプを織り交ぜて異常拡散するレヴィ・フライト輸送現象。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Sub-recoil laser cooling of ultracold atoms where momentum trapping times follow heavy-tailed Lévy jump statistics.",
        "detail_ja": "極低温原子のサブ反跳レーザー冷却において、運動量ゼロ近傍での原子捕捉時間がべき乗裾を持つレヴィ過程に従う量子光学現象。"
      }
    ]
  },
  "chn_random_field": {
    "essence": "Spatial conditional independence across graph neighborhoods enables efficient local message-passing inference in computer vision segmentation, spatial epidemiology, and error-correcting codes.",
    "essence_ja": "グラフ上の近傍条件付き独立性をもつマルコフ確率場は、画像領域分割・空間疫学マッピング・誤り訂正復号における高速な局所メッセージ伝播推論を可能にする。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Markov and Conditional Random Fields (MRFs/CRFs) enforcing spatial smoothness in medical MRI organ segmentation, stereo depth estimation, and sequence labeling.",
        "detail_ja": "医用MRI画像の臓器セグメンテーションや立体視深度推定において隣接ピクセル間の空間的整合性を強制するMRF／条件付き確率場（CRF）。"
      },
      {
        "domain": "earth_astro",
        "detail": "Gaussian Markov Random Fields (GMRFs / INLA) with sparse precision matrices modeling continental disease incidence, air pollution, and seismic hazard maps.",
        "detail_ja": "疎な精度行列を持つガウス・マルコフ確率場（GMRF）を用いた広域大気汚染分布・感染症リスク・地震ハザードの高速空間統計モデリング。"
      },
      {
        "domain": "eng_signal",
        "detail": "Factor-graph and Tanner-graph spatial random fields powering iterative belief-propagation decoding in modern digital communications.",
        "detail_ja": "ファクターグラフ上のマルコフ確率場表現にもとづくデジタル通信の反復確率伝播（Belief Propagation）復号アルゴリズム。"
      }
    ]
  },
  "chn_mutual_info": {
    "essence": "Quantifying total nonlinear shared bits I(X; Y) drives multimodal medical image alignment, feature selection, neural representation learning, and quantum entanglement witnesses.",
    "essence_ja": "非線形を含む全共有情報量を測る相互情報量 I(X; Y) は、異なる医用画像の自動位置合わせ・特徴量選択・自己教師あり表現学習の普遍的な目的関数となる。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Maximization of Mutual Information (MMI) automatically aligning 3D CT bone scans with soft-tissue MRI/PET volumes in surgical navigation and radiotherapy planning.",
        "detail_ja": "CT画像とMRI／PET画像という異なる物理コントラストの3次元医用画像を、相互情報量最大化（MMI）により高精度に自動位置合わせする放射線治療計画技術。"
      },
      {
        "domain": "cs_ai",
        "detail": "InfoNCE contrastive representation learning (CLIP, SimCLR) and Tishby's Information Bottleneck maximizing task-relevant mutual information while compressing noise.",
        "detail_ja": "画像と言語の対照学習（CLIP, SimCLR の InfoNCE 損失）および情報ボトルネック法による自己教師あり表現学習。"
      },
      {
        "domain": "bio_med",
        "detail": "Reconstructing gene regulatory networks from single-cell RNA-seq expression matrices and quantifying sensory neuron stimulus-encoding capacity in bits/spike.",
        "detail_ja": "単一細胞RNA-seqデータからの遺伝子制御ネットワーク推定、および感覚ニューロンのスパイク列が外界刺激を符号化する情報量の定量化。"
      }
    ]
  },
  "chn_ess": {
    "essence": "Resistance against mutant invasion explains Darwinian sex ratios, animal ritualized conflict, cooperative symbiosis, and decentralized evolutionary optimization without assuming conscious rationality.",
    "essence_ja": "変異戦略の侵入に対する自然淘汰上の安定性を定義するESSは、意識的合理性を仮定せずに生物の性比・儀式化された闘争・共生関係や進化的アルゴリズムの収束を説明する。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Fisher's 1:1 sex-ratio equilibrium, Maynard Smith's Hawk-Dove ritualized animal territorial contests, and evolutionary oncology modeling drug-resistant tumor subclones.",
        "detail_ja": "生物の1対1性比の安定性、タカ・ハトゲームによる動物の縄張り争いの儀式化、および抗がん剤耐性腫瘍細胞の進化治療（Adaptive Therapy）モデリング。"
      },
      {
        "domain": "econ_fin",
        "detail": "Evolutionary convention emergence (currency adoption, driving sides, contract norms) in boundedly rational agent populations.",
        "detail_ja": "限定的合理性をもつ経済主体集団における通貨・取引慣習・社会規範の自律的定着と安定性解析。"
      },
      {
        "domain": "cs_ai",
        "detail": "Population-based training and evolutionary game dynamics stabilizing multi-agent neural policies against exploitative counter-strategies.",
        "detail_ja": "マルチエージェントAIの集団ベース学習において、特定の弱点を突く対抗戦略に崩されない頑健な方策を進化させる学習ダイナミクス。"
      }
    ]
  },
  "chn_cdf": {
    "essence": "Monotone cumulative mappings F_X : ℝ → [0, 1] convert Uniform(0, 1) pseudorandom numbers into any target probability law and equalize image contrast via probability integral transforms.",
    "essence_ja": "単調な累積分布関数 F_X : ℝ → [0, 1] は確率積分変換を通じて一様乱数をあらゆる目標分布へと変換し、画像のヒストグラム平坦化や分位点リスク評価を実現する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Inverse-transform Monte Carlo sampling X = F⁻¹(U) turning Uniform(0,1) PRNG outputs into exact exponential, Weibull, or custom physical distributions.",
        "detail_ja": "一様乱数 U ~ Uniform(0,1) に累積分布の逆関数を施す X = F⁻¹(U)（逆関数法）による任意の確率分布に従うモンテカルロ乱数生成。"
      },
      {
        "domain": "eng_signal",
        "detail": "Histogram equalization in digital photography and X-ray imaging mapping pixel intensities through their empirical CDF I' = F(I) to maximize dynamic contrast.",
        "detail_ja": "デジタル写真やX線医用画像において、画素輝度を累積分布関数 I' = F(I) で変換してコントラストを効果的に改善するヒストグラム平坦化処理。"
      },
      {
        "domain": "earth_astro",
        "detail": "Return-period engineering of 100-year floods, extreme wind gusts, and seismic ground accelerations via exceedance probabilities 1 − F(x) = 0.01.",
        "detail_ja": "超過確率 1 − F(x) = 0.01 に基づく「100年に1度の洪水・暴風・地震動」の再現期間設計と防災インフラ基準策定。"
      }
    ]
  },
  "chn_abs_cont_dist": {
    "essence": "Absolute continuity with respect to Lebesgue measure ensures smooth differentiability of cumulative probabilities, preventing singular spikes in continuous mechanics, thermodynamics, and continuous normalizing flows.",
    "essence_ja": "ルベーグ測度に対する絶対連続性は確率の滑らかな微分可能性を保証し、連続体物理学・熱力学・連続時間生成モデルにおいて特異な一点集中なしに密度積分と変数変換公式を成立させる。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Change-of-variables Jacobian determinant formula ln p_Y(y) = ln p_X(T⁻¹(y)) − ln |det DT| powering Continuous Normalizing Flows (Neural ODE generative models).",
        "detail_ja": "ヤコビアン行列式による絶対連続分布の密度変数変換公式を連続化した Neural ODE／連続正規化フロー生成モデル。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Liouville's phase-space theorem preserving absolute continuity and probability density along Hamiltonian trajectories in classical statistical mechanics.",
        "detail_ja": "ハミルトン力学流に沿ってルベーグ絶対連続性と相空間確率密度が保存されるリウヴィルの定理と非平衡統計力学。"
      },
      {
        "domain": "math_bridge",
        "detail": "Lebesgue decomposition μ = μ_ac + μ_sc + μ_pp separating continuous wave-packet energy spectra from pure-point bound states and fractal singular-continuous spectra in Schrödinger operators.",
        "detail_ja": "シュレーディンガー作用素のスペクトル測度における絶対連続スペクトル（散乱状態）と純点スペクトル（束縛状態）・特異連続スペクトルのルベーグ分解。"
      }
    ]
  },
  "chn_stat_model": {
    "essence": "Explicitly parametrizing families of candidate probability distributions {P_θ} establishes identifiability, degrees of freedom, and complexity trade-offs across econometrics, clinical biostatistics, and physics.",
    "essence_ja": "候補となる確率分布族 {P_θ} を明示的に定式化する統計モデルは、計量経済学・生物統計学・実験物理においてパラメータの識別可能性とモデル選択の基盤を確立する。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Six-parameter ΛCDM concordance cosmological model {P_θ} linking baryon/dark-matter densities and Hubble expansion to CMB angular power spectra.",
        "detail_ja": "バリオン密度・暗黒物質密度など6つの宇宙論パラメータ θ で宇宙マイクロ波背景放射（CMB）観測分布を記述する標準 ΛCDM 統計モデル。"
      },
      {
        "domain": "econ_fin",
        "detail": "Structural econometric discrete-choice models (McFadden multinomial logit) and GARCH stochastic volatility models for financial time series.",
        "detail_ja": "消費者の離散選択行動を記述するマクファデンの多項ロジットモデル、および金融時系列の変動クラスタリングを捉えるGARCH統計モデル。"
      },
      {
        "domain": "bio_med",
        "detail": "Cox proportional-hazards survival models and Generalized Linear Mixed Models (GLMMs) analyzing longitudinal clinical trial cohorts.",
        "detail_ja": "コックス比例ハザード生存モデルおよび経時臨床データを解析する一般化線形混合モデル（GLMM）。"
      }
    ]
  },
  "chn_variance": {
    "essence": "As squared L² spread around the mean, variance measures thermal fluctuation energy, optical shot/Johnson noise floors, financial volatility, and Monte Carlo integration precision.",
    "essence_ja": "期待値まわりの L² 二乗距離である分散は、熱揺らぎのエネルギー・通信雑音電力・金融資産のボラティリティ・モンテカルロ誤差を一元的に定量化する。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Einstein-Gibbs fluctuation formula C_V = Var(E) / (k_B T²) allowing specific heat capacity of molecules and crystals to be computed directly from energy variance in MD simulations.",
        "detail_ja": "分子動力学（MD）計算においてエネルギーの分散 Var(E) から物質の定積比熱 C_V = Var(E)/(k_B T²) を直接算出する揺らぎの関係式。"
      },
      {
        "domain": "econ_fin",
        "detail": "Realized return variance and CBOE VIX volatility swap contracts pricing market variance directly as a tradable asset class.",
        "detail_ja": "資産収益率の実現分散および市場の予想分散そのものを取引・ヘッジするVIX指数・バリアンススワップ金融派生商品。"
      },
      {
        "domain": "cs_ai",
        "detail": "LayerNorm, RMSNorm, and Kaiming/Xavier weight variance scaling preventing vanishing or exploding activations across hundred-layer Transformer networks.",
        "detail_ja": "100層を超える深層Transformerにおいて活性化値の爆発や消失を防ぐ LayerNorm／RMSNorm および重み初期分散スケーリング。"
      }
    ]
  },
  "chn_mgf": {
    "essence": "Exponential Laplace transforms 𝔼[e^{tX}] convert sums of independent shocks into algebraic products and yield razor-sharp Chernoff exponential tail bounds for queues, insurance ruin, and randomized algorithms.",
    "essence_ja": "確率分布の両側ラプラス変換である積率母関数 𝔼[e^{tX}] は、独立和の分布を単純な積に変換するとともに、チェルノフ境界を介して破産確率や通信遅延の指数的上限を与える。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Lundberg-Cramér actuarial ruin theory using the adjustment coefficient M_X(R) = 1 + cR/λ to bound insurance company insolvency probability as e^{−Ru}.",
        "detail_ja": "保険数理のルンドバーグ破産理論において、保険金請求額の積率母関数から初期準備金 u に対する破産確率の指数減衰上限 e^{−Ru} を決定する設計。"
      },
      {
        "domain": "eng_signal",
        "detail": "Effective Bandwidth theory in high-speed 5G/optical packet switches using log-MGFs to guarantee ultra-low buffer overflow latency (URLLC).",
        "detail_ja": "5G超高信頼低遅延通信（URLLC）や光ルータにおいて、トラフィックの対数積率母関数（有効帯域幅）を用いてバッファ溢れ確率を保証する設計。"
      },
      {
        "domain": "cs_algo",
        "detail": "Chernoff MGF bounds proving O(log n / log log n) maximum load in randomized load-balancing hashing across distributed cloud servers.",
        "detail_ja": "クラウド分散サーバの乱択ハッシュ負荷分散において最大負荷を厳密評価する積率母関数ベースのチェルノフ評価。"
      }
    ]
  },
  "chn_as_conv": {
    "essence": "Trajectory-wise probability-1 convergence ensures that single long-run physical experiments, adaptive control systems, and stochastic gradient runs genuinely lock onto true limits without endless sporadic resets.",
    "essence_ja": "軌道ごとの確率 1 での概収束は、ただ1回の長時間物理実験やオンライン適応制御・確率的最適化アルゴリズムの実行軌道が確実に真の解へと定着することを保証する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Robbins-Monro stochastic approximation and Q-learning reinforcement learning proving almost sure convergence θ_n → θ* under step-size conditions ∑ α_n = ∞, ∑ α_n² < ∞.",
        "detail_ja": "学習率条件 ∑ α_n = ∞, ∑ α_n² < ∞ のもとで確率的近似法（SGD）および強化学習Q学習が真の最適解へ確率1で概収束する理論保証。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Birkhoff ergodic almost-sure convergence of a single molecule's long-time trajectory average to the thermodynamic ensemble phase-space integral.",
        "detail_ja": "単一系の長時間軌道平均が確率 1 で相空間全体のアンサンブル平均に一致することを保証するエルゴード概収束。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Shannon-McMillan-Breiman asymptotic equipartition theorem guaranteeing almost sure convergence −n⁻¹ log₂ P(X₁…X_n) → h of ergodic source entropy rates.",
        "detail_ja": "定常エルゴード情報源において長い系列の1記号あたり自己情報量が確率 1 でエントロピー率 h へ概収束する漸近等分割性。"
      }
    ]
  },
  "chn_transition_matrix": {
    "essence": "Encoding Markov hops into row-stochastic matrices turns multi-step probabilistic forecasting, molecular conformational kinetics, and web-graph ranking into spectral linear algebra.",
    "essence_ja": "状態間の遷移確率を行確率行列に凝縮することで、長期の確率予測・タンパク質の立体構造遷移速度・ウェブグラフ重要度計算を固有値と行列べき乗の線形代数へ帰着させる。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Markov State Models (MSMs) diagonalizing conformational transition matrices from molecular dynamics to extract millisecond protein-folding pathways from microsecond trajectories.",
        "detail_ja": "短時間の分子動力学軌道から構築した遷移確率行列の固有値分解により、ミリ秒スケールのタンパク質折り畳み経路を解明するマルコフ状態モデル（MSM）。"
      },
      {
        "domain": "econ_fin",
        "detail": "S&P / Moody's annual corporate credit-rating migration matrices (AAA → AA → … → Default) whose powers P^t price multi-year bond default risk.",
        "detail_ja": "格付機関の年間信用格付遷移確率行列（AAA〜デフォルト）のべき乗 P^t を用いた複数年社債ポートフォリオの信用リスク評価。"
      },
      {
        "domain": "bio_med",
        "detail": "Jukes-Cantor and Kimura nucleotide substitution transition matrices e^{Qt} computing evolutionary distances across DNA alignments.",
        "detail_ja": "塩基置換の遷移確率行列 P(t) = e^{Qt} を用いてDNA配列間の進化時間と系統関係を推定する分子進化モデル。"
      }
    ]
  },
  "chn_gibbs_measure": {
    "essence": "Exponentiating local interaction Hamiltonians exp(−β H(σ))/Z unites equilibrium statistical mechanics of magnets and alloys with Boltzmann machines and energy-based generative AI.",
    "essence_ja": "局所相互作用ハミルトニアンをボルツマン因子 exp(−β H(σ))/Z で確率測度化するギブス測度は、磁性体や合金の平衡統計力学とエネルギーベース生成AIを直結させる。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Ising, Potts, and Heisenberg lattice spin Gibbs measures explaining spontaneous ferromagnetism, critical Curie temperatures, and phase coexistence.",
        "detail_ja": "イジング模型・ポッツ模型のギブス測度による強磁性体の自発磁化、キュリー臨界温度、および相共存現象の厳密な統計力学記述。"
      },
      {
        "domain": "cs_ai",
        "detail": "Hopfield associative memory networks, Restricted Boltzmann Machines (RBMs), and modern Energy-Based Models (EBMs) sampling data from learned Gibbs potentials.",
        "detail_ja": "ホップフィールド連想記憶回路・ボルツマンマシン（2024年ノーベル物理学賞）およびエネルギーベース生成AIモデルにおける学習済みギブス分布サンプリング。"
      },
      {
        "domain": "chem_mat",
        "detail": "Cluster-expansion Gibbs measures predicting binary alloy phase diagrams and crystal defect ordering in computational materials design.",
        "detail_ja": "合金の原子配置エネルギーに対するギブス測度モンテカルロ計算を用いた二元・多元合金状態図の第一原理予測。"
      }
    ]
  },
  "chn_percolation": {
    "essence": "Sharp critical thresholds p_c where microscopic random links suddenly coalesce into macroscopic spanning clusters explain porous fluid flow, epidemic herd immunity, and composite electrical conductivity.",
    "essence_ja": "微視的なランダム結合が臨界確率 p_c を境に突如として巨視的な貫通クラスタを形成するパーコレーションは、多孔質浸透・集団免疫閾値・導電性複合材料の相転移を説明する。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Subsurface oil/groundwater reservoir connectivity and geothermal fracture networks where macroscopic permeability vanishes below critical pore connectivity p_c.",
        "detail_ja": "地下帯水層・石油貯留層・地熱亀裂ネットワークにおいて、空隙連結率が臨界値 p_c を超えた瞬間に巨視的透水性が出現する浸透解析。"
      },
      {
        "domain": "chem_mat",
        "detail": "Carbon-nanotube polymer composites jumping 10 orders of magnitude in electrical conductivity at the filler percolation threshold, plus Flory-Stockmayer sol-gel polymer vulcanization.",
        "detail_ja": "カーボンナノチューブ複合樹脂の導電率が臨界充填率で10桁急上昇する導電パーコレーション、および高分子のゾル・ゲル架橋転移。"
      },
      {
        "domain": "bio_med",
        "detail": "Vaccination herd-immunity thresholds and forest-fire spread modeled as bond/site percolation on contact networks: outbreaks die out locally when transmissibility drops below p_c.",
        "detail_ja": "接触ネットワーク上のパーコレーションとしての感染症伝播および森林火災モデル（実効感染確率を臨界値 p_c 未満に抑える集団免疫設計）。"
      }
    ]
  },
  "chn_channel_capacity": {
    "essence": "Maximizing mutual information over admissible input distributions pins down the exact bit-per-second ceiling of wireless antennas, deep-space laser links, and optical fibers.",
    "essence_ja": "許容入力分布にわたる相互情報量の上限である通信路容量は、無線MIMOアンテナ・深宇宙光通信・海底光ファイバが達成し得る絶対的な最大伝送速度を規定する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Shannon-Hartley AWGN capacity C = B log₂(1 + SNR) and Foschini-Telatar multi-antenna MIMO water-filling capacity powering Wi-Fi 7, 5G NR, and Starlink.",
        "detail_ja": "シャノン＝ハートレー容量 C = B log₂(1 + SNR) および複数アンテナ空間多重の注水定理容量に基づく5G・Wi-Fi 7・衛星通信の物理層設計。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Capacity-achieving Arikan Polar codes (5G control channels) and spatially coupled LDPC codes operating within fractions of a decibel of the Shannon limit.",
        "detail_ja": "通信路容量の理論限界に0.1dB単位まで肉薄するLDPC符号および5G制御チャネル標準のアリカン・ポーラ符号。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Holevo-Schumacher-Westmoreland quantum channel capacity governing coherent optical fiber transoceanic links and quantum communication networks.",
        "detail_ja": "海底コヒーレント光ファイバ通信および量子通信網の理論通信限界を定めるホレボ＝シューマッハ＝ウェストモアランド量子通信路容量。"
      }
    ]
  },
  "chn_rate_distortion": {
    "essence": "Minimizing mutual information under a perceptual distortion budget R(D) sets the exact bit-rate vs. fidelity Pareto curve guiding every modern audio, image, video, and neural weight codec.",
    "essence_ja": "許容歪み D の制約下で相互情報量を最小化するレート歪み関数 R(D) は、音声・画像・動画コーデックおよびAIモデル量子化における圧縮率と品質の最適パレート境界を与える。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Reverse water-filling bit allocation across DCT/wavelet frequency bands in JPEG, HEVC/AV1 video streaming, and Opus/AAC psychoacoustic audio codecs.",
        "detail_ja": "JPEG画像・AV1動画配信・AAC音声圧縮において、逆注水定理にもとづき人間の知覚感度の低い周波数帯のビットを削る最適量子化配分。"
      },
      {
        "domain": "cs_ai",
        "detail": "Neural image compression (β-VAE end-to-end learned codecs) and post-training LLM weight quantization (4-bit AWQ/GPTQ) trading bit-width against perplexity distortion.",
        "detail_ja": "変分オートエンコーダ（β-VAE）を用いた深層画像圧縮、および大規模言語モデルの4ビット重み量子化におけるビット幅と精度劣化の最適トレードオフ。"
      },
      {
        "domain": "art_music",
        "detail": "Perceptual rate-distortion optimization in streaming cinema mastering (Netflix VMAF) preserving film grain and high-dynamic-range color at minimal bandwidth.",
        "detail_ja": "映像配信マスタリングにおいて人間の視覚品質指標（VMAF）を歪み尺度として最小帯域で映画品質を維持するレート歪み最適化。"
      }
    ]
  },
  "chn_perelman_w_entropy": {
    "essence": "Coupling scalar curvature with Fisher-information and Boltzmann-Shannon density integrals yields a scale-invariant monotone functional that rules out collapsing breathers in Ricci flow and mirrors gravitating RG flows.",
    "essence_ja": "スカラー曲率とフィッシャー情報量・エントロピー積分を結合したペレルマンのW汎関数は、リッチフローに沿う単調性によって局所非崩壊定理を導き幾何解析と量子重力くりこみ群を結ぶ。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Perelman's κ-non-collapsing theorem and classification of 3D shrinking gradient Ricci solitons—the decisive analytical engine proving Thurston's Geometrization and the Poincaré Conjecture.",
        "detail_ja": "リッチフロー特異点近傍の局所潰れを禁止する κ-非崩壊定理と縮小リッチソリトン分類を導き、ポアンカレ予想とサーストン幾何化を解決した解析エンジン。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Gradient formulation of two-loop string-theory worldsheet beta-function renormalization group flow where Ricci flow emerges as the steepest-ascent flow of Perelman's dilaton entropy.",
        "detail_ja": "弦理論の世界面くりこみ群β関数フロー（ディラトン重力有効作用）の勾配流定式化としてのペレルマン・エントロピー汎関数。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Bakry-Émery weighted Riemannian manifolds and Otto-Wasserstein optimal transport linking Ricci curvature lower bounds directly to logarithmic Sobolev and entropy convexity.",
        "detail_ja": "重み付きリーマン多様体上の熱拡散およびワッサースタイン最適輸送空間におけるエントロピー測地凸性とリッチ曲率下界の統合。"
      }
    ]
  },
  "chn_copula": {
    "essence": "Decoupling univariate marginal shapes from multivariate rank-dependence on [0, 1]^d enables realistic modeling of asymmetric tail crashes in finance, hydrology, and multi-sensor fusion.",
    "essence_ja": "各変数の周辺分布と [0, 1]^d 上の依存構造を分離するコピュラは、金融危機の同時急落や複合気象災害など正規分布では捉えられない非対称な裾の連動を精密にモデル化する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Student-t, Clayton, and Vine copulas capturing asymmetric lower-tail crash contagion across credit portfolios, CDO tranches, and multi-asset risk management.",
        "detail_ja": "市場暴落時に資産間の相関が急上昇する下裾依存性を捉える t-コピュラ・クレイトンコピュラ・ヴァインコピュラ信用リスク管理。"
      },
      {
        "domain": "earth_astro",
        "detail": "Compound climate-hazard hydrology coupling storm surge height, extreme rainfall duration, and river discharge via Gumbel extreme-value copulas.",
        "detail_ja": "高潮・豪雨継続時間・河川流量が同時に極端値をとる複合水害リスクを評価するガンベル極値コピュラ水文解析。"
      },
      {
        "domain": "eng_signal",
        "detail": "Copula-based multi-modal radar/infrared sensor fusion and synthetic tabular data generation preserving exact non-Gaussian marginal distributions.",
        "detail_ja": "非ガウス周辺分布を正確に保ったまま複数センサーの相関統合やプライバシー保護合成テーブルデータを生成するコピュラモデル。"
      }
    ]
  },
  "chn_exp_family": {
    "essence": "Linearity in natural parameters η and sufficient statistics T(x) endows exponential families with convex log-partition potentials A(η), powering Generalized Linear Models, conjugate Bayes, and Boltzmann thermodynamics.",
    "essence_ja": "自然パラメータと十分統計量の内積構造および凸対数分配関数 A(η) を持つ指数型分布族は、一般化線形モデル（GLM）・共役ベイズ推論・統計力学カノニカル分布の共通基盤を成す。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Generalized Linear Models (logistic, Poisson, negative-binomial, gamma regression) unifying epidemiology, clinical trial odds ratios, and RNA-seq differential expression (DESeq2).",
        "detail_ja": "ロジスティック回帰・ポアソン回帰・ガンマ回帰を単一の枠組みに統合し、疫学調査や遺伝子発現解析を支える一般化線形モデル（GLM）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Softmax categorical layers, Variational Inference natural-gradient updates, and Latent Dirichlet Allocation (LDA) exploiting conjugate exponential-family duality.",
        "detail_ja": "深層学習のSoftmax分類層、変分ベイズ推論の自然勾配更新、およびトピックモデル（LDA）を支える指数型分布族の凸双対構造。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Gibbs canonical ensembles p_β(x) = exp(−βE(x) − ln Z(β)) where natural parameter −β is inverse temperature and log-partition A = ln Z yields Helmholtz free energy.",
        "detail_ja": "逆温度 −β を自然パラメータ、エネルギー E(x) を十分統計量、対数分配関数 ln Z を自由エネルギーとする統計力学カノニカル集団そのものの構造。"
      }
    ]
  },
  "chn_pdf": {
    "essence": "Radon-Nikodym probability densities localize continuous chance per unit volume, serving as Born quantum probability clouds, kernel density maps, and continuous likelihoods.",
    "essence_ja": "単位体積あたりの確率集中度を表す確率密度関数は、量子力学の電子雲分布・ノンパラメトリック密度推定・連続計測の尤度評価における基本表現となる。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Born wavefunction probability density ρ(x) = |ψ(x, t)|² governing atomic orbital electron clouds in quantum chemistry and particle detector cross-sections.",
        "detail_ja": "量子化学の原子・分子軌道（電子雲）や散乱断面積を決定するボルンの波動関数確率密度 ρ(x) = |ψ(x, t)|²。"
      },
      {
        "domain": "cs_ai",
        "detail": "Kernel Density Estimation (Parzen-Rosenblatt windows) and score-matching ∇_x ln f(x) driving modern score-based generative diffusion models.",
        "detail_ja": "カーネル密度推定（KDE）および対数確率密度の空間勾配（スコア関数 ∇_x ln f(x)）を学習して画像を生成するスコアベース拡散モデル。"
      },
      {
        "domain": "earth_astro",
        "detail": "Weibull wind-speed probability density functions sizing wind-turbine annual energy output and Gutenberg-Richter seismic magnitude densities.",
        "detail_ja": "風力発電所の年間発電量予測に不可欠な風速のワイブル確率密度関数および地震規模分布モデリング。"
      }
    ]
  },
  "chn_poisson_process": {
    "essence": "Complete spatial and temporal independence of point arrivals makes the Poisson point process the universal baseline for photon shot noise, radioactive decay, cellular base-station geometry, and neural spikes.",
    "essence_ja": "点配置の完全な時間的・空間的独立性をもつポアソン点過程は、光子ショット雑音・放射線計測・無線基地局の空間配置・神経スパイク発火の基準モデルとなる。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Quantum photon arrival shot noise in CMOS astronomical sensors, avalanche photodiodes, and laser-interferometer gravitational-wave detectors.",
        "detail_ja": "天体観測用CMOSセンサー・光通信受光器・重力波レーザー干渉計の感度限界を規定する光子到着のポアソン・ショット雑音。"
      },
      {
        "domain": "eng_signal",
        "detail": "Stochastic geometry of 5G/6G cellular base stations modeled as planar 2D spatial Poisson Point Processes to derive exact analytical SINR coverage formulas.",
        "detail_ja": "都市の5G／6G携帯基地局配置を2次元平面ポアソン点過程としてモデル化し、信号対干渉雑音比（SINR）カバー率を解析的に導出する確率幾何学。"
      },
      {
        "domain": "bio_med",
        "detail": "Inhomogeneous Poisson point processes λ(t) modeling auditory/visual cortical neuron spike trains and Positron Emission Tomography (PET) gamma-photon coincidence counts.",
        "detail_ja": "大脳皮質ニューロンの刺激応答スパイク発火列モデリング、および陽電子放出断層撮影（PET）におけるガンマ線放出カウント再構成。"
      }
    ]
  },
  "chn_tightness": {
    "essence": "Uniform compact containment prevents probability mass from leaking to infinity or high-frequency blow-up, validating hydrodynamic scaling limits, queueing heavy-traffic approximations, and MCMC ergodicity.",
    "essence_ja": "確率質量が無限遠や無限振動へ散逸しないことを保証する緊密性は、離散粒子系からの流体力学極限・通信網の重負荷近似・MCMC収束証明の数学的要石となる。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Heavy-traffic queueing network limits (Kingman/Harrison reflected Brownian approximations) relying on tightness of scaled backlog trajectories in Skorokhod path space.",
        "detail_ja": "高負荷時の通信ルータやクラウド待ち行列ネットワークの滞留長過程が反射壁ブラウン運動へ収束することを保証する軌道空間の緊密性。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Hydrodynamic scaling limits deriving deterministic Navier-Stokes/Euler/porous-medium PDEs from microscopic interacting stochastic lattice gases via measure tightness.",
        "detail_ja": "相互作用するミクロ確率格子気体モデルの経験測度列の緊密性から、マクロな流体・拡散偏微分方程式を厳密導出する流体力学極限。"
      },
      {
        "domain": "cs_ai",
        "detail": "Foster-Lyapunov drift conditions establishing tightness of continuous-state Markov chains to guarantee existence of stationary distributions in stochastic algorithms.",
        "detail_ja": "連続状態空間上のMCMCや確率的最適化においてフォスター＝リアプノフ条件から軌道分布の緊密性と定常分布の存在を導く収束解析。"
      }
    ]
  },
  "chn_estimator": {
    "essence": "Viewing parameter recovery rules as measurable functions θ̂_n(X) enables systematic trade-offs between bias, variance, minimax risk, and outlier robustness across engineering and data science.",
    "essence_ja": "データから未知母数を復元する規則を可測関数 θ̂_n(X) として捉えることで、バイアス・分散・ミニマックスリスク・外れ値頑健性のトレードオフ設計が可能になる。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "James-Stein shrinkage, Ridge/LASSO regularized estimators, and Huber robust M-estimators suppressing outlier spikes in radar tracking and image reconstruction.",
        "detail_ja": "縮小推定（ジェームズ＝スタイン／リッジ・LASSO正則化）や、レーダー追尾の外れ値ノイズに強いフーバーのロバストM推定量。"
      },
      {
        "domain": "earth_astro",
        "detail": "Kriging Best Linear Unbiased Estimators (BLUE) mapping underground mineral grades, ocean temperatures, and atmospheric CO₂ concentrations from sparse stations.",
        "detail_ja": "限られた観測地点データから地下鉱床品位や海洋水温・大気CO₂濃度を推定する最良線形不偏推定量（クリギング空間補間）。"
      },
      {
        "domain": "bio_med",
        "detail": "Horvitz-Thompson inverse-probability-weighted estimators correcting non-random sampling bias in national epidemiological surveys and observational drug studies.",
        "detail_ja": "疫学調査や観察医療データにおける標本抽出バイアスを逆確率重み付けで補正するホルヴィッツ＝トンプソン不偏推定量。"
      }
    ]
  },
  "chn_likelihood": {
    "essence": "Treating observed data as fixed and scanning probability density across parameter space Θ provides a universal currency uniting frequentist inference, Bayesian posteriors, AIC/BIC model selection, and phylogenetic trees.",
    "essence_ja": "観測データを固定してパラメータ空間 Θ 上の尤もらしさを走査する尤度関数は、頻度論的推定・ベイズ更新・AICモデル選択・進化系統樹推定を貫く共通通貨である。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Felsenstein's pruning algorithm computing exact phylogenetic tree likelihoods across millions of genomic base pairs in viral epidemiology (Nextstrain/RAxML/IQ-TREE).",
        "detail_ja": "ウイルスのゲノム変異追跡や生物進化系統樹（RAxML／IQ-TREE）を数百万塩基対から復元するフェルゼンシュタインの動的計画尤度計算。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Profile likelihood curves combining multi-channel ATLAS and CMS detector counts at CERN to measure the Higgs boson mass and coupling strengths.",
        "detail_ja": "CERNのATLAS・CMS複数崩壊チャネルの観測データを統合しヒッグス粒子質量と結合定数を精密決定するプロファイル尤度関数。"
      },
      {
        "domain": "cs_ai",
        "detail": "Akaike Information Criterion (AIC = −2 ln L_max + 2k) and Bayesian Information Criterion (BIC) penalizing log-likelihood to prevent model overfitting.",
        "detail_ja": "最大対数尤度にパラメータ数の罰則項を加えて過学習を防ぎ最適モデルを選択する赤池情報量規準（AIC）およびBIC。"
      }
    ]
  },
  "chn_causal_scm": {
    "essence": "Directed acyclic structural equations encode autonomous physical and socioeconomic mechanisms, distinguishing genuine causal drivers and counterfactual 'what-if' scenarios from spurious confounding.",
    "essence_ja": "有向非巡回グラフと自律的構造方程式からなる構造的因果モデルは、見せかけの交絡相関を切り分け、介入効果と「もし別の選択をしていたら」という反実仮想推論を可能にする。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Mendelian Randomization using inherited genetic variants as exogenous DAG instruments to prove whether biomarkers (like LDL vs. HDL cholesterol) causally trigger heart disease.",
        "detail_ja": "遺伝的変異を外生的な親ノード（操作変数）として利用し、LDL／HDLコレステロール等のバイオマーカーが心疾患の真の原因か交絡かを判定するメンデルランダム化解析。"
      },
      {
        "domain": "econ_fin",
        "detail": "Policy evaluation of minimum-wage laws, central-bank rate hikes, and educational interventions via structural causal DAG backdoor/frontdoor adjustment sets.",
        "detail_ja": "バックドア基準・フロントドア基準で交絡変数を特定し、最低賃金改定や教育政策・広告施策の純粋な因果効果を推定する政策評価。"
      },
      {
        "domain": "cs_ai",
        "detail": "Counterfactual fairness auditing in algorithmic lending/hiring and causal reinforcement learning transferring invariant world mechanisms across distribution shifts.",
        "detail_ja": "AI融資・採用判定における反実仮想的公平性監査、および環境変化に頑健な不変メカニズムを学習する因果表現学習。"
      }
    ]
  },
  "chn_covariance_matrix": {
    "essence": "Positive-semidefinite pairwise covariance matrices encode directional coupling across high-dimensional variables, driving Principal Component Analysis, Kalman error ellipsoids, and beamforming arrays.",
    "essence_ja": "変数間の連動方向をすべて保持する半正定値共分散行列は、主成分分析（PCA）・カルマンフィルタの誤差楕円体・アレイアンテナのビーム形成を駆動する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Principal Component Analysis (PCA) eigendecomposition of sample covariance matrices compressing high-dimensional genomics, facial geometry, and neural activations.",
        "detail_ja": "標本共分散行列の固有値分解により高次元ゲノム・画像・特徴空間から分散最大の主軸を抽出する主成分分析（PCA）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Capon MVDR adaptive radar/sonar/5G phased-array beamforming inverting spatial interference covariance matrices Σ⁻¹ to null jammers while boosting target signals.",
        "detail_ja": "空間干渉ノイズの共分散行列の逆行列 Σ⁻¹ を用いて妨害波方向にヌル（死角）を向け目標信号だけを強調する適応アレイ・ビームフォーミング。"
      },
      {
        "domain": "earth_astro",
        "detail": "Ensemble Kalman Filter (EnKF) flow-dependent background error covariance matrices assimilating satellite radiances into global numerical weather prediction models.",
        "detail_ja": "気象衛星観測データを全球数値予報モデルへ融合するアンサンブル・カルマンフィルタ（EnKF）の空間誤差共分散行列。"
      }
    ]
  },
  "chn_infinitely_divisible": {
    "essence": "Lévy-Khintchine decomposability into drift, Gaussian diffusion, and jump measure characterizes every continuous-time additive noise law in queuing, actuarial risk, and quantum decoherence.",
    "essence_ja": "ドリフト・ガウス成分・レヴィ飛躍測度の三つ組で完全に分類される無限分解可能分布は、任意の細分時間スケールで整合的な連続時間加法ノイズの普遍クラスを与える。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Compound Poisson insurance aggregate claim distributions and Normal Inverse Gaussian (NIG) return laws pricing multi-horizon credit and equity options consistently across time steps.",
        "detail_ja": "複合ポアソン保険支払総額モデルや正規逆ガウス（NIG）分布など、任意の時間刻み幅で整合的に分割・合成できる金融リスク分布。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Gorini-Kossakowski-Sudarshan-Lindblad (GKSL) Markovian open quantum system semigroups—the noncommutative quantum analogue of infinitely divisible probability laws.",
        "detail_ja": "開放量子系のマルコフ的時間発展（GKSL／リンドブラッド方程式）を規定する、無限分解可能分布の非可換量子拡張。"
      },
      {
        "domain": "math_bridge",
        "detail": "de Finetti-Lévy-Khintchine canonical representation unifying Gaussian, Poisson, Gamma, Negative Binomial, and α-stable distributions under one harmonic-analysis formula.",
        "detail_ja": "正規分布・ポアソン分布・ガンマ分布・負の二項分布・安定分布を単一の調和解析表現のもとに完全統合するレヴィ＝ヒンチン標準形。"
      }
    ]
  },
  "chn_stationary_dist": {
    "essence": "Invariant fixed-point measures πP = π enable Google's web authority ranking, Metropolis-Hastings sampling of unnormalized posteriors, and non-equilibrium steady states in biochemistry.",
    "essence_ja": "遷移作用素の不動点 πP = π として定まる定常分布は、ウェブページの重要度算出・正規化定数未知の事後分布サンプリング（MCMC）・生化学定常反応速度を決定する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Google PageRank computing the stationary distribution π of a damped random surfer across billions of hyperlinked web pages via power iteration.",
        "detail_ja": "数十億のウェブページ間のリンク遷移におけるランダムサーファーの定常分布 π をべき乗法で計算するGoogle PageRankアルゴリズム。"
      },
      {
        "domain": "cs_ai",
        "detail": "Markov Chain Monte Carlo (Metropolis-Hastings, Gibbs, Hamiltonian Monte Carlo) engineering ergodic chains whose unique stationary distribution π equals an intractable target posterior.",
        "detail_ja": "計算困難な高次元ベイズ事後分布そのものを唯一の定常分布 π に持つよう遷移核を設計するマルコフ連鎖モンテカルロ法（MCMC／HMC）。"
      },
      {
        "domain": "bio_med",
        "detail": "King-Altman steady-state enzyme kinetics and ion-channel open probabilities computed as stationary distributions of conformational Markov graphs.",
        "detail_ja": "酵素反応サイクルや生体膜イオンチャネルの構造状態グラフにおける定常分布としての反応速度および開口確率計算。"
      }
    ]
  },
  "chn_equiv_martingale_meas": {
    "essence": "Changing probability measure via positive Radon-Nikodym densities to make discounted prices martingales is equivalent to absence of arbitrage, anchoring the entire global derivatives market.",
    "essence_ja": "正の密度変換によって割引資産価格をマルチンゲール化する同値マルチンゲール測度の存在は「無裁定（ただ飯の不存在）」と同値であり、世界のデリバティブ価格理論の礎石を成す。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Fundamental Theorem of Asset Pricing (Harrison-Kreps-Pliska / Delbaen-Schachermayer): pricing every option, swap, and swaption globally as V_0 = 𝔼_ℚ[e^{−∫r_s ds} Payoff].",
        "detail_ja": "資産価格付けの基本定理にもとづき、あらゆるオプション・金利スワップの公正価格をリスク中立同値マルチンゲール測度 ℚ 下の割引期待値として算出する実務標準。"
      },
      {
        "domain": "econ_fin",
        "detail": "Numéraire change techniques (forward measure, swap market LIBOR/SOFR models) simplifying multi-currency and interest-rate derivative valuation.",
        "detail_ja": "基準財（ニュメレール）変換と同値マルチンゲール測度の切り替えによる金利デリバティブおよび通貨オプションの高速評価。"
      },
      {
        "domain": "cs_algo",
        "detail": "Importance-sampling exponential tilting measures in rare-event Monte Carlo simulation minimizing estimator variance for ultra-low failure probabilities.",
        "detail_ja": "極小確率の故障・破綻事象を効率的にシミュレーションする重点サンプリング（指数変換測度）における分散最小化設計。"
      }
    ]
  },
  "chn_chi_squared": {
    "essence": "As the exact distribution of squared Euclidean length of multi-dimensional Gaussian vectors, χ²_k governs goodness-of-fit contingency tables, radar energy detectors, and likelihood-ratio tests.",
    "essence_ja": "k 次元標準正規ベクトルのユークリッドノルム二乗が従うカイ二乗分布は、適合度・独立性検定、レーダーのエネルギー検波、対数尤度比の普遍的な基準分布を与える。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Pearson χ² contingency-table tests of genetic association in case-control GWAS cohorts and clinical trial treatment-vs-placebo categorical outcomes.",
        "detail_ja": "症例対照ゲノムワイド関連解析（GWAS）や臨床試験の分割表において疾患と遺伝型・治療の関連を判定するピアソンのカイ二乗検定。"
      },
      {
        "domain": "eng_signal",
        "detail": "Non-coherent radar/sonar square-law energy detection and GPS Receiver Autonomous Integrity Monitoring (RAIM) satellite fault detection via χ² residual thresholds.",
        "detail_ja": "航空機GPS受信機の衛星異常自律検知（RAIM）およびレーダー二乗検波器における残差二乗和のカイ二乗閾値判定。"
      },
      {
        "domain": "earth_astro",
        "detail": "Minimum-χ² spectral fitting of X-ray astronomy telescopes (Chandra/XRISM) and particle physics histogram bin residuals.",
        "detail_ja": "X線天文衛星（XRISM／チャンドラ）や素粒子実験のスペクトルモデル当てはめ精度を評価するカイ二乗適合度解析。"
      }
    ]
  },
  "chn_gaussian_process": {
    "essence": "Kernel-defined distributions over infinite-dimensional function spaces yield closed-form Bayesian posterior curves with calibrated uncertainty bands for costly black-box experiments and geostatistics.",
    "essence_ja": "カーネル関数によって関数空間上に直接確率分布を定めるガウス過程は、不確実性の幅を伴う閉形式のベイズ事後予測を与え、高コストな実験最適化や空間統計を牽引する。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Bayesian Optimization with Gaussian Process surrogates accelerating automated wet-lab battery electrolyte discovery, alloy synthesis, and protein engineering in minimal experiments.",
        "detail_ja": "ガウス過程サロゲートによるベイズ最適化を用い、最小限の実験回数で次世代電池電解液・新合金・高機能タンパク質を探索する自律実験システム。"
      },
      {
        "domain": "cs_ai",
        "detail": "Neural Tangent Kernel (NTK) and infinite-width neural network limits converging exactly to Gaussian Processes, enabling theoretical generalization analysis of deep learning.",
        "detail_ja": "無限幅ニューラルネットワークの極限（Neural Tangent Kernel）がガウス過程に一致することを利用した深層学習の理論解析とハイパーパラメータ探索。"
      },
      {
        "domain": "earth_astro",
        "detail": "Gaussian Process celestial light-curve detrending separating subtle exoplanet transit dips from stellar magnetic spot variability (Kepler/TESS missions).",
        "detail_ja": "ケプラー／TESS宇宙望遠鏡の光度曲線において恒星黒点ノイズをガウス過程で分離し、微小な系外惑星トランジット信号を検出する解析。"
      }
    ]
  },
  "chn_u_statistic": {
    "essence": "Symmetrically averaging interaction kernels across all m-tuples produces minimum-variance unbiased nonparametric estimators for rank correlation, inequality indices, and two-sample kernel tests.",
    "essence_ja": "すべての m 個組にわたって対称カーネルを平均化するU統計量は、順位相関・所得不平等度・高次元分布一致検定に対する不偏かつ漸近正規なノンパラメトリック推定を与える。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Maximum Mean Discrepancy (MMD) two-sample U-statistics evaluating generative model fidelity, domain adaptation shift, and ROC-AUC ranking performance (Mann-Whitney U).",
        "detail_ja": "生成AI分布と実データ分布の乖離を測る最大平均不一致度（MMD）二標本検定、および分類器のROC-AUC評価（マン＝ホイットニーU統計量）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Gini wealth-inequality index expressed as the pairwise U-statistic average |X_i − X_j| / (2μ) and Kendall's τ nonparametric rank dependence.",
        "detail_ja": "全ペアの差の絶対値平均から構成される所得・資産不平等のジニ係数推定量、およびケンドールの順位相関係数 τ。"
      },
      {
        "domain": "bio_med",
        "detail": "Wilcoxon signed-rank and Mann-Whitney U nonparametric clinical endpoints robust against skewed biomarker distributions in small patient cohorts.",
        "detail_ja": "外れ値や歪んだ分布をもつ少数患者コホートの臨床試験において頑健な効果判定を与えるウィルコクソン／マン＝ホイットニーU統計量。"
      }
    ]
  },
  "chn_hypothesis_test": {
    "essence": "Bounding false-discovery probability α while maximizing detection power formalizes the scientific method—arbitrating clinical drug approvals, particle physics 5σ discoveries, and online A/B experiments.",
    "essence_ja": "偽陽性リスク（第1種過誤 α）を厳格に抑えつつ検出力を最大化する統計的検定は、新薬承認・素粒子発見の5σ基準・大規模A/Bテストの意思決定を支える科学の審判機構である。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "FDA/PMDA Phase III clinical trial efficacy testing and Benjamini-Hochberg False Discovery Rate (FDR) control across 20,000 simultaneous gene-expression tests.",
        "detail_ja": "医薬品承認の第III相臨床試験における有効性検証、および数万遺伝子の同時検定で偽発見率を制御するベンジャミニ＝ホッホベルグ法（FDR）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Five-sigma (p < 2.87 × 10⁻⁷) likelihood-ratio statistical test criterion certifying the 2012 Higgs boson discovery at CERN and LIGO gravitational-wave detections.",
        "detail_ja": "背景ノイズの偶然揺らぎ確率を 3×10⁻⁷ 以下（5σ基準）に抑えて2012年ヒッグス粒子発見等を認定した素粒子・宇宙物理の検定基準。"
      },
      {
        "domain": "cs_algo",
        "detail": "Always-valid sequential e-value / martingale A/B testing platforms running billions of user-experience experiments across web and cloud services.",
        "detail_ja": "ウェブ・クラウドサービスにおいて何億ユーザーものA/Bテストを逐次監視しても偽陽性率が破綻しない逐次マルチンゲール検定基盤。"
      }
    ]
  },
  "chn_stable_dist": {
    "essence": "Generalized Central Limit attractors with power-law tails P(|X| > x) ~ x^{−α} govern scale-free phenomena where single extreme events dominate sums—from financial crashes to astrophysical broadening.",
    "essence_ja": "分散無限大の世界で中心極限アトラクタとなるべき乗裾 P(|X| > x) ~ x^{−α} の安定分布は、少数の極端事象が全体を支配する金融暴落・天体スペクトル広がり・異常拡散を記述する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Holtsmark α = 3/2 stable distribution of random gravitational/electric fields from point stars or plasma ions, and Cauchy-Lorentz (α = 1) atomic resonance line shapes.",
        "detail_ja": "プラズマイオンや恒星集団が作るランダム電場・重力場のホルツマルク安定分布（α = 3/2）、および原子共鳴線のコーシー＝ローレンツ分布（α = 1）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Mandelbrot's Paretian α-stable heavy-tailed cotton and equity return models warning against catastrophic underestimation of Black-Swan tail risk under Gaussian assumptions.",
        "detail_ja": "正規分布仮定では事実上ゼロと誤認される市場大暴落（ブラックスワン）の裾リスクを捉えるマンデルブロのパレート安定分布モデル。"
      },
      {
        "domain": "eng_signal",
        "detail": "Impulsive non-Gaussian underwater acoustic noise and power-line electromagnetic interference modeled via symmetric α-stable (SαS) signal processing.",
        "detail_ja": "水中音響ソナーの突発性雑音や電力線電磁パルス干渉をモデル化しロバスト復調を行う対称 α-安定（SαS）信号処理。"
      }
    ]
  },
  "chn_sde": {
    "essence": "Coupling deterministic ODE vector fields with continuous Brownian volatility dW_t provides the dynamical language for Langevin molecular simulations, score-based diffusion AI, and stochastic control.",
    "essence_ja": "決定論的ベクトル場とブラウン雑音項 dW_t を結合した確率微分方程式（SDE）は、ランジュバン分子動力学・生成AI拡散モデル・金融および航空宇宙の確率制御を動かす共通言語である。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Forward noise-injection SDEs and reverse-time Anderson score SDEs dx = [f(x,t) − g(t)² ∇_x ln p_t(x)] dt + g(t) dW̄_t powering Stable Diffusion, DALL·E, and Sora generative models.",
        "detail_ja": "データをガウス雑音へ溶かす順方向SDEとスコア関数でノイズから高精細画像・動画を復元する逆時間SDEに基づく現代の拡散生成AIモデル。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Langevin and Ornstein-Uhlenbeck SDEs m dv = −γ v dt + √(2γ k_B T) dW_t coupling viscous drag to thermal kicks in molecular dynamics thermostats and optical tweezers.",
        "detail_ja": "粘性減衰と熱揺らぎを結合するランジュバン／オルンシュタイン＝ウーレンベックSDEによる分子動力学サーモスタットおよび光ピンセット微粒子計測。"
      },
      {
        "domain": "econ_fin",
        "detail": "Geometric Brownian Motion, Cox-Ingersoll-Ross (CIR) interest-rate SDEs, and Heston stochastic-volatility SDEs calibrating global fixed-income and equity derivatives.",
        "detail_ja": "幾何ブラウン運動・CIR金利モデル・ヘストン確率ボラティリティSDEによる世界の株式・金利デリバティブ市場価格キャリブレーション。"
      }
    ]
  }
};
