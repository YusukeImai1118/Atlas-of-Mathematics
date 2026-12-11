window.MATH_ATLAS_APPS_EXT_08 = {
  "cmp_graph": {
    "essence": "Graphs strip physical systems down to pure relational adjacency, providing a single mathematical language for internet topology, molecular bonding, neural connectomes, and knowledge databases.",
    "essence_ja": "グラフは物理的な距離や形状を捨象して「対象どうしの結合関係」だけを純粋に取り出し、通信網・分子結合・脳神経回路・知識ベースを記述する普遍言語を与える。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Graph Neural Networks (GNNs) passing learned vector messages along graph edges for drug discovery, fraud detection, and AlphaFold protein interaction modeling.",
        "detail_ja": "グラフニューラルネットワーク（GNN）による辺上のメッセージ伝播を用いた創薬分子予測、金融不正検知、タンパク質相互作用モデリング。"
      },
      {
        "domain": "chem_mat",
        "detail": "Chemical reaction networks and molecular graphs representing atoms as vertices and covalent bonds as edges for isomer enumeration and retrosynthesis.",
        "detail_ja": "原子を頂点、共有結合を辺として表す分子グラフによる構造異性体の数え上げと逆合成経路設計。"
      },
      {
        "domain": "cs_algo",
        "detail": "Web-scale hyperlink graphs, social network friend/follower graphs, and RDF/property-graph knowledge bases (Neo4j, Wikidata).",
        "detail_ja": "Webハイパーリンク構造、SNSのフォロー関係グラフ、および知識グラフデータベース（Wikidata・Neo4j等）の検索エンジン基盤。"
      }
    ]
  },
  "cmp_vertex_degree": {
    "essence": "Local vertex degrees govern network hub vulnerability, chemical valence constraints, and heavy-tailed power-law scaling across natural and engineered systems.",
    "essence_ja": "頂点次数という局所的な接続本数の分布が、巨大ネットワークのハブ脆弱性、化学原子価の制約、スケールフリー則などの大域的振る舞いを決定づける。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Hub-protein lethality in protein-protein interaction (PPI) networks, where high-degree vertices correlate strongly with essential cellular survival genes.",
        "detail_ja": "タンパク質相互作用ネットワークにおける高次数ハブ・タンパク質の特定と、細胞生存に不可欠な必須遺伝子・創薬標的の予測。"
      },
      {
        "domain": "chem_mat",
        "detail": "Valence bond rules in organic chemistry (degree 4 for carbon, 3 for nitrogen, 2 for oxygen, 1 for hydrogen) constraining valid molecular graphs.",
        "detail_ja": "有機化学における原子価則（炭素は次数4、窒素は3、酸素は2、水素は1）による可能な分子構造グラフの厳密な絞り込み。"
      },
      {
        "domain": "cs_algo",
        "detail": "Degree-distribution analysis for DDoS traffic anomaly detection, P2P overlay topology balancing, and degree-ordered graph traversal heuristics.",
        "detail_ja": "通信トラフィックの次数異常変化によるDDoS攻撃検知、P2Pネットワークの負荷分散、および次数順探索ヒューリスティクス。"
      }
    ]
  },
  "cmp_graph_laplacian": {
    "essence": "The graph Laplacian translates discrete network topology into positive-semidefinite matrix eigenvalues, governing heat diffusion, electrical resistor grids, spectral clustering, and multi-agent consensus.",
    "essence_ja": "グラフラプラシアン行列は離散ネットワークの接続構造を半正定値行列の固有値問題へと翻訳し、拡散現象・電気回路網・クラスタリング・分散合意を一元的に記述する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Spectral clustering and Laplacian eigenmaps embedding high-dimensional data manifolds into low-dimensional coordinates via Fiedler eigenvectors.",
        "detail_ja": "第2最小固有ベクトル（フィードラー・ベクトル）を用いたスペクトラル・クラスタリングおよびラプラシアン固有マップによる多様体次元削減。"
      },
      {
        "domain": "phys_em",
        "detail": "Kirchhoff current-potential equations L v = i on resistor networks, computing effective resistances and power dissipation via the Laplacian pseudoinverse L⁺.",
        "detail_ja": "抵抗回路網におけるキルヒホッフ電流・電位方程式 Lv = i と、擬似逆行列 L⁺ を用いた2点間有効抵抗・消費電力の解析。"
      },
      {
        "domain": "eng_signal",
        "detail": "Graph Signal Processing (GSP) defining the Graph Fourier Transform in the Laplacian eigenbasis to denoise sensor networks and 3D polygon meshes.",
        "detail_ja": "ラプラシアン固有基底を周波数とみなすグラフ信号処理（グラフ・フーリエ変換）による3Dポリゴンメッシュ平滑化とセンサー網ノイズ除去。"
      }
    ]
  },
  "cmp_vertex_cover": {
    "essence": "Vertex cover pinpoints the minimum set of monitoring or blocking nodes needed to intercept every link in a network, serving as the archetype of parameterized (FPT) and 2-approximation algorithms.",
    "essence_ja": "頂点被覆はネットワークのすべての辺を監視・遮断するための最小拠点集合を定め、固定パラメータ容易性（FPT）や近似アルゴリズム設計の規範モデルとなる。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Placement of minimum packet-inspection firewalls and network monitors so every communication link in an enterprise topology is audited.",
        "detail_ja": "企業通信網のすべての通信リンクを監査・防御するためのパケット検査ファイアウォールおよび監視センサーの最小拠点配置。"
      },
      {
        "domain": "bio_med",
        "detail": "Eliminating all experimental conflict pairs in synthetic biology DNA construct libraries and protein-fragment interaction screens.",
        "detail_ja": "合成生物学のDNAライブラリ設計や質量分析プロテオミクスにおける競合配列ペアの最小除去。"
      },
      {
        "domain": "econ_fin",
        "detail": "Facility monitoring and toll-booth siting across road networks to cover every highway segment at minimum infrastructure cost.",
        "detail_ja": "道路・インフラ網において全区間を漏れなくカバーする監視拠点・料金所施設の最小コスト配置計画。"
      }
    ]
  },
  "cmp_graph_walk": {
    "essence": "Counting and weighting arbitrary walks via powers of the adjacency matrix connects local step transitions to PageRank centrality, Markov chains, and polymer statistical mechanics.",
    "essence_ja": "重複を許す歩道の数え上げと重み付けは隣接行列のべき乗 A^k と直結し、マルコフ連鎖のランダムウォーク、Webの重要度評価、高分子統計力学を結びつける。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Google PageRank and personalized random-walk recommendation engines ranking nodes by the stationary distribution of damped graph walks.",
        "detail_ja": "GoogleのPageRankやSNS推薦エンジンにおける、グラフ上の減衰ランダムウォーク（歩道）の定常分布を用いた重要度ランキング。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Lattice random walks modeling ideal polymer chain conformations, diffusion constants, and Ising high-temperature loop expansions.",
        "detail_ja": "格子上の歩道アンサンブルによる理想高分子鎖の立体配座モデル、拡散係数、および統計力学の高温展開。"
      },
      {
        "domain": "math_bridge",
        "detail": "Matrix-power walk enumeration (A^k)_{uv} linking discrete graph combinatorics directly to spectral radius and Ihara zeta functions.",
        "detail_ja": "隣接行列のべき乗成分 (A^k)_{uv} による長さ k の歩道数計数と、スペクトル半径および伊原ゼータ関数への代数的橋渡し。"
      }
    ]
  },
  "cmp_simple_path": {
    "essence": "Loop-free simple paths model non-repeating causal chains, cycle-free packet routing without routing loops, and self-avoiding polymer chains in excluded-volume solvents.",
    "essence_ja": "自己交差を持たない単純道は、無限ループを防いだ通信ルーティング、因果連鎖、および排除体積効果を持つ実在高分子鎖（自己回避歩行）の厳密なモデルを与える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "BGP AS-PATH loop prevention on the global Internet, where routers reject route advertisements repeating their own Autonomous System number.",
        "detail_ja": "インターネットのBGP経路制御における AS-PATH 属性を用いたルーティングループ防止（通過済み自律システムを含まない単純道の強制）。"
      },
      {
        "domain": "chem_mat",
        "detail": "Self-Avoiding Walks (SAWs) on 3D crystal lattices modeling real swollen polymer chains that cannot occupy the same spatial site twice.",
        "detail_ja": "同じ空間格子点を二度占有できない3次元自己回避歩行（単純道）による、良溶媒中の実在高分子鎖の広がり指数スケーリング解析。"
      },
      {
        "domain": "cs_ai",
        "detail": "Multi-hop reasoning chains in knowledge graphs connecting entities via loop-free relational paths for explainable question answering.",
        "detail_ja": "知識グラフ上でエンティティ間をループなく結ぶマルチホップ推論経路の探索と、説明可能な質問応答AI。"
      }
    ]
  },
  "cmp_graph_cycle": {
    "essence": "Cycles represent feedback loops, deadlock hazards, conservation laws around closed meshes, and homological 1-cycles in discrete networks.",
    "essence_ja": "閉路はネットワーク内のフィードバック構造、デッドロックの危険性、閉ループに沿った物理保存則、および1次元ホモロジーの穴を同時に体現する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Deadlock detection in operating systems and database transaction wait-for graphs by hunting directed cycles among resource locks.",
        "detail_ja": "OSやデータベースの資源待機グラフ（Wait-for Graph）における有向閉路検出アルゴリズムを用いたデッドロック検知と解消。"
      },
      {
        "domain": "econ_fin",
        "detail": "Currency arbitrage detection (negative log-exchange-rate cycles) and multilateral debt-netting cycles clearing circular obligations without cash.",
        "detail_ja": "外国為替市場における裁定取引機会の検出（負閉路探索）や、企業間の循環債務を現金なしで相殺精算する多国間ネッティング。"
      },
      {
        "domain": "phys_em",
        "detail": "Kirchhoff's Voltage Law (∑ ΔV = 0 around every fundamental cycle) using a cycle basis of the circuit graph to solve large electrical grids.",
        "detail_ja": "電気回路グラフの基本閉路基底を用いたキルヒホッフ電圧則（任意の閉路を一周する電位差の和＝0）による大規模網解析。"
      }
    ]
  },
  "cmp_hamiltonian_cycle": {
    "essence": "Visiting every node exactly once and returning home underpins the Traveling Salesperson Problem (TSP), industrial logistics routing, genome scaffolding, and Gray-code hardware counters.",
    "essence_ja": "全頂点を重複なく一巡して出発点に戻るハミルトン閉路は、巡回セールスマン問題（TSP）の骨格として物流最適化・半導体製造・グレイコード設計を貫く。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Last-mile delivery vehicle routing and warehouse order-picking tours minimizing fuel and travel distance across thousands of customer stops.",
        "detail_ja": "数千箇所の配送先を一度ずつ巡回して帰還するラストワンマイル物流配送計画および巨大倉庫内のピッキング最短巡回経路。"
      },
      {
        "domain": "phys_em",
        "detail": "PCB laser-drilling toolpaths and rotary encoder Gray codes—realized directly as Hamiltonian cycles on the n-dimensional hypercube Q_n.",
        "detail_ja": "プリント基板の穴あけ加工ヘッドの移動経路最適化や、n次元超立方体グラフ上のハミルトン閉路そのものであるロータリーエンコーダ用グレイコード。"
      },
      {
        "domain": "earth_astro",
        "detail": "Space-telescope slew scheduling (Hubble / JWST) ordering sky targets into minimum-propellant observation tours.",
        "detail_ja": "宇宙望遠鏡（JWST等）が多数の観測対象天体を最小限の姿勢制御コストで順次観測するためのスルー順序計画。"
      }
    ]
  },
  "cmp_graph_connectivity": {
    "essence": "Vertex and edge connectivity quantify fault tolerance against node/link failures, dictating redundant backbone architecture and biconnected rigid frameworks.",
    "essence_ja": "頂点連結度と辺連結度は拠点や回線の故障に対する耐障害性を定量化し、無停止バックボーン通信網や剛体フレームワーク設計の基準を与える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Designing k-connected cloud data-center backbones and SONET optical rings that survive any k - 1 simultaneous fiber cuts without outage.",
        "detail_ja": "任意の k-1 箇所の光ファイバー断線やルータ故障が同時発生しても通信途絶を起こさない k-連結クラウドバックボーン網の設計。"
      },
      {
        "domain": "phys_classical",
        "detail": "Structural rigidity of truss bridges and robotic multi-agent formations requiring higher graph connectivity to prevent floppy hinge modes.",
        "detail_ja": "トラス橋梁の構造剛性解析および複数ドローン編隊飛行において相対位置を崩さず維持するために必要なグラフ連結度条件。"
      },
      {
        "domain": "bio_med",
        "detail": "Ecological food-web robustness analysis identifying keystone species (cut-vertices / articulation points) whose extinction fragments an ecosystem.",
        "detail_ja": "生態系の食物網グラフにおける関節点（切断頂点）の抽出による、絶滅すると生態系全体が崩壊するキーストーン種の特定。"
      }
    ]
  },
  "cmp_network_cut": {
    "essence": "Minimum cuts expose the tightest capacity bottlenecks in flow networks and transform foreground/background image segmentation and VLSI partitioning into fast polynomial-time solvers.",
    "essence_ja": "ネットワークカットは通信・物流網の最小容量ボトルネックを暴き出すとともに、画像領域分割や半導体チップ分割を高速な最小カット問題へと帰着させる。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Graph-cut computer vision algorithms (Boykov-Kolmogorov) segmenting medical 3D MRI organs from background via exact s-t minimum cuts.",
        "detail_ja": "グラフカット法（Boykov-Kolmogorov等）により画素格子上の最小 s-t カットを厳密計算し、3次元医療MRI画像から臓器領域を高精度に切り出す技術。"
      },
      {
        "domain": "phys_em",
        "detail": "VLSI circuit netlist partitioning minimizing inter-chip wire crossings and power latency across multi-die semiconductor packages.",
        "detail_ja": "VLSI半導体設計においてチップ間の配線横断本数（カットサイズ）と信号遅延を最小化する回路ネットリスト分割。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Exact ground-state energy computation of random-field ferromagnetic Ising spin systems via minimum s-t graph cuts.",
        "detail_ja": "ランダム磁場強磁性イジング模型の厳密な基底状態（エネルギー最小スピン配置）をネットワークの最小カットとして多項式時間で求める統計物理計算。"
      }
    ]
  },
  "cmp_tree": {
    "essence": "Acyclic tree hierarchies enable logarithmic search in databases, uniquely parse linguistic and program syntax, and reconstruct evolutionary phylogenies from DNA.",
    "essence_ja": "閉路を持たない木構造は、データベースの対数時間検索、プログラムや自然言語の構文木、そしてDNA配列からの生物進化系統樹の復元を一手に担う。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Balanced search trees (B+ trees in SQL databases, red-black trees, Merkle hash trees in Git/blockchains) guaranteeing O(log n) lookup and integrity.",
        "detail_ja": "リレーショナルDBのB+木インデックス、赤黒木、およびGitや分散台帳のデータ改ざんを検知するマークル・ハッシュ木。"
      },
      {
        "domain": "bio_med",
        "detail": "Phylogenetic trees reconstructing evolutionary speciation histories of viruses (SARS-CoV-2) and species from genomic sequence divergences.",
        "detail_ja": "ゲノム塩基配列の変異距離からウイルスの変異株分岐や生物の種分化の歴史を復元する進化系統樹。"
      },
      {
        "domain": "cs_ai",
        "detail": "Decision tree ensembles (Random Forests, XGBoost) and Monte Carlo Tree Search (MCTS) guiding sequential planning and tabular AI.",
        "detail_ja": "決定木アンサンブル（ランダムフォレスト・XGBoost）による表形式データ予測と、モンテカルロ木探索（MCTS）による逐次意思決定。"
      }
    ]
  },
  "cmp_spanning_tree": {
    "essence": "Spanning trees maintain 100% network reachability with zero broadcast-storm loops and minimum total cable or infrastructure cost.",
    "essence_ja": "全域木はブロードキャスト・ストームを引き起こすループを完全に排除しながら、全拠点を最小コストで漏れなく接続するインフラ骨格を与える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "IEEE 802.1D Spanning Tree Protocol (STP) in Ethernet switches automatically disabling cyclic links to prevent infinite packet broadcast storms.",
        "detail_ja": "イーサネットLANスイッチのスパニングツリー・プロトコル（STP）による冗長ループの自動論理遮断とブロードキャスト・ストーム防止。"
      },
      {
        "domain": "econ_fin",
        "detail": "Minimum Spanning Tree (Kruskal / Prim) design of offshore wind-farm subsea power cables, fiber-optic rollouts, and water pipelines.",
        "detail_ja": "洋上風力発電の海底送電ケーブル、光ファイバー網、上下水道パイプラインを最小総延長コストで全拠点接続する最小全域木設計。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Uniform Spanning Trees (UST) and loop-erased random walks modeling conformal-invariant statistical physics and river drainage basins.",
        "detail_ja": "一様ランダム全域木（UST）による共形不変な臨界統計力学モデルおよび河川流域ネットワークのフラクタル構造解析。"
      }
    ]
  },
  "cmp_proper_coloring": {
    "essence": "Proper vertex coloring turns conflict avoidance—whenever two tasks, variables, or transmitters cannot share the same resource—into clean partition into independent color classes.",
    "essence_ja": "頂点彩色は「競合する2要素に同じ資源を割り当ててはならない」というあらゆる衝突回避問題を、独立集合（色クラス）への分割として定式化する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Compiler CPU register allocation (Chaitin's algorithm): variables alive simultaneously are linked by an interference edge and colored into physical registers.",
        "detail_ja": "コンパイラのCPUレジスタ割り当て（チャイティンの彩色法）：生存区間が重なる変数どうしを辺で結び、頂点彩色によって物理レジスタへ衝突なく格納する技術。"
      },
      {
        "domain": "eng_signal",
        "detail": "Cellular base-station and Wi-Fi channel assignment preventing co-channel electromagnetic interference between overlapping coverage cells.",
        "detail_ja": "電波干渉が起きる隣接基地局やWi-Fiアクセスポイントに対し、異なる周波数チャネル（色）を割り当てて混信を防ぐ無線資源管理。"
      },
      {
        "domain": "cs_algo",
        "detail": "Parallel scientific computing (multicolor Gauss-Seidel / finite-element mesh updates) updating same-colored mesh nodes simultaneously without race conditions.",
        "detail_ja": "並列数値計算（多色ガウス＝ザイデル法や有限要素メッシュ更新）において、同じ色の格子点をデータ競合なしにGPUで一斉並列更新する技法。"
      }
    ]
  },
  "cmp_bipartite_graph": {
    "essence": "Two-sided bipartite networks eliminate odd-cycle frustrations, powering recommender systems, modern LDPC/Tanner error-correcting codes, and market matching.",
    "essence_ja": "奇数長閉路を持たない二部グラフは2種類の対象間の関係を純粋に表現し、推薦システム、5G通信のタナーグラフ符号、二面市場マッチングの基盤となる。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Tanner bipartite graphs linking variable nodes and parity-check nodes in Low-Density Parity-Check (LDPC) codes used in 5G, Wi-Fi 6, and SSD flash memory.",
        "detail_ja": "5G通信・Wi-Fi・SSD記憶装置で用いられるLDPC（低密度パリティ検査）符号において、ビット頂点と検査式頂点を結ぶタナー二部グラフ上の信念伝播復号。"
      },
      {
        "domain": "econ_fin",
        "detail": "Two-sided marketplace matching (riders to drivers, ad slots to advertisers, students to schools) maximizing welfare via bipartite assignment.",
        "detail_ja": "配車アプリの乗客とドライバー、広告枠と広告主、学生と配属先を結ぶ二面市場プラットフォームの最適割当アルゴリズム。"
      },
      {
        "domain": "bio_med",
        "detail": "Petri nets and metabolic reaction-metabolite bipartite networks modeling stoichiometric biochemical pathways in systems biology.",
        "detail_ja": "システム生物学における「代謝物質」と「酵素反応」の二種類の頂点を交互に結ぶ代謝経路二部ネットワークおよびペトリネット解析。"
      }
    ]
  },
  "cmp_edge_coloring": {
    "essence": "Edge coloring decomposes all pairwise interactions of a network into minimum conflict-free rounds (matchings), governing tournament timetabling and optical switch crossbar scheduling.",
    "essence_ja": "辺彩色はネットワークの全ペア相互作用を最小限の衝突なしラウンド（マッチング）へ分解し、スポーツ日程作成から光通信スイッチ制御までを最適化する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "High-speed data-center crossbar switch scheduling and TDM/WDM optical fiber routing partitioning packet transfers into collision-free time slots.",
        "detail_ja": "データセンターの高速クロスバースイッチおよび光波長分割多重（WDM）ルータにおいて、入出力ポート衝突を起こさずにパケットを転送するタイムスロット割当。"
      },
      {
        "domain": "econ_fin",
        "detail": "Round-robin professional sports league scheduling and parent-teacher conference timetabling using canonical 1-factorizations of complete graphs.",
        "detail_ja": "プロスポーツの総当たりリーグ戦日程や面談スケジュールにおいて、各チーム・担当者が各節ちょうど1回だけ対戦するよう組む最小日程編成。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Ordering two-qubit entangling gates on superconducting quantum processors into minimum circuit-depth parallel execution layers.",
        "detail_ja": "超伝導量子プロセッサ上で同じ量子ビットを共有しない2量子ビットゲートを同時並列実行レイヤー（色）へ分け、デコヒーレンス前に計算を終える回路深さ圧縮。"
      }
    ]
  },
  "cmp_clique": {
    "essence": "Cliques capture maximally cohesive, all-to-all connected clusters—revealing tightly coordinated communities, 3D molecular docking alignments, and portfolio correlation blocks.",
    "essence_ja": "クリークは全員が相互に直結した最大凝集クラスターを捉え、密なコミュニティ抽出、分子立体構造照合、金融資産の共変動ブロック特定に威力を発揮する。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "3D pharmacophore alignment and protein structure comparison by finding maximum cliques in correspondence product graphs of atomic distances.",
        "detail_ja": "2つの分子やタンパク質の原子間距離一致グラフから最大クリークを探索することによる、創薬ファーマコフォアの3次元立体構造アラインメント。"
      },
      {
        "domain": "bio_med",
        "detail": "Identifying tightly co-expressed gene modules and multi-protein complexes inside transcriptomic and proteomic correlation networks.",
        "detail_ja": "遺伝子共発現ネットワークやタンパク質相関グラフの中から、常に一体となって働くタンパク質複合体・機能モジュールをクリークとして同定する解析。"
      },
      {
        "domain": "cs_ai",
        "detail": "3D LIDAR/visual SLAM point-cloud registration (TEASER++) filtering extreme sensor outliers by extracting the maximum inlier consistency clique.",
        "detail_ja": "自動運転車の3D点群マッチング（SLAM）において、大量の外れ値ノイズの中から幾何学的に整合する真の対応点群を最大クリークとして一括抽出する手法。"
      }
    ]
  },
  "cmp_indep_set": {
    "essence": "Independent sets select the largest possible collection of mutually non-conflicting items, governing wireless throughput capacity, map label placement, and Shannon zero-error channel capacity.",
    "essence_ja": "独立集合は互いに一切干渉しない要素の最大集合を選び出し、無線通信の同時送信容量、地図ラベルの非重複配置、シャノンのゼロ誤り通信容量を決定する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Shannon zero-error capacity of noisy channels (computed via maximum independent sets in strong graph powers, solved for C₅ by Lovász's theta function).",
        "detail_ja": "誤りの紛らわしい記号を辺で結んだ混同グラフの最大独立集合に基づく、シャノンの「誤り確率ゼロ通信路容量」の設計。"
      },
      {
        "domain": "earth_astro",
        "detail": "Automated cartographic map labeling (GIS) placing the maximum number of non-overlapping city names and POI icons on digital maps.",
        "detail_ja": "デジタル地図（GIS）において文字枠が重なる候補どうしを辺で結び、重なり合わない最大個数の地名・アイコンを見やすく自動配置する地図描画。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Neutral-atom Rydberg quantum simulators natively solving Maximum Weight Independent Set on unit-disk graphs via physical Rydberg blockade.",
        "detail_ja": "冷却中性原子リュードベリ量子シミュレータにおける「近接原子の同時励起を許さないリュードベリ閉塞効果」を直接使った最大独立集合の物理計算。"
      }
    ]
  },
  "cmp_permutation": {
    "essence": "Permutations formalize reversible rearrangements, underlying block-cipher diffusion layers, sorting network complexity, determinant signs, and indistinguishable quantum particle statistics.",
    "essence_ja": "順列（置換）は「要素を過不足なく入れ替える可逆操作」を定式化し、共通鍵暗号の拡散層、ソートアルゴリズム、行列式の符号、量子統計力学の根幹をなす。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Substitution-Permutation Networks (AES ShiftRows/S-boxes and SHA-3 Keccak-f sponges) scrambling bits via high-nonlinearity permutations.",
        "detail_ja": "共通鍵暗号AESの置換・転置ネットワーク（SPN）やハッシュ関数SHA-3（Keccak）においてビット列を徹底的に撹拌する暗号学的置換。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Bosonic symmetric vs. fermionic antisymmetric wavefunctions (Pauli exclusion and Slater determinants) governed by parity signs sgn(σ) of particle permutations.",
        "detail_ja": "同種粒子の入れ替え順列 σ に対して波動関数が対称（ボソン）か符号反転（フェルミオンのパウリ排他律・スレーター行列式）かを決める量子統計原理。"
      },
      {
        "domain": "cs_algo",
        "detail": "Comparison-based sorting lower bounds (log₂(n!) = Θ(n log n)) and permutation-group puzzle/robot motion planning.",
        "detail_ja": "n! 通りの順列を区別するために比較ソートが必ず Ω(n log n) 手を要することの情報論的証明と、置換群を用いた効率的データ整列。"
      }
    ]
  },
  "cmp_hypergraph": {
    "essence": "Hypergraphs capture higher-order group interactions beyond pairwise links, modeling relational database joins, multi-pin VLSI nets, and multi-party social/biological complexes.",
    "essence_ja": "ハイパーグラフは2者間関係を超えた「多対多のグループ同時結合」を表現し、データベースのクエリ最適化、半導体多端子配線、高次複雑系ネットワークを記述する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "EDA chip floorplanning and FPGA synthesis (hMETIS / KaHyPar), where a single clock or signal net connects dozens of transistor pins as one hyperedge.",
        "detail_ja": "半導体EDA配置配線ツール（hMETIS等）において、1本の信号線が多数のゲート端子を同時接続するネットをハイパー辺として扱う超大規模回路分割。"
      },
      {
        "domain": "cs_algo",
        "detail": "Acyclic database conjunctive query optimization (Yannakakis algorithm) modeling multi-column SQL table joins as hypergraphs.",
        "detail_ja": "リレーショナルデータベースにおいて複数テーブルにまたがるSQL結合クエリをハイパーグラフとして表現し、非巡回性を利用して高速応答するクエリ最適化。"
      },
      {
        "domain": "bio_med",
        "detail": "Stoichiometric biochemical reaction hypergraphs (A + B → C + D) and multi-organelle chromatin contact maps ( Pore-C / multi-way Hi-C ).",
        "detail_ja": "複数の基質と生成物が同時に反応する生化学反応ハイパーグラフ、および細胞核内で3箇所以上のゲノム領域が同時接触する高次クロマチン構造解析。"
      }
    ]
  },
  "cmp_antichain": {
    "essence": "Antichains characterize mutually incomparable configurations in partially ordered systems—governing Pareto-optimal trade-off frontiers, causal spacetime slices, and access-control lattices.",
    "essence_ja": "反鎖は半順序構造の中で「どの要素も他の要素に優越・包含されない比較不能な集合」を特徴づけ、多目的最適化のパレート最適解や時空の同時刻断面を表す。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Pareto-optimal frontiers in multi-objective engineering design and portfolio selection—forming maximal antichains in the dominance partial order.",
        "detail_ja": "コスト・性能・リスクなど複数指標の優越順序において、どの案も他案の完全下位互換にならない「パレート最適フロント（反鎖）」の算出。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Achronal spacelike hypersurfaces in causal-set quantum gravity, modeled as maximal antichains of events with zero causal precedence between them.",
        "detail_ja": "因果集合アプローチによる時空物理において、互いに光速でも因果的影響を与え合わない同時刻的（空間的）事象断面としての極大反鎖。"
      },
      {
        "domain": "cs_algo",
        "detail": "Antichain algorithms for model checking, nondeterministic automaton inclusion testing, and distributed vector-clock concurrency snapshots.",
        "detail_ja": "分散システムのベクタークロックによる一貫性のある並列スナップショット取得、およびオートマトン包含判定（モデル検査）の反鎖高速化。"
      }
    ]
  },
  "cmp_arith_prog": {
    "essence": "Progression-free (Salem–Spencer and cap) sets avoid additive linear correlations—powering sub-cubic fast matrix multiplication constructions, low-collision hashing, and additive Ramsey bounds.",
    "essence_ja": "等差数列を含まない集合（サレム＝スペンサー集合・キャップ集合）は加法的な線形相関を完全に回避し、超高速行列積アルゴリズムや無衝突符号・加法的組合せ論を駆動する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Behrend and cap-set progression-free constructions used inside Coppersmith–Winograd laser-method tensors for sub-cubic O(n^ω) fast matrix multiplication.",
        "detail_ja": "コッパースミス＝ウィノグラード法による高速行列乗算 O(n^ω) のテンソル構成において干渉項を消去する無等差数列集合（ベーレンド構成）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Roth's, Szemerédi's, and Kelley–Meka quantitative bounds on progression-free density r_k(N) = o(N), bridged directly to Van der Waerden numbers and Green–Tao.",
        "detail_ja": "ロスの定理・セメレディの定理・ケリー＝メカの準多項式境界が解明した無等差数列集合の密度減衰 r_k(N)=o(N) とファン・デル・ヴェルデン数への直結。"
      },
      {
        "domain": "eng_signal",
        "detail": "Golomb rulers and progression-free sparse antenna array spacings eliminating third-order intermodulation and redundant interferometric baselines in radio astronomy.",
        "detail_ja": "3次相互変調歪みや電波干渉計の冗長基線を排除するスパース・アンテナ素子配置および無等差周波数割り当て。"
      }
    ]
  },
  "cmp_matroid_rank": {
    "essence": "Matroid rank distills submodular diminishing returns—uniting electrical circuit degrees of freedom, network coding multicast capacity, and greedy sensor placement.",
    "essence_ja": "マトロイド階数関数は「収穫逓減（劣モジュラ性）」を伴う独立自由度を測り、電気回路の独立方程式数、ネットワーク符号化容量、貪欲センサー配置を統一する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Submodular maximization for active learning, document summarization, and optimal environmental sensor placement with guaranteed (1 - 1/e) greedy approximation.",
        "detail_ja": "劣モジュラ階数関数の貪欲最大化による、能動学習のデータ選択、自動文書要約、および環境観測センサーの準最適（1 - 1/e 保証）配置。"
      },
      {
        "domain": "eng_signal",
        "detail": "Linear network coding capacity and distributed storage repair rank over finite fields governed by representable matroid rank inequalities.",
        "detail_ja": "有限体上の線形ネットワーク符号化におけるマルチキャスト伝送容量および分散ストレージ修復自由度のマトロイド階数解析。"
      },
      {
        "domain": "phys_classical",
        "detail": "Rigidity matroid rank of bar-and-joint mechanical frameworks (Laman's 2|V| - 3 rank criterion) determining degrees of freedom in CAD and protein folding.",
        "detail_ja": "機械リンク機構・CAD設計・タンパク質の柔軟性解析において、骨組みが剛体となるか変形自由度を持つかを判定する剛性マトロイドの階数。"
      }
    ]
  },
  "cmp_hamming_dist": {
    "essence": "Hamming distance endows discrete symbol strings with metric geometry, quantifying bit-error rates in communications, mutational divergence in genomics, and binary similarity search.",
    "essence_ja": "ハミング距離は離散記号列に距離空間の幾何学を導入し、通信ビット誤り率、ゲノム点突然変異の進化距離、バイナリハッシュ高速検索を定量化する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Locality-Sensitive Hashing (SimHash / binary embeddings) indexing billion-image and document databases via single-instruction CPU POPCNT XOR Hamming distance.",
        "detail_ja": "数十億枚の重複画像検知や近似最近傍探索において、特徴量をビット列化しCPUの1命令（XOR + POPCNT）でハミング距離を超高速計算する検索基盤。"
      },
      {
        "domain": "bio_med",
        "detail": "CRISPR-Cas9 guide-RNA off-target safety scoring by bounding minimum Hamming distance against all 3-billion-base human genome windows.",
        "detail_ja": "CRISPRゲノム編集において、設計したガイドRNAが意図しない遺伝子を切断しないようヒト全ゲノムとの最小ハミング距離を検証するオフターゲット安全性評価。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Iris biometric authentication (Daugman IrisCode) and side-channel power analysis modeling Hamming distance of switching CPU registers.",
        "detail_ja": "虹彩認証（IrisCode）における個人識別マッチング、およびレジスタ遷移のハミング距離と消費電力の相関を利用した暗号チップのサイドチャネル評価。"
      }
    ]
  },
  "cmp_reed_solomon": {
    "essence": "By oversampling finite-field polynomials, Reed-Solomon codes achieve optimal MDS burst-error and erasure recovery across QR codes, cloud RAID storage, and interplanetary spacecraft.",
    "essence_ja": "有限体上の多項式評価に基づくリード・ソロモン符号は理論限界（MDS）の誤り・消失訂正能力を達成し、QRコード、クラウド分散ストレージ、深宇宙通信を守り抜く。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "NASA Voyager, Mars Rovers, and Deep Space Network downlinks protecting faint interplanetary telemetry against cosmic-ray burst errors.",
        "detail_ja": "ボイジャー探査機や火星ローバーなど深宇宙探査機からの微弱な惑星間通信データを宇宙線バースト誤りから復元するテレメトリ符号。"
      },
      {
        "domain": "cs_algo",
        "detail": "Erasure coding in hyperscale cloud object storage (AWS S3, HDFS, RAID-6) reconstructing lost hard drives without 3× replication overhead.",
        "detail_ja": "クラウド大規模分散ストレージ（RAID-6、HDFS、クラウドオブジェクト保存）において、複数台のHDDが同時故障しても多項式補間で完全復旧する消失訂正技術。"
      },
      {
        "domain": "eng_signal",
        "detail": "QR codes, Blu-ray/CD optical discs, and DVB digital television broadcasts reading cleanly despite scratches, smudges, or up to 30% torn labels.",
        "detail_ja": "面積の最大約30%が汚損・欠損しても瞬時に読み取れるQRコードや、傷に強いCD/Blu-ray光ディスク・地上デジタル放送の誤り訂正基盤。"
      }
    ]
  },
  "cmp_bool_circuit": {
    "essence": "Boolean circuits bridge mathematical logic straight into CMOS silicon transistors, defining hardware chip area, clock-cycle propagation delay, and encrypted garbled-circuit protocols.",
    "essence_ja": "ブール回路は数理論理をCMOS半導体トランジスタ配線へと直接結実させ、プロセッサの回路面積・クロック遅延の最小化および秘密計算プロトコルを支える。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "CPU/GPU arithmetic logic units (carry-lookahead adders, Wallace-tree multipliers) minimizing circuit depth to hit multi-gigahertz clock frequencies.",
        "detail_ja": "CPUやGPUの演算器（桁上げ先見加算器や並列乗算器）において回路深さを対数オーダーに圧縮し、数GHzの高速クロック動作を実現する論理合成。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Yao's Garbled Circuits in Secure Multi-Party Computation (MPC), allowing hospitals or banks to evaluate joint functions on private data without sharing inputs.",
        "detail_ja": "秘密計算（YaoのGarbled Circuit）において関数をブール回路に変換して暗号化し、複数組織が互いの機密生データを一切開示せずに共同統計解析を行う技術。"
      },
      {
        "domain": "math_bridge",
        "detail": "Circuit complexity lower bounds (AC⁰, NC¹, P/poly) analyzing parallelizability and parity/majority gate thresholds.",
        "detail_ja": "定数深さ回路クラス AC⁰ や対数深さ並列計算クラス NC¹ の分離による、並列計算の理論的限界の解明。"
      }
    ]
  },
  "cmp_cnf": {
    "essence": "Conjunctive Normal Form provides the universal input language for industrial CDCL SAT solvers, cracking million-variable hardware verification, package dependency, and combinatorial proofs.",
    "essence_ja": "連言標準形（CNF）は現代の超高速SATソルバーの標準入力形式として、数百万変数の半導体バグ検証、ソフトウェア依存解決、数学の計算機援用証明を駆動する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Formal hardware equivalence checking and bounded model checking at Intel/AMD/NVIDIA, encoding microprocessor designs into CNF to hunt corner-case silicon bugs.",
        "detail_ja": "最新CPU・GPU開発における形式的等価性検証および有界モデル検査（回路仕様を巨大なCNF式へ変換しSATソルバーで設計バグの反例を自動網羅探索）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Software package managers (Linux apt/rpm, Conda, Cargo) encoding version incompatibilities as CNF clauses to resolve conflict-free installations.",
        "detail_ja": "OSや言語のパッケージ管理システムにおいて、数万ライブラリのバージョン依存・競合関係をCNF節として記述し整合的な導入構成を自動解決する仕組み。"
      },
      {
        "domain": "math_bridge",
        "detail": "Computer-assisted mathematics solving the Boolean Pythagorean Triples and Keller's tiling problems via CNF encoding and machine-checkable DRAT certificates.",
        "detail_ja": "ブール・ピタゴラス数問題やケラーの空間充填問題など長年未解決だった離散数学の難問をCNFへ符号化し、検証可能なDRAT証明付きで解決した計算機数学。"
      }
    ]
  },
  "cmp_reg_lang": {
    "essence": "Regular languages guarantee linear-time O(n), constant-memory streaming text recognition, powering regular-expression engines, network intrusion filters, and lexical analyzers.",
    "essence_ja": "正規言語はメモリ消費ゼロ増加かつ入力長に比例する線形時間 O(n) でのストリーム照合を保証し、正規表現エンジン、通信フィルタ、字句解析器を支える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Linear-time regex engines (RE2, Rust regex, grep) and compiler lexers scanning gigabytes of source code or logs without catastrophic backtracking.",
        "detail_ja": "バックトラック爆発を起こさず常に線形時間 O(n) を保証する高速正規表現エンジン（Google RE2・Rust regex・grep）およびコンパイラ字句解析器。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Line-rate Deep Packet Inspection (DPI) and Web Application Firewalls scanning 100-Gbps network streams against thousands of attack signatures simultaneously.",
        "detail_ja": "100Gbps級の高速ネットワーク回線上で数千種類の攻撃シグネチャを同時ストリーム照合する侵入検知システム（IDS）およびファイアウォール。"
      },
      {
        "domain": "bio_med",
        "detail": "PROSITE protein motif scanning matching functional amino-acid active-site patterns across proteome sequence databases.",
        "detail_ja": "アミノ酸配列データベース全体から酵素活性部位などの保存配列モチーフ（PROSITEパターン）を高速検索するバイオインフォマティクス解析。"
      }
    ]
  },
  "cmp_computable_fn": {
    "essence": "Computable functions establish the universal, hardware-independent mathematical ceiling of what any algorithm, physical computer, or formal axiomatic system can ever calculate.",
    "essence_ja": "計算可能関数は特定のハードウェアや言語に一切依存しない「アルゴリズムで計算できるものの絶対的範囲」を画定し、計算機科学と数理論理学の共通土台をなす。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Universal compilers, virtual machines (JVM, WebAssembly), and interpreters—concrete engineering realizations of Kleene's universal computable function φ_U(e, x).",
        "detail_ja": "プログラム番号 e とデータ x を受け取って任意の計算を模倣する「万能計算可能関数」の工学的実体としての仮想マシン（WebAssembly・JVM）とインタプリタ。"
      },
      {
        "domain": "math_bridge",
        "detail": "Computable analysis defining computable real numbers (π, e, algebraic numbers) and rigorous arbitrary-precision interval arithmetic.",
        "detail_ja": "実数を任意精度で近似するアルゴリズムとして定式化する「計算可能解析学」と、丸め誤差を厳密保証する区間演算ライブラリ。"
      },
      {
        "domain": "cs_ai",
        "detail": "Turing-completeness theorems for neural architectures, Rule 110 cellular automata, and transformer execution loops.",
        "detail_ja": "セル・オートマトン（Rule 110）やメモリ付きニューラルモデルが任意の計算可能関数を模倣できることを示すチューリング完全性の理論解析。"
      }
    ]
  },
  "cmp_re_set": {
    "essence": "Recursively enumerable sets formalize semi-decidable search horizons—where positive witnesses (proofs, counterexamples, program crashes) can be systematically found even when non-existence cannot be certified.",
    "essence_ja": "帰納的可算集合は「証拠が存在すれば有限時間で必ず発見できるが、存在しない場合は探索が終わらない」半決定可能な探索地平（定理証明やバグ発見）を定式化する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "First-order automated theorem proving (Vampire, E prover): valid consequences of ZFC or first-order axioms form a recursively enumerable set via Gödel completeness.",
        "detail_ja": "一階述語論理の自動定理証明系（完全性により「証明可能な論理式全体」は帰納的可算集合をなし、真なる定理なら有限ステップで必ず証明木に到達する）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Fuzzing and symbolic execution bug-hunters (AFL++, KLEE) systematically enumerating execution paths to uncover crash witnesses.",
        "detail_ja": "シンボリック実行やファジング（KLEE・AFL++）により実行経路を網羅列挙し、脆弱性やクラッシュを引き起こす入力証拠を発見する半決定検証。"
      },
      {
        "domain": "math_bridge",
        "detail": "Matiyasevich's DPRM solution to Hilbert's 10th Problem showing every recursively enumerable set coincides with the integer-solution projection of a Diophantine polynomial.",
        "detail_ja": "あらゆる帰納的可算集合が実はある整数係数多項式（ディオファントス方程式）の整数解集合と一致することを示したヒルベルト第10問題の解決（MRDP）。"
      }
    ]
  },
  "cmp_decidable_set": {
    "essence": "Decidable sets carve out expressive islands of logic, algebra, and geometry where terminating algorithms are guaranteed to answer every query with 100% certainty.",
    "essence_ja": "決定可能集合は「どんな質問にも必ず有限時間で確実にYES/NOを返せる」論理と代数の安全な島々を切り出し、自動検証ツールや数式処理系を成立させる。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "SMT solver decision procedures (Z3, CVC5) exploiting decidable theories—Presburger linear integer arithmetic, bit-vectors, and real closed fields (Tarski).",
        "detail_ja": "プレスブルガー線形整数算術や実閉体（タルスキの限量子消去）など「決定可能な論理体系」を組み合わせて必ず停止判定を下すSMTソルバー（Z3・CVC5）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Gröbner basis ideal membership over polynomial rings k[x₁, ..., x_n] algorithmically deciding systems of multivariate algebraic equations.",
        "detail_ja": "グレブナー基底を用いた多変数多項式イデアルの所属判定アルゴリズムと、計算代数システムにおける幾何定理の自動決定。"
      },
      {
        "domain": "phys_em",
        "detail": "Finite-state LTL/CTL temporal logic model checking certifying safety and liveness of spacecraft controllers and cache-coherence protocols.",
        "detail_ja": "時相論理（LTL/CTL）モデル検査による宇宙機制御プロトコルやマルチコアCPUキャッシュ一貫性の完全自動決定検証。"
      }
    ]
  },
  "cmp_lambda_term": {
    "essence": "Lambda terms distill all programming down to variable binding and higher-order function composition, serving as the core calculus of functional languages, closures, and compiler intermediate representations.",
    "essence_ja": "ラムダ項はあらゆるプログラムを「変数の束縛と高階関数の合成」へと純化し、関数型プログラミング言語・クロージャ・コンパイラ中間表現の理論核をなす。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Functional programming languages (Haskell, OCaml, Scala, Lisp) and map/filter/reduce closures in JavaScript, Python, and Rust.",
        "detail_ja": "Haskell・OCaml・Lispなどの関数型言語の中核表現、およびPython・JavaScript・Rust等すべての現代言語に導入されたラムダ式（無名関数・クロージャ）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Continuation-Passing Style (CPS) and Static Single Assignment (SSA) compiler intermediate representations isomorphic to restricted lambda calculi.",
        "detail_ja": "最適化コンパイラ（GHC Core・LLVM SSA・継続渡しスタイルCPS）においてプログラム変換を数学的に安全に行うための関数型中間表現。"
      },
      {
        "domain": "cs_ai",
        "detail": "Montague formal semantics in computational linguistics translating natural-language sentences compositionally into logical lambda terms.",
        "detail_ja": "計算言語学（モンタギュー意味論）において、自然言語の文の意味を単語ごとのラムダ項の関数適用（β簡約）によって構成的に合成する手法。"
      }
    ]
  },
  "cmp_asymptotic_time": {
    "essence": "Asymptotic Big-O scaling separates algorithms that conquer billion-item datasets in seconds (O(n log n)) from brute-force methods that freeze before n = 100 (O(2^n)).",
    "essence_ja": "漸近的時間計算量（Big-O）は、10億件のデータを数秒で捌く O(n log n) 手法と、わずか100件で宇宙の年齢を超えて停止する O(2^n) 手法を決定的に峻別する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Cooley-Tukey Fast Fourier Transform (FFT) collapsing discrete Fourier complexity from O(n²) to O(n log n)—enabling real-time Wi-Fi, MRI, and audio streaming.",
        "detail_ja": "離散フーリエ変換の計算量を O(n²) から O(n log n) へ大幅に削減し、リアルタイムのWi-Fi通信・MRI撮像・音声画像圧縮を可能にした高速フーリエ変換（FFT）。"
      },
      {
        "domain": "earth_astro",
        "detail": "Barnes-Hut and Fast Multipole Methods accelerating N-body galaxy simulations from O(N²) pairwise gravity forces to O(N log N) and O(N).",
        "detail_ja": "銀河衝突や分子動力学のN体重力計算をナイーブな O(N²) から O(N log N) や O(N) へ高速化するバーンズ＝ハット木法および高速多重極展開法（FMM）。"
      },
      {
        "domain": "cs_ai",
        "detail": "FlashAttention and sub-quadratic state-space architectures overcoming the O(L²) sequence-length bottleneck of Transformer self-attention.",
        "detail_ja": "大規模言語モデル（Transformer）における文脈長 L に対する自己注意機構の O(L²) 計算量ボトルネック解析と高速アテンション設計。"
      }
    ]
  },
  "cmp_class_np": {
    "essence": "Complexity class NP captures the fundamental asymmetry between discovery and verification—defining every search space where candidate solutions are short and fast to check.",
    "essence_ja": "クラスNPは「解を自力で発見する難しさ」と「提示された解を検算する容易さ」の本質的非対称性を捉え、組合せ探索・暗号認証・自動推論の舞台を画定する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Asymmetric authentication and proof-of-work puzzles: verifying a digital signature or valid block hash takes microseconds (P), while forging witnesses faces NP search.",
        "detail_ja": "電子署名の検証や暗号パズルにおいて、「正当な証拠の検算は一瞬（多項式時間）だが、秘密なしに証拠を偽造探索することは困難」という非対称性の利用。"
      },
      {
        "domain": "bio_med",
        "detail": "3D protein folding lattice models and RNA secondary-structure design where target energy thresholds are fast to evaluate on any proposed conformation.",
        "detail_ja": "与えられた立体配置のエネルギー計算（検算）は高速だが、無数の折り畳み候補から目標エネルギー以下の構造を探すタンパク質格子モデル。"
      },
      {
        "domain": "math_bridge",
        "detail": "Formal mathematical proof verification: deciding whether a statement admits a formal proof of length ≤ N belongs directly to NP whenever a proof assistant checks inference steps in polynomial time.",
        "detail_ja": "「長さ N 以内の形式証明が存在するか否か」の判定問題自体が、証明の機械的検算が多項式時間で完了するためクラス NP に属するという計算論的特徴づけ。"
      }
    ]
  },
  "cmp_poly_reduction": {
    "essence": "Polynomial-time reductions serve a dual purpose across computer science: establishing intractability lower bounds in one direction while translating practical domain problems into industrial SAT and ILP solvers in the other.",
    "essence_ja": "多項式時間帰着は計算困難性の下界証明を与えると同時に、多様な応用分野の組合せ問題を既存の高速SATソルバーや整数計画ソルバーへ変換して解く共通基盤として機能する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Compiling university timetabling, FPGA routing, and railway scheduling via polynomial-time reductions directly into industrial SAT or MIP solvers.",
        "detail_ja": "鉄道ダイヤ編成、FPGA配線、勤務シフト作成などの現場課題を多項式時間帰着でSATや整数計画問題へと自動翻訳し、汎用ソルバーで一気に解く技術。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Provable security reductions proving that any adversary breaking a cryptographic protocol can be converted in polynomial time into an algorithm solving LWE or factoring.",
        "detail_ja": "「もしこの暗号プロトコルを破る攻撃者が存在すれば、それを多項式時間帰着で素因数分解や格子問題の高速解法に変換できる」ことを示す証明可能安全性理論。"
      },
      {
        "domain": "cs_algo",
        "detail": "Fine-grained complexity reductions (from 3SUM, APSP, Orthogonal Vectors) pinpointing exact quadratic O(n²) barriers inside P for sequence alignment.",
        "detail_ja": "クラス P の内部でも編集距離（DNA配列比較）などが O(n^{2-ε}) に高速化できない理由を直交ベクトル問題等からの細粒度帰着で解明する解析。"
      }
    ]
  },
  "cmp_np_complete": {
    "essence": "NP-completeness warns engineers instantly when to abandon exact polynomial-time hopes and deploy approximation schemes, fixed-parameter algorithms, heuristics, or integer-programming branch-and-cut.",
    "essence_ja": "NP完全性は「完璧かつ常に高速な万能アルゴリズムを探す無謀な試み」に終止符を打ち、近似解法・ヒューリスティクス・分枝限定法へと戦略を切り替える羅針盤となる。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Combinatorial spectrum auctions (FCC wireless band bidding) solving NP-complete Winner Determination via specialized branch-and-cut engines.",
        "detail_ja": "電波周波数オークションの組合せ入札における「総価値を最大化する落札者決定問題（NP完全）」を分枝カット法で解くメカニズムデザイン実装。"
      },
      {
        "domain": "cs_algo",
        "detail": "Container bin-packing and cloud VM cluster scheduling (Kubernetes / data centers) using provable first-fit-decreasing approximations to bypass NP-completeness.",
        "detail_ja": "クラウドサーバーへの仮想マシン詰め込み（ビンパッキング問題：NP完全）に対し、理論精度保証付きの近似アルゴリズムを用いて瞬時に資源配置を行う技術。"
      },
      {
        "domain": "phys_thermo",
        "detail": "3D spin-glass ground-state energy minimization (Barahona's NP-completeness result) explaining glassy metastability and inspiring simulated annealing.",
        "detail_ja": "3次元イジング・スピングラスの基底状態探索がNP完全である事実によるガラス状態の準安定性の説明と、焼きなまし法（シミュレーテッド・アニーリング）の創出。"
      }
    ]
  },
  "cmp_zkp": {
    "essence": "Zero-knowledge proofs decouple trust from data exposure—enabling privacy-preserving credentials, verifiable cloud/blockchain rollups, and nuclear warhead treaty verification without leaking secrets.",
    "essence_ja": "ゼロ知識証明は「正しさの検証」と「機密データの開示」を完全に切り離し、プライバシー保護認証、ブロックチェーンのスケーリング、機密監査の基盤を与える。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "zk-SNARKs and zk-STARKs compressing millions of off-chain financial transactions into succinct millisecond-verifiable proofs (ZK-Rollups) and anonymous digital IDs.",
        "detail_ja": "zk-SNARKs / zk-STARKs により何百万件もの取引計算の正当性を小さな証明1個に圧縮してミリ秒検証するZKロールアップと、生年月日を伏せた年齢証明デジタルID。"
      },
      {
        "domain": "cs_ai",
        "detail": "Zero-Knowledge Machine Learning (zkML) proving an AI decision came from an audited model weight set without exposing proprietary weights or private patient inputs.",
        "detail_ja": "企業秘密のモデル重みや患者の個人データを一切公開せずに「確かに監査済みのAIモデルで正しく推論した結果である」ことを数学的に証明する zkML。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Physical zero-knowledge nuclear disarmament verification protocols authenticating warhead isotopic profiles against templates without revealing classified weapon designs.",
        "detail_ja": "核軍縮査察において軍事機密である弾頭内部設計を1ビットも漏らさずに真の核弾頭であることを中性子透過で検証する物理ゼロ知識プロトコル。"
      }
    ]
  },
  "cmp_pcp": {
    "essence": "Probabilistically checkable proofs establish exact hardness-of-approximation thresholds across optimization while directly powering ultra-scalable transparent STARK cryptographic proof systems.",
    "essence_ja": "確率的検査可能証明（PCP）は組合せ最適化問題の「近似限界」を厳密に決定するとともに、信頼設定不要な超高速暗号証明（zk-STARKs）の直接のエンジンとして稼働している。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Interactive Oracle Proofs (IOPs) and Reed-Solomon Low-Degree Testing (FRI protocol)—modern algebraic PCPs deployed inside zero-knowledge STARK provers.",
        "detail_ja": "リード・ソロモン符号の低次多項式検査（FRI）を用いた現代版PCP（対話型オラクル証明）による、耐量子かつ透明な超大規模計算検証システム（STARKs）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Inapproximability theorems (Håstad's 7/8 threshold for MAX-3SAT and hardness of Clique/Set-Cover approximation) guiding realistic approximation algorithm design.",
        "detail_ja": "MAX-3SATは多項式時間で 7/8 を超える近似率を達成できない（P≠NPのもとで）など、近似アルゴリズムが到達できる限界線を厳密に引き直す理論指標。"
      },
      {
        "domain": "phys_quantum",
        "detail": "The Quantum PCP Conjecture investigating whether constant-temperature local quantum Hamiltonian energy approximation remains QMA-hard.",
        "detail_ja": "多体量子スピン系の室温付近のエネルギー近似すら量子計算機にとって困難（QMA困難）かどうかを問う現代量子情報最大の未解決問題「量子PCP問題」。"
      }
    ]
  },
  "cmp_one_way_fn": {
    "essence": "One-way functions are the necessary and sufficient primitive (Impagliazzo-Luby) for all symmetric-key encryption, cryptographic hash functions, pseudorandom generators, and digital commitment schemes.",
    "essence_ja": "一方向性関数は、共通鍵暗号・暗号学的ハッシュ関数・擬似乱数生成器・電子コミットメントが存在するための「必要十分条件」をなす現代暗号の原子である。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Password hashing (Argon2, bcrypt) and SHA-256 cryptographic digests storing only irreversible y = f(password) so server breaches never expose plaintext passwords.",
        "detail_ja": "認証サーバーに生パスワードを一切保存せず一方向ハッシュ値 y = f(pw) のみを保管し、万一DBが流出しても逆算を不可能にするパスワード保護（Argon2・SHA-256）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Hash-based post-quantum digital signatures (SPHINCS+ / NIST FIPS 205 SLH-DSA) relying solely on one-way hash functions immune to Shor's quantum algorithm.",
        "detail_ja": "数論的な構造に頼らず一方向性ハッシュ関数のみから構成され、量子コンピュータに対しても堅牢なNIST標準耐量子電子署名（SLH-DSA / SPHINCS+）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Cryptographically secure pseudorandom number generators (CSPRNGs via Goldreich-Levin / Blum-Micali) expanding short entropy seeds into unpredictable bitstreams.",
        "detail_ja": "短い物理乱数シードを一方向性関数の反復により予測不可能な長大ビット列へと引き伸ばす暗号論的擬似乱数生成器（OSの /dev/urandom 等）。"
      }
    ]
  },
  "cmp_qubit": {
    "essence": "Qubits physically realize complex ℂ² Hilbert-space superpositions and Bell entanglement in superconducting circuits, trapped ions, neutral atoms, and single photons.",
    "essence_ja": "量子ビットは複素ヒルベルト空間 ℂ² の重ね合わせと量子もつれを超伝導回路・イオントラップ・冷却原子・光子として物理実装し、量子通信と量子計測を切り拓く。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "BB84 and Ekert E91 Quantum Key Distribution (QKD) using non-orthogonal single-qubit polarization bases and no-cloning to detect any eavesdropper physically.",
        "detail_ja": "非直交基底の単一光子量子ビットと量子複製不可能原理を利用し、盗聴者の測定による状態撹乱を物理法則で必ず検知する量子鍵配送（BB84・E91）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Superconducting transmon qubits, trapped ¹⁷¹Yb⁺ hyperfine ions, and NV-center diamond spin qubits achieving nanotesla nanoscale magnetic sensing.",
        "detail_ja": "超伝導トランズモン素子やイオントラップ量子ビット、およびダイヤモンドNV中心スピン量子ビットを用いた単一細胞・ナノスケールの超高感度磁場センシング。"
      },
      {
        "domain": "earth_astro",
        "detail": "Optical atomic clocks and entangled multi-qubit Ramsey interferometry pushing timekeeping precision past 10⁻¹⁹ for relativistic geodesy.",
        "detail_ja": "量子ビットの重ね合わせ位相干渉（ラムゼー干渉計）と量子もつれを利用した光格子時計の超高精度化および数センチ高低差の相対論的重力測地。"
      }
    ]
  },
  "cmp_quantum_circuit": {
    "essence": "Quantum circuits compose local unitary rotations and CNOT entanglers to implement the Quantum Fourier Transform, Hamiltonian Trotter simulation, and fault-tolerant surface-code syndrome extraction.",
    "essence_ja": "量子回路は局所ユニタリ回転とCNOTもつれゲートの組み合わせにより、量子フーリエ変換、分子ハミルトニアン時間発展、誤り耐性表面符号のシンドローム測定を実行する。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Trotter-Suzuki and qubitization quantum circuits simulating strongly correlated electronic Hamiltonians (nitrogenase catalysis, battery materials) directly in Hilbert space.",
        "detail_ja": "強相関電子系分子（窒素固定触媒や次世代電池材料）のシュレーディンガー時間発展 e^{-iHt} をユニタリゲート列へ分解して直接解く量子化学シミュレーション。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Topological surface-code stabilizer circuits repeatedly measuring 4-qubit parity plaquettes to suppress physical gate errors exponentially.",
        "detail_ja": "2次元格子上の4量子ビット・パリティ安定化子回路を反復測定し、物理エラーを指数関数的に抑え込むトポロジカル表面符号（量子誤り訂正）。"
      },
      {
        "domain": "cs_algo",
        "detail": "ZX-calculus and Clifford+T unitary synthesis compilers optimizing T-gate counts and routing qubits across hardware coupling graphs.",
        "detail_ja": "ZX計算（圏論的図式書き換え）やClifford+Tゲート合成を用いて量子回路のゲート数と深さを自動圧縮する量子コンパイラ最適化。"
      }
    ]
  },
  "cmp_convex_set": {
    "essence": "Convex sets guarantee safe interpolation—any weighted blend of valid states remains valid—underpinning collision detection, robot motion corridors, no-arbitrage portfolios, and quantum state spaces.",
    "essence_ja": "凸集合は「安全な状態の任意の重み付き平均（内分）が再び安全である」ことを保証し、ロボット衝突判定、金融ポートフォリオ集合、量子密度行列空間を規定する。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "GJK (Gilbert-Johnson-Keerthi) real-time 3D collision detection in physics engines (Unreal, Unity, robotics) testing whether the Minkowski difference of two convex hulls contains 0.",
        "detail_ja": "ゲーム物理エンジンやロボット障害物回避におけるGJKアルゴリズム（2物体の凸包のミンコフスキー差が原点を含むかにより超高速に3D衝突判定を実行）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "The convex set of positive-semidefinite trace-1 density matrices ρ ⪰ 0 (tr ρ = 1), where pure states are extreme boundary points and mixed states are interior convex combinations.",
        "detail_ja": "量子力学における密度行列全体（半正定値かつトレース1のエルミート行列）がなす凸集合（純粋状態がその端点、統計的混合状態が凸結合に対応する）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Convex production possibility sets and diversified portfolio weight simplices Δ^{n-1} = {w ≥ 0 : ∑ w_i = 1} in general equilibrium economics.",
        "detail_ja": "数理経済学の生産可能集合および分散投資ポートフォリオの配分単体 Δ^{n-1}（規模に関する収穫非逓増とリスク分散の幾何学的基盤）。"
      }
    ]
  },
  "cmp_convex_polytope": {
    "essence": "Convex polytopes represent every system of linear resource, flux, or probability inequalities as concrete geometric bodies whose extreme vertices encode pure optimal strategies.",
    "essence_ja": "凸多面体はあらゆる線形資源制約・物質収支・確率制約を具体的な高次元幾何立体へと可視化し、その頂点（端点）に純粋な極値戦略を宿らせる。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Flux Balance Analysis (FBA) modeling a living cell's steady-state metabolism {v ≥ 0 : S v = 0, v ≤ v_max} as a high-dimensional flux polytope predicting microbial growth.",
        "detail_ja": "細胞内全代謝反応の定常状態収支 S v = 0 と酵素容量上限が切り出す「代謝フラックス凸多面体」上で増殖速度を予測するフラックスバランス解析（FBA）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Bell local-hidden-variable correlation polytopes whose facet inequalities (CHSH inequalities) are experimentally violated by quantum entanglement, alongside amplituhedron scattering.",
        "detail_ja": "局所実在論が許す相関の領域を表す「ベル凸多面体」（そのファセット面がベル不等式であり量子もつれがその外側へ飛び出す）および散乱振幅のアンプリチュヘドロン。"
      },
      {
        "domain": "math_bridge",
        "detail": "Birkhoff doubly-stochastic permutation polytopes and Newton polytopes linking toric algebraic geometry directly to root counting of polynomial systems.",
        "detail_ja": "二重確率行列のバーコフ多面体や、多変数連立代数方程式の解の個数を混合体積で決定するニュートン多面体とトーリック多様体幾何。"
      }
    ]
  },
  "cmp_ilp": {
    "essence": "Integer Linear Programming turns discrete yes/no decisions, logical implications, and indivisible unit allocations into a unified mathematical solver framework powering global logistics and energy grids.",
    "essence_ja": "整数線形計画問題は「やるか・やらないか」の論理判断や分割不可能な離散単位の配分を統一的な数理最適化へ落とし込み、航空・電力・製造の基幹計画を動かす。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Global airline crew pairing, fleet tail assignment, and disruption recovery scheduling thousands of flights and legal rest rules via billion-dollar MIP engines (Gurobi, CPLEX).",
        "detail_ja": "世界中の航空会社における機材繰り・乗務員ローテーション編成および悪天候欠航時の復旧ダイヤ再構築（Gurobi・CPLEX等の整数計画ソルバーが稼働）。"
      },
      {
        "domain": "phys_em",
        "detail": "National electric power-grid Unit Commitment (day-ahead thermal/hydro/renewable generator ON/OFF scheduling) saving billions in fuel and emissions annually.",
        "detail_ja": "全国の電力系統における発電機起動停止計画（翌日の需要と再エネ変動に合わせてどの発電所をいつON/OFFするかを決める混合整数線形計画）。"
      },
      {
        "domain": "bio_med",
        "detail": "National kidney paired-donation exchange clearinghouses maximizing life-saving multi-way organ transplant cycles among incompatible donor-patient pairs.",
        "detail_ja": "血液型・組織不適合の患者・ドナー組の間で移植可能なペア交換サイクルを最大化し救命数を増やす腎臓交換移植マッチング（整数計画による全国配分）。"
      }
    ]
  },
  "cmp_tu_matrix": {
    "essence": "Total unimodularity accounts for the exact integrality of network flows, bipartite assignments, and interval scheduling—allowing discrete optima to be computed directly via continuous linear programming.",
    "essence_ja": "全単模行列は「連続な線形計画緩和を解くだけで丸め誤差のない厳密な整数最適解が得られる」離散・連続一致の機構を与え、大規模組合せ最適化を多項式時間で可能にする。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Multi-warehouse supply-chain transshipment and minimum-cost network flow problems solving millions of discrete unit shipments via continuous LP.",
        "detail_ja": "工場・倉庫・店舗を結ぶ数百万変数規模の最小費用輸送・サプライチェーン配分において、接続行列の全単模性により連続LPでそのまま厳密整数出荷量を得る計画。"
      },
      {
        "domain": "cs_algo",
        "detail": "Interval scheduling and consecutive-ones staff shift matrices ensuring integer workforce assignments without exponentially slow branch-and-bound.",
        "detail_ja": "連続する時間帯をカバーするシフト勤務表（連続1性質を持つ全単模行列）において、分枝限定法を使わず瞬時に厳密な整数人員配置を算出するスケジューリング。"
      },
      {
        "domain": "math_bridge",
        "detail": "Seymour's decomposition theorem characterizing all regular matroids and totally unimodular matrices from network matrices and two finite exceptions.",
        "detail_ja": "すべての全単模行列（正則マトロイド）が実はネットワーク接続行列とその双対および1つの10要素例外行列の貼り合わせから成ることを示したシーモアの構造分解。"
      }
    ]
  },
  "cmp_convex_fn": {
    "essence": "Convex functions translate physical stability, thermodynamic free energy, risk aversion, and statistical log-likelihoods into bowl-shaped landscapes devoid of suboptimal traps.",
    "essence_ja": "凸関数は物理的安定性、熱力学自由エネルギー、金融リスク回避、統計モデル尤度を「偽の局所解に決して陥らない単一の谷」として定式化する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Cross-entropy logistic loss, Ridge/Lasso regression, and Support Vector Machine hinge objectives ensuring globally reproducible model training.",
        "detail_ja": "ロジスティック回帰の交差エントロピー損失、Lasso/Ridge回帰、SVMヒンジ損失など、初期値によらず一意・再現可能な大域最適学習を保証する機械学習目的関数。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Convexity of Helmholtz/Gibbs free energy potential functions guaranteeing thermodynamic phase stability and positive heat capacity / compressibility.",
        "detail_ja": "熱力学ポテンシャル（自由エネルギー・内部エネルギー）の凸性が物質相の熱力学的安定性および比熱・圧縮率の非負性を保証し、その破れが相転移を示す原理。"
      },
      {
        "domain": "econ_fin",
        "detail": "Coherent convex risk measures (Conditional Value-at-Risk / CVaR) and Markowitz quadratic portfolio variance guaranteeing diversification always lowers risk.",
        "detail_ja": "「資産を分散混合すればリスクは決して増えない」という分散投資効果を凸性そのものとして公理化したコヒーレント・リスク尺度（CVaR）とマーコヴィッツ理論。"
      }
    ]
  },
  "cmp_subgradient": {
    "essence": "Subgradients extend differential calculus to sharp kinks and corners, unlocking L₁ sparsity, ReLU neural networks, total-variation edges, and Lagrangian dual decomposition.",
    "essence_ja": "劣勾配は微分できない尖った角を持つ関数へと微積分を拡張し、L₁スパース推定、ReLU活性化、エッジ保存画像処理、双対分解最適化を可能にする。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Training L₁-regularized sparse models (where 0 ∈ ∇L(w) + λ ∂‖w‖₁ drives irrelevant weights to exact 0) and subgradient backpropagation through ReLU max(0, x) kinks.",
        "detail_ja": "劣微分 ∂|w| の区間 [-1, 1] が不要な特徴量の重みを誤差ではなく「厳密なゼロ」へ吸い寄せるL₁スパース学習（Lasso）およびReLU関数の逆伝播計算。"
      },
      {
        "domain": "eng_signal",
        "detail": "Rudin-Osher-Fatemi Total Variation (TV) image denoising minimizing nonsmooth ‖∇u‖₁ to remove noise while keeping sharp object edges crisp.",
        "detail_ja": "微分不可能な全変動ノルム ‖∇u‖₁ を最小化することで、通常の平滑化フィルタではぼやけてしまう物体の輪郭エッジを鋭く保ったままノイズだけを消す画像復元。"
      },
      {
        "domain": "econ_fin",
        "detail": "Lagrangian relaxation and Benders/Dantzig-Wolfe dual subgradient methods coordinating decentralized resource pricing across multi-division enterprises.",
        "detail_ja": "微分不可能な折れ線関数となるラグランジュ双対関数を劣勾配更新で解き、巨大システムや電力市場を部門ごとの分散最適化へと分割統治する双対分解法。"
      }
    ]
  },
  "cmp_fenchel_conj": {
    "essence": "Legendre-Fenchel conjugation serves as a unifying duality dictionary across science—translating Lagrangian velocity to Hamiltonian momentum, energy to free energy, and cumulants to large-deviation rate functions.",
    "essence_ja": "ルジャンドル・フェンシェル共役は科学横断の「マスター双対辞書」であり、解析力学・熱力学・大偏差確率論・最適輸送の表と裏を一つの変換で結ぶ。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Passing between Lagrangian mechanics L(q, q̇) on velocity space and Hamiltonian mechanics H(q, p) = sup_{q̇}(p·q̇ - L(q, q̇)) on symplectic phase space.",
        "detail_ja": "速度空間のラグランジアン L(q, q̇) から運動量相空間のハミルトニアン H(q, p) を導出し、古典力学から量子力学への橋を架けるルジャンドル変換。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Transforming internal energy U(S, V) into Helmholtz F(T, V), enthalpy H(S, P), and Gibbs free energy G(T, P) by conjugating extensive into intensive variables.",
        "detail_ja": "示量変数（エントロピー S・体積 V）と示強変数（温度 T・圧力 P）を互いに共役変換し、内部エネルギー U からヘルムホルツ F・ギブズ自由エネルギー G を導く熱力学体系。"
      },
      {
        "domain": "cs_ai",
        "detail": "Fenchel-variational f-divergences (with KL divergence conjugate to log-sum-exp / softmax) powering contrastive learning, Wasserstein Kantorovich duality, and exponential families.",
        "detail_ja": "負のエントロピー関数の共役がソフトマックス（log-sum-exp）に一致する双対性を利用した、最適輸送（カントロヴィッチ双対）・生成AI・変分推論。"
      }
    ]
  },
  "cmp_proximal_op": {
    "essence": "Proximal operators split composite smooth-plus-nonsmooth problems into fast closed-form shrinkage steps (ISTA, FISTA, ADMM), enabling compressed-sensing MRI and large-scale distributed optimization.",
    "essence_ja": "近接作用素は「滑らかな誤差項＋尖った構造正則化項」を分離して閉形式の閾値処理（FISTA・ADMM）へ帰着させ、高速MRI撮像と分散最適化を実現する。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Compressed-sensing clinical MRI reconstruction (FISTA / proximal soft-thresholding) reducing pediatric and emergency scan times by 5–8× from undersampled k-space data.",
        "detail_ja": "近接勾配法（FISTAと軟閾値作用素）による圧縮センシングMRI画像再構成（従来の数分の一のデータ計測から鮮明な断層像を復元し小児・救急検査時間を大幅に短縮）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Alternating Direction Method of Multipliers (ADMM) and Chambolle-Pock primal-dual splitting training distributed consensus models across edge devices.",
        "detail_ja": "近接作用素を交互適用するADMM（乗数交互方向法）および主双対近接分離による、大規模エッジ端末群での分散合意機械学習と低ランク行列補完（推薦系）。"
      },
      {
        "domain": "earth_astro",
        "detail": "Event Horizon Telescope (EHT) interferometric black-hole imaging reconstructing M87* and Sgr A* rings via proximal sparsity and total-variation regularizers.",
        "detail_ja": "イベント・ホライズン・テレスコープ（EHT）の電波干渉計スパース画像再構成において、近接作用素を用いてブラックホール・シャドウのリング構造を復元した計算天文学。"
      }
    ]
  },
  "cmp_grad_descent": {
    "essence": "First-order gradient descent (and stochastic mini-batch variants SGD / AdamW) scales effortlessly to trillions of parameters at O(n) cost per step, serving as the universal learning engine of modern AI.",
    "essence_ja": "1ステップあたり変数個数に比例する O(n) 計算だけで動く勾配降下反復（および確率的勾配降下SGD・Adam）は、数兆パラメータの現代深層AIを鍛え上げる唯一無二のエンジンである。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Stochastic Gradient Descent (SGD) and AdamW coupled with automatic-differentiation backpropagation training foundation LLMs, diffusion generators, and vision transformers.",
        "detail_ja": "自動微分（誤差逆伝播）と結合した確率的勾配降下法（SGD・AdamW）による大規模言語モデル（LLM）、画像生成拡散モデル、音声認識AIの学習基盤。"
      },
      {
        "domain": "earth_astro",
        "detail": "4D-Var numerical weather prediction assimilating millions of satellite observations by gradient-descending atmospheric PDE initial states via adjoint equations.",
        "detail_ja": "気象庁・ECMWFの4次元変分法（4D-Var）データ同化（随伴方程式で計算した勾配に沿って初期大気状態を降下更新し、衛星観測と流体シミュレーションを融合）。"
      },
      {
        "domain": "phys_em",
        "detail": "Photonic inverse design (adjoint topology optimization) sculpting nanoscale silicon metasurfaces and waveguides by gradient-descending Maxwell's equations.",
        "detail_ja": "マクスウェル方程式に対する勾配降下（トポロジー逆設計）によって、人間の直感では思いつかない微細形状のナノ光導波路やメタレンズを自動設計する光学工学。"
      }
    ]
  },
  "cmp_newton_iter": {
    "essence": "Newton-Raphson curvature scaling delivers explosive quadratic convergence near optima and zeroes—driving interior-point solvers, nonlinear finite-element mechanics, power-flow grids, and orbit determination.",
    "essence_ja": "曲率（ヘッセ行列・ヤコビ行列）の逆行列でスケーリングするニュートン・ラフソン反復は爆発的な二次収束をもたらし、内点法・非線形構造解析・電力潮流計算の心臓として働く。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "AC Power-Flow solvers running every few seconds in national electrical grid control rooms to balance nonlinear active/reactive power equations across thousands of buses.",
        "detail_ja": "全国の電力中央給電指令所で数秒おきに実行され、数千母線の非線形交流潮流方程式を数回の反復で高精度収束させるニュートン・ラフソン潮流計算。"
      },
      {
        "domain": "phys_classical",
        "detail": "Implicit nonlinear Finite Element Analysis (FEA in crash simulation, aerospace structures, and hyperelastic biomechanics) solving internal force equilibrium via tangent stiffness matrices.",
        "detail_ja": "自動車衝突・航空機構造・生体軟組織の非線形有限要素法（陰解法FEA）において、接線剛性行列を用いたニュートン反復で大変形応力つり合いを解くシミュレーション。"
      },
      {
        "domain": "cs_algo",
        "detail": "Primal-dual interior-point barrier solvers (Mehrotra predictor-corrector) and hardware fast reciprocal/square-root iterations x_{t+1} = x_t(3 - a x_t²)/2 inside CPU floating-point units.",
        "detail_ja": "大規模凸計画を解く主双対内点法の中心パス追跡、およびCPU浮動小数点演算器（FPU）内部で除算と逆平方根 1/√a を数クロックで完結させるハードウェア・ニュートン反復。"
      }
    ]
  }
};
