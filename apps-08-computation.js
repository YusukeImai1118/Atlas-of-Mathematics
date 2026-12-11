window.MATH_ATLAS_APPS_08 = {
  "computation": {
    "essence": "Discrete mathematics and the theory of computation formalize finite structures, symbolic logic, network connectivity, and algorithmic efficiency, providing the universal engine for digital hardware, software, cryptography, and large-scale optimization.",
    "essence_ja": "離散数学と計算理論は、有限構造・記号論理・ネットワーク結合・アルゴリズムの計算効率を定式化し、デジタル回路からAI・暗号通信・大規模最適化に至る現代情報社会の普遍的エンジンを与える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "CPU instruction execution, compiler syntax parsing, database indexing (B-trees and hash tables), and distributed consensus protocols.",
        "detail_ja": "CPUの命令実行パイプライン、コンパイラの構文解析、データベースのB木・ハッシュ索引、分散合意プロトコル（Paxos・Raft）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "TLS/HTTPS public-key encryption, elliptic-curve digital signatures, post-quantum lattice cryptography, and Reed-Solomon/LDPC error-correcting codes in 5G and QR codes.",
        "detail_ja": "TLS/HTTPSの公開鍵暗号、楕円曲線電子署名、耐量子格子暗号、および5G通信・QRコードを支えるリード・ソロモン符号やLDPC誤り訂正符号。"
      },
      {
        "domain": "cs_ai",
        "detail": "Stochastic gradient descent in deep neural networks, combinatorial search (Monte Carlo tree search in AlphaGo), and convex optimization in support vector machines.",
        "detail_ja": "深層ニューラルネットワークの確率的勾配降下法（SGD）、AlphaGoなどのモンテカルロ木探索、サポートベクターマシンの凸二次計画最適化。"
      },
      {
        "domain": "phys_em",
        "detail": "CMOS transistor Boolean logic gates, VLSI chip floorplanning and wire routing, and Kirchhoff current/voltage laws on discrete electrical circuit graphs.",
        "detail_ja": "CMOSトランジスタによるブール論理ゲート設計、VLSI半導体チップの配線レイアウト最適化、離散電気回路グラフ上のキルヒホッフ電流・電圧則。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Quantum gate circuits, Hamiltonian complexity of spin lattices, quantum error correction (surface codes), and tensor-network contractions.",
        "detail_ja": "量子ゲート回路の合成、スピン格子のハミルトニアン計算量理論、表面符号による量子誤り訂正、テンソルネットワーク縮約アルゴリズム。"
      },
      {
        "domain": "econ_fin",
        "detail": "Global supply-chain linear programming, high-frequency order-book matching, auction mechanism design, and kidney/residency matching markets.",
        "detail_ja": "グローバル物流網の線形計画法、金融市場の板寄せマッチング、周波数オークションのメカニズムデザイン、研修医配属・腎臓移植マッチング。"
      },
      {
        "domain": "bio_med",
        "detail": "De Bruijn graph genome assembly in next-generation DNA sequencing, phylogenetic tree reconstruction, and metabolic flux balance analysis.",
        "detail_ja": "次世代DNAシーケンシングにおけるド・ブロイ・グラフを用いたゲノムアセンブリ、系統樹推定アルゴリズム、代謝ネットワークのフラックスバランス解析。"
      }
    ]
  },
  "cmp_euler_path": {
    "essence": "By abstracting physical layouts into vertices and edges, Eulerian and Hamiltonian graph traversal reduces spatial routing problems to local vertex-degree parity and global cycle connectivity.",
    "essence_ja": "空間配置を頂点と辺のトポロジーへと抽象化することで、一筆書き（オイラー路）や巡回問題は「各頂点の次数の偶奇」という局所条件と大域的連結性へと鮮やかに還元される。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Shotgun DNA genome assembly via Eulerian paths in De Bruijn k-mer graphs (SPAdes, Velvet assemblers), turning millions of short reads into contiguous chromosomes.",
        "detail_ja": "次世代DNAシーケンサの短い断片（k-mer）をド・ブロイ・グラフの辺に対応させ、オイラー路探索で全ゲノム配列を高速再構成する手法（SPAdes・Velvet等）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Chinese Postman Problem for snowplow, garbage-truck, mail-delivery, and utility-meter inspection routes minimizing deadhead travel across every street.",
        "detail_ja": "中国人郵便配達問題（オイラー閉路化のための最小重みマッチング付加）による、除雪車・ゴミ収集車・郵便配達・道路点検車両の最適巡回ルート設計。"
      },
      {
        "domain": "phys_em",
        "detail": "CMOS standard-cell layout in VLSI design using Euler paths across dual PMOS and NMOS transistor diffusion graphs to eliminate area-wasting diffusion breaks.",
        "detail_ja": "CMOS半導体スタンダードセル設計において、PMOS・NMOS回路グラフ上の共通オイラー路を見つけることで拡散層の分断をなくし面積を最小化する手法。"
      },
      {
        "domain": "eng_signal",
        "detail": "CNC laser-cutting toolpaths, 3D-printer continuous extrusion trajectories, and PCB drill/plotter path optimization minimizing non-cutting air movements.",
        "detail_ja": "CNCレーザー加工機の工具経路、3Dプリンタの連続ノズル押出軌道、プリント基板プロッタの空走距離最小化スケジューリング。"
      },
      {
        "domain": "cs_algo",
        "detail": "Hierholzer's linear-time Euler tour algorithm, De Bruijn sequences for rotary encoder position sensing, and Tarjan's depth-first maze/graph exploration.",
        "detail_ja": "Hierholzerの線形時間オイラー路アルゴリズム、ロータリーエンコーダの位置検出用ド・ブロイ系列生成、深さ優先探索（DFS）による迷路・グラフ走査。"
      },
      {
        "domain": "art_music",
        "detail": "Königsberg bridge puzzles, traditional Chokwe sona sand drawings, labyrinth architecture, and procedural dungeon generation in video games.",
        "detail_ja": "ケーニヒスベルクの橋パズル、アフリカのソナ砂絵などの伝統一筆書き文様、迷宮建築、ビデオゲームにおける手続き型ダンジョン生成。"
      }
    ]
  },
  "cmp_algorithms": {
    "essence": "Algorithms decompose complex problems into finite, deterministic or randomized sequences of elementary steps whose correctness and asymptotic resource scaling (Big-O time and space) can be rigorously proven.",
    "essence_ja": "複雑な問題を有限個の明確な基本操作の連鎖へと分解し、停止性・正当性および入力サイズに対する漸近的計算コスト（時間・空間計算量）を数学的に保証する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Quicksort and Mergesort in standard libraries, binary search, dynamic programming (diff tools, string edit distance), and garbage-collection graph marking.",
        "detail_ja": "標準ライブラリのクイックソート・マージソート、二分探索、動的計画法（Gitのdiff差分抽出や編集距離計算）、ガベージコレクションの到達可能性走査。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Extended Euclidean algorithm for modular multiplicative inverses in RSA and ECDSA key generation, and Montgomery modular multiplication.",
        "detail_ja": "拡張ユークリッド互除法による法逆元の高速計算（RSA鍵生成やECDSA楕円曲線署名の中核）、およびモンゴメリ乗算アルゴリズム。"
      },
      {
        "domain": "eng_signal",
        "detail": "Cooley-Tukey Fast Fourier Transform (FFT) reducing O(N^2) spectral analysis to O(N log N) in audio codecs, radar, Wi-Fi OFDM, and real-time filtering.",
        "detail_ja": "クーリー＝テューキーの高速フーリエ変換（FFT）によるO(N^2)からO(N log N)への大幅な高速化（音声圧縮・レーダー・Wi-Fi OFDM変調・リアルタイムフィルタ）。"
      },
      {
        "domain": "earth_astro",
        "detail": "Barnes-Hut octree and Fast Multipole Method (FMM) algorithms reducing N-body gravitational galaxy and planetary simulations from O(N^2) to O(N log N) or O(N).",
        "detail_ja": "バーンズ＝ハット八分木法および高速多重極法（FMM）による、銀河衝突・惑星系N体重力シミュレーションのO(N^2)からO(N log N)・O(N)への高速化。"
      },
      {
        "domain": "bio_med",
        "detail": "Needleman-Wunsch and Smith-Waterman dynamic programming plus BLAST seed-and-extend heuristics for aligning DNA and protein sequences across massive databases.",
        "detail_ja": "Needleman-Wunsch法・Smith-Waterman法（動的計画法）およびBLASTアルゴリズムによる、大規模ゲノム・タンパク質配列データベースの高速相同性検索。"
      },
      {
        "domain": "cs_ai",
        "detail": "Backpropagation (reverse-mode automatic differentiation) computing exact gradients in time proportional to a single forward pass, and approximate nearest-neighbor search (HNSW) in vector databases.",
        "detail_ja": "誤差逆伝播法（リバースモード自動微分）によるニューラルネット全勾配の線形時間計算、およびベクトルDBにおける近似最近傍探索（HNSW）。"
      },
      {
        "domain": "art_music",
        "detail": "Bresenham's integer line/circle rasterization, ray-tracing BVH spatial acceleration structures, and Euclidean rhythms generating world-music percussion patterns via Euclid's GCD.",
        "detail_ja": "ブレゼンハムの線分描画アルゴリズム、レイトレーシングのBVH空間分割高速化、ユークリッド互除法が世界の伝統音楽リズムを生成するユークリッド・リズム。"
      }
    ]
  },
  "cmp_combinatorics": {
    "essence": "Enumerative combinatorics systematically counts discrete configurations via bijections, binomial identities, and lattice-path symmetries without brute-force listing.",
    "essence_ja": "全単射・二項係数恒等式・格子経路の対称性を用いることで、爆発的に増大する離散的な配置や状態の総数を全列挙することなく厳密に数え上げる。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Boltzmann microstate counting (S = k_B ln W), dimer/domino tilings of 2D crystal lattices (Kasteleyn's Pfaffian solution), and Bose-Einstein vs. Fermi-Dirac occupancy statistics.",
        "detail_ja": "ボルツマンの微視的状態数カウント（S = k_B ln W）、2次元結晶格子上のダイマー（ドミノ敷き詰め）模型の分配関数、ボース粒子・フェルミ粒子の占有状態数計算。"
      },
      {
        "domain": "chem_mat",
        "detail": "Counting stereoisomers and substituted aromatic rings, Pauling's residual entropy of ice lattices, and polymer chain conformation enumeration on lattices.",
        "detail_ja": "有機化合物の構造異性体・立体異性体の数え上げ、氷結晶におけるポーリングの残余エントロピー計算、格子上の高分子鎖コンフォメーション数評価。"
      },
      {
        "domain": "bio_med",
        "detail": "Punnett-square Mendelian allele combinations, Catalan-number counting of RNA secondary-structure base-pairing folds without pseudoknots, and codon degeneracy.",
        "detail_ja": "メンデル遺伝の対立遺伝子組合せ、擬結び目を持たないRNA二次構造の塩基対折り畳み総数のカタラン数による計数、遺伝暗号コドンの縮重解析。"
      },
      {
        "domain": "cs_algo",
        "detail": "Catalan numbers enumerating binary search trees, balanced parentheses, and polygon triangulations; binomial heaps and combinatorial hashing.",
        "detail_ja": "二分探索木の形状数・正しい括弧列・多角形三角形分割を支配するカタラン数、二項ヒープデータ構造、組合せハッシュ法。"
      },
      {
        "domain": "econ_fin",
        "detail": "Cox-Ross-Rubinstein binomial option-pricing trees weighted by Pascal's triangle paths, lottery/poker probability odds, and Shapley-value coalition counting.",
        "detail_ja": "パスカルの三角形の経路重みを用いるCox-Ross-Rubinstein二項モデルによるオプション価格評価、ポーカー等の確率計算、シャプレー値の提携構造数え上げ。"
      },
      {
        "domain": "math_bridge",
        "detail": "Binomial theorem expansions, symmetric polynomials, Young tableaux in representation theory of the symmetric group, and intersection numbers in enumerative geometry.",
        "detail_ja": "二項定理と対称多項式、対称群の表現論を記述するヤング図形・標準タブロー、数え上げ幾何学におけるシューベルト計算。"
      }
    ]
  },
  "cmp_boolean": {
    "essence": "Boolean algebra equips binary truth values {0, 1} with algebraic operations (AND, OR, NOT, XOR) isomorphic to set operations and switching circuits, enabling all computation and logical deduction to be implemented in physical switches.",
    "essence_ja": "真理値 {0, 1} 上の論理演算（AND・OR・NOT・XOR）を代数系として定式化することで、論理推論と算術演算のすべてを物理的なスイッチング回路へ直接実装可能にする（シャノンのスイッチング理論）。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "CMOS logic gates (NAND/NOR universality), arithmetic logic units (carry-lookahead adders, multipliers), flip-flop SRAM registers, and Karnaugh-map/Espresso circuit minimization.",
        "detail_ja": "CMOSトランジスタによるNAND/NOR万能論理ゲート、CPUの算術論理演算装置（桁上げ先見加算器）、フリップフロップ記憶回路、カルノー図・Espressoによる論理圧縮。"
      },
      {
        "domain": "cs_algo",
        "detail": "CDCL Boolean Satisfiability (SAT) solvers, Binary Decision Diagrams (BDDs) for hardware verification, bitwise SIMD bitboard algorithms, and SQL/search-engine Boolean query evaluation.",
        "detail_ja": "現代のCDCL型SATソルバー、二分決定図（BDD）による大規模回路検証、ビットボードを用いた高速並列ビット演算、データベースや検索エンジンのブール検索。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Algebraic Normal Form (ANF) of block-cipher S-boxes (AES), linear feedback shift registers (LFSRs) in stream ciphers, and Yao's garbled Boolean circuits for secure multi-party computation.",
        "detail_ja": "AES暗号などのS-box非線形ブール関数設計、ストリーム暗号の線形帰還シフトレジスタ（LFSR）、秘密計算を実現するYaoのガーブル回路（暗号化ブール回路）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Programmable Logic Controllers (PLCs) and ladder logic in industrial automation, FPGA lookup-table (LUT) synthesis, and safety interlock fault-tree analysis in aviation and nuclear plants.",
        "detail_ja": "工場自動化のPLCシーケンス制御（ラダー論理）、FPGAのルックアップテーブル論理合成、航空機や原子力プラントの安全インターロック・フォルトツリー解析。"
      },
      {
        "domain": "bio_med",
        "detail": "Kauffman Boolean gene-regulatory networks modeling cell differentiation switches, and synthetic-biology genetic logic gates engineered in living bacteria via CRISPR/repressors.",
        "detail_ja": "カウフマンのブール遺伝子制御ネットワークによる細胞分化スイッチのモデル化、および合成生物学における大腸菌内の遺伝子論理ゲート（バイオコンピュータ）構築。"
      },
      {
        "domain": "cs_ai",
        "detail": "Propositional logic knowledge bases, XOR non-linearity motivating multi-layer perceptrons over single-layer perceptrons, and quantized binary neural networks (BNNs) on edge chips.",
        "detail_ja": "知識ベース推論、単層パーセプトロンの限界を示し多層化を促したXOR問題、エッジAIチップ向けの1ビット二値化ニューラルネットワーク（BNN）。"
      }
    ]
  },
  "cmp_planar": {
    "essence": "Planarity (Euler's polyhedral invariant V - E + F = 2) and tree acyclicity prevent edge crossings and feedback loops, guaranteeing linear sparsity, separator divide-and-conquer, and bounded chromatic numbers.",
    "essence_ja": "平面埋め込み可能性（オイラーの多面体公式 V - E + F = 2）と木構造の無閉路性は、辺の交差や循環ループを排除し、辺数の線形スパース性・分割統治法・四色定理を保証する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Single- and multi-layer printed circuit board (PCB) trace routing without short-circuit crossings, and Spanning Tree Protocol (STP) preventing broadcast storms in Ethernet LANs.",
        "detail_ja": "プリント基板（PCB）配線における短絡交差を回避する平面配線・層分割設計、およびイーサネット通信網のループ暴走を防ぐスパニングツリー・プロトコル（STP）。"
      },
      {
        "domain": "earth_astro",
        "detail": "Geographic Information Systems (GIS) planar subdivision maps, Delaunay triangulations and Voronoi dual graphs for terrain elevation modeling, and river-basin dendritic drainage trees.",
        "detail_ja": "地理情報システム（GIS）の行政区画・地図データ構造、地形標高モデルを作るドロネー三角形分割とボロノイ双対グラフ、河川流域の樹状水系ネットワーク解析。"
      },
      {
        "domain": "cs_algo",
        "detail": "HTML DOM trees, file-system directory hierarchies, Abstract Syntax Trees (ASTs), B+ trees in relational databases, and Lipton-Tarjan planar separator divide-and-conquer algorithms.",
        "detail_ja": "WebブラウザのDOMツリー、ファイルシステム階層、コンパイラの抽象構文木（AST）、DBのB+木、Lipton-Tarjanの平面グラフ分離定理による高速分割統治アルゴリズム。"
      },
      {
        "domain": "eng_signal",
        "detail": "3D computer graphics polygon mesh parameterization (UV unwrapping via Tutte planar embedding), quadtrees/octrees in game engines, and minimum spanning trees in sensor networks.",
        "detail_ja": "3DCGポリゴンメッシュのUVテクスチャ展開（Tutteの重心平面埋め込み）、ゲームエンジンの四分木空間分割、無線センサー網の最小全域木ルーティング。"
      },
      {
        "domain": "chem_mat",
        "detail": "Fullerene carbon cages (C60 buckyballs where Euler's formula forces exactly 12 pentagons among hexagons), 2D graphene/foam Voronoi networks, and branched dendrimer polymers.",
        "detail_ja": "フラーレン炭素分子（C60バッキーボール等においてオイラーの公式から五角形が必ず12個になる幾何学的制約）、泡沫や2次元アモルファス材料の平面網目、樹状高分子デンドリマー。"
      },
      {
        "domain": "bio_med",
        "detail": "Phylogenetic evolutionary trees of species and viral variants (SARS-CoV-2 Nextstrain), and vascular/bronchial branching trees obeying Murray's physiological law.",
        "detail_ja": "生物進化やウイルス変異株（Nextstrain等）の系統樹解析、および気管支や血管網のフラクタル状分岐木構造の数理モデル。"
      }
    ]
  },
  "cmp_gen_func": {
    "essence": "Generating functions encode infinite discrete sequences as formal power series or complex analytic functions, translating combinatorial recurrences and convolutions into algebraic equations and singularity asymptotics.",
    "essence_ja": "無限数列を形式べき級数（1本の解析関数）の係数として吊るすことで、複雑な漸化式や離散畳み込みを多項式代数へと変換し、複素平面上の特異点から漸近挙動を一気に引き出す。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "The Z-transform in digital signal processing—literally the Laurent generating function of discrete-time signals—governing IIR/FIR digital filter transfer functions and pole-zero stability.",
        "detail_ja": "デジタル信号処理におけるZ変換（離散時間信号の母関数そのもの）による、IIR/FIRデジタルフィルタの伝達関数設計および単位円内の極配置による安定性解析。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Canonical and grand-canonical partition functions Z(beta, z) acting as generating functions for energy-level degeneracies, Virial cluster expansions, and cumulants of thermodynamic fluctuations.",
        "detail_ja": "統計力学のカノニカル・グランドカノニカル分配関数（エネルギー状態密度や粒子数の母関数として機能）による熱力学量の導出とビリアルクラスター展開。"
      },
      {
        "domain": "cs_algo",
        "detail": "Flajolet-Sedgewick analytic combinatorics deriving exact average-case runtime complexity of Quicksort, tries, hashing, and random trees via singularity analysis.",
        "detail_ja": "フラジョレ＝セジウィックの解析的組合せ論による、クイックソート・トライ木・ハッシュ表・ランダム木の平均計算量の精密な漸近解析。"
      },
      {
        "domain": "econ_fin",
        "detail": "Probability and moment generating functions modeling compound Poisson insurance claims, M/G/1 queueing delay distributions (Pollaczek-Khinchine formula), and branching-process extinction.",
        "detail_ja": "確率母関数・積率母関数を用いた損害保険の複合ポアソン請求額分布、待ち行列理論のポラチェック＝ヒンチン公式、感染症や人口動態の分岐過程絶滅確率。"
      },
      {
        "domain": "math_bridge",
        "detail": "Euler's partition generating function and modular forms (Hardy-Ramanujan-Rademacher asymptotics), Fibonacci closed-form Binet formula, and exponential generating functions for labeled graphs.",
        "detail_ja": "オイラーの分割数母関数からモジュラー形式への橋渡し（ハーディ＝ラマヌジャンの漸近公式）、フィボナッチ数列の一般項導出、ラベル付きグラフの指数型母関数。"
      }
    ]
  },
  "cmp_automata": {
    "essence": "Finite automata and Chomsky's hierarchy of formal grammars characterize exact memory requirements for pattern recognition and structured syntax parsing, bridging regular expressions and programming languages.",
    "essence_ja": "有限オートマトンとチョムスキー形式文法階層は、記号列のパターン認識や階層的構文解析に必要な記憶容量（状態数・スタック）を厳密に特徴づける。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Lexical analyzers (Flex/DFA regular expressions) and context-free grammar parsers (LR/LALR/LL in GCC, Clang, V8 JavaScript, JSON/HTML parsers) at the heart of every compiler.",
        "detail_ja": "あらゆるコンパイラやWebブラウザの中核を担う字句解析（正規表現・決定性有限オートマトンDFA）および文脈自由文法パーサ（GCC・Clang・JSON/HTML構文解析器）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Network protocol state machines (TCP connection lifecycle, TLS handshake verification preventing state-confusion attacks) and deep-packet inspection intrusion detection (Snort/Hyperscan DFAs).",
        "detail_ja": "通信プロトコル状態機械（TCP接続管理やTLSハンドシェイクの状態遷移検証）および高速正規表現DFAを用いたネットワーク侵入検知システム（Hyperscan等）。"
      },
      {
        "domain": "phys_em",
        "detail": "Mealy and Moore synchronous finite-state machines synthesized in Verilog/VHDL for CPU control units, cache-coherence controllers (MESI protocol), and DDR memory controllers.",
        "detail_ja": "Verilog/VHDLで論理合成されるミーリ型・ムーア型同期順序回路（CPU制御ユニット、マルチコアのMESIキャッシュコヒーレンシ制御、メモリコントローラ）。"
      },
      {
        "domain": "bio_med",
        "detail": "Profile Hidden Markov Models (stochastic automata in Pfam/HMMER) for protein family domain recognition, and Stochastic Context-Free Grammars (SCFGs) for RNA secondary-structure prediction.",
        "detail_ja": "確率的オートマトン（プロファイル隠れマルコフモデル：HMMER）によるタンパク質ドメイン検索、および確率的文脈自由文法（SCFG）によるRNA二次構造の折り畳み予測。"
      },
      {
        "domain": "eng_signal",
        "detail": "Embedded statecharts (Harel/Stateflow) governing automotive ECU engine/transmission modes, elevator controllers, flight-control autopilot modes, and game-character AI behavior FSMs.",
        "detail_ja": "自動車ECU・航空機オートパイロット・エレベータ制御の組込み状態遷移設計（Stateflow）、およびゲームAIキャラクターの行動制御有限状態機械（FSM）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Weighted finite-state transducers (WFSTs in Kaldi speech recognition), grammar-constrained LLM token decoding ( guaranteeing 100% valid JSON/SQL output), and natural language syntax trees.",
        "detail_ja": "音声認識の重み付き有限状態トランスデューサ（WFST）、大規模言語モデル（LLM）の出力を100%正当なJSONやコードに制約する文法ガイド付きデコーディング。"
      }
    ]
  },
  "cmp_turing": {
    "essence": "Turing machines and Church's lambda calculus establish two equivalent, rock-solid mathematical definitions of universal computation—imperative state-tape mutation and pure higher-order function application—underpinning all general-purpose computers and programming languages.",
    "essence_ja": "チューリングマシン（状態とテープの命令型書き換え）とラムダ計算（高階関数の適用と抽象化）の等価性（チャーチ＝チューリングのテーゼ）は、「計算可能とは何か」の普遍的基盤を与え、現代のノイマン型計算機と関数型言語の双方を支える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Stored-program CPU architecture (treating code as data like a Universal Turing Machine), virtual machines (JVM, WebAssembly), and functional programming closures in Haskell, Lisp, Rust, JavaScript, and Python.",
        "detail_ja": "プログラム内蔵方式コンピュータ（万能チューリングマシンの物理的実現）、仮想マシン（JVM・WebAssembly）、およびHaskell・Lisp・JavaScript・Python等のラムダ式とクロージャ。"
      },
      {
        "domain": "math_bridge",
        "detail": "The Curry-Howard correspondence unifying typed lambda calculus with constructive intuitionistic logic (types as propositions, programs as mathematical proofs).",
        "detail_ja": "カリー＝ハワード同型対応による「型付きラムダ計算」と「直観主義論理」の完全な統合（型＝命題、プログラム＝証明、簡約＝証明の正規化）。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Bennett's reversible Turing machines and Landauer's principle (k_B T ln 2 minimum heat dissipation per erased bit), linking logical irreversibility directly to thermodynamic entropy.",
        "detail_ja": "ベネットの可逆チューリングマシンとランダウアーの原理（1ビットの情報消去に伴う k_B T ln 2 の最小熱散逸）による、計算理論と熱力学第二法則の結合。"
      },
      {
        "domain": "chem_mat",
        "detail": "DNA tile self-assembly (Winfree's Wang-tile molecular computation) and chemical reaction networks proven Turing-universal at the nanoscale.",
        "detail_ja": "DNAオリガミ・タイル自己組織化（Winfreeの分子計算）および化学反応ネットワークによるナノスケールでの万能チューリング計算の実装。"
      },
      {
        "domain": "art_music",
        "detail": "Conway's Game of Life and Rule 110 cellular automata exhibiting emergent Turing completeness from ultra-simple local update rules.",
        "detail_ja": "コンウェイのライフゲームや1次元セルオートマトン（ルール110）における、極めて単純な局所規則からの万能計算能力（チューリング完全性）の創発。"
      }
    ]
  },
  "cmp_halting": {
    "essence": "Turing's diagonalization proof of the undecidability of the Halting Problem sets an absolute mathematical boundary on automated reasoning: no single infallible algorithm can decide arbitrary runtime behaviors of general programs.",
    "essence_ja": "対角線論法による停止性問題の決定不能性の証明は、「あらゆるプログラムの実行時の振る舞いを誤りなく事前判定できる万能アルゴリズムは原理的に存在しない」という自動推論の絶対的限界を画定する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Compiler static analysis, type checkers, and abstract interpretation (Astrée) deliberately trading completeness for soundness (allowing conservative false-positive warnings to guarantee zero crashes).",
        "detail_ja": "コンパイラの静的解析・型検査器・抽象解釈（航空機向けAstrée等）において、決定不能性を回避するために「完全性」を捨て「健全性（安全な過剰近似）」を選ぶ設計哲学。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Fundamental impossibility of perfect universal malware/ransomware static detection, and gas-metering / non-Turing-complete scripting (Bitcoin Script, eBPF in the Linux kernel) to guarantee termination.",
        "detail_ja": "未知マルウェアを100%誤検知なく静的判定する万能アンチウイルスの理論的不可能性、および停止性を強制するLinuxカーネルeBPF（ループ制限検証）やイーサリアムのGas上限設計。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Cubitt-Perez-Garcia-Wolf proof that the spectral gap problem (deciding whether a quantum many-body lattice Hamiltonian is gapped or gapless in the thermodynamic limit) is undecidable.",
        "detail_ja": "量子多体系のスペクトルギャップ問題（格子ハミルトニアンが熱力学的極限でエネルギーギャップを持つかギャップレスかの判定）が停止性問題からの帰着により決定不能であることを示した定理。"
      },
      {
        "domain": "math_bridge",
        "detail": "Gödel's First Incompleteness Theorem, Matiyasevich's negative resolution of Hilbert's 10th Problem (undecidability of integer Diophantine equations), and Chaitin's halting probability Omega.",
        "detail_ja": "ゲーデルの第一不完全性定理との表裏一体性、ヒルベルトの第10問題の否定解決（ディオファントス方程式の整数解存在判定の決定不能性）、チャイティンの停止確率Ω。"
      },
      {
        "domain": "phys_classical",
        "detail": "Undecidability of long-term dynamical reachability in idealized ray-optics billiard systems and generalized piecewise-linear dynamical systems (Moore's generalized shifts).",
        "detail_ja": "理想化された光学ミラー反射系や区分線形力学系（Mooreの一般化シフト力学系）における長期的な軌道到達可能性がチューリング決定不能となる現象。"
      }
    ]
  },
  "cmp_complexity": {
    "essence": "Computational complexity classifies problems by how time and memory scale with input size, exposing the chasm between efficiently solvable problems (P) and exhaustively verifiable combinatorial search problems (NP and NP-complete).",
    "essence_ja": "問題を入力サイズに対する時間・記憶量の増大率で分類し、「効率的に解けるクラス P」と「解の検算は容易だが探索が組合せ爆発を起こす NP完全問題」の間の巨大な断層を明らかにする。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Vehicle routing and Traveling Salesman (TSP) logistics, airline crew/gate scheduling, knapsack portfolio/cargo allocation, and combinatorial spectrum auctions tackled via heuristics and branch-and-bound.",
        "detail_ja": "配送計画・巡回セールスマン問題（TSP）、航空会社の乗務員・機材スケジューリング、ナップサック型貨物積載・予算配分など、分枝限定法やメタヒューリスティクスで挑むNP困難問題。"
      },
      {
        "domain": "cs_algo",
        "detail": "Cook-Levin Boolean SAT solvers (Z3, Kissat) used in software package dependency resolution, automated test generation, and compiler register allocation / instruction scheduling.",
        "detail_ja": "Cook-Levinの定理の主役であるSAT/SMTソルバー（Z3等）の活用（OSパッケージ依存関係解決、自動テスト生成）、およびNP完全なコンパイラ・レジスタ割当の近似彩色。"
      },
      {
        "domain": "phys_thermo",
        "detail": "NP-hardness of finding ground states of 3D Ising spin glasses (Barahona's theorem), motivating simulated annealing and replica-exchange Monte Carlo algorithms.",
        "detail_ja": "3次元イジング・スピングラス模型の基底状態探索のNP困難性（Barahonaの定理）と、それに触発されたシミュレーテッド・アニーリング（焼きなまし法）やレプリカ交換法。"
      },
      {
        "domain": "bio_med",
        "detail": "NP-completeness of 3D lattice protein folding (HP model), multiple DNA sequence alignment, and phylogenetic parsimony tree inference.",
        "detail_ja": "格子モデルにおけるタンパク質立体構造折り畳みエネルギー最小化のNP完全性、多重配列アライメント、最大節約法による進化系統樹推定。"
      },
      {
        "domain": "cs_crypto",
        "detail": "One-way functions and cryptographic hardness assumptions—security of modern encryption requires P != NP as a necessary foundation.",
        "detail_ja": "一方向性関数と暗号の計算量的安全性（もし P = NP ならばすべての公開鍵暗号・共通鍵暗号の解読が効率的に可能となってしまうための根本前提）。"
      },
      {
        "domain": "art_music",
        "detail": "NP-completeness and PSPACE-completeness of generalized Sudoku, Minesweeper, Tetris, Mario, and Sokoban puzzle mechanics (Demaine-Hearn game complexity).",
        "detail_ja": "一般化された数独・マインスイーパー・テトリスのNP完全性や倉庫番のPSPACE完全性など、パズル・ゲーム設計の難易度を裏付ける計算量理論。"
      }
    ]
  },
  "cmp_crypto": {
    "essence": "Trapdoor one-way functions built on number-theoretic and algebraic groups (modular exponentiation and elliptic curves over finite fields) allow two parties to establish shared secrets and unforgeable digital signatures over completely public channels.",
    "essence_ja": "素因数分解や有限体上の楕円曲線離散対数問題という「順方向の計算は容易だが逆方向は天文学的に困難な落とし戸付き一方向性関数」により、盗聴可能な公開通信路上で安全な鍵共有と電子署名を実現する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "TLS 1.3 HTTPS web security (ECDHE Curve25519 key exchange, RSA/Ed25519 certificates), SSH authentication, Signal end-to-end encrypted messaging, and Apple/Google passkeys (WebAuthn).",
        "detail_ja": "Web通信を守るTLS 1.3/HTTPS（Curve25519楕円曲線ディフィー・ヘルマン鍵共有、RSA/Ed25519電子証明書）、SSH認証、Signal等のE2E暗号化通信、パスキー認証（WebAuthn）。"
      },
      {
        "domain": "econ_fin",
        "detail": "EMV chip credit-card offline authentication, SWIFT interbank transaction signing, central-bank payment rails, and secp256k1/Ed25519 elliptic-curve signatures securing cryptocurrencies.",
        "detail_ja": "EMV ICクレジットカードのオフライン偽造防止認証、銀行間送金網の電子署名、暗号資産（ビットコイン等のsecp256k1楕円曲線署名）における資産所有権証明。"
      },
      {
        "domain": "cs_algo",
        "detail": "Code-signing certificates verifying OS updates, firmware secure boot (UEFI), Git commit signing, and Public Key Infrastructure (PKI) trust chains.",
        "detail_ja": "OSアップデートやアプリの改ざんを防ぐコード署名、PC・スマートフォンのUEFIセキュアブート検証、公開鍵基盤（PKI）認証局チェーン。"
      },
      {
        "domain": "eng_signal",
        "detail": "Automotive V2X vehicle-to-vehicle safety message signing, smart-grid meter authentication, and e-passport / national ID smart-card RFID cryptographic chips.",
        "detail_ja": "自動運転・コネクテッドカーの車車間通信（V2X）メッセージ署名、スマートメーター認証、ICパスポートやマイナンバーカード内蔵チップの公開鍵認証。"
      },
      {
        "domain": "earth_astro",
        "detail": "Galileo OSNMA and GPS Chimera cryptographic navigation message authentication preventing civil/aviation GNSS satellite spoofing attacks.",
        "detail_ja": "測位衛星システム（Galileo OSNMAや次世代GPS）における航法メッセージの楕円曲線デジタル署名による偽装電波（スプーフィング攻撃）の検知・防御。"
      },
      {
        "domain": "math_bridge",
        "detail": "Arithmetic algebraic geometry of elliptic curves over finite fields (Hasse's theorem, Schoof's point-counting algorithm, Weil and Tate pairings).",
        "detail_ja": "有限体上の楕円曲線の数論幾何学（ハッセの定理、Schoofの有理点数え上げアルゴリズム、ヴェイユ・テイトペアリングによるIDベース暗号）。"
      }
    ]
  },
  "cmp_ramsey": {
    "essence": "Ramsey theory proves a profound structural law of nature and mathematics: complete disorder is impossible—every sufficiently large discrete system, however arbitrarily partitioned or colored, must contain highly regular substructures.",
    "essence_ja": "「完全な無秩序は存在しない」——どれほど恣意的・ランダムに巨大な離散構造を分割・彩色しても、サイズが閾値を超えれば必ず高度に秩序立った単色部分構造が出現することを保証する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Termination proofs of complex software loops via Podelski-Rybalchenko transition invariants (applying infinite Ramsey's theorem to compose ranking functions), and lower bounds on sorting/searching decision trees.",
        "detail_ja": "無限ラムゼーの定理を用いたプログラム停止性自動検証器（Terminator等における推移不変量とランキング関数の合成）および比較探索データ構造の下界証明。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Multi-source randomness extractors and explicit Ramsey graphs (Bourgain-Chattopadhyay-Zuckerman) distilling pure cryptographic random bits from weakly random physical noise sources.",
        "detail_ja": "多源ランダムネス抽出器（偏りのある複数の物理ノイズ源から純粋な暗号用乱数ビットを抽出するアルゴリズム）と明示的ラムゼーグラフ構成の表裏一体性。"
      },
      {
        "domain": "econ_fin",
        "detail": "Inevitable clique/independent-set formation in large social and trade networks, and Erdos-Szekeres monotone subsequence theorem guaranteeing upward or downward trends in any sufficiently long time series.",
        "detail_ja": "大規模な社会・取引ネットワークに必然的に生じる相互接続クリークまたは独立集合、およびエルデシュ＝セケレシュの単調部分列定理（長い時系列データに必ず現れる単調増加・減少トレンド）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Happy Ending Problem for convex polygons (Erdos-Szekeres), Paris-Harrington combinatorially natural statement unprovable in Peano Arithmetic, and ultrafilter topological dynamics.",
        "detail_ja": "凸多角形のハッピーエンド問題（エルデシュ＝セケレシュ）、ペアノ算術で証明不可能な具体的組合せ命題を与えるパリス＝ハリントンの定理、超フィルタと位相力学系。"
      }
    ]
  },
  "cmp_formal_verify": {
    "essence": "Interactive theorem provers based on dependent type theory reduce the verification of ultra-complex mathematical proofs and safety-critical software/hardware specifications to checking by a tiny, trusted logical kernel.",
    "essence_ja": "依存型理論に基づく対話的証明支援系（Lean・Coq・Isabelle）は、どれほど長大で複雑な数学の証明やソフトウェア仕様の検証も、数百〜数千行の極小で信頼できる論理カーネルによる機械的型検査へと帰着させる。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "CompCert formally verified C compiler (zero miscompilation bugs found in fuzzing), seL4 microkernel OS verified end-to-end in Isabelle/HOL for aviation and defense systems.",
        "detail_ja": "Coqで最適化パスの正当性が完全証明されたCコンパイラCompCert（コンパイルバグゼロを達成）、およびIsabelle/HOLで検証された高信頼OSマイクロカーネルseL4。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Fiat-Crypto and EverCrypt/HACL* formally verified elliptic-curve and TLS cryptographic libraries deployed inside Chrome, Firefox, Linux kernel, and WireGuard.",
        "detail_ja": "CoqやF*で算術オーバーフローやサイドチャネル脆弱性がないことを機械証明し、Chrome・Firefox・Linuxカーネルに実配備されている暗号実装（Fiat-Crypto・HACL*）。"
      },
      {
        "domain": "phys_em",
        "detail": "Formal verification of IEEE-754 floating-point division/FMA units at Intel, AMD, and ARM (preventing repeats of the 1994 Pentium FDIV bug).",
        "detail_ja": "1994年のPentium浮動小数点除算バグを教訓にIntel・AMD・ARM等のCPU設計で標準化された、IEEE-754演算器の定理証明器による形式的回路検証。"
      },
      {
        "domain": "cs_ai",
        "detail": "AI-assisted mathematical reasoning (AlphaProof, LeanDojo) combining large language models with Lean 4's formal compiler to eliminate hallucinations in theorem proving and code synthesis.",
        "detail_ja": "大規模言語モデル（LLM）とLean 4証明器を結合し、ハルシネーション（幻覚）を100%排除して国際数学オリンピック級の問題を解くAI数学推論（AlphaProof等）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Lean's Mathlib library, Gonthier's formalization of the Four-Color and Feit-Thompson Odd Order theorems in Coq, Hales's Flyspeck proof of the Kepler conjecture, and Scholze's Liquid Tensor Experiment.",
        "detail_ja": "四色定理やファイト＝トンプソン奇数位数定理（Coq）、ケプラー予想（Flyspeck）、ショルツェの凝縮数学Liquid Tensor実験、フェルマーの最終定理形式化（Lean 4 / Mathlib）。"
      }
    ]
  },
  "cmp_quantum": {
    "essence": "Quantum algorithms exploit complex Hilbert-space superposition, unitary interference, and multi-qubit entanglement—via the Quantum Fourier Transform and amplitude amplification—to achieve exponential or quadratic speedups on structured algebraic and physical simulation problems.",
    "essence_ja": "量子重ね合わせ・ユニタリ干渉・量子もつれを利用し、量子フーリエ変換（QFT）や振幅増幅によって正解状態への確率振幅を強め合わせることで、周期発見や量子系シミュレーションで古典計算機を超える高速化を達成する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Shor's polynomial-time factoring and discrete-logarithm algorithm breaking RSA and ECC, and Grover's quadratic search speedup halving symmetric-key bit security (driving AES-128 to AES-256 and NIST Post-Quantum migration).",
        "detail_ja": "ショアのアルゴリズムによるRSA・楕円曲線暗号の多項式時間解読の脅威（NIST耐量子暗号移行の直接的契機）、およびグローバー探索による共通鍵暗号の実効鍵長半減（AES-256への移行）。"
      },
      {
        "domain": "chem_mat",
        "detail": "Quantum Phase Estimation (QPE) and Variational Quantum Eigensolvers (VQE) simulating strongly correlated molecular electronic structures (such as FeMoco nitrogen fixation catalysts and battery electrolytes).",
        "detail_ja": "量子位相推定（QPE）や変分量子固有値ソルバー（VQE）による強相関分子の電子状態計算（窒素固定酵素FeMoco触媒の解明や次世代電池材料設計）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Feynman-Lloyd Hamiltonian time-evolution simulation (Trotter-Suzuki and qubitization) of Hubbard models, lattice gauge theories, and non-equilibrium quantum phase transitions.",
        "detail_ja": "ファインマンが提唱したハミルトニアン時間発展の量子シミュレーション（トロッター＝鈴木分解・量子ビット化）によるハバード模型や格子ゲージ理論の非平衡ダイナミクス解析。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Hayden-Preskill black-hole information scrambling protocols, Harlow-Hayden computational complexity of firewall decoding, and AdS/CFT holographic quantum error-correcting tensor networks.",
        "detail_ja": "ブラックホール情報パラドックスにおけるHayden-Preskill情報スクランブリング解析、ワームホールと量子計算量を結ぶSusskindの「計算量＝体積」予想、ホログラフィック量子符号。"
      },
      {
        "domain": "cs_algo",
        "detail": "Quantum walk algorithms, Harrow-Hassidim-Lloyd (HHL) quantum linear-systems primitives, and quantum-inspired classical randomized linear algebra (Tang's dequantization).",
        "detail_ja": "量子ウォーク探索アルゴリズム、連立一次方程式のHHL量子アルゴリズム、および量子アルゴリズムに触発された古典乱択特異値分解アルゴリズム（脱量子化）。"
      }
    ]
  },
  "cmp_kolmogorov": {
    "essence": "Kolmogorov-Solomonoff-Chaitin algorithmic information theory defines the absolute information content and true randomness of an individual object—independent of any probability model—as the length of the shortest universal program that generates it.",
    "essence_ja": "確率分布の仮定に依らず、個々のデータ自体が持つ固有の情報量（および圧縮不可能性としてのアルゴリズム的ランダム性）を「そのデータを出力する最短プログラムの長さ」として定義する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Rissanen's Minimum Description Length (MDL) principle and Solomonoff universal induction providing the rigorous formalization of Occam's Razor for model selection, regularization, and LLM compression-as-intelligence.",
        "detail_ja": "リッサネンの最小記述長（MDL）原理とソロモノフの普遍帰納推論による「オッカムの剃刀」の数理化（過学習を防ぐモデル選択、および「データ圧縮＝予測知能」というLLMの基礎原理）。"
      },
      {
        "domain": "bio_med",
        "detail": "Normalized Compression Distance (NCD, approximating Kolmogorov mutual information via real compressors) for alignment-free whole-genome phylogeny of viruses and mammals, and Perturbational Complexity Index (PCI) measuring human consciousness in EEG.",
        "detail_ja": "正規化圧縮距離（NCD）によるアライメント不要の全ゲノム進化系統樹構築、および脳波の圧縮複雑性から意識レベル（植物状態と覚醒）を定量診断する摂動複雑性指標（PCI）。"
      },
      {
        "domain": "cs_algo",
        "detail": "The Incompressibility Method proving crisp worst-case and average-case lower bounds for Heapsort, Shellsort, string matching, and communication protocols, plus lossless compression (LZ77, Zstandard).",
        "detail_ja": "非圧縮性手法（Incompressibility Method）によるシェルソート・ヒープソートや通信計算量の簡潔な平均・最悪下界証明、およびLZ77/Zstandard等の可逆データ圧縮への理論的指標。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Zurek's physical entropy combining Shannon ensemble uncertainty with the algorithmic Kolmogorov complexity of observed microstates to resolve Maxwell's Demon consistently.",
        "detail_ja": "ズレック（Zurek）の物理的エントロピー定式化（観測データのコルモゴロフ複雑性と熱力学的アンサンブル不確実性を統合し、マクスウェルの悪魔のメモリ消去コストを厳密に記述）。"
      },
      {
        "domain": "art_music",
        "detail": "Normalized Information Distance classifying musical composer styles, literary authorship attribution, and detecting plagiarism or AI-generated synthetic media.",
        "detail_ja": "正規化情報距離（NID）を用いたクラシック・ジャズ作曲家の様式分類、文学作品の著者推定、およびプログラム盗作検知。"
      }
    ]
  },
  "cmp_pcp_ip": {
    "essence": "Interactive proofs (IP = PSPACE), Zero-Knowledge proofs, and the Probabilistically Checkable Proofs (PCP) theorem show that mathematical proofs can be verified with high confidence by reading only a constant number of randomized bits—and without disclosing any information about the private witness.",
    "essence_ja": "対話型証明（IP = PSPACE）・ゼロ知識証明・PCP定理は、「証明全体の定数ビットをランダムに標本検査するだけで正当性を検証でき（PCP）、かつ秘密の証拠を一切開示せずに証明できる（ZK）」という計算検証の基本性質を確立する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "zk-SNARKs and zk-STARKs (built directly from algebraic IOP/PCP low-degree polynomial testing) powering privacy-preserving digital identity credentials, verifiable cloud computing, and Ethereum Layer-2 ZK-Rollups.",
        "detail_ja": "PCP定理の多項式低次テストを実用化したzk-SNARKs / zk-STARKsによる、生年月日や資産額を明かさず資格だけを証明するデジタル身分証、検証可能クラウド計算、イーサリアムZKロールアップ。"
      },
      {
        "domain": "cs_algo",
        "detail": "Hardness of Approximation via the PCP theorem and Unique Games Conjecture—proving that beating 7/8 for MAX-3SAT, 1 - 1/e for Set Cover, or polynomial factors for Clique is NP-hard.",
        "detail_ja": "PCP定理による「近似困難性（Inapproximability）」の解明——MAX-3SATの7/8近似や集合被覆の(1 - 1/e)近似を超える多項式時間近似アルゴリズムがP!=NPの下で存在しないことの厳密証明。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Quantum PCP conjecture for local Hamiltonian ground-state energies at finite temperature, and MIP* = RE resolving Connes's embedding problem via entangled multi-prover interactive proofs.",
        "detail_ja": "局所ハミルトニアンの励起状態の量子もつれ構造を問う量子PCP予想、および量子もつれ対話型証明の決定結果 MIP* = RE による作用素環論のコンヌ埋め込み問題の解決。"
      },
      {
        "domain": "econ_fin",
        "detail": "Cryptographic proof-of-solvency audits for financial exchanges (proving assets >= liabilities via Merkle-sum ZK proofs without exposing customer balances) and verifiable secret-ballot e-voting.",
        "detail_ja": "金融取引所の支払能力証明（顧客の個別残高を秘匿したまま「保有資産≧顧客負債総額」を証明するゼロ知識監査）および秘密投票と集計検証性を両立する電子投票。"
      }
    ]
  },
  "cmp_proof_comp": {
    "essence": "Proof complexity and Mulmuley-Sohoni Geometric Complexity Theory (GCT) analyze the minimum size of logical refutations and deploy algebraic geometry and representation theory of symmetry groups to attack fundamental lower bounds like P vs. NP and VP vs. VNP.",
    "essence_ja": "証明計算量は論理体系における反駁証明の最小サイズを解析し、幾何学的計算量理論（GCT）は代数幾何学とリー群の表現論を動員して「行列式 vs パーマネント（VP vs VNP）」や「P vs NP」の下界問題に挑む。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Resolution, Cutting Planes, and Sum-of-Squares (SoS) proof-size lower bounds explaining why industrial CDCL SAT solvers and Integer Programming solvers stall on pigeonhole, parity, and Tseitin formulas.",
        "detail_ja": "導出原理（Resolution）・割平面法・二乗和（SoS）証明系の下界解析により、実用CDCL型SATソルバーや整数計画ソルバーが鳩の巣原理やパリティ問題で指数時間陥る理由を解明し改良へ繋げる。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Valiant's determinant vs. permanent dichotomy (VP vs. VNP) physically mirroring free non-interacting fermions (Slater determinants, P) versus interacting BosonSampling photonic permanents (#P-hard).",
        "detail_ja": "Valiantの代数計算量における「行列式（VP）とパーマネント（VNP）」の対比が、物理学における自由フェルミ粒子（スレーター行列式で容易に計算可能）と光子ボソンサンプリング（パーマネントで#P困難）に完全対応。"
      },
      {
        "domain": "cs_ai",
        "detail": "Sum-of-Squares (Lasserre) semidefinite hierarchy deriving optimal high-dimensional robust statistics estimators and certifying non-convex tensor decomposition and neural-network robustness bounds.",
        "detail_ja": "二乗和（Sum-of-Squares）証明階層による高次元ロバスト統計推定アルゴリズムの構築と、非凸テンソル分解・深層学習モデルの敵対的摂動に対する安全性認証。"
      },
      {
        "domain": "math_bridge",
        "detail": "Orbit closures of GL_n actions on polynomial spaces, Kronecker and plethysm representation-theoretic multiplicities, and algebraic circuit Polynomial Identity Testing (PIT).",
        "detail_ja": "一般線形群 GL_n の多項式空間への作用の軌道閉包、クロネッカー係数・プレチズム重複度の表現論、および代数回路の多項式恒等性テスト（PIT）と脱乱択化。"
      }
    ]
  },
  "cmp_binary": {
    "essence": "Base-2 positional representation decomposes every natural number uniquely into powers of two and encodes any N possibilities in just ceil(log2 N) yes/no bits—matching Shannon's fundamental unit of information and two-state physical hardware.",
    "essence_ja": "あらゆる数を2のべき乗の和として一意に分解し、N通りの可能性をわずか log2(N) 回の「はい／いいえ（0か1）」に圧縮することで、シャノンの情報単位（ビット）と2状態物理デバイスを直結する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "High-noise-margin high/low voltage CMOS logic levels, flash SSD floating-gate charge states, magnetic hard-drive spin domains, and optical fiber pulse modulation.",
        "detail_ja": "ノイズに強いHigh/Lowの2電圧レベルを用いるCMOSデジタル回路、SSDフラッシュメモリの電荷蓄積、磁気ディスクのスピン磁区、光ファイバ通信パルス。"
      },
      {
        "domain": "cs_algo",
        "detail": "IEEE-754 binary floating-point scientific arithmetic, two's-complement signed integers, UTF-8 Unicode encoding, Fenwick binary indexed trees, and binary exponentiation (square-and-multiply).",
        "detail_ja": "科学技術計算を支えるIEEE-754二進浮動小数点数、2の補数による負数表現、UTF-8文字コード、Fenwick木（Binary Indexed Tree）、繰り返し二乗法による高速べき乗。"
      },
      {
        "domain": "eng_signal",
        "detail": "Pulse-Code Modulation (PCM) analog-to-digital conversion in audio/video, Gray codes (single-bit-flip binary) in industrial rotary encoders and 5G QAM constellations to prevent transition errors.",
        "detail_ja": "音声・映像のPCMアナログ・デジタル変換、および1ビットずつしか変化せず境界読み取り誤差を防ぐグレイコード（産業用ロータリーエンコーダや5G直交振幅変調QAMマッピング）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "XOR one-time-pad stream encryption, Merkle binary hash trees in TLS certificate transparency, Git version control, and blockchains.",
        "detail_ja": "2進XOR加算によるワンタイムパッド・ストリーム暗号、およびTLS証明書透明性ログ・Git・ブロックチェーンの改ざん検知を担う二分マークルハッシュ木。"
      },
      {
        "domain": "art_music",
        "detail": "Binary number-guessing cards, Nim game Grundy values (winning strategy via bitwise XOR nim-sum), and Tower of Hanoi optimal move sequences matching Gray-code bit flips.",
        "detail_ja": "二進法の数当て手品カード、石取りゲーム（Nim）の必勝法を与えるビット毎XOR（ニム和・グランディ数）、ハノイの塔の最短手順とグレイコードの完全一致。"
      },
      {
        "domain": "bio_med",
        "detail": "Adaptive binary-splitting group testing (pooled PCR screening identifying rare infected samples in O(log N) stages) and binary genetic-algorithm chromosome encodings.",
        "detail_ja": "二分探索型プール検査（希少な陽性検体を log2(N) ステップの混合PCR検査で特定する手法）および遺伝的アルゴリズムのビット列染色体表現。"
      }
    ]
  },
  "cmp_shortest_path": {
    "essence": "Bellman's optimality principle ensures that subpaths of shortest paths are themselves shortest paths, enabling greedy priority-queue relaxation (Dijkstra, A*) and augmenting-path flow algorithms to route millions of edges in milliseconds.",
    "essence_ja": "「最短経路の部分経路もまた最短経路である」というベルマンの最適性原理により、優先度付きキューによる貪欲な距離更新（ダイクストラ法・A*探索）や増加道法が数百万頂点の巨大網をミリ秒単位で解くことを可能にする。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Turn-by-turn GPS navigation (Google Maps, car navigation) scaling Dijkstra and A* with Contraction Hierarchies to query continental road networks of 100+ million intersections in under a millisecond.",
        "detail_ja": "カーナビやGoogleマップの経路探索——ダイクストラ法とA*探索にContraction Hierarchies（階層縮約）を組み合わせ、数億交差点の道路網から1ミリ秒未満で最適ルートを算出。"
      },
      {
        "domain": "cs_algo",
        "detail": "Internet packet routing via OSPF (Open Shortest Path First using Dijkstra's algorithm) and distance-vector BGP/RIP (Bellman-Ford), plus robotic/game-character A* pathfinding.",
        "detail_ja": "インターネットのパケット経路制御プロトコルOSPF（ダイクストラ法でリンク状態から最短経路木を構築）やRIP（ベルマン＝フォード法）、自律移動ロボット・ゲームAIのA*経路計画。"
      },
      {
        "domain": "eng_signal",
        "detail": "Viterbi algorithm—shortest path on a time-unrolled trellis graph—decoding convolutional codes in space probes, GSM/LTE cellular receivers, and Hidden Markov Model speech/OCR recognition.",
        "detail_ja": "ビタビ・アルゴリズム（時間展開されたトレリスグラフ上の最短経路探索）による畳み込み符号の復号（携帯電話・衛星通信）および音声・文字認識の系列推定。"
      },
      {
        "domain": "econ_fin",
        "detail": "Bellman-Ford negative-cycle detection identifying risk-free multi-currency FX triangular arbitrage opportunities, PERT/CPM critical-path project scheduling, and multi-modal logistics networks.",
        "detail_ja": "ベルマン＝フォード法の負閉路検出による外国為替市場の多通貨裁定取引（アービトラージ）検知、大規模建設プロジェクトのクリティカルパス（PERT/CPM）解析、複合輸送網の最適化。"
      },
      {
        "domain": "phys_em",
        "detail": "Discrete Fermat's Principle of Least Time and Fast Marching / Dijkstra solvers for geometrical optics ray tracing and seismic wavefront arrival times in inhomogeneous media.",
        "detail_ja": "離散化されたフェルマーの最短時間原理およびファストマーチング法（連続版ダイクストラ法）による、不均質媒質中の光学光線追跡や地震波初動到達時間の高速計算。"
      },
      {
        "domain": "bio_med",
        "detail": "Graph-cut image segmentation (Boykov-Kolmogorov max-flow/min-cut) isolating 3D organs and tumors in CT/MRI scans, and metabolic pathway shortest-route discovery.",
        "detail_ja": "グラフカット画像領域分割（最大フロー・最小カット算法）によるCT・MRI医療画像からの臓器・腫瘍3次元自動抽出、および生体内代謝ネットワークの最短反応経路探索。"
      }
    ]
  },
  "cmp_error_codes": {
    "essence": "By embedding message vectors into higher-dimensional linear subspaces or algebraic-geometry polynomial evaluations over finite fields with large minimum Hamming distance, error-correcting codes allow receivers to uniquely snap corrupted signals back to the original codeword near Shannon's capacity limit.",
    "essence_ja": "情報ビット列を有限体上の高次元空間や多項式評価点へと大きな最小ハミング距離を保って埋め込むことで、ノイズや欠損で破損した受信信号から元の正しい符号語を一意に復元し、シャノン通信路容量限界に迫る高信頼通信を実現する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "LDPC (Low-Density Parity-Check) and Polar codes achieving Shannon-limit throughput in 5G NR cellular, Wi-Fi 6/7, and DVB-S2X satellite broadcasting, plus Reed-Solomon codes in QR codes allowing reading even with 30% dirt/damage.",
        "detail_ja": "5G移動通信・Wi-Fi 6/7・衛星放送でシャノン限界に迫るLDPC符号およびポーラ符号、ならびに面積の最大30%が汚損・欠損しても瞬時に読み取れるQRコードのリード・ソロモン符号。"
      },
      {
        "domain": "earth_astro",
        "detail": "Deep-space telemetry codes (Reed-Muller on Mariner 9 Mars photos, concatenated Reed-Solomon/Viterbi on Voyager 1 & 2, and Turbo/LDPC codes on Mars rovers and James Webb Space Telescope) transmitting across billions of kilometers at picowatt received power.",
        "detail_ja": "惑星探査機の深宇宙通信（マリナー9号のリード・マラー符号、ボイジャー探査機の連接符号、火星探査車やジェームズ・ウェッブ宇宙望遠鏡のターボ符号・LDPC符号）による極微弱電波からの無誤り画像伝送。"
      },
      {
        "domain": "phys_em",
        "detail": "ECC (Error-Correcting Code) server DRAM using SECDED Hamming codes to survive cosmic-ray bit flips, BCH/LDPC controllers inside NAND Flash SSDs, and RAID-6 Reed-Solomon erasure coding in cloud data centers.",
        "detail_ja": "宇宙線によるメモリビット反転を自動修復するデータセンター用ECCメモリ（拡張ハミング符号）、NANDフラッシュSSDコントローラのLDPC補正、クラウドストレージのRAID-6・リード・ソロモン消失訂正。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Quantum stabilizer codes (Shor's 9-qubit code, Steane's 7-qubit Hamming-derived CSS code, and Kitaev's topological surface codes) protecting fragile quantum states against continuous decoherence.",
        "detail_ja": "古典線形符号を昇華させた量子スタビライザー符号（SteaneのCSS符号やキタエフのトポロジカル表面符号）による、デコヒーレンスから量子ビットを守るフォールトトレラント量子計算。"
      },
      {
        "domain": "bio_med",
        "detail": "Archival DNA data storage using Reed-Solomon and fountain codes to correct nucleotide synthesis/sequencing insertions and deletions, and error-correcting DNA barcodes in single-cell RNA-seq multiplexing.",
        "detail_ja": "超高密度DNAデータストレージにおける塩基合成・読み取りエラーのリード・ソロモン訂正、およびシングルセルRNAシーケンシングにおけるハミング誤り訂正付き細胞識別DNAバーコード。"
      },
      {
        "domain": "art_music",
        "detail": "Cross-Interleaved Reed-Solomon Coding (CIRC) on audio CDs, DVDs, and Blu-ray discs healing burst errors of thousands of consecutive bits caused by physical scratches or dust.",
        "detail_ja": "音楽CD・DVD・Blu-rayディスクのクロスインターリーブ・リード・ソロモン符号（CIRC）——盤面の引っかき傷による数千ビット連続のバースト誤りでも音飛びなく完全再生する数学。"
      }
    ]
  },
  "cmp_convex_opt": {
    "essence": "In convex optimization, every local minimum is guaranteed to be a global minimum, and first-order gradient descent (including Nesterov acceleration and stochastic variants) plus interior-point methods scale reliably to millions or billions of parameters.",
    "essence_ja": "凸最適化では「すべての局所最適解が大域的最適解と一致する」という強力な幾何学的保証が成り立ち、勾配降下法（確率的勾配降下法・ネステロフ加速法）や内点法によって数百万〜数千億変数の最適化を現実の時間で解くことができる。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Stochastic Gradient Descent (SGD), AdamW, and cosine annealing training billion-parameter Transformers and deep neural networks, plus exact convex training of Support Vector Machines (SVMs), LASSO, and logistic regression.",
        "detail_ja": "確率的勾配降下法（SGD）やAdamWによる大規模言語モデル（Transformer）・深層ニューラルネットワークの学習、およびSVM・LASSO回帰・ロジスティック回帰の大域最適学習。"
      },
      {
        "domain": "econ_fin",
        "detail": "Markowitz mean-variance quadratic portfolio optimization, global supply-chain and refinery linear programming, airline dynamic revenue pricing, and optimal electricity power-grid dispatch (OPF).",
        "detail_ja": "マーコウィッツの平均・分散ポートフォリオ二次計画最適化、グローバル供給網・石油精製の線形計画法、電力系統の経済負荷配分（最適潮流計算OPF）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Compressed sensing (L1-norm basis pursuit recovering sparse signals below the Nyquist rate), total-variation image denoising, Model Predictive Control (MPC) for SpaceX rocket landings, and beamforming antenna array design.",
        "detail_ja": "圧縮センシング（L1ノルム凸緩和によるナイキスト限界以下のスパース信号復元）、全変動（TV）画像ノイズ除去、ロケット垂直着陸や自動運転のモデル予測制御（MPC）、MIMOビームフォーミング最適化。"
      },
      {
        "domain": "bio_med",
        "detail": "Compressed-sensing fast MRI reconstruction slashing patient scan times, Intensity-Modulated Radiation Therapy (IMRT) beam-fluence convex optimization sparing healthy organs while targeting tumors, and Flux Balance Analysis (FBA) of cellular metabolism.",
        "detail_ja": "圧縮センシングによる高速MRI撮像（検査時間の大幅短縮）、周囲の正常臓器を守りつつ腫瘍に線量を集中させる強度変調放射線治療（IMRT）の凸最適化、細胞代謝のフラックスバランス解析。"
      },
      {
        "domain": "phys_classical",
        "detail": "Structural topology optimization (minimum-compliance truss and aircraft-bracket design via convex/SOCP formulations) and contact-mechanics variational inequalities.",
        "detail_ja": "航空機部品や橋梁の軽量・高剛性を両立する構造トポロジー最適化（二次錐計画SOCP・半正定値計画SDP定式化）および接触力学の変分不等式エネルギー最小化。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Quantum state tomography via trace-norm/nuclear-norm semidefinite programming (SDP), entanglement witness detection, and variational bounding of reduced two-electron density matrices in quantum chemistry.",
        "detail_ja": "トレースノルム半正定値計画（SDP）による量子状態トモグラフィの低ランク再構成、量子もつれ証人（Entanglement Witness）の最適構成、縮約密度行列の変分下界計算。"
      },
      {
        "domain": "chem_mat",
        "detail": "Gibbs free-energy minimization determining multiphase chemical equilibrium compositions under elemental mass-balance linear constraints.",
        "detail_ja": "元素質量保存の線形制約下でギブズ自由エネルギー凸関数を最小化することによる、多相・多成分化学反応平衡組成の厳密計算。"
      }
    ]
  },
  "cmp_expander": {
    "essence": "Expander graphs achieve a seemingly paradoxical feat—being simultaneously ultra-sparse (constant degree) yet ultra-connected (large spectral gap of the graph Laplacian)—so random walks mix exponentially fast and no small cut can isolate a large subgraph.",
    "essence_ja": "頂点あたりの配線数がごく少ない「疎（スパース）なグラフ」でありながら、ラプラシアン固有値ギャップ（スペクトルギャップ）が極限まで大きく「どこを切っても分断されにくい（高連結）」という相反する性質を両立し、ランダムウォークを指数関数的に高速混合させる（ラマヌジャン・グラフ）。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Sipser-Spielman linear-time decodable expander error-correcting codes, Charles-Goren-Lauter supersingular isogeny Ramanujan graphs in cryptography, and randomness-amplifying hash functions.",
        "detail_ja": "線形時間で符号化・復号が可能なSipser-Spielmanエキスパンダ誤り訂正符号、超特異楕円曲線同種写像がなすラマヌジャン・グラフ暗号解析、暗号学的ハッシュ関数。"
      },
      {
        "domain": "cs_algo",
        "detail": "Data-center Clos/Jellyfish low-diameter expander network topologies eliminating routing bottlenecks, Reingold's deterministic log-space connectivity (SL = L), and derandomized Chernoff probability amplification.",
        "detail_ja": "巨大データセンターの通信ボトルネックを解消するエキスパンダ配線トポロジー（Jellyfish等）、Reingoldの対数領域グラフ到達可能性アルゴリズム（SL = L）、乱択アルゴリズムの乱数ビット節約増幅。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Panteleev-Kalachev quantum Tanner codes built on high-dimensional lossless expanders—finally resolving the longstanding conjecture of good Quantum LDPC codes with linear distance and constant rate.",
        "detail_ja": "高次元エキスパンダ積構成を用いた量子タナー符号（Panteleev-Kalachev）による、長年未解決だった「線形距離かつ定数符号化率を持つ優良量子LDPC符号」の構成達成。"
      },
      {
        "domain": "cs_ai",
        "detail": "Spectral clustering via normalized graph Laplacians, sparse expander-attention layers in long-context Transformers, and Graph Neural Network (GNN) rewiring to prevent oversquashing bottlenecks.",
        "detail_ja": "正規化グラフラプラシアンの固有ベクトルを用いるスペクトル・クラスタリング、長文脈Transformerのスパース注意機構、グラフニューラルネットワーク（GNN）の情報詰まり（Oversquashing）解消配線。"
      },
      {
        "domain": "math_bridge",
        "detail": "Lubotzky-Phillips-Sarnak construction of Ramanujan graphs via Deligne's proof of the Ramanujan-Petersson modular-form conjecture and Kazhdan's Property (T) in Lie groups.",
        "detail_ja": "モジュラー形式のラマヌジャン予想（ドリーニュの定理）やリー群のカジュダンの性質(T)を駆使して明示的ラマヌジャン・グラフを構成したLubotzky-Phillips-Sarnak理論。"
      }
    ]
  },
  "cmp_fhe": {
    "essence": "High-dimensional Euclidean lattices conceal short secret vectors amidst exponentially many noisy basis combinations (Learning With Errors, LWE), resisting even quantum computers while enabling Fully Homomorphic Encryption (FHE) to compute arbitrary functions directly on encrypted ciphertexts without ever decrypting.",
    "essence_ja": "高次元ユークリッド格子上の最短ベクトル問題と誤差付き学習問題（LWE）の計算困難性は、量子コンピュータでも解読不可能な耐量子暗号を与えると同時に、暗号文を一度も復号せず暗号化したまま任意の加算・乗算を実行できる完全準同型暗号（FHE）を実現する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "NIST Post-Quantum Cryptography standards ML-KEM (CRYSTALS-Kyber) and ML-DSA (CRYSTALS-Dilithium) deployed in Chrome, Cloudflare, Apple iMessage PQ3, and Signal to defeat harvest-now-decrypt-later quantum attacks.",
        "detail_ja": "NIST標準耐量子格子暗号ML-KEM（Kyber）および電子署名ML-DSA（Dilithium）——Chrome・Cloudflare・Signal・iMessage PQ3に実配備され将来の量子解読攻撃を阻止。"
      },
      {
        "domain": "bio_med",
        "detail": "Privacy-preserving Genome-Wide Association Studies (GWAS) and cloud medical diagnostics using CKKS/BGV/TFHE homomorphic encryption so hospitals can run AI inference on patient DNA and MRI scans without exposing raw health data.",
        "detail_ja": "完全準同型暗号（CKKS・TFHE）を用いたプライバシー保護ゲノムワイド関連解析（GWAS）および医療AIクラウド診断（患者のDNAや医療画像を復号せず暗号化したまま統計解析・推論）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Encrypted machine-learning inference as a service, Private Information Retrieval (PIR) querying cloud databases without the server learning which record was requested, and Apple's homomorphic caller-ID/password-breach lookup.",
        "detail_ja": "暗号化データのままニューラルネット推論を行う秘匿AI推論、サーバーに「何を検索したか」を一切知られずにデータを取得するプライベート情報検索（PIR：パスワード漏洩確認や発信者番号照合で実用化）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Interbank encrypted anti-money-laundering (AML) fraud detection across competing banks without sharing confidential customer ledgers, and sealed-bid encrypted cloud auctions.",
        "detail_ja": "複数の銀行間で顧客名簿を一切開示し合うことなく資金洗浄（マネーロンダリング）ネットワークを共同検知する準同型暗号金融分析、および入札額秘匿オークション。"
      },
      {
        "domain": "math_bridge",
        "detail": "Regev's quantum worst-case to average-case lattice reduction (GapSVP to LWE), cyclotomic number-field ring ideals (Ring-LWE), and Gentry's bootstrapping self-decryption blueprint.",
        "detail_ja": "Regevによる格子問題の「最悪計算量から平均計算量への量子帰着」（暗号史上稀有な安全性保証）、円分体の代数的整数環（Ring-LWE）、ジェントリのブートストラッピング自己復号機構。"
      }
    ]
  },
  "cmp_recursion_rice": {
    "essence": "Kleene's recursion theorem legitimizes self-referential programs that can access and transform their own source code, while Rice's theorem proves that every non-trivial semantic (input-output behavioral) property of general programs is algorithmically undecidable.",
    "essence_ja": "クリーネの再帰定理は「自分自身のソースコードを参照・出力する自己言及プログラム」の存在を数学的に保証し、ライスの定理は「プログラムの意味的（入出力の振る舞いに関する）非自明な性質はすべて自動判定不可能である」という普遍法則を打ち立てる。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Quines (self-reproducing programs), bootstrapping self-hosting compilers (a Rust or C compiler compiling its own source code), and Futamura projections turning interpreters into compilers via partial evaluation.",
        "detail_ja": "自己複製プログラム（クワイン）、自分のソースコードを自分自身でコンパイルするセルフホスティング・コンパイラ、および部分計算によりインタプリタからコンパイラを自動生成する二村射影。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Ken Thompson's 'Reflections on Trusting Trust' self-propagating compiler backdoor, metamorphic self-mutating malware analysis, and Rice's theorem proving why static security scanners cannot be simultaneously sound and complete.",
        "detail_ja": "ケン・トンプソンのチューリング賞講演「Trusting Trust」で示された自己増殖コンパイラ・バックドアの脅威、およびライスの定理による「誤検知ゼロかつ見逃しゼロの万能脆弱性検査器」の不可能性証明。"
      },
      {
        "domain": "bio_med",
        "detail": "Von Neumann's self-reproducing cellular constructor—directly inspired by Kleene's recursion separation of passive genome tape (DNA description) from active universal ribosome/polymerase copier—formulated prior to the discovery of DNA's replication mechanism.",
        "detail_ja": "DNAの二重らせん発見以前にフォン・ノイマンがクリーネ再帰定理の機構から予言した「自己複製オートマトン」（遺伝情報テープ＝DNAと、それを翻訳・複製する万能構築器＝リボソーム／ポリメラーゼの役割分離）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Kleene-Mostowski arithmetical hierarchy (Sigma_n / Pi_n) classifying degrees of logical quantification and oracle unsolvability across mathematical logic and descriptive set theory.",
        "detail_ja": "算術的階層（Σ_n・Π_n）による量化子の交代回数に応じた決定不能問題の難易度分類、および記述集合論のボレル階層との美しい対応。"
      }
    ]
  },
  "cmp_undecidable_problems": {
    "essence": "By encoding Turing machine computation histories into string dominoes, finite relational models, and group generators, undecidability escapes computer science to pervade pure algebra, topology, database query logic, and crystal tilings.",
    "essence_ja": "チューリングマシンの計算履歴を文字列ドミノ・一階述語論理の有限モデル・群の生成元へと埋め込むことで、決定不能性が計算機科学の枠を越えて純粋代数学・トポロジー・データベース理論・準結晶タイリングへと波及する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Trakhtenbrot's theorem proving undecidability of first-order SQL/relational query equivalence over finite databases, and Post Correspondence Problem (PCP) proving undecidability of context-free grammar ambiguity in compiler generators.",
        "detail_ja": "トラハテンブロートの定理による「任意の2つのSQLクエリ（一階述語論理式）がすべての有限データベース上で常に同じ結果を返すか」の決定不能性、およびポストの対応問題による文脈自由文法の曖昧性判定不能の証明。"
      },
      {
        "domain": "chem_mat",
        "detail": "Berger's undecidability of the Wang Domino Tiling Problem implying the existence of aperiodic tile sets (Penrose tiles and Einstein 'hat' monotiles)—providing the geometric model for Shechtman's quasicrystal alloys.",
        "detail_ja": "王（Wang）の平面タイル張り問題の決定不能性から導かれた「非周期タイリング（ペンローズ・タイルや単一アインシュタイン・タイル）」の必然的存在——シェヒトマンが発見した準結晶合金の数学的原型。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Novikov-Boone undecidability of the Group Word Problem implying Markov's theorem that diffeomorphism/homeomorphism equivalence of smooth 4-manifolds cannot be decided algorithmically—impacting Euclidean quantum gravity path integrals over 4-geometries.",
        "detail_ja": "ノヴィコフ＝ブーンの群の語の問題の決定不能性から導かれる「4次元多様体の同相・微分同相判定の決定不能性（マルコフの定理）」——4次元時空トポロジーを足し上げる量子重力経路積分への根本的制約。"
      },
      {
        "domain": "math_bridge",
        "detail": "Church-Turing undecidability of First-Order Predicate Logic validity (Entscheidungsproblem), motivating decidable fragments (Presburger arithmetic, monadic second-order logic, and Tarski real closed fields) used in SMT solvers.",
        "detail_ja": "ヒルベルトの決定問題（一階述語論理の妥当性判定）の否定解決（チャーチ＝チューリング）と、それゆえに輝く決定可能な部分論理（プレスバーガー算術やタルスキの実閉体理論：現代SMTソルバーの心臓部）。"
      }
    ]
  },
  "cmp_regular_cfg": {
    "essence": "The Myhill-Nerode equivalence theorem guarantees a unique canonical minimal-state deterministic automaton for every regular language, while pumping lemmas and Chomsky-Schützenberger link formal syntax directly to algebraic power series.",
    "essence_ja": "マイヒル＝ネロード同値定理はあらゆる正規言語に対して状態数最小の決定性オートマトンが一意に存在することを保証し、ポンピング補題とチョムスキー＝シュッツェンベルジェ定理は言語構文を代数的べき級数へと直結する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Hopcroft's O(n log n) DFA state-minimization algorithm inside high-speed regular-expression engines (RE2, Rust regex, Hyperscan) ensuring linear-time matching immune to ReDoS catastrophic backtracking.",
        "detail_ja": "マイヒル＝ネロード同値類に基づくHopcroftのDFA状態最小化アルゴリズム——Google RE2やRust正規表現エンジンに搭載され、正規表現DoS攻撃（バックトラック爆発）を完全に防ぐ線形時間照合を実現。"
      },
      {
        "domain": "phys_em",
        "detail": "Sequential digital logic circuit state minimization reducing flip-flop register counts and silicon power consumption in hardware synthesis tools (Design Compiler, Yosys).",
        "detail_ja": "半導体論理合成ツールにおける順序回路の状態数最小化（等価状態を統合してフリップフロップ数・回路面積・消費電力を削減するハードウェア設計の基本工程）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Angluin's L* active automaton-learning algorithm extracting minimal DFA models from black-box software protocols or recurrent neural networks via Myhill-Nerode observation tables.",
        "detail_ja": "マイヒル＝ネロード観測表を用いてブラックボックスの通信機器やニューラルネットワークから最小状態オートマトンを自動抽出・学習するAngluinのL*アルゴリズム。"
      },
      {
        "domain": "bio_med",
        "detail": "Pumping-lemma proof that crossed RNA pseudoknot base pairings and copy-repeat genetic structures exceed regular and context-free power, motivating mildly context-sensitive tree-adjoining grammars in bioinformatics.",
        "detail_ja": "ポンピング補題による「RNAシュードノット（交差塩基対）構造が正規文法や文脈自由文法では記述不能である」ことの厳密証明と、それに基づくバイオインフォマティクス用木接合文法（TAG）の設計。"
      },
      {
        "domain": "math_bridge",
        "detail": "Chomsky-Schützenberger enumeration theorem proving that generating functions of unambiguous context-free languages are algebraic over Q(x), enabling exact combinatorial counting via Dyck words.",
        "detail_ja": "チョムスキー＝シュッツェンベルジェの数え上げ定理（曖昧でない文脈自由言語の数え上げ母関数が必ず代数方程式を満たすという定理）による組合せ構造の自動計数。"
      }
    ]
  },
  "cmp_hierarchy_barriers": {
    "essence": "Time and space hierarchy theorems prove strictly more computational budget solves strictly more problems, BPP amplification turns bare majority-correct randomized algorithms into near-certainty, and Razborov-Rudich Natural Proofs reveal why proving P != NP resists constructive circuit combinatorics because strong pseudorandomness disguises easy functions as random ones.",
    "essence_ja": "時間・空間階層定理は「計算資源を増やせば厳密に多くの問題が解ける」ことを証明し、BPP増幅は乱択アルゴリズムの誤り率を指数的に低減し、ラズボロフ＝ルディッチの自然証明の障壁は「強固な暗号学的擬似乱数が存在するなら構成的な組合せ論的性質のみでは P != NP を証明できない」という構造的限界を示す。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "BPP probability amplification powering Rabin-Miller primality testing, polynomial identity testing, and Monte Carlo streaming sketches (Count-Min, HyperLogLog) with error < 2^-128 in dozens of trials.",
        "detail_ja": "BPP確率増幅（多数決反復）により、ミラー＝ラビン素数判定や大規模データストリーム推定（HyperLogLog等）の誤り確率をわずか数十回の試行で 2^-128 未満（宇宙線誤り以下）へ抑え込む技術。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Nisan-Wigderson hardness-vs-randomness paradigm and Goldreich-Goldwasser-Micali pseudorandom function (PRF) constructions—the cryptographic primitives underlying the Razborov-Rudich Natural Proofs barrier.",
        "detail_ja": "計算困難性を擬似乱数へと変換するNisan-Wigderson生成器とGGM擬似乱数関数（PRF）——現代暗号を支えるこの擬似乱数の強力さ自体が、回路下界証明における「自然証明の障壁」を生み出すという双対関係。"
      },
      {
        "domain": "cs_ai",
        "detail": "PAC-learning hardness barriers (Kearns-Valiant, Daniely-Shalev-Shwartz) derived from Natural Proofs showing that even shallow Boolean circuits and intersections of halfspaces cannot be learned in polynomial time under cryptographic assumptions.",
        "detail_ja": "自然証明の障壁と表裏一体の機械学習限界定理——浅い論理回路クラスや超平面交差であっても、暗号学的一方向性関数の仮定の下では多項式時間PAC学習が不可能であることの証明。"
      },
      {
        "domain": "math_bridge",
        "detail": "The three grand meta-mathematical barriers (Baker-Gill-Solovay Relativization, Razborov-Rudich Natural Proofs, and Aaronson-Wigderson Algebrization) guiding modern non-natural lower-bound breakthroughs such as Williams's NEXP not in ACC^0.",
        "detail_ja": "計算量理論の3大障壁（相対化・自然証明・代数化）の解明により無駄な証明アプローチを排除し、Williamsによる「NEXPはACC^0回路に含まれない」という歴史的下界突破を導いたメタ数学的羅針盤。"
      }
    ]
  },
  "cmp_matching_hall": {
    "essence": "Matching theory characterizes exact structural obstructions to pairing vertices without conflict (Hall's neighborhood deficiency, König's vertex-cover duality, and Tutte's odd components) while Edmonds's blossom polytope tames non-bipartite odd cycles in polynomial time.",
    "essence_ja": "競合のない1対1ペアリング（マッチング）が存在するための必要十分条件を構造的障害（ホールの近傍不足・ケーニヒの最小点被覆双対・タットの奇連結成分）で完全に特徴づけ、エドモンズの花（Blossom）アルゴリズムとマッチング多面体が一般グラフでの多項式時間最適化を実現する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "National Resident Matching Program (NRMP) pairing medical graduates to hospitals, public school-choice assignment, Uber/Lyft real-time driver-rider bipartite dispatch, and online ad-slot auctions.",
        "detail_ja": "病院と研修医の配属マッチング、公立学校選択制の割当アルゴリズム、配車アプリ（Uber等）におけるドライバーと乗客のリアルタイム二部グラフ最適マッチング（ハンガリアン法）。"
      },
      {
        "domain": "bio_med",
        "detail": "National kidney paired-donation exchange programs using Edmonds's non-bipartite maximum-weight matching and cycle/chain integer optimization to enable thousands of life-saving transplants across incompatible donor-patient pairs.",
        "detail_ja": "腎臓交換移植プログラム——血液型やHLA不適合のドナー・患者ペア群からなる一般グラフ上でエドモンズの最大重みマッチングを解き、適合ドナーを相互交換して多数の命を救う医療応用（ロスらのノーベル経済学賞業績）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Kuhn-Munkres Hungarian bipartite matching algorithm inside multi-object video tracking (SORT/ByteTrack) and end-to-end Transformer object detectors (DETR) matching predicted bounding boxes to ground-truth objects.",
        "detail_ja": "自動運転や監視映像の多物体追跡（ByteTrack等）およびTransformer物体検出モデル（DETR）の損失関数内部で、予測枠と正解物体を1対1対応づけるハンガリアン二部マッチングアルゴリズム。"
      },
      {
        "domain": "chem_mat",
        "detail": "Kekulé valence-bond resonance structures of benzenoid hydrocarbons (literally perfect matchings of the carbon skeleton graph, whose count via Tutte/Pfaffians predicts aromatic chemical stability).",
        "detail_ja": "芳香族炭化水素（ベンゼノイド・グラフェンナノリボン）のケクレ共鳴構造——炭素骨格グラフの完全マッチングそのものであり、その総数が分子の芳香族安定性と反応性を予測する。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Minimum-Weight Perfect Matching (MWPM via Edmonds's blossom algorithm, e.g., PyMatching) pairing syndrome defects in real time to decode topological surface-code quantum computers.",
        "detail_ja": "トポロジカル表面符号量子コンピュータのリアルタイム誤り復号器（PyMatching等）——測定されたシンドローム欠陥同士をエドモンズの花アルゴリズムによる最小重み完全マッチングで対消滅させエラー位置を特定。"
      },
      {
        "domain": "phys_em",
        "detail": "Input-queued high-speed Internet router crossbar switch scheduling (McKeown's Birkhoff-von Neumann decomposition of doubly stochastic traffic matrices into permutation matchings via Hall's theorem).",
        "detail_ja": "高速インターネット基幹ルータのクロスバースイッチパケット交換制御（ホールの結婚定理に基づくバーコフ＝フォン・ノイマン分解で二重確率行列を完全マッチング列へ分解）。"
      }
    ]
  },
  "cmp_flow_menger": {
    "essence": "Ford-Fulkerson Max-Flow Min-Cut duality, Menger's disjoint-path connectivity, and Total Unimodularity (det = 0, +1, -1) unite continuous linear optimization with discrete combinatorics: network linear programs attain exact integer optimal vertices without rounding.",
    "essence_ja": "最大流・最小カット定理、メンガーの素な経路定理、および接続行列の全単模性（正方部分行列式がすべて 0, ±1）は連続最適化と離散組合せ論を結びつけ、線形計画緩和を解くだけで丸め誤差のない厳密な整数最適解を与える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Multi-path fault-tolerant backbone routing (Menger's k-edge/vertex-disjoint paths ensuring k-1 simultaneous fiber cuts cannot disconnect data centers) and project-selection / baseball-elimination max-flow algorithms.",
        "detail_ja": "メンガーの定理に基づく高信頼通信バックボーン設計（k本の辺素・点素経路を確保し k-1 箇所の光ファイバ同時切断に耐える冗長構成）およびプロスポーツ優勝可能性判定の最大流モデル。"
      },
      {
        "domain": "econ_fin",
        "detail": "Global container-shipping, natural-gas pipeline, and rail-freight minimum-cost network flow solvers exploiting Total Unimodularity to dispatch millions of integer containers optimally.",
        "detail_ja": "全単模性（Total Unimodularity）を活かした国際コンテナ海運・鉄道貨物・天然ガスパイプライン網の最小費用流最適化（数百万単位の整数コンテナ配分を高速厳密求解）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Computer vision stereo depth estimation, semantic image segmentation, and photomontage stitching cast as s-t minimum-cut energy minimization on 2D/3D pixel grids.",
        "detail_ja": "コンピュータビジョンにおけるステレオ視差推定・前景背景セグメンテーション・パノラマ画像継ぎ目合成（画素格子グラフ上の最小カット問題へ帰着させて大域最適解を高速算出）。"
      },
      {
        "domain": "earth_astro",
        "detail": "Lerchs-Grossmann open-pit mining contour optimization (solved via maximum closure / minimum s-t cut on 3D geological ore-block precedence graphs) and emergency hurricane/tsunami evacuation network capacity planning.",
        "detail_ja": "露天掘り鉱山の最適採掘領域決定（Lerchs-Grossmann法：3次元鉱床ブロック依存グラフの最大閉包問題を最小カットで厳密求解）および津波・災害時の道路網最大避難流量計画。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Ahlswede-Cai-Li-Yeung Network Coding theorem generalizing Max-Flow Min-Cut from single-commodity routing to multicast information transmission via finite-field linear combinations at intermediate routers.",
        "detail_ja": "最大流・最小カット定理を情報理論へと拡張したネットワーク符号化定理（中間ルータがパケットを有限体上で線形結合して中継することでマルチキャスト通信容量の上限を達成）。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Exact zero-temperature ground states of Random-Field Ising Ferromagnets (RFIM) computed in polynomial time by mapping spin-flip domain walls directly to minimum s-t cuts on a lattice.",
        "detail_ja": "ランダム磁場イジング強磁性体（RFIM）の絶対零度基底状態の厳密計算——スピン磁壁エネルギーと局所磁場の競合を格子グラフ上の最小カット問題へ完全写像し多項式時間で厳密求解。"
      }
    ]
  },
  "cmp_kuratowski_minors": {
    "essence": "Kuratowski's and Wagner's theorems reveal that every non-planar graph—no matter how huge or tangled—owes its non-planarity solely to containing a topological subdivision or minor of just two forbidden obstructions: K_5 or K_{3,3}, launching Robertson-Seymour graph minor structure theory.",
    "essence_ja": "どれほど巨大で複雑な非平面グラフであっても、平面に交差なく描けない原因はたった2つの禁止構造（完全グラフ K_5 と完全二部グラフ K_{3,3}）の細分またはマイナーを含むことだけに尽きることを示し、ロバートソン＝シーモアのグラフマイナー理論の出発点となった。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Hopcroft-Tarjan and Boyer-Myrvold O(V) planarity testing and Kuratowski-subgraph extraction in EDA tools to identify minimal crossing wire bundles and partition PCB/VLSI netlists across routing layers.",
        "detail_ja": "半導体EDA・プリント基板設計ツールにおける線形時間平面性判定（Boyer-Myrvold法）とクラトフスキー禁止部分グラフ抽出——配線の立体交差が避けられない最小原因箇所を特定し多層基板へ自動振り分け。"
      },
      {
        "domain": "chem_mat",
        "detail": "Topological stereochemistry and molecular knottedness: Walba and Simon proved via K_5 and K_{3,3} non-planarity that synthesized 'molecular Möbius ladders' and Simmons-Paquette molecules are intrinsically chiral or topologically non-planar.",
        "detail_ja": "トポロジカル立体化学——K_{3,3}（分子メビウスはしご）やK_5骨格を持つ合成超分子が空間内でいかに変形しても平面に潰せない非平面トポロジーと固有キラリティを持つことの厳密証明。"
      },
      {
        "domain": "cs_algo",
        "detail": "Robertson-Seymour Graph Minor Theorem and bounded-treewidth dynamic programming (Courcelle's theorem) solving otherwise NP-hard problems in linear time on planar, road, and circuit-like networks, plus Graphviz/yFiles schematic layout engines.",
        "detail_ja": "グラフマイナー理論から生まれた木幅（Treewidth）パラメータ化アルゴリズム——一般にはNP困難な問題を道路網や回路網などの低木幅・Hマイナー自由グラフ上で線形時間求解、および回路図自動描画。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Minor-embedding algorithms (Cai-Macready-Roy) mapping logical optimization graphs as graph minors onto sparse planar/quasi-planar superconducting qubit hardware topologies (Chimera/Pegasus/Zephyr lattices).",
        "detail_ja": "超伝導量子アニーラおよび平面配置量子プロセッサにおけるマイナー埋め込み（Minor-Embedding）コンパイル——論理問題の結合グラフを物理チップの疎な格子グラフのマイナーとして頂点鎖へ割り当てる必須技術。"
      },
      {
        "domain": "math_bridge",
        "detail": "Robertson-Seymour Wagner's Conjecture proof (every minor-closed family has finitely many forbidden minors), linkless 3D embeddings (Petersen family), and Colin de Verdière spectral graph invariants.",
        "detail_ja": "ロバートソン＝シーモアの定理（マイナーで閉じたあらゆるグラフ族は有限個の禁止マイナーで特徴づけられる）、3次元空間への絡み目なし埋め込み（ピーターセン族）、コラン・ド・ヴェルディエール変量。"
      }
    ]
  },
  "cmp_graph_coloring": {
    "essence": "Vertex and edge coloring assign minimum labels (colors) so no adjacent elements collide—governed by planar topological bounds (Four/Five-Color and Grötzsch's triangle-free 3-colorability) and sharp degree bounds (Brooks's Delta and Vizing's Delta or Delta + 1 edge-coloring dichotomy).",
    "essence_ja": "隣接・競合する要素同士に異なるラベル（色）を最小数で割り当てる彩色理論であり、平面トポロジー限界（四色・五色定理、三角形なし平面グラフが3彩色可能なグレッチュの定理）や最大次数限界（ブルックスの定理、辺彩色数が必ず Δ か Δ+1 に収まるヴィジングの定理）が鋭い構造保証を与える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Chaitin's graph-coloring CPU register allocation inside LLVM/GCC compilers (vertices = live variables, edges = simultaneous liveness interference, colors = hardware registers) and Vizing edge-coloring scheduling parallel distributed jobs without port collisions.",
        "detail_ja": "GCCやLLVMコンパイラの心臓部であるChaitinのレジスタ割当（生存期間が重なる変数間に干渉辺を張り、CPU物理レジスタ数で頂点彩色）、およびヴィジング辺彩色による通信ポート競合なし並列データ転送。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Cellular base-station (5G/LTE) and Wi-Fi access-point frequency-channel assignment coloring spatial interference graphs to maximize spectral reuse without co-channel crosstalk.",
        "detail_ja": "5G/LTE携帯電話基地局およびWi-Fiアクセスポイントの周波数チャネル割当——電波干渉グラフを最小周波数帯域で頂点彩色し、混信を防ぎながら電波利用効率を最大化。"
      },
      {
        "domain": "econ_fin",
        "detail": "University final-exam and course timetabling (preventing overlapping exams for any student enrolled in both courses), aircraft gate assignment, and sports league round-robin tournament scheduling (edge coloring of K_n).",
        "detail_ja": "大学の試験時間割・講義室スケジューリング（同一学生が履修する科目間の衝突グラフ彩色）、空港の搭乗ゲート割当、および完全グラフ K_n の辺彩色によるプロスポーツ総当たりリーグ戦の日程作成。"
      },
      {
        "domain": "eng_signal",
        "detail": "Parallel Finite-Element / CFD scientific computing mesh coloring so GPU threads update independent stencil elements simultaneously without race-condition locks, and multi-patterning EUV/DUV photolithography mask coloring in sub-7nm semiconductor manufacturing.",
        "detail_ja": "GPU並列数値流体・有限要素シミュレーションにおける競合回避メッシュ彩色（同色要素をロックなしで一斉並列更新）、および先端半導体リソグラフィのマルチパターニング露光マスク分割彩色。"
      },
      {
        "domain": "art_music",
        "detail": "Cartographic map coloring (Four-Color Theorem) and Sudoku (literally a 9-coloring extension problem on an 81-vertex rook/block graph).",
        "detail_ja": "地図の行政区画塗り分け（四色定理・五色定理）および数独パズル（81頂点の行・列・ブロック干渉グラフに対する部分指定9彩色拡張問題そのもの）。"
      }
    ]
  },
  "cmp_extremal_graphs": {
    "essence": "Extremal combinatorics determines the exact maximum density a graph or set family can reach before a forbidden pattern becomes mathematically unavoidable—governed by Turán's multipartite threshold, Erdős-Stone's chromatic-number law, Sperner's antichains, and Erdős-Ko-Rado intersecting families.",
    "essence_ja": "特定の部分構造を禁止したままグラフの辺や部分集合をどこまで詰め込めるかの厳密な臨界密度を解明する（トゥラーンの定理、禁止グラフの彩色数だけで漸近密度が決まるエルデシュ＝ストーンの定理、シュペルナーの反鎖定理、共通元を持つ集合族のエルデシュ＝コ＝ラド定理）。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Szemerédi Regularity Lemma and property-testing algorithms sampling only O(1) vertices to test whether billion-node web/social graphs are triangle-free or bipartite, plus Sperner antichains bounding monotone Boolean function learning and database functional dependencies.",
        "detail_ja": "大規模グラフの性質テスト（数十億頂点のネットワーク全体を見ず定数個のランダム標本だけで三角形自由性などを判定するアルゴリズム）およびシュペルナー定理による単調ブール関数学習・DB関数従属性の上界評価。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Constant-weight balanced binary codes (Sperner's middle-layer binomial optimality preventing DC voltage drift on optical/serial links), secret-sharing access structures, and trace/watermark anti-collusion codes via Erdős-Ko-Rado intersecting families.",
        "detail_ja": "光通信・シリアル伝送の直流バランスを保つ定重み符号（シュペルナーの定理が保証する中央二項層の最大容量）およびエルデシュ＝コ＝ラド交差集合族を用いたデジタル電子透かしの結託耐性符号。"
      },
      {
        "domain": "econ_fin",
        "detail": "Sperner's Lemma on triangulated simplices providing constructive combinatorial algorithms for Brouwer fixed points, Walrasian market-clearing equilibrium prices, and envy-free rent/cake division among N roommates.",
        "detail_ja": "単体分割上のシュペルナーの補題を用いたブラウワー不動点の構成的計算アルゴリズム——一般均衡市場価格の数値計算や、N人で家賃・資産を誰も羨まないように分割する「無羨望分割（Envy-Free Division）」の実装。"
      },
      {
        "domain": "math_bridge",
        "detail": "Graphons (Lovász continuous limits of dense graphs), phase transitions in extremal hypergraph Turán problems, and Katona's cycle method in poset geometry.",
        "detail_ja": "密グラフ列の連続極限であるグラフォン（Graphon：ロヴァース理論、大規模ネットワーク統計と連続解析の架け橋）および半順序集合上のカトナの巡回法。"
      }
    ]
  },
  "cmp_prob_method_lll": {
    "essence": "Erdős's Probabilistic Method proves the existence of deterministic combinatorial objects by showing a random construction succeeds with positive probability, while the Lovász Local Lemma (LLL)—and Moser-Tardos algorithmic resampling—guarantees simultaneous avoidance of exponentially many bad events whenever dependencies are sparse.",
    "essence_ja": "「条件を満たす対象が選ばれる確率が0より大きければ、その対象は確実に存在する」というエルデシュの確率論的手法と、悪事象同士の依存が局所的ならば指数関数的に小さい成功確率でも回避配置が存在し構成もできるロヴァースの局所補題（LLLおよびMoser-Tardosアルゴリズム）。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Moser-Tardos constructive LLL resampling algorithm solving k-SAT formulas with bounded clause overlap, Leighton-Maggs-Rao packet-routing schedules with O(congestion + dilation) latency, and randomized rounding in approximation algorithms.",
        "detail_ja": "非構成的だったロヴァースの局所補題を高速アルゴリズム化したMoser-Tardos法（局所制約k-SATの線形時間求解）、パケット交換網の無衝突スケジュール定理（Leighton-Maggs-Rao）、乱択丸め近似法。"
      },
      {
        "domain": "eng_signal",
        "detail": "Johnson-Lindenstrauss random projection lemma (a triumph of the probabilistic concentration method) compressing high-dimensional embeddings and sensor signals while preserving pairwise Euclidean distances.",
        "detail_ja": "確率論的集中不等式が生んだジョンソン＝リンデンシュトラウスの補題（高次元特徴ベクトル間の距離を保ったまま低次元へランダム射影圧縮する信号処理・ベクトル検索の基本技術）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Shannon's random-coding achievability proof of channel capacity, explicit LDPC bipartite graph ensemble design, and universal / cuckoo hashing collision avoidance.",
        "detail_ja": "シャノンの通信路符号化定理の証明そのものであるランダム符号化法、LDPC符号のランダム二部グラフ設計、およびハッシュ表の衝突回避設計。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Direct mathematical equivalence (Shearer's theorem and Scott-Sokal) between the Lovász Local Lemma threshold and the zero-free analyticity region of the hard-core lattice-gas partition function (Lee-Yang phase-transition theory).",
        "detail_ja": "ロヴァースの局所補題の成立条件が統計力学の「ハードコア格子気体モデルの分配関数の複素零点不在領域（相転移が生じない解析的領域：Shearer-Scott-Sokal理論）」と厳密に一致する数理物理対応。"
      },
      {
        "domain": "math_bridge",
        "detail": "Erdős's construction of graphs having both arbitrarily large girth and arbitrarily large chromatic number (locally tree-like yet globally high-chromatic graphs) and Spencer's 'Six Standard Deviations Suffice' discrepancy bounds.",
        "detail_ja": "「局所的にはどれだけ大きな閉路も持たない木のような見た目なのに、彩色数はいくらでも大きくなるグラフ」の存在証明（エルデシュ）およびスペンサーの離散食い違い度（Discrepancy）理論。"
      }
    ]
  },
  "cmp_van_der_waerden": {
    "essence": "Arithmetic Ramsey theory (van der Waerden, Szemerédi's density theorem, Hales-Jewett, and Rado's partition regularity) proves that any finite coloring or positive-density subset of the integers or high-dimensional cubes must contain arbitrarily long arithmetic progressions and combinatorial lines.",
    "essence_ja": "自然数全体を有限色でどう塗り分けても（ファン・デル・ヴェルデン）、あるいは正の密度を持つどんな部分集合を取っても（セメレディの定理）、その中に必ず任意の長さの等差数列（算術的秩序）が出現することを保証する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "The Green-Tao Theorem—combining Szemerédi's theorem with pseudorandom majorant transference to prove that the prime numbers contain arbitrarily long arithmetic progressions.",
        "detail_ja": "グリーン＝タオの定理——セメレディの定理を擬似乱数転移原理で拡張し、「素数列の中に任意の長さの等差数列が無数に存在する」ことを証明した数論への応用。"
      },
      {
        "domain": "cs_algo",
        "detail": "Communication complexity multiparty Number-On-Forehead (NOF) lower bounds, sublinear-time property testing of triangle-freeness via Behrend/Szemerédi sets, and matrix-multiplication tensor constructions (Coppersmith-Winograd / Alman-Williams) using corner-free Salem-Spencer sets.",
        "detail_ja": "多者間通信計算量（Number-On-Foreheadモデル）の下界証明、および長さ3の等差数列を含まないSalem-Spencer集合を用いた高速行列積アルゴリズム（Coppersmith-Winograd系テンソル構成）の設計。"
      },
      {
        "domain": "phys_classical",
        "detail": "Furstenberg's ergodic-theoretic reformulation of Szemerédi's theorem via multiple recurrence in measure-preserving dynamical systems—proving multi-frequency return resonance in chaotic and quasi-periodic Hamiltonian dynamics.",
        "detail_ja": "フュルステンベルグによるセメレディの定理のエルゴード理論的証明（保測力学系における多重再帰定理）——ポアンカレ再帰定理を複数時刻の等間隔同時再帰へと昇華させた力学系の基礎定理。"
      },
      {
        "domain": "art_music",
        "detail": "Hales-Jewett theorem proving high-dimensional Tic-Tac-Toe (n^d hypercube lines) can never end in a draw in sufficiently large dimension d, and the 2016 Exoo-Heule-Kullmann 200-terabyte SAT proof resolving the Boolean Pythagorean Triples Problem (7,825).",
        "detail_ja": "ヘイルズ＝ジュエットの定理による「高次元三目並べには引き分けが存在し得ない」ことの証明、およびSATソルバーによるブール・ピタゴラス三つ組問題（7825で単色a^2+b^2=c^2が必発）の200TB計算機証明。"
      }
    ]
  },
  "cmp_matroids": {
    "essence": "Matroids distill the exact shared axiom of 'linear independence in vector spaces' and 'cycle-freeness in graphs'—characterizing precisely those discrete domains where the simple Greedy Algorithm is guaranteed to find the global optimum, and making dual matroid intersection solvable in polynomial time.",
    "essence_ja": "「ベクトル空間の一次独立性」と「グラフの閉路を含まない森（全域木）」に共通する独立性の公理を抽出し、『なぜ単純な貪欲法（Greedy法）だけで大域的最適解が求まるのか』の必要十分条件を完全に特徴づけるとともに、2つの独立制約の共通最適解（マトロイド交差）をも多項式時間で解く。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Kruskal's and Prim's Minimum Spanning Tree greedy algorithms, task-scheduling deadlines (transversal matroids), and Edmonds's Matroid Intersection / Matroid Partitioning algorithms unifying bipartite matching, arborescences, and network coding.",
        "detail_ja": "クラスカル法・プリム法の最小全域木アルゴリズムの正当性保証、納期付きジョブスケジューリング、および二部マッチングや有向全域木（Arborescence）を統一的に多項式時間で解くエドモンズのマトロイド交差アルゴリズム。"
      },
      {
        "domain": "phys_em",
        "detail": "Gabriel Kron and Masao Iri's hybrid topological electrical-network analysis: computing the minimum number of hybrid voltage/current sensors (mixed analysis rank via matroid union/intersection of graphic and cographic circuit matroids) to solve huge RLC circuits.",
        "detail_ja": "伊理正夫・冨澤信明らが確立した大規模電気回路網の混合解析——キルヒホッフ電流則（グラフ的マトロイド）と電圧則（双対コグラフ的マトロイド）のマトロイド交差により最小次数の回路方程式系を自動導出。"
      },
      {
        "domain": "phys_classical",
        "detail": "Structural rigidity matroids and Laman's theorem (2V - 3 edges via matroid union of two spanning trees) determining whether architectural trusses, robotic linkages, and protein frameworks are rigid or floppy mechanisms.",
        "detail_ja": "構造剛性マトロイドとラマンの定理（2つの全域木のマトロイド合併による 2V - 3 条件）——建築トラス構造物・ロボットリンク機構・分子骨格が外力に対して変形しない剛体か否かを瞬時に判定。"
      },
      {
        "domain": "econ_fin",
        "detail": "Murota's Discrete Convex Analysis (M-convex / matroid gross-substitutes valuations) guaranteeing existence of Walrasian market equilibrium and truthful ascending auctions for indivisible goods and spectrum licenses.",
        "detail_ja": "室田一雄の離散凸解析とマトロイド粗代替性（Gross Substitutes）——不可分財（電波周波数免許オークション等）の市場においてワルラス競争均衡価格が必ず存在し競り上げオークションで到達できるための本質的条件。"
      },
      {
        "domain": "math_bridge",
        "detail": "Adiprasito-Huh-Katz Hodge theory for matroids (Fields Medal 2022) proving Heron-Rota-Welsh log-concavity of chromatic and characteristic polynomials via tropical algebraic geometry.",
        "detail_ja": "マトロイドのホッジ理論（ジューン・フーの2022年フィールズ賞業績）——代数多様体を持たない一般マトロイド上にコホモロジーとホッジ・リーマン関係を構築し、彩色多項式係数の対数凹性（ロタ予想）を解決。"
      }
    ]
  },
  "cmp_enum_matrix_tree": {
    "essence": "Algebraic enumeration replaces brute-force counting with group actions and determinants: Pólya's cycle index factors out symmetry orbits, Kirchhoff's Matrix-Tree Theorem counts exponentially many spanning trees via a single Laplacian determinant, and Lindström-Gessel-Viennot (LGV) counts non-intersecting path ensembles as path-weight determinants.",
    "essence_ja": "群の対称性や行列式を駆使して組合せ爆発を一瞬で飛び越える数え上げの極意——ポリアの計数定理は回転・反転対称な配置を整理し、キルヒホッフの行列木定理は指数個ある全域木の総数をたった1回のラプラシアン行列式で算出し、LGV補題は非交叉格子経路群を行列式へと変換する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Kirchhoff's original 1847 electrical-circuit theorem: the effective resistance, node potentials, and transfer functions of any resistor/RLC network are ratios of spanning-tree and 2-tree sums computed via Laplacian cofactor determinants.",
        "detail_ja": "1847年にキルヒホッフが電気回路解析において導いた定理——任意の抵抗・インピーダンス回路網の合成抵抗や伝達関数が全域木重み和の比で表され、ラプラシアン余因子行列式から直接計算される。"
      },
      {
        "domain": "chem_mat",
        "detail": "Pólya-Redfield enumeration theorem counting distinct substituted chemical isomers (polychlorinated biphenyls, substituted benzenes, fullerenes, and coordination complexes) invariant under 3D molecular point-group rotations.",
        "detail_ja": "ポリアの数え上げ定理による化学異性体の厳密計数——分子の3次元点群（回転・鏡映対称性）で重なり合うものを同一視した置換ベンゼン・PCB・フラーレン誘導体の異性体総数の自動算出。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Lindström-Gessel-Viennot (LGV) non-intersecting lattice paths modeling 1+1D free-fermion worldlines (where Pauli exclusion forbids path crossings and yields the Slater determinant), Aztec diamond tilings, and random-matrix Dyson Brownian motion.",
        "detail_ja": "LGV非交叉格子経路行列式と1次元自由フェルミ粒子の世界線の物理的対応（パウリ排他律による経路交差禁止がスレーター行列式として現れる構造）およびランダム行列・アステカダイヤモンド統計力学。"
      },
      {
        "domain": "bio_med",
        "detail": "Tutte's directed Matrix-Tree Theorem (King-Altman method in enzyme kinetics and Markov-chain master equations) expressing steady-state ion-channel and molecular-motor probabilities cleanly as directed spanning-tree sums.",
        "detail_ja": "酵素反応速度論（King-Altman法）および生体分子モーター・イオンチャネルの非平衡マルコフ定常状態分布を有向全域木の重み和（有向行列木定理）で解析的に導出する手法。"
      },
      {
        "domain": "cs_ai",
        "detail": "Exact O(n^3) marginal inference and partition-function computation over non-projective dependency parse trees in natural language processing by applying Kirchhoff's Matrix-Tree Theorem inside neural layers.",
        "detail_ja": "自然言語処理の非交差・非射影係り受け構文木モデルにおいて、指数通りある全方位構文木の周辺確率と分配関数をキルヒホッフ行列木定理の微分（自動微分）により O(n^3) で厳密学習する手法。"
      },
      {
        "domain": "cs_algo",
        "detail": "Inclusion-Exclusion principle powering Ryser's O(2^n n) permanent algorithm, exact O(2^n) chromatic polynomial / Hamiltonian path algorithms (Björklund), and reliability-polynomial network survivability analysis.",
        "detail_ja": "包除原理を駆使したRyserの高速パーマネント計算アルゴリズム、ハミルトン閉路・彩色数の O(2^n) 厳密指数時間アルゴリズム、および通信網の連結信頼度多項式評価。"
      }
    ]
  },
  "cmp_coding_bounds": {
    "essence": "Algebraic coding bounds map out the fundamental geometry of sphere packing in finite Hamming spaces—setting hard ceilings on how many errors any code can possibly correct (Hamming sphere-packing and Singleton bounds) while guaranteeing achievable high-rate codes exist (Gilbert-Varshamov bound).",
    "essence_ja": "有限ハミング空間における球充填の幾何学的限界を画定し、「与えられた冗長度で原理的に何ビットまで誤り訂正可能か」の絶対的上限（ハミング限界・シングルトン限界）と「確実に構成可能な優良符号の存在保証下限（ギルバート＝ヴァルシャモフ限界）」を同時に与える。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Maximum Distance Separable (MDS) Reed-Solomon codes attaining the Singleton bound (d = n - k + 1) with zero wasted redundancy—powering QR codes, cloud erasure storage (Azure/AWS), and Shamir's (k, n) threshold secret sharing.",
        "detail_ja": "シングルトン限界（d = n - k + 1）を等号で達成するMDS符号（リード・ソロモン符号：クラウド分散ストレージの消失訂正やQRコード）および同一の多項式補間構造を持つシャミアの(k, n)閾値秘密分散法。"
      },
      {
        "domain": "phys_em",
        "detail": "Perfect Hamming [2^r - 1, 2^r - 1 - r, 3] codes achieving the Hamming sphere-packing bound with 100% disjoint sphere coverage—used in server ECC memory and hardware bus protection.",
        "detail_ja": "ハミング球充填限界を隙間ゼロの100%効率で達成する「完全符号」であるハミング符号（ECCサーバーメモリやSoCオンチップバス誤り保護の標準設計指標）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Quantum Hamming Bound and Quantum Singleton (Knill-Laflamme no-cloning) Bound proving that non-degenerate single-qubit quantum error correction requires at least n = 5 physical qubits (attained with equality by the [[5, 1, 3]] perfect quantum code).",
        "detail_ja": "量子ハミング限界と量子シングルトン限界（量子複製不可能定理から導出）——任意の1量子ビット誤りを訂正するには最低5物理量子ビットが必要であることの証明と、それを等号で達成する[[5,1,3]]完全量子符号。"
      },
      {
        "domain": "math_bridge",
        "detail": "Perfect Golay codes (G_24 and G_23) linking coding bounds directly to the 24-dimensional Leech lattice (optimal 24D Euclidean sphere packing) and sporadic simple Mathieu/Monster groups, alongside Tsfasman-Vlăduț-Zink algebraic-geometry codes exceeding the Gilbert-Varshamov bound.",
        "detail_ja": "ハミング限界を等号で達成する完全ゴレイ符号 G_24 と24次元リーチ格子（最適球充填）・散在型単純群（マシュー群）の結合、および有限体上の代数曲線を用いてギルバート＝バルシャモフ限界を超えた代数幾何（AG）符号。"
      }
    ]
  },
  "cmp_separating_farkas": {
    "essence": "Hahn-Banach hyperplane separation and Farkas's Lemma turn the non-existence of a solution to a linear inequality system into a short, checkable certificate of impossibility—acting as the geometric keystone behind LP duality, no-arbitrage finance, and machine-learning margins.",
    "essence_ja": "「交わらない2つの凸集合は超平面で分離できる」という幾何学的事実（分離超平面定理）とファルカスの択一補題は、「連立不等式に解が存在しないこと」を短い1本の矛盾証人ベクトルで証明可能にし、最適化双対性や無裁定価格理論の大黒柱となる。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "The Fundamental Theorem of Asset Pricing (FTAP): Farkas's and Stiemke's theorems of the alternative prove directly that a financial market admits zero risk-free arbitrage if and only if a strictly positive risk-neutral martingale pricing measure exists.",
        "detail_ja": "資産価格付けの基本定理——ファルカスおよびシュティームケの択一定理により、「市場に無リスク裁定機会（アービトラージ）が存在しないこと」と「正のリスク中立確率測度（状態価格ベクトル）が存在すること」の同値性が導かれる。"
      },
      {
        "domain": "cs_ai",
        "detail": "Maximum-margin Separating Hyperplanes in Support Vector Machines (Vapnik-Cortes SVMs) and Perceptron convergence geometry separating positive and negative feature embeddings.",
        "detail_ja": "サポートベクターマシン（SVM）の最大マージン分離超平面およびパーセプトロン収束定理——高次元特徴空間における2クラスの凸包を最も広い安全余裕（マージン）で分離する超平面の構成。"
      },
      {
        "domain": "bio_med",
        "detail": "Gordan's and Stiemke's theorems classifying Elementary Flux Modes (EFMs) and detecting thermodynamically infeasible Reaction Loops in genome-scale cellular metabolic networks.",
        "detail_ja": "細胞内ゲノムスケール代謝ネットワーク解析において、熱力学第二法則に反する永久循環ループの不在条件や基本フラックスモード（EFM）をファルカス・シュティームケの補題で完全判定するシステム生物学手法。"
      },
      {
        "domain": "cs_algo",
        "detail": "Farkas infeasibility certificates in SMT solvers (Z3 linear real arithmetic theory) generating minimal unsat cores and Craig interpolants for automated software model checking.",
        "detail_ja": "SMTソルバー（Z3等の線形実数算術エンジン）において、制約充足不能が判明した際にファルカス乗数を抽出して「なぜ仕様が矛盾するのか」の最小反証（Unsat Core・Craig補間式）を自動生成する形式検証技術。"
      },
      {
        "domain": "eng_signal",
        "detail": "Collision detection between 3D convex polyhedra in physics engines (Havok, PhysX, robotics motion planning) via the Separating Axis Theorem (SAT).",
        "detail_ja": "3Dゲーム物理エンジン（PhysX・Havok）やロボットアーム軌道計画における「分離軸定理（Separating Axis Theorem）」——凸多面体同士の非衝突を分離平面の存在で超高速判定。"
      }
    ]
  },
  "cmp_lp_ip_duality": {
    "essence": "Linear Programming Strong Duality equates primal resource allocation with dual shadow pricing via complementary slackness, while Gomory cutting planes and Lenstra-Lenstra-Lovász (LLL) lattice basis reduction tame discrete Integer Programming constraints.",
    "essence_ja": "線形計画の強双対性と相補スラック性は「最適資源配分（主問題）」と「資源の限界価値＝潜在価格（双対問題）」を一致させ、さらにゴモリー割平面法とLLL格子基底簡約アルゴリズムが離散的な整数計画問題の厳密求解を切り拓く。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Kantorovich-Koopmans Nobel-winning shadow-price resource economics, Locational Marginal Pricing (LMP) clearing wholesale electricity markets via LP dual variables, and integer crew/fleet scheduling saving airlines billions annually.",
        "detail_ja": "カントロヴィチ（ノーベル経済学賞）の潜在価格（Shadow Price）による資源価値評価、電力卸売市場の地点別限界価格（LMP：LP双対変数そのもので電気料金が決定される）、航空機・乗務員運用の混合整数計画（MIP）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Branch-and-Cut Mixed-Integer Programming (MIP) engines (Gurobi, CPLEX, HiGHS) powered by Gomory mixed-integer cuts, plus primal-dual approximation algorithms (Set Cover, Facility Location, Steiner Tree).",
        "detail_ja": "ゴモリー混合整数割平面（GMI Cut）を中核に据えた現代の産業用整数計画ソルバー（Gurobi・CPLEX・HiGHS：ゴモリーカット復活により数万倍高速化）、および主双対（Primal-Dual）近似アルゴリズム設計。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Lenstra-Lenstra-Lovász (LLL) polynomial-time lattice basis reduction breaking knapsack cryptosystems, Coppersmith's small-root RSA attacks, ECDSA biased-nonce private-key recovery, and benchmarking post-quantum lattice security.",
        "detail_ja": "LLL格子基底簡約アルゴリズムによる初期ナップサック暗号の解読、Coppersmith法による脆弱なRSA鍵攻撃、乱数に僅かな偏りのあるECDSA署名からの秘密鍵復元、および耐量子格子暗号の安全度評価。"
      },
      {
        "domain": "eng_signal",
        "detail": "LLL lattice reduction in MIMO wireless communications (5G sphere decoding preprocessing) and GPS carrier-phase integer ambiguity resolution (the LAMBDA method achieving centimeter-level RTK-GPS positioning).",
        "detail_ja": "5G MIMO無線通信の格子基底簡約支援復号、およびGPS搬送波位相の整数波長バイアスを高速確定してセンチメートル級測位（RTK-GPS）を実現するLAMBDA格子簡約法。"
      },
      {
        "domain": "math_bridge",
        "detail": "LLL factoring rational polynomials in polynomial time, integer relation detection (PSLQ/LLL discovering BBP hexadecimal pi formulas), and Lovász theta SDP sandwich theorem for perfect graphs.",
        "detail_ja": "LLLアルゴリズムによる有理係数多項式の多項式時間因数分解、数値実験から未知の数式（円周率のBBP公式など）を発見する整数関係探索、および完全グラフを特徴づけるロヴァースθ関数。"
      }
    ]
  },
  "cmp_kkt_fenchel": {
    "essence": "Karush-Kuhn-Tucker (KKT) conditions generalize Lagrange multipliers to active/inactive inequality boundaries, while Fenchel-Moreau Legendre-Fenchel conjugation creates a universal duality symmetry linking variational mechanics, thermodynamics, optimal transport, and machine learning.",
    "essence_ja": "KKT条件はラグランジュ未定乗数法を不等式制約の「有効／非有効な境界」へと拡張し、フェンシェル＝モローの凸共役変換（ルジャンドル変換の一般化）は解析力学・熱力学・最適輸送・機械学習を貫く普遍的な双対構造を打ち立てる。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Thermodynamic potentials (Internal Energy U, Helmholtz F, Enthalpy H, Gibbs G) are exact Legendre-Fenchel convex conjugates exchanging extensive variables (S, V) with dual Lagrange multipliers (T, P), yielding Maxwell relations and convex phase-coexistence envelopes.",
        "detail_ja": "熱力学ポテンシャル（内部エネルギーU・ヘルムホルツ自由エネルギーF・エンタルピーH・ギブズ自由エネルギーG）の相互変換がまさにフェンシェル＝モロー凸共役変換そのものであり、相転移の共通接線則（凸包化）まで統一記述する。"
      },
      {
        "domain": "phys_classical",
        "detail": "Legendre-Fenchel duality transforming the Lagrangian L(q, v) into the Hamiltonian H(q, p), and KKT complementarity conditions (Signorini's law: gap >= 0, normal force >= 0, gap * force = 0) governing rigid-body unilateral contact and friction.",
        "detail_ja": "解析力学におけるラグランジアン L(q, v) からハミルトニアン H(q, p) へのルジャンドル変換、および剛体接触力学のシニョリーニ接触条件（隙間≧0、垂直抗力≧0、隙間×抗力＝0 というKKT相補スラック条件）。"
      },
      {
        "domain": "cs_ai",
        "detail": "KKT complementary slackness explaining why Support Vector Machines depend only on sparse boundary 'support vectors' (enabling the kernel trick in dual space), alongside Kantorovich-Rubinstein Fenchel duality in Optimal Transport and Wasserstein generative models.",
        "detail_ja": "SVMにおいて「境界上の少数のサポートベクター以外のKKT乗数がすべてゼロになり、双対空間でカーネルトリックが可能になる」仕組みそのもの、および最適輸送（Wasserstein距離）におけるカントロヴィチ双対。"
      },
      {
        "domain": "eng_signal",
        "detail": "Shannon's 'Water-Filling' power allocation across OFDM frequency subchannels (Wi-Fi / 5G / DSL) derived directly in closed form from KKT Lagrange multipliers, and Chambolle-Pock primal-dual Fenchel splitting in real-time image reconstruction.",
        "detail_ja": "Wi-Fi・5GのOFDM通信において各周波数サブキャリアへ送信電力を最適配分するシャノンの「注水定理（Water-Filling）」のKKT条件からの閉形式導出、およびChambolle-Pock主双対近接アルゴリズムによる高速画像復元。"
      },
      {
        "domain": "phys_em",
        "detail": "Thomson's and Maxwell's minimum Joule-heating principles in electrical resistor/diode networks where Kirchhoff's node voltages emerge directly as the KKT/Lagrange multipliers of current conservation.",
        "detail_ja": "抵抗・ダイオード非線形電気回路のトムソン最小ジュール熱原理——電流保存制約に対するラグランジュ／KKT乗数として「各節点の電位」が、ダイオード整流特性として「KKT相補条件」が自然に出現する物理双対性。"
      },
      {
        "domain": "econ_fin",
        "detail": "Expenditure-function vs. indirect-utility microeconomic duality (Shephard's lemma), maximum-entropy exponential-family log-partition Fenchel duality, and risk-measure dual representations (CVaR).",
        "detail_ja": "ミクロ経済学における支出関数と効用関数の凸双対（シェパードの補題）、最大エントロピー法と対数分配関数のフェンシェル双対、金融リスク指標CVaR（条件付きバリュー・アット・リスク）の双対表現。"
      }
    ]
  },
  "cmp_minimax_newton": {
    "essence": "Von Neumann's and Sion's minimax theorems guarantee saddle-point equilibrium in zero-sum adversarial games and robust worst-case optimization, while Newton's method uses second-order Hessian curvature to double the number of accurate digits at every single step (quadratic convergence).",
    "essence_ja": "フォン・ノイマンとシオンのミニマックス定理は敵対的なゼロサムゲームや最悪ケース最適化に均衡鞍点の存在を保証し、ニュートン法は2階微分（ヘッセ曲率）を利用して反復ごとに有効桁数を倍増させる二次収束を実現する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Von Neumann's mixed-strategy Nash equilibrium founding modern Game Theory, security resource allocation, and minimax robust portfolio optimization hedging against worst-case market uncertainty.",
        "detail_ja": "現代ゲーム理論を創始したフォン・ノイマンのゼロサム混合戦略均衡定理、防衛・警備リソース配分ゲーム、および最悪の市場変動シナリオに対して損失上限を抑えるロバスト最適化。"
      },
      {
        "domain": "cs_ai",
        "detail": "Generative Adversarial Networks (GANs) and adversarial robustness training (Madry min-max saddle-point defense against adversarial examples), Chess/Shogi alpha-beta minimax search, and quasi-Newton L-BFGS / K-FAC second-order optimizers.",
        "detail_ja": "敵対的生成ネットワーク（GAN：生成器と識別器のミニマックスゲーム）や敵対的サンプル防御学習（min-max鞍点最適化）、チェス・将棋AIのαβミニマックス木探索、および準ニュートン法（L-BFGS）。"
      },
      {
        "domain": "phys_em",
        "detail": "Newton-Raphson AC Power-Flow solvers computing voltage magnitudes and phase angles across national high-voltage electrical grids every few seconds, and SPICE nonlinear transistor circuit simulation.",
        "detail_ja": "全国の電力系統の電圧・位相角を数秒周期で解く交流潮流計算（Newton-Raphson法なしには現代の送電網運用は成り立たない）、およびSPICE回路シミュレータの非線形トランジスタ過渡解析。"
      },
      {
        "domain": "eng_signal",
        "detail": "Parks-McClellan Remez Chebyshev minimax digital FIR filter design, Gauss-Newton / Levenberg-Marquardt bundle adjustment in Visual SLAM and 3D photogrammetry, and primal-dual Newton interior-point solvers.",
        "detail_ja": "通過帯域の最大リップル誤差を最小化するミニマックスFIRデジタルフィルタ設計（Remez法）、ロボットVisual SLAMや3D測量のバンドル調整（ガウス・ニュートン法）、およびニュートン内点法最適化ソルバー。"
      },
      {
        "domain": "earth_astro",
        "detail": "Newton-Raphson solution of Kepler's transcendental equation (M = E - e sin E) for satellite orbit propagation and four-satellite pseudorange nonlinear GPS receiver positioning.",
        "detail_ja": "人工衛星の軌道計算におけるケプラー方程式（M = E - e sin E）のニュートン法超高速反復解法、および4機以上のGPS衛星からの擬似距離連立非線形方程式をスマートフォン内部で瞬時に解く測位演算。"
      },
      {
        "domain": "math_bridge",
        "detail": "Yao's Minimax Principle (applying von Neumann's theorem to establish worst-case lower bounds for randomized algorithms), Kantorovich's Newton convergence theorem, and KAM (Kolmogorov-Arnold-Moser) super-convergent Nash-Moser Newton iteration overcoming small divisors in celestial mechanics.",
        "detail_ja": "ヤオのミニマックス原理（乱択アルゴリズムの最悪計算量下界証明の基本手法）、およびニュートン法の二次収束によって小分母問題を克服し準周期軌道の安定性を証明したKAM理論（ナッシュ＝モーザー反復）。"
      }
    ]
  }
};
