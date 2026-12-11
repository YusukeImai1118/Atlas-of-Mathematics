window.MATH_ATLAS_APPS_EXT_04 = {
  "spc_euclidean_space": {
    "essence": "Flat inner-product affine geometry provides the baseline arena where translational and rotational invariance govern rigid-body mechanics, Euclidean feature embeddings, and engineering CAD.",
    "essence_ja": "平行移動と回転に対する不変性を備えた平坦な内積アフィン空間は、剛体力学、機械設計CAD、高次元特徴ベクトル空間の最も基本的な幾何学的舞台を与える。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Newtonian inertial reference frames where spatial homogeneity and isotropy yield conservation of linear and angular momentum via Noether's symmetry.",
        "detail_ja": "空間の一様性と等方性から並進運動量と角運動量の保存則が導かれるニュートン力学の慣性空間。"
      },
      {
        "domain": "cs_ai",
        "detail": "Dense vector embeddings in natural language processing and computer vision using Euclidean L2 nearest-neighbor search and k-means clustering.",
        "detail_ja": "自然言語処理や画像認識の密ベクトル表現における L2 ユークリッド距離最近傍探索と k-means クラスタリング。"
      },
      {
        "domain": "eng_signal",
        "detail": "Solid-modeling CAD/CAM kernels and finite-element structural meshes built on rigid Euclidean transformations and inner-product projections.",
        "detail_ja": "剛体変換と直交射影に基づく3次元CAD/CAMソリッドモデリングおよび構造解析の有限要素メッシュ設計。"
      }
    ]
  },
  "spc_metric_space": {
    "essence": "Abstracting distance down to positivity, symmetry, and the triangle inequality allows proximity search, clustering, and error measurement across strings, graphs, images, and probability laws.",
    "essence_ja": "距離を非負性・対称性・三角不等式の3公理へ抽象化することで、文字列・グラフ・画像・確率分布など数値座標を持たない対象にも近傍探索や誤差評価を導入できる。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Metric tree data structures (VP-trees, ball trees, HNSW) pruning vast search spaces via the triangle inequality without scanning all items.",
        "detail_ja": "三角不等式による枝刈りで全件走査を回避するメトリックツリー（VP木・ボール木）や近似最近傍探索アルゴリズム。"
      },
      {
        "domain": "bio_med",
        "detail": "Levenshtein edit metrics and evolutionary sequence distances reconstructing phylogenetic trees across genomic and protein databases.",
        "detail_ja": "DNA・タンパク質配列間の編集距離（レーベンシュタイン距離）を用いた分子系統樹の復元と相同性検索。"
      },
      {
        "domain": "cs_ai",
        "detail": "Wasserstein earth-mover metrics and Gromov-Hausdorff shape distances comparing probability distributions and unaligned 3D point clouds.",
        "detail_ja": "確率分布間のワッサースタイン距離や、位置合わせ不要な3次元点群比較を可能にするグロモフ＝ハウスドルフ距離。"
      }
    ]
  },
  "spc_euclidean_line": {
    "essence": "One-dimensional affine subspaces model straight optical rays, line-of-sight visibility, and linear regression axes across physical and computational spaces.",
    "essence_ja": "1次元アフィン部分空間としての直線は、幾何光学の光線追跡、視線（Line-of-Sight）判定、線形回帰の主軸を記述する最小単位となる。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Ray-casting and path-tracing algorithms in photorealistic computer graphics and LiDAR sensor simulation intersecting parametric rays with 3D scenes.",
        "detail_ja": "3DCGのレイトレーシングや自動運転LiDARシミュレーションにおけるパラメトリック直線と立体シーンの交差計算。"
      },
      {
        "domain": "bio_med",
        "detail": "X-ray computed tomography (CT) reconstructing internal organ densities by inverting Radon line integrals along straight beam paths.",
        "detail_ja": "人体を透過する直線X線ビーム上の線積分（ラドン変換）を逆変換して断層画像を再構成する医療用CTスキャン。"
      },
      {
        "domain": "phys_em",
        "detail": "Rectilinear propagation of high-frequency electromagnetic waves and laser interferometry alignment baselines in homogeneous media.",
        "detail_ja": "均質媒質中における高周波電磁波の直進伝播とレーザー干渉計の精密基準線設計。"
      }
    ]
  },
  "spc_convex_set": {
    "essence": "Closure under line-segment interpolation eliminates local traps—guaranteeing that any local optimum is globally optimal and disjoint regions separate cleanly by hyperplanes.",
    "essence_ja": "任意の2点を結ぶ線分を含む凸性は局所的な窪みを排除し、「局所最適解＝大域最適解」の一致と超平面によるクリーンな領域分離を保証する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Support vector machine (SVM) maximum-margin separating hyperplanes and convex loss optimization in statistical machine learning.",
        "detail_ja": "サポートベクターマシン（SVM）の最大マージン分離超平面と機械学習における凸損失関数の大域的最適化。"
      },
      {
        "domain": "econ_fin",
        "detail": "Convex production sets, risk-averse portfolio diversification sets, and Arrow-Debreu general equilibrium prices derived via hyperplane separation.",
        "detail_ja": "分散投資でリスクを低減する凸ポートフォリオ許容集合と、分離超平面から均衡価格を導くアロー＝ドブリュー一般均衡理論。"
      },
      {
        "domain": "cs_algo",
        "detail": "Convex-hull collision bounding boxes in physics engines and robotic obstacle-free workspace planning.",
        "detail_ja": "物理エンジンの高速衝突判定に用いる凸包バウンディング形状とロボットの無衝突作業空間の凸分割。"
      }
    ]
  },
  "spc_sphere": {
    "essence": "Hypersurfaces of constant radius minimize surface area for a fixed volume and parameterize pure directional unit vectors across arbitrary dimensions.",
    "essence_ja": "中心から等距離にある球面は一定体積を囲む表面積を最小化するとともに、任意次元において大きさを正規化した「純粋な方向ベクトル」全体の空間をなす。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "The Bloch sphere S^2 representing pure single-qubit quantum states up to global phase, with unitary quantum gates acting as 3D sphere rotations.",
        "detail_ja": "1量子ビットの純粋状態を表現するブロッホ球面 S^2 と、球面上の回転として作用する単一量子ビット論理ゲート。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Surface-tension minimization pulling raindrops, soap bubbles, and micro-emulsion droplets toward spherical equilibrium geometries.",
        "detail_ja": "表面張力エネルギーの最小化（等周最適性）によって雨滴や気泡・マイクロ液滴が球面形状へ収束する流体界面現象。"
      },
      {
        "domain": "cs_ai",
        "detail": "Cosine-similarity hyperspherical embeddings on S^(d-1) stabilizing contrastive representation learning (CLIP) and face verification.",
        "detail_ja": "特徴ベクトルを高次元単位球面 S^{d-1} 上に正規化してコサイン類似度で学習する対照学習（CLIP）や顔認証モデル。"
      }
    ]
  },
  "spc_planar_angle": {
    "essence": "Scale-invariant measurement of directional divergence via inner products governs wave refraction, crystal bond geometry, and astronomical parallax.",
    "essence_ja": "長さのスケールに依存しない2方向の開き角の測定は、波の屈折・回折、分子結合角、天体視差から機械リンクの姿勢制御までを支配する。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Tetrahedral 109.5-degree sp3 orbital hybridization angles and VSEPR molecular bond geometries determining polarity and reactivity.",
        "detail_ja": "メタンやダイヤモンドの骨格を決める正四面体結合角（約109.5°）など、分子の極性と反応性を支配する軌道混成角。"
      },
      {
        "domain": "earth_astro",
        "detail": "Stellar parallax and astrometric angular resolution measuring cosmic distances to nearby stars and interferometric black-hole shadows.",
        "detail_ja": "年周視差による恒星までの距離測定や、超長基線電波干渉計（VLBI）による微小角分解能のブラックホール撮像。"
      },
      {
        "domain": "phys_em",
        "detail": "Snell's refraction angles, Brewster polarization angles, and Bragg diffraction angles in optical lenses and X-ray crystallography.",
        "detail_ja": "光学レンズ設計のスネル屈折角・ブリュースター偏光角およびX線結晶構造解析のブラッグ回折角。"
      }
    ]
  },
  "spc_convex_polyhedron": {
    "essence": "Bounding 3D regions by flat half-space inequalities unifies crystal morphology, rigid collision meshes, and three-dimensional linear programming.",
    "essence_ja": "平坦な半空間不等式の共通部分として定まる凸多面体は、鉱物結晶の自形、3次元衝突判定メッシュ、線形計画法の実行可能領域を統一的に記述する。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Wulff crystal equilibrium shapes minimizing anisotropic surface free energy and coordination polyhedra in silicate minerals and perovskites.",
        "detail_ja": "異方的表面エネルギーを最小化する結晶のウルフ平衡多面体形状と、ペロブスカイトや珪酸塩鉱物の配位多面体構造。"
      },
      {
        "domain": "cs_algo",
        "detail": "Gilbert-Johnson-Keerthi (GJK) distance algorithms computing real-time collision clearance between convex polyhedra in games and robotics.",
        "detail_ja": "ゲーム物理エンジンや産業用ロボットで凸多面体間の最短距離と衝突をリアルタイム算出するGJKアルゴリズム。"
      },
      {
        "domain": "art_music",
        "detail": "Brilliant-cut gemstone facet optics maximizing total internal reflection and architectural geodesic space-frame domes.",
        "detail_ja": "全反射を最大化する宝石ブリリアントカットの多面体ファセット設計と建築の多面体スペースフレーム構造。"
      }
    ]
  },
  "spc_sphere_packing": {
    "essence": "Maximizing the density of non-overlapping congruent balls directly unifies atomic crystal close-packing in 3D with optimal noise-tolerant codebooks in high-dimensional signal spaces.",
    "essence_ja": "重ならない同半径球の充填密度最大化は、3次元における金属原子の最密結晶構造と、高次元信号空間における耐雑音通信符号の最適配置を同じ幾何問題として結びつける。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Face-centered cubic (FCC) and hexagonal close-packed (HCP) atomic arrangements achieving Kepler's maximal 74.05% density in metallic crystals.",
        "detail_ja": "ケプラー限界（約74.05%）を達成する面心立方格子（FCC）・六方最密充填（HCP）金属結晶構造とコロイド自己組織化。"
      },
      {
        "domain": "eng_signal",
        "detail": "High-dimensional constellation shaping and E8/Leech lattice vector quantizers maximizing signal-to-noise immunity over Gaussian channels.",
        "detail_ja": "ガウス雑音通信路で誤り率を最小化する高次元QAMコンスタレーション整形および E8・リーチ格子ベクトル量子化器。"
      },
      {
        "domain": "bio_med",
        "detail": "Radiotherapy multi-beam isocenter packing and dense granular packing models of cellular tissues and pharmaceutical powder tablets.",
        "detail_ja": "放射線治療における線量球充填計画や、細胞組織・医薬品粉体打錠における高密度粒子パッキング解析。"
      }
    ]
  },
  "spc_tropical_semiring": {
    "essence": "Replacing (+, x) with (min, +) turns nonlinear dynamic programming, shortest-path routing, and piecewise-linear ReLU neural networks into clean tropical linear algebra.",
    "essence_ja": "演算 (+, ×) を (min, +) に置き換えることで、最短経路探索・動的計画法・区分線形なReLUニューラルネットワークがすべて「トロピカル線形代数」の行列積として統一される。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "All-pairs shortest paths (Floyd-Warshall / Bellman-Ford) and Viterbi decoding expressed directly as iterated matrix powers over the min-plus semiring.",
        "detail_ja": "全点対最短経路問題やビタビ復号を min-plus トロピカル半環上の行列べき乗としてそのまま記述・高速化するアルゴリズム。"
      },
      {
        "domain": "cs_ai",
        "detail": "Exact representation of deep ReLU neural networks as tropical rational functions, bounding linear region counts and decision-boundary complexity.",
        "detail_ja": "ReLU活性化を持つ深層ニューラルネットワークをトロピカル有理関数として厳密表現し、線形分割領域数や決定境界を解析する理論。"
      },
      {
        "domain": "econ_fin",
        "detail": "Discrete-event scheduling of railway networks (max-plus synchronization) and multi-item auction equilibrium bids.",
        "detail_ja": "max-plus 半環を用いた鉄道ダイヤの離散事象同期制御および複数財オークションにおける均衡入札解析。"
      }
    ]
  },
  "spc_grassmannian": {
    "essence": "Parameterizing entire k-dimensional subspaces as single geometric points enables illumination-invariant subspace tracking, MIMO wireless beamforming, and scattering amplitude geometry.",
    "essence_ja": "k次元部分空間そのものを1点として扱うグラスマン多様体は、照明変化に不変な画像部分空間認識、MIMO無線通信のプリコーディング、素粒子散乱振幅の幾何学を支える。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Grassmannian codebook quantization for multi-antenna MIMO wireless feedback (5G/Wi-Fi), packing spatial beam subspaces optimally.",
        "detail_ja": "5GやWi-FiのマルチアンテナMIMO通信において、チャネル部分空間を最適量子化してフィードバックするグラスマン符号帳設計。"
      },
      {
        "domain": "cs_ai",
        "detail": "Subspace-based video action recognition, low-rank matrix completion via Riemannian gradient descent on Gr(k, n), and continual learning.",
        "detail_ja": "照明・視点変動に頑健な動画像認識や、グラスマン多様体 Gr(k, n) 上のリーマン勾配法による低ランク行列補完。"
      },
      {
        "domain": "phys_quantum",
        "detail": "The positive Grassmannian and amplituhedron computing gluon scattering amplitudes in quantum field theory without Feynman diagram explosion.",
        "detail_ja": "ファインマン図の爆発を回避してゲージ理論の散乱振幅を幾何学的体積として直接計算する正グラスマン多様体（アンプリチュヘドロン）。"
      }
    ]
  },
  "spc_projective_variety": {
    "essence": "Compactness of projective zero loci guarantees well-behaved intersection multiplicities and finite-dimensional cohomology across multiview computer vision, coding theory, and string compactifications.",
    "essence_ja": "斉次多項式が射影空間内に切り出すコンパクトな射影多様体は、無限遠への解の逸散を防ぎ、多視点コンピュータビジョン・代数幾何符号・超弦理論に厳密な交点と有限次元性を与える。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Multiview projective geometry varieties (trifocal tensors and fundamental matrices) reconstructing 3D cities from uncalibrated 2D photographs.",
        "detail_ja": "未校正の複数2次元写真から3次元都市構造を復元する多視点幾何多様体（基本行列・三焦点テンソル多様体）。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Quintic and complete-intersection projective varieties inside CP^n serving as concrete compact extra-dimensional geometries in string phenomenology.",
        "detail_ja": "複素射影空間内の5次超曲面などの完全交叉射影多様体による、超弦理論の具体的な余剰次元コンパクト化モデル。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Higher-dimensional abelian varieties and algebraic-geometry Goppa codes constructed from rational points on projective varieties over finite fields.",
        "detail_ja": "有限体上の射影多様体の有理点から構成される高次元アーベル多様体暗号および代数幾何誤り訂正符号。"
      }
    ]
  },
  "spc_curve_genus": {
    "essence": "A curve's handle count g governs a trichotomy between rational (g=0), elliptic (g=1), and hyperbolic finite-solution worlds (g>=2), dictating code trade-offs and string loop order.",
    "essence_ja": "曲線の穴の数（種数 g）は g=0（有理）・g=1（楕円）・g≥2（双曲型・有理点有限）の三分法を支配し、誤り訂正符号の限界性能や弦理論のループ次数を決定する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Faltings' finiteness law: every algebraic curve of genus g >= 2 over Q possesses only finitely many rational points, contrasting sharply with g = 0 and 1.",
        "detail_ja": "種数 g ≥ 2 の有理数体上の代数曲線は有理点を有限個しか持たない（ファルティングスの結果）という数論幾何の大原則。"
      },
      {
        "domain": "eng_signal",
        "detail": "Tsfasman-Vladut-Zink algebraic-geometry codes using high-genus curves over finite fields with many points to beat the Gilbert-Varshamov coding bound.",
        "detail_ja": "有限体上で種数 g に比して多くの有理点を持つ高種数曲線を用い、古典的なギルバート＝ヴァルシャモフ限界を超える高性能誤り訂正符号。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Perturbative string theory expansion where g-loop quantum scattering amplitudes integrate over worldsheet Riemann surfaces of genus g.",
        "detail_ja": "摂動論的超弦理論において g ループ量子散乱振幅が種数 g の世界面リーマン面上の積分として整理される摂動展開。"
      }
    ]
  },
  "spc_divisor": {
    "essence": "Prescribing integer pole-and-zero budgets at chosen curve points constructs exact finite-dimensional vector spaces of functions for algebraic-geometry codes, cryptographic pairings, and soliton solutions.",
    "essence_ja": "曲線上の点ごとに零点と極の許容位数を指定する因子は、有理関数の有限次元空間を自在に切り出し、代数幾何符号・ペアリング暗号・ソリトン可積分系を具体的に構成する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Weil and Tate pairings evaluated via Miller's divisor-function algorithm on elliptic curves, powering Boneh-Franklin identity-based encryption and zk-SNARKs.",
        "detail_ja": "因子に付随する有理関数を高速評価するミラーのアルゴリズムでヴェイユ／テイト・ペアリングを計算し、IDベース暗号やゼロ知識証明（zk-SNARKs）を実現。"
      },
      {
        "domain": "eng_signal",
        "detail": "Goppa algebraic-geometry linear codes evaluating functions in the Riemann-Roch divisor space L(G) across disjoint rational points D = P_1 + ... + P_n.",
        "detail_ja": "因子空間 L(G) に属する有理関数を曲線上の有理点列上で評価して生成行列を作るゴッパ代数幾何符号。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Krichever algebro-geometric construction encoding multi-soliton shallow-water KdV waves as linear divisor flows on spectral curves.",
        "detail_ja": "浅水波KdV方程式の多重ソリトン解をスペクトル曲線上の因子の線形時間発展として厳密構成する代数幾何的可積分系理論。"
      }
    ]
  },
  "spc_complete_metric": {
    "essence": "Guaranteeing that every Cauchy approximation sequence converges inside the space turns iterative contraction steps into exact unique solutions for differential equations, fractals, and reinforcement learning.",
    "essence_ja": "あらゆるコーシー近似列が空間外へ漏れず極限点に収束する完備性は、反復縮小ステップから微分方程式の解や強化学習の最適価値関数が確実に実在することを保証する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Bellman operator convergence in discounted Markov decision processes: completeness of the supremum-norm value space guarantees a unique optimal Q* policy.",
        "detail_ja": "強化学習（マルコフ決定過程）において価値関数空間の完備性がベルマン作用素の縮小反復による唯一最適価値 Q* への収束を保証。"
      },
      {
        "domain": "phys_classical",
        "detail": "Picard iteration on complete continuous-trajectory spaces guaranteeing deterministic existence and uniqueness of Newtonian dynamical orbits.",
        "detail_ja": "連続軌道空間の完備性に基づくピカール逐次近似がニュートン運動方程式の未来軌道の一意存在を保証。"
      },
      {
        "domain": "cs_algo",
        "detail": "Google PageRank power-iteration and numerical fixed-point solvers converging exponentially inside complete normed state spaces.",
        "detail_ja": "完備な状態空間内での縮小反復によって指数収束を達成するPageRankべき乗法や非線形数値反復ソルバー。"
      }
    ]
  },
  "spc_geodesic_metric_space": {
    "essence": "Upgrading abstract metrics with actual shortest-path curves allows navigation, barycenter averaging, and curvature bounds on non-smooth graphs, polyhedral terrains, and phylogenetic spaces.",
    "essence_ja": "抽象距離空間に実際の最短経路（測地線分）を備えることで、滑らかでない多面体地形やグラフ・系統樹空間の上でも経路計画や重心平均・曲率評価が可能になる。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Exact polyhedral shortest-path algorithms (Mitchell-Mount-Papadimitriou) routing autonomous rovers across triangulated 3D terrain meshes.",
        "detail_ja": "三角形メッシュで表現された不整地3次元地形上の厳密最短測地経路を計算する自律移動ロボットの経路計画。"
      },
      {
        "domain": "cs_ai",
        "detail": "Wasserstein geodesic interpolation in optimal transport smoothly morphing probability distributions, textures, and generative flow trajectories.",
        "detail_ja": "確率分布の空間を測地距離空間とみなし、2つの分布や画像を最短輸送経路に沿って滑らかに補間する最適輸送・生成フロー。"
      },
      {
        "domain": "bio_med",
        "detail": "Geodesic distances along cortical brain meshes and vascular networks measuring functional anatomical separation far more accurately than 3D straight lines.",
        "detail_ja": "大脳皮質の折り畳まれた曲面メッシュや血管網に沿った測地距離計測による、解剖学的に正確な機能領域間距離の解析。"
      }
    ]
  },
  "spc_self_similar_fractal": {
    "essence": "Iterated contracting similarities pack immense surface area and multi-band electromagnetic resonance into compact footprints while modeling recursive biological branching.",
    "essence_ja": "縮小相似写像の反復から生まれる自己相似フラクタルは、限られた体積内に巨大な表面積や多周波共鳴構造を詰め込み、生体の分岐血管網や広帯域アンテナを実現する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Sierpiński gasket and Koch-curve fractal antennas inside smartphones achieving compact multi-band resonance across cellular, Wi-Fi, and GPS frequencies.",
        "detail_ja": "スマートフォン等の小型筐体内で複数周波数帯（通信・Wi-Fi・GPS）に同時共鳴するシェルピンスキー／コッホ型フラクタルアンテナ。"
      },
      {
        "domain": "bio_med",
        "detail": "Bronchial lung trees and vascular capillary networks using self-similar branching to pack ~70 square meters of gas-exchange surface inside the human chest.",
        "detail_ja": "自己相似的な分岐構造によって胸腔内の限られた容積にテニスコート半面分ものガス交換表面積を収める肺気管支と毛細血管網。"
      },
      {
        "domain": "art_music",
        "detail": "Iterated function system (IFS) procedural synthesis generating realistic ferns, mountain terrains, clouds, and trees from tiny rule sets in digital cinema.",
        "detail_ja": "ごく少数の縮小アフィン変換ルール（反復関数系 IFS）から樹木・シダ・山岳地形・雲を自動生成する映画VFXのプロシージャル造形。"
      }
    ]
  },
  "spc_cat0_space": {
    "essence": "Global non-positive curvature (triangles thinner than Euclidean) eliminates local minima along geodesics—guaranteeing unique Fréchet averages and collision-free robotic reconfiguration.",
    "essence_ja": "三角形がユークリッド平面より細くなる非正曲率性（CAT(0)性）は距離関数を凸にし、大域的にただ一つの最短経路と一意な重心（フレシェ平均）の存在を保証する。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Billera-Holmes-Vogtmann (BHV) phylogenetic tree space: a cubical CAT(0) space allowing biologists to compute unique consensus evolutionary trees via geodesics.",
        "detail_ja": "系統樹全体の空間（BHV空間）がCAT(0)立方体複体をなすことを利用し、複数の遺伝子系統樹から一意な平均コンセンサス系統樹を算出する進化生物学。"
      },
      {
        "domain": "cs_algo",
        "detail": " Abrams-Ghrist state complexes of multi-robot factory systems proving CAT(0) cubical geometry yields unique optimal reconfiguration schedules without deadlocks.",
        "detail_ja": "複数ロボットや再構成可能モジュールの状態空間をCAT(0)立方体複体としてモデル化し、デッドロックのない最短動作列を一意に求める計画アルゴリズム。"
      },
      {
        "domain": "math_bridge",
        "detail": "Cartan fixed-point property: every finite or compact group acting isometrically on a complete CAT(0) space must fix a unique circumcenter point.",
        "detail_ja": "完備CAT(0)空間に等長作用する任意のコンパクト群が必ず不動点（一意な外心）を持つという幾何学的群論・リー群論の基本橋渡し。"
      }
    ]
  },
  "spc_cayley_graph": {
    "essence": "Visualizing algebraic groups as symmetric vertex-transitive road networks drives ultra-connected supercomputer interconnects, expander error-correcting codes, and puzzle solvers.",
    "essence_ja": "群と生成元から作られる頂点推移的で対称なケイリーグラフは、スーパーコンピュータの超並列相互結合網、エクスパンダー誤り訂正符号、状態探索アルゴリズムの骨格となる。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Hypercube, butterfly, and pancake Cayley-graph topologies wiring tens of thousands of GPU/CPU nodes with logarithmic diameter and fault-tolerant routing.",
        "detail_ja": "超立方体群や対称群のケイリーグラフをトポロジーに採用し、短い対数直径と高い耐故障ルーティングを実現するスパコン並列通信網。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Charles-Goren-Lauter cryptographic hash functions and Ramanujan expander LDPC codes built via random walks on supersingular isogeny and PSL(2, F_q) Cayley graphs.",
        "detail_ja": "PSL(2, F_q) や超特異楕円曲線同種写像のケイリーグラフ（ラマヌジャン・エクスパンダー）上のランダムウォークを用いた暗号学的ハッシュ関数と高性能LDPC符号。"
      },
      {
        "domain": "cs_ai",
        "detail": "God's-number shortest-path Diameter analysis of the Rubik's Cube group (diameter 20) and genome rearrangement sorting by reversals.",
        "detail_ja": "ルービックキューブ群のケイリーグラフ直径解析（最大20手）およびゲノム逆位並べ替え距離の最短経路探索。"
      }
    ]
  },
  "spc_open_set": {
    "essence": "Open sets formalize strict tolerances and perturbation margins: any state inside an open safe region survives small measurement errors or parameter drift without crossing a hard constraint.",
    "essence_ja": "境界を含まない開集合は「微小な誤差や揺らぎに対する安全余裕」を定式化し、観測ノイズやパラメータ変動が加わっても条件が破綻しない安定領域を表現する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Robust control stability margins where open-left-half-plane eigenvalue conditions remain satisfied under small component tolerances.",
        "detail_ja": "固有値が開左半平面に属する安定条件が、部品誤差や外乱による微小摂動のもとでも保たれるロバスト制御設計。"
      },
      {
        "domain": "math_bridge",
        "detail": "Semi-decidable (observable) properties in computer science semantics (Smyth/Scott topology), where finite-time halting observations correspond precisely to open sets.",
        "detail_ja": "計算機科学の領域理論（スコット位相）において、有限時間の観測で検証可能な性質（停止性など）がそのまま開集合として特徴づけられる対応。"
      },
      {
        "domain": "econ_fin",
        "detail": "Strict preference relations in consumer choice theory whose open upper/lower contour sets guarantee continuous utility representations.",
        "detail_ja": "ミクロ経済学の消費者選好理論において、厳密な選好集合が開集合をなすことから連続な効用関数の存在を導く構造。"
      }
    ]
  },
  "spc_hausdorff_space": {
    "essence": "Separating distinct points by disjoint open neighborhoods guarantees that convergent algorithms, filters, and physical trajectories approach at most one unambiguous limit.",
    "essence_ja": "異なる2点を互いに交わらない開近傍で分離できるハウスドルフ性は、数値反復法や推定フィルタの収束先が曖昧さなく「ただ1点」に定まることを保証する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Uniqueness of state-estimation limits in Kalman/Bayesian filtering and iterative optimization over finite- and infinite-dimensional Hausdorff parameter spaces.",
        "detail_ja": "状態推定フィルタや最適化アルゴリズムにおいて、観測列の収束極限が複数の異なる真値へ同時に収束しない一意性の理論基盤。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Eliminating pathological branching spacetimes (such as non-Hausdorff Taub-NUT extensions) where a free-falling observer's worldline could split into two simultaneous futures.",
        "detail_ja": "自由落下する観測者の世界線が突如2つの未来へ分岐する非ハウスドルフ時空の病的な特異拡張を排除し、物理的因果律を守る時空条件。"
      },
      {
        "domain": "math_bridge",
        "detail": "Stone duality and Gelfand representation realizing abstract commutative C*-algebras and Boolean logic algebras as continuous functions on compact Hausdorff spaces.",
        "detail_ja": "抽象的な可換C*環やブール代数をコンパクト・ハウスドルフ空間上の関数環・開閉集合族として幾何学的に復元するゲルファント／ストーン双対。"
      }
    ]
  },
  "spc_connected_space": {
    "essence": "Unbroken topological wholeness guarantees continuous zero-crossings via intermediate values and identifies reachable states in robotic motion planning and percolation networks.",
    "essence_ja": "空間が分断されず一つにつながっている連結性は、連続関数の中間値通過（解の存在）を保証し、ロボットの到達可能領域や物質の浸透相転移を決定づける。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Connected components of free configuration space C_free determining whether a robot arm can move between two poses without colliding with obstacles.",
        "detail_ja": "ロボットアームの無衝突配位空間 C_free において、初期姿勢と目標姿勢が同じ連結成分に属するかで運動計画の可否を判定。"
      },
      {
        "domain": "chem_mat",
        "detail": "Percolation thresholds in porous rock reservoirs and conductive polymer composites where a spanning connected cluster suddenly switches the material from insulator to conductor.",
        "detail_ja": "多孔質岩石の流体浸透や導電性複合材料において、端から端へつながる連結クラスターの出現が絶縁体から導体への相転移を引き起こす現象。"
      },
      {
        "domain": "econ_fin",
        "detail": "Existence of market-clearing equilibrium prices where continuous excess-demand curves cross zero across connected price domains.",
        "detail_ja": "連結な価格空間上の連続な超過需要関数が正から負へ移る途中で必ずゼロ（市場清算均衡価格）を通過する存在保証。"
      }
    ]
  },
  "spc_baire_space": {
    "essence": "Baire category proves that generic behaviors survive infinitely many dense constraints simultaneously—underpinning functional-analysis stability laws and chaotic genericity.",
    "essence_ja": "稠密開集合の可算共通部分がなお稠密に残るベール空間の性質は、無限個の条件を同時に満たす「典型的な（ジェネリックな）対象」の存在と関数解析の基本安定性を支える。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Powering the Uniform Boundedness and Open Mapping principles of Banach spaces—ensuring convergent Fourier/numerical operator approximations have uniformly bounded norms.",
        "detail_ja": "バナッハ空間の一様有界性や開写像性を支え、数値近似作用素列のノルムが爆発せず安定に機能するための関数解析の大黒柱。"
      },
      {
        "domain": "phys_classical",
        "detail": "Kupka-Smale and Takens delay-embedding genericity: for a residual Baire set of generic observations, reconstructing chaotic attractors from single time-series measurements succeeds.",
        "detail_ja": "ターケンスの埋め込みなど力学系理論において、ベールの意味で「ほとんどすべての（残留集合に属する）観測関数」からカオス・アトラクタが再構成できる保証。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Genericity of rough, nowhere-differentiable Brownian-like velocity fluctuations inside complete function spaces compared to ultra-smooth laminar profiles.",
        "detail_ja": "連続関数空間の中で滑らかな関数はごく痩せた集合にすぎず、乱流やブラウン運動のような至るところ微分不可能な激しい揺らぎこそが典型的であることの証明。"
      }
    ]
  },
  "spc_sheaf": {
    "essence": "Sheaves formalize consistency when fusing distributed local sensors, cellular network nodes, or multi-context AI beliefs into one coherent global state.",
    "essence_ja": "局所データと重なり部分の整合条件を定式化する「層」は、分散センサー網・並列ネットワーク・文脈依存知識の局所情報を矛盾なく大域状態へ統合する普遍フレームワークを与える。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Cellular sheaf Laplacians on sensor networks diffusing and reconciling overlapping radar, acoustic, and camera measurements into consistent global tracking.",
        "detail_ja": "レーダーやカメラなど複数の異種センサー網をセルラー層（Cellular Sheaf）としてモデル化し、層ラプラシアン拡散によって整合的な大域追跡を行う信号処理。"
      },
      {
        "domain": "cs_ai",
        "detail": "Sheaf neural networks mitigating oversmoothing in heterophilic graph learning and detecting contextual hallucinations/inconsistencies across knowledge graphs.",
        "detail_ja": "エッジごとに線形制限写像を持たせた層ニューラルネットワーク（Sheaf GNN）による異質グラフ学習の過平滑化防止と文脈矛盾検出。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Abramsky-Brandenburger sheaf-theoretic characterization of quantum contextuality and Bell nonlocality as presheaf empirical tables admitting no global section.",
        "detail_ja": "量子力学の文脈依存性とベル非局所性を「局所測定分布は整合しているのに大域切断（隠れた変数）が存在しない前層」として完全特徴づける理論。"
      }
    ]
  },
  "spc_continuous_path": {
    "essence": "Continuous curves parameterize collision-free trajectories, thermodynamic state transitions, and complex contour integrals across engineering and physics.",
    "essence_ja": "単位区間からの連続写像である「道」は、ロボットや航空機の無衝突軌道、熱力学の状態遷移経路、複素平面上の周回積分路を統一的に表現する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Rapidly-exploring Random Trees (RRT*) and probabilistic roadmaps constructing continuous collision-free trajectories for autonomous vehicles and surgical robots.",
        "detail_ja": "自動運転車や手術支援ロボットにおいて、障害物を避ける連続な道を高速サンプリングで構築する RRT*・確率ロードマップ経路計画。"
      },
      {
        "domain": "chem_mat",
        "detail": "Minimum-energy reaction paths (nudged elastic band method) tracing continuous molecular conformational transitions across potential-energy barriers.",
        "detail_ja": "化学反応における反応物から生成物への分子構造変化をポテンシャルエネルギー面上の連続な最小エネルギー経路として追跡するNEB法。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Feynman path integrals summing quantum probability amplitudes exp(iS[gamma]/hbar) over the infinite-dimensional space of all continuous paths between start and end events.",
        "detail_ja": "始点と終点を結ぶ「すべての連続な道」にわたって位相因子 exp(iS/ℏ) を足し上げることで量子遷移振幅を計算するファインマン経路積分。"
      }
    ]
  },
  "spc_topological_manifold": {
    "essence": "Local Euclidean dimensionality lets complex nonlinear state spaces—joint angles, robot poses, and biological shapes—be charted and navigated by low-dimensional local coordinates.",
    "essence_ja": "大域的には複雑に曲がりや穴を持っていても局所的には R^n と同相である多様体構造により、高次元データやロボット姿勢空間を低次元の局所地図の貼り合わせとして扱える。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "The manifold hypothesis in deep learning and nonlinear dimensionality reduction (UMAP, Isomap, autoencoders) uncovering low-dimensional latent charts behind high-pixel images.",
        "detail_ja": "高次元画像や音声データが実は低次元の多様体近傍に分布しているという「多様体仮説」に基づくUMAP・オートエンコーダ表現学習。"
      },
      {
        "domain": "phys_classical",
        "detail": "Configuration spaces of multi-joint mechanical linkages (such as a double pendulum forming the torus S^1 x S^1) determining degrees of freedom.",
        "detail_ja": "二重振り子の姿勢空間がトーラス S^1×S^1 になるように、拘束を受けた機械リンク機構の自由度と大域トポロジーを表す配位多様体。"
      },
      {
        "domain": "earth_astro",
        "detail": "overlapping local map projections (charts and atlases) required to chart the entire spherical Earth without singularities or infinite distortion.",
        "detail_ja": "1枚の平面地図では特異点なしに描けない地球全体を、重なり合う複数の局所投影図（チャートとアトラス）で隙間なく記述する地図学の原理。"
      }
    ]
  },
  "spc_closed_set": {
    "essence": "Containing all limit points ensures that constrained optimization sequences, safety invariants, and equilibrium fixed points cannot slip across boundary walls at convergence.",
    "essence_ja": "あらゆる収束極限点を自身の内部に封じ込める閉集合は、制約付き最適化の極限解が許容領域外へ逸脱しないことや、安全不変領域の境界維持を保証する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Feasible constraint sets {x : g(x) <= 0} in nonlinear and convex optimization: closedness ensures convergent solver iterates land on a valid feasible solution.",
        "detail_ja": "数理最適化における不等式制約集合 {x : g(x) ≤ 0}。閉集合であることにより最適化アルゴリズムの収束極限が必ず制約を満たす実行可能解となる。"
      },
      {
        "domain": "eng_signal",
        "detail": "Control barrier functions enforcing forward-invariant closed safe sets so autonomous drones and cars never cross collision boundaries.",
        "detail_ja": "制御バリア関数（CBF）によって閉じた安全状態集合の順不変性を維持し、自律ドローンや自動車が衝突境界を決して越えないようにする安全制御。"
      },
      {
        "domain": "phys_classical",
        "detail": "Attractors and omega-limit sets of dissipative dynamical systems forming closed invariant subsets of phase space.",
        "detail_ja": "散逸力学系において長期的な軌道が吸い寄せられるアトラクタ（ω極限集合）が相空間内の閉じた不変部分集合をなす構造。"
      }
    ]
  },
  "spc_knot": {
    "essence": "Ambient 3D entanglement locks circular polymers, magnetic flux tubes, and vortex filaments into topologically protected states that cannot relax without physical reconnection.",
    "essence_ja": "3次元空間内の埋め込み方によって生じる結び目は、環状分子や磁束管・渦糸を「切断・つなぎ替えが起きない限り解消されないトポロジカル保護状態」へと閉じ込める。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Circular bacterial DNA knots and catenanes resolved selectively by Type II topoisomerase enzymes—a direct molecular target of quinolone antibiotics and chemotherapy drugs.",
        "detail_ja": "複製時に絡まる環状DNAの結び目を切断・通過・再結合でほどくII型トポイソメラーゼ酵素の作用機構と、それを標的とする抗菌薬・抗がん剤設計。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Knotted vortex filaments in turbulent fluids and braided solar-corona magnetic flux loops storing helicity until explosive magnetic reconnection (solar flares).",
        "detail_ja": "流体中の結び目渦輪や太陽コロナの絡まった磁束ループが磁気ヘリシティを蓄積し、磁気リコネクションによって太陽フレアを放出する現象。"
      },
      {
        "domain": "chem_mat",
        "detail": "Synthetic molecular knots ( Sauvage trefoil and pentafoil knots) imparting mechanical elasticity, selective ion catalysis, and extreme tensile strength to supramolecular polymers.",
        "detail_ja": "金属鋳型合成で作られる「分子の三葉結び目（ソヴァージュらの超分子化学）」による高靭性ポリマーや選択的イオン認識触媒。"
      }
    ]
  },
  "spc_sheaf_cohomology": {
    "essence": "Non-vanishing sheaf cohomology pinpoints global paradoxes and gluing obstructions—from Penrose impossible triangles and network arbitrage cycles to quantum anomalies.",
    "essence_ja": "層コホモロジー H^1 の非消滅は「局所的にはどこも矛盾がないのに全体を一周すると辻褄が合わない」大域的障害を検出し、不可能図形・裁定取引サイクル・物理アノマリーを暴く。",
    "items": [
      {
        "domain": "art_music",
        "detail": "Penrose's mathematical explanation of Escher's impossible triangle and staircase: locally valid 3D perspective patches with a nonzero cohomology obstruction in H^1.",
        "detail_ja": "ペンローズの三角形やエッシャーの無限階段が「各局所パーツは正しい3次元透視図なのに H^1 コホモロジー類が非ゼロで大域立体に貼れない構造」として完全解明される原理。"
      },
      {
        "domain": "econ_fin",
        "detail": "Detecting cyclic currency-exchange arbitrage and inconsistent pairwise preference rankings where local ratios fail to derive from a global potential.",
        "detail_ja": "通貨交換レート網や一対比較ランキングにおいて、局所的な交換比を大域的価値ポテンシャルへ統合できない「裁定取引（アービトラージ）循環」のコホモロジー的検出。"
      },
      {
        "domain": "math_bridge",
        "detail": "Cousin problems and Serre vanishing on complex/projective manifolds: H^1(X, O) measures precisely when prescribed local poles can be assembled into a global meromorphic function.",
        "detail_ja": "複素多様体や射影多様体上で指定された局所的な極データから大域的な有理型関数を構成できるか（クザンの問題）を判定する層コホモロジー完全系列。"
      }
    ]
  },
  "spc_homotopy_rel": {
    "essence": "Grouping maps and trajectories into continuous deformation classes enables numerical continuation solvers, obstacle-aware path clustering, and topological defect stability.",
    "essence_ja": "連続変形で移り合う写像や軌道を同一視するホモトピーは、非線形方程式のホモトピー連続変形解法や、障害物を左右どちらから回り込むかの経路分類を実現する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Homotopy continuation methods (Bertini / PHCpack) solving hard systems of polynomial equations by continuously deforming easy known roots along H(x, t) = 0 from t = 0 to t = 1.",
        "detail_ja": "解が既知の簡単な方程式 t=0 から難解な連立多項式方程式 t=1 へと連続変形 H(x,t)=0 で解を追跡するホモトピー連続法ソルバー（ロボット逆運動学などで活躍）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Homotopy-class distinct motion planning in autonomous navigation—maintaining candidate trajectories passing both left and right of pedestrians before committing.",
        "detail_ja": "自律移動車において歩行者や障害物の「右側を通る道」と「左側を通る道」を異なるホモトピー類として並列保持・比較する大域的経路計画。"
      },
      {
        "domain": "chem_mat",
        "detail": "Topological stability of crystal dislocations, nematic liquid-crystal disclinations, and superfluid vortices protected against decay by homotopy invariants.",
        "detail_ja": "液晶の配向欠陥・結晶転位・超流動渦が熱揺らぎ（連続変形）では消滅せず安定に保たれるトポロジカル欠陥のホモトピー保護機構。"
      }
    ]
  },
  "spc_euler_characteristic": {
    "essence": "As an additive, combinatorial-yet-topological integer V - E + F, the Euler characteristic validates watertight 3D meshes, counts graph genus, and forces wind-field vortices on planets.",
    "essence_ja": "組合せ的な「頂点−辺＋面」でありながら連続変形で一切変わらないオイラー標数は、3Dメッシュの穴検査、多孔質材料の結合度評価、惑星大気の渦存在保証を一手に担う。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "3D printing and CAD mesh integrity checks using chi = V - E + F = 2 - 2g to instantly flag non-manifold leaks, missing facets, or unintended tunnels.",
        "detail_ja": "3Dプリンタ用ポリゴンメッシュの検査において V − E + F = 2 − 2g を計算し、目に見えない隙間や意図しない貫通穴を一瞬で検出する品質保証。"
      },
      {
        "domain": "earth_astro",
        "detail": "Because Earth's spherical atmosphere has Euler characteristic chi(S^2) = 2 != 0, global horizontal wind fields must always possess at least one calm cyclone eye or stagnation point.",
        "detail_ja": "球面 S^2 のオイラー標数が χ = 2 ≠ 0 であるため、地球上の風速ベクトル場には常に少なくとも1箇所の無風点（台風の目やよどみ点）が必ず存在する気象学的必然。"
      },
      {
        "domain": "bio_med",
        "detail": "Euler-characteristic curves in trabecular bone micro-CT imaging quantifying spongy bone connectivity to diagnose osteoporosis severity.",
        "detail_ja": "マイクロCT画像から海綿骨のオイラー標数を計測して骨梁ネットワークの連結度を数値化し、骨粗鬆症の進行度を高精度診断する医用画像解析。"
      }
    ]
  },
  "spc_cohomology_ring": {
    "essence": "Upgrading additive hole counts with the multiplicative cup product distinguishes spaces with identical Betti numbers and computes enumerative geometric intersections.",
    "essence_ja": "穴の足し算（ホモロジー）にカップ積という「掛け算」を加えたコホモロジー環は、ベッチ数が全く同じ空間を識別し、幾何学的な交点数の代数計算を可能にする。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Distinguishing the torus T^2 from the wedge S^1 v S^1 v S^2: both share identical homology ranks (1, 2, 1), yet only T^2 has a nonzero cup product H^1 x H^1 -> H^2.",
        "detail_ja": "全次元のベッチ数が (1, 2, 1) で完全に一致するトーラス T^2 とブーケ空間 S^1∨S^1∨S^2 を、1次類どうしのカップ積が非ゼロかゼロかで即座に見分ける識別力。"
      },
      {
        "domain": "eng_signal",
        "detail": "Schubert calculus in the cohomology ring of Grassmannians counting exact solutions to geometric camera-pose and robotic Stewart-platform kinematics.",
        "detail_ja": "グラスマン多様体のコホモロジー環におけるシューベルト計算を用い、カメラ姿勢推定やパラレルリンクロボット運動学の厳密解の個数を決定。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Quantum cohomology rings deforming the classical cup product by instanton worldsheet curves in topological sigma models and Gromov-Witten theory.",
        "detail_ja": "古典的なカップ積を世界面インスタントン曲線で量子変形した「量子コホモロジー環」によるトポロジカル弦理論の相関関数計算。"
      }
    ]
  },
  "spc_mobius_strip": {
    "essence": "Non-orientable half-twist topology halves belt wear, creates novel aromatic electronic orbitals, and realizes spin-like 720-degree return cycles in photonics and metamaterials.",
    "essence_ja": "半回転ひねりが生む表裏一体の非向き付け可能トポロジーは、機械ベルトの両面均等摩耗からメビウス芳香族分子の特異軌道、光波・音響メタマテリアルの位相制御まで応用される。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Synthesized Möbius aromatic annulene molecules reversing Huckel's 4n+2 pi-electron stability rule to 4n electrons via a half-twisted p-orbital phase ring.",
        "detail_ja": "p軌道の輪が半回転ねじれてつながることでヒュッケル則（4n+2電子安定）が反転し「4n個のπ電子で芳香族安定化する」合成メビウス芳香族分子。"
      },
      {
        "domain": "phys_em",
        "detail": "Optical polarization Möbius strips in tightly focused laser beams and twisted microwave/superconducting Möbius resonators doubling resonant wavelength in half the size.",
        "detail_ja": "集光レーザー光の偏光ベクトルが描く光学メビウス帯や、同サイズで共振経路長を2倍化するマイクロ波メビウス共振器。"
      },
      {
        "domain": "art_music",
        "detail": "J.S. Bach's Crab Canon mapped onto a single-sided Möbius score strip, Escher's Möbius Strip II marching ants, and two-chord musical pitch-class spaces.",
        "detail_ja": "バッハ『蟹のカノン』を1枚の連続楽譜として実装するメビウス五線譜や、2音和音（ダイアド）の音楽理論空間 T^2/Z_2 がメビウスの帯をなす音響幾何。"
      }
    ]
  },
  "spc_braid_group": {
    "essence": "Non-commutative strand-weaving algebra governs fault-tolerant topological quantum computation with anyons, chaotic fluid mixing rods, and multi-robot path coordination.",
    "essence_ja": "紐の交差順序が可換でない組み紐群の代数は、ノイズに免疫を持つエニオン型トポロジカル量子計算、流体のカオス撹拌棒設計、複数ロボットの無衝突協調制御を駆動する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Topological quantum computing braiding non-Abelian anyons (such as Majorana zero modes or Fibonacci anyons) in 2+1D spacetime so quantum gates depend solely on braid topology.",
        "detail_ja": "2次元平面上の非可換エニオン準粒子の時空世界線を組み紐として編み上げることで、局所ノイズに影響されない量子論理ゲートを実行するトポロジカル量子計算。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Thurston-Nielsen classification of industrial stirring-rod braids guaranteeing exponential chaotic stretching of viscous polymers and microfluidic reagents.",
        "detail_ja": "撹拌棒の運動軌跡が作る組み紐の擬アノソフ性を利用し、高粘性流体やマイクロ流路内の試薬を指数関数的な効率で均一混合するカオス撹拌設計。"
      },
      {
        "domain": "cs_algo",
        "detail": "Multi-drone and warehouse-robot trajectory planning using braid-group generators to certify and untangle collision-free planar spacetime paths.",
        "detail_ja": "平面上を同時移動する多数の倉庫ロボットやドローンの時空軌跡を組み紐群で表現し、衝突やデッドロックのない経路協調を保証する計画手法。"
      }
    ]
  },
  "spc_tangent_bundle": {
    "essence": "Bundling positions q with instantaneous velocities q_dot constructs the natural 2n-dimensional state space of Lagrangian mechanics, autonomous vehicle kinematics, and vector-field flows.",
    "essence_ja": "多様体の位置 q と速度ベクトル q̇ を一体化した 2n次元の接束 TM は、ラグランジュ力学、自律移動ロボットの運動学状態空間、多様体上のベクトル場と微分方程式の自然な舞台となる。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Lagrangian mechanics defined directly as a real energy functional L: TM -> R on the tangent bundle of a mechanical system's configuration manifold M.",
        "detail_ja": "力学系の配位多様体 M の接束 TM 上の関数 L(q, q̇) として運動エネルギー引くポテンシャルを記述し、拘束系の運動を導くラグランジュ解析力学。"
      },
      {
        "domain": "eng_signal",
        "detail": "On-manifold Extended Kalman Filtering and drone attitude control tracking full pose-plus-angular-velocity states inside TSE(3) and TSO(3).",
        "detail_ja": "ドローンや宇宙機の姿勢・角速度推定において、回転群の接束 TSO(3) や TSE(3) 上で特異点なしに状態更新を行う多様体カルマンフィルタ。"
      },
      {
        "domain": "art_music",
        "detail": "Anisotropic hair, fur, and brushed-metal shader rendering in computer graphics defined by smooth directional vector fields (sections of the surface tangent bundle).",
        "detail_ja": "3DCGにおける毛並み・ヘアスタイルやヘアライン金属光沢の異方性シェーディングを曲面接束の滑らかな切断（接ベクトル場）として制御する技術。"
      }
    ]
  },
  "spc_fiber_bundle": {
    "essence": "Fiber bundles decouple local product simplicity from global topological twist—explaining how falling cats rotate with zero angular momentum and how internal quantum phases twist over parameter space.",
    "essence_ja": "局所的には直積でありながら大域的にねじれを持つファイバー束は、角運動量ゼロで猫が空中で姿勢反転する運動学や、量子状態のベリー位相を鮮やかに説明する。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Montgomery's gauge-bundle kinematics of a falling cat and satellite attitude control: cyclic internal shape deformations induce net SO(3) fiber rotation at zero angular momentum.",
        "detail_ja": "角運動量ゼロのまま内部形状の周期変形（底空間のループ）によって全体の向き（SO(3)ファイバー）を回転させる「落下する猫の宙返り」や人工衛星の姿勢制御。"
      },
      {
        "domain": "phys_quantum",
        "detail": "The Hopf fibration S^1 -> S^3 -> S^2 mapping normalized 2-component spin-1/2 wavefunctions (S^3) onto the Bloch sphere (S^2) modulo U(1) quantum phase.",
        "detail_ja": "スピン1/2量子状態（S^3）から全体位相 U(1)（S^1）を除いてブロッホ球面（S^2）へ射影するホップ・ファイバー束とベリー位相。"
      },
      {
        "domain": "cs_ai",
        "detail": "Gauge-equivariant convolutional neural networks on curved meshes processing steerable feature fibers consistently across local chart transitions.",
        "detail_ja": "曲面メッシュ上の任意の座標変換に対して特徴量を整合的に変換・畳み込みするゲージ同変ニューラルネットワーク（Gauge Equivariant CNN）。"
      }
    ]
  },
  "spc_simply_connected": {
    "essence": "Vanishing of pi_1 guarantees path-independent line integrals—ensuring conservative force fields admit global potential energies and complex phase angles unwrap unambiguously.",
    "essence_ja": "すべての閉ループが1点に縮まる単連結性（π_1 = 1）は、線積分の経路独立性を保証し、保存力場の大域ポテンシャル存在や位相アンラッピングの一意性を成立させる。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Existence of a single-valued scalar magnetic/electrostatic potential on any simply connected current-free region where curl B = 0 or curl E = 0.",
        "detail_ja": "電流のない単連結領域において渦なし場（rot B = 0, rot E = 0）が必ず一価のスカラーポテンシャルを持つことを保証する電磁気学の基本条件。"
      },
      {
        "domain": "eng_signal",
        "detail": "2D phase unwrapping in Interferometric Synthetic Aperture Radar (InSAR) and MRI: residue-free simply connected patches guarantee path-independent elevation recovery.",
        "detail_ja": "衛星干渉SAR（地盤変動計測）やMRIの2次元位相アンラッピングにおいて、特異点を含まない単連結領域上で積分経路に依らない一意な標高・位相復元を保証。"
      },
      {
        "domain": "phys_quantum",
        "detail": "SU(2) being the simply connected universal double cover of SO(3)—explaining why fermionic electrons require a full 720-degree rotation to return to their original quantum state.",
        "detail_ja": "3次元回転群 SO(3)（非単連結、π_1 = Z/2Z）の単連結普遍被覆群が SU(2) であることから、電子などのスピノルが360°回転で符号反転し720°回転で元に戻る物理的根拠を説明。"
      }
    ]
  },
  "spc_submersion": {
    "essence": "Surjective differentials ensure constraint equations cut out smooth, singularity-free configuration manifolds and fibrations across mechanics, thermodynamics, and robotics.",
    "essence_ja": "微分が全射となる沈め込み条件は、非線形な等式拘束が特異点や噛み込みのない滑らかな自由度多様体を切り出すことを保証する。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Holonomic mechanical constraints f(q) = c: whenever f is a submersion at c, the constrained system moves smoothly on an embedded manifold without kinematic singularities.",
        "detail_ja": "ホロノミック拘束系 f(q) = c において、ヤコビ行列が最大階数（沈め込み）である限りリンク機構が特異姿勢（ジンバルロックやデッドポイント）に陥らず滑らかに運動できる条件。"
      },
      {
        "domain": "cs_ai",
        "detail": "Riemannian optimization and constrained Hamiltonian Monte Carlo (HMC) sampling on smooth level-set manifolds defined by submersion constraints.",
        "detail_ja": "等式制約付きベイズ推論（拘束ハミルトニアン・モンテカルロ法）や多様体最適化において、沈め込みの正則値逆像上で正確なサンプリングを行う手法。"
      },
      {
        "domain": "eng_signal",
        "detail": "Ehresmann fibration theorem ensuring proper submersions in parametric CAD and robotic workspaces vary fiber topology smoothly without sudden bifurcations.",
        "detail_ja": "固有な沈め込みが自動的にファイバー束になる（エーレスマンの結果）ことを利用し、パラメータ変動に対して作業空間のトポロジーが突然分裂しないことを保証する設計解析。"
      }
    ]
  },
  "spc_differential_form": {
    "essence": "Differential forms decouple electromagnetic, fluid, and thermodynamic conservation laws from coordinate grids—powering structure-preserving discrete exterior calculus.",
    "essence_ja": "微分形式は電磁気学・流体力学・熱力学の保存則を特定の座標格子から完全に解放し、離散メッシュ上でも保存則が厳密に壊れない数値計算（離散外微分）を実現する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Covariant Maxwell electromagnetism compressed into just two spacetime equations: dF = 0 and d(*F) = J for the electromagnetic 2-form F.",
        "detail_ja": "複雑なマクスウェル方程式4本を、4次元時空上の電磁場2形式 F に対する dF = 0 と d(*F) = J のたった2本の座標不変な式へと凝縮する記述。"
      },
      {
        "domain": "eng_signal",
        "detail": "Discrete Exterior Calculus (DEC) and Finite Element Exterior Calculus (FEEC) preserving exact div-curl identities and zero spurious modes on unstructured 3D meshes.",
        "detail_ja": "非構造メッシュ上で d∘d = 0 とストークスの関係を離散レベルで100%厳密に保存し、非物理的な偽解（スプリアスモード）を根絶する離散外微分計算（DEC/FEEC）。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Distinguishing exact state-function differentials (dU, dS) from path-dependent inexact 1-forms of heat (delta Q) and work (delta W) across Carnot cycles.",
        "detail_ja": "内部エネルギーやエントロピーの完全微分（dU, dS）と、経路に依存する熱 δQ・仕事 δW の非完全1形式を明確に峻別する熱力学の数理構造。"
      }
    ]
  },
  "spc_principal_bundle": {
    "essence": "Principal Lie-group bundles provide the exact mathematical architecture of local gauge invariance unifying the electromagnetic, weak, and strong fundamental forces.",
    "essence_ja": "時空の各点に対称性リー群を乗せる主束は、電磁気力・弱い力・強い力を局所ゲージ対称性のもとで統一する素粒子標準模型そのものの幾何学的骨格である。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "The Standard Model of particle physics formulated on a principal U(1) x SU(2) x SU(3) bundle over spacetime, with Dirac monopole bundles realizing nontrivial U(1) twists.",
        "detail_ja": "時空上の U(1)×SU(2)×SU(3) 主束として定式化される素粒子標準模型および非自明な U(1) 主束としてのディラック磁気モノポール。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Orthonormal frame bundles O(M) and spin-frame principal bundles Spin(1,3) required to define curved-spacetime Dirac electrons in general relativity.",
        "detail_ja": "曲がった時空の上で電子などのディラック・スピノル場を定義するために不可欠な正規直交標構主束とスピン主束 Spin(1,3)。"
      },
      {
        "domain": "chem_mat",
        "detail": "Separation of molecular vibration from overall rigid rotation via the SO(3) principal bundle over internal molecular shape space.",
        "detail_ja": "多原子分子の全体回転 SO(3) を主束として分離し、内部振動変形と回転運動のコリオリ結合を精密記述する分子分光学。"
      }
    ]
  },
  "spc_vector_bundle": {
    "essence": "Twisted families of linear spaces over momentum or spacetime manifolds encode electronic energy bands in crystals, polarization fields, and machine-learning equivariant features.",
    "essence_ja": "底空間の各点に線形空間を束ねるベクトル束は、結晶ブリルアンゾーン上の電子ブロッホ波動関数バンドや偏光場、多様体上の同変特徴マップを統一的に記述する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Occupied electronic Bloch bands over the Brillouin-zone torus T^d forming a complex Hermitian vector bundle whose topological twist distinguishes insulators from topological semimetals.",
        "detail_ja": "結晶の運動量空間（ブリルアンゾーン T^d）上の占有電子バンドがなす複素ベクトル束。その大域的ねじれの有無が通常の絶縁体とトポロジカル絶縁体を決定的に分ける。"
      },
      {
        "domain": "cs_ai",
        "detail": "Sheaf and vector-bundle neural message passing transporting high-dimensional feature vectors coherently across curved 3D surfaces and non-orientable manifolds.",
        "detail_ja": "3次元曲面上の深層学習において、スカラー値ではなく局所座標に依存する方向付き特徴量をベクトル束の切断として整合的に伝播させる幾何学的GNN。"
      },
      {
        "domain": "phys_em",
        "detail": "Transverse polarization bundles over optical wavevector spheres S^2 explaining why no globally smooth uniform linear polarization antenna can radiate isotropically in all directions.",
        "detail_ja": "球面 S^2 上の接ベクトル束の非自明性から「あらゆる方向へ均一な直線偏光電磁波を等方放射するアンテナは原理的に作れない」ことを示す光学・アンテナ理論。"
      }
    ]
  },
  "spc_kahler_manifold": {
    "essence": "Compatibility of metric, complex, and symplectic structures endows quantum state space (CP^n), supersymmetric field theories, and string geometries with rigid analytic solvability.",
    "essence_ja": "計量・複素・シンプレクティックの三構造が調和するケーラー多様体は、純粋量子状態の空間 CP^n や超対称場の理論、代数幾何の解析的剛性を同時に成立させる。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Geometric quantum mechanics on complex projective space CP^n: the Fubini-Study Kähler metric measures quantum state distinguishability while its compatible symplectic form drives Schrödinger evolution.",
        "detail_ja": "純粋量子状態の空間 CP^n が持つフビニ＝スタディ・ケーラー構造：リーマン計量が状態間の遷移確率（統計的距離）を測り、シンプレクティック形式がシュレーディンガー時間発展を記述する。"
      },
      {
        "domain": "phys_relativity",
        "detail": "N = 1 and N = 2 supersymmetric nonlinear sigma models requiring target manifolds to be Kähler or hyperkähler via a single scalar Kähler potential K(z, z_bar).",
        "detail_ja": "超対称性の要請から標的空間が自動的にケーラー多様体に制限され、計量全体がたった1つの実関数（ケーラー・ポテンシャル）の二階微分で記述される超対称シグマ模型。"
      },
      {
        "domain": "eng_signal",
        "detail": "Information geometry of Siegel/Toeplitz covariance matrices modeled on Kähler symmetric domains for high-resolution radar Doppler spectrum estimation.",
        "detail_ja": "レーダーのドップラー・スペクトル推定において、テプリッツ共分散行列の空間をケーラー対称領域上の情報幾何として扱い高分解能推定を行う信号処理。"
      }
    ]
  },
  "spc_bundle_connection": {
    "essence": "Connections define parallel transport across internal symmetry fibers—unifying Yang-Mills fundamental force fields, Berry geometric phase in quantum matter, and parallel transport on meshes.",
    "essence_ja": "ファイバー間の平行移動を定める主接続は、素粒子物理のヤン＝ミルズ力場（ゲージポテンシャル）、量子断熱変化のベリー接続、曲面メッシュ上のベクトル平行移動を同一の数学で記述する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Electromagnetic vector potential A_mu as a U(1) connection (verified directly by the Aharonov-Bohm interference shift) and SU(3) gluon fields as non-Abelian connections.",
        "detail_ja": "アハラノフ＝ボーム効果で物理的実在性が実証された U(1) 接続としての電磁ベクトルポテンシャル A_μ と、強い核力を媒介する SU(3) 非可換グルーオン接続。"
      },
      {
        "domain": "chem_mat",
        "detail": "Berry connection in adiabatic molecular dynamics (conical intersections in photochemistry) and anomalous Hall velocity of electrons in crystalline solids.",
        "detail_ja": "光化学反応の円錐交差近傍で分子波動関数が獲得するベリー接続位相と、固体結晶中の電子に横方向速度を生む異常ホール効果。"
      },
      {
        "domain": "eng_signal",
        "detail": "Discrete connection Laplacians (Vector Heat Method) parallel-transporting tangent directions and textures rapidly across百万-triangle 3D graphics meshes.",
        "detail_ja": "大規模3Dポリゴンメッシュ上で接ベクトルやテクスチャの向きを歪みなく高速平行移動させる離散接続ラプラシアン（Vector Heat Method）。"
      }
    ]
  },
  "spc_classifying_space": {
    "essence": "Universal spaces BG convert geometric bundle classification and anomaly detection across physics and algebra into homotopy theory of maps into one master catalog space.",
    "essence_ja": "あらゆる主 G束を普遍束の引き戻しとして一括分類する分類空間 BG は、束の幾何学・群コホモロジー・量子物性のトポロジカル相分類を1つの普遍空間への写像問題へと還元する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Classification of Symmetry-Protected Topological (SPT) quantum phases of matter (Dijkgraaf-Witten gauge theories) by cohomology classes H^(d+1)(BG; U(1)) of the symmetry group's classifying space.",
        "detail_ja": "対称性に守られたトポロジカル物性相（SPT相）やダイクグラフ＝ウィッテン位相的ゲージ理論が、対称群の分類空間のコホモロジー H^{d+1}(BG; U(1)) によって完全分類される理論。"
      },
      {
        "domain": "math_bridge",
        "detail": "Isomorphism H^*(BG; R) = H^*_grp(G; R) uniting algebraic group cohomology directly with the geometric topology of Eilenberg-MacLane spaces K(G, 1) = BG for discrete groups.",
        "detail_ja": "離散群 G に対する分類空間 BG = K(G,1) の位相的コホモロジーが純粋代数的な群コホモロジーと完全一致する代数と幾何の架け橋。"
      },
      {
        "domain": "cs_ai",
        "detail": "Topological data analysis of directional and periodic coordinates using circular/projective classifying maps into BS^1 = CP^infinity and B(Z/2Z) = RP^infinity.",
        "detail_ja": "位相的データ解析（TDA）において、周期的・円周座標や向きなし軸データを分類空間 CP^∞ = BU(1) や RP^∞ = BO(1) への写像（コホモロジー類）として自動抽出する手法。"
      }
    ]
  },
  "spc_hodge_structure": {
    "essence": "Decomposing topological cohomology into holomorphic (p, q) bi-degrees tracks complex-structure deformations in mirror symmetry, period integrals, and algebraic cycle research.",
    "essence_ja": "位相的なコホモロジー格子上に宿る (p, q) ホッジ分解は、複素構造の連続変形（周期積分）を線形代数で完全に追跡し、ミラー対称性の発見と検証の決定打となった。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Mirror symmetry of Calabi-Yau threefolds uncovered via a 90-degree reflection of the Hodge diamond (h^(1,1)(X) = h^(2,1)(X_mirror)), computing quantum Yukawa couplings through classical period integrals.",
        "detail_ja": "カラビ＝ヤウ3次元多様体のホッジ・ダイアモンドが鏡面反転（h^{1,1} と h^{2,1} の入れ替わり）することから発見されたミラー対称性と、周期積分による量子湯川結合の厳密計算。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Feynman integral periods in high-loop particle collider amplitudes analyzed via mixed Hodge structures and motives to classify transcendental polylogarithms.",
        "detail_ja": "高エネルギー加速器実験の多ループ・ファインマン積分に現れる超越数（多重ポリログや楕円積分）を混合ホッジ構造の周期として体系分類・計算する現代素粒子理論。"
      },
      {
        "domain": "math_bridge",
        "detail": "Characterizing which complex tori C^g / Lambda embed into projective space as algebraic abelian varieties (Riemann's polarization condition on weight-1 Hodge structures).",
        "detail_ja": "複素トーラス C^g/Λ が代数的なアーベル多様体として射影空間に埋め込める必要十分条件を重み1の偏極ホッジ構造として特徴づける複素代数幾何の基本構造。"
      }
    ]
  },
  "spc_geodesic": {
    "essence": "Locally length-minimizing, zero-covariant-acceleration curves govern free-fall orbits in general relativity, great-circle flight paths, and optimal interpolation across curved data manifolds.",
    "essence_ja": "共変加速度ゼロで局所弧長を極値化する測地線は、一般相対論の自由落下軌道、地球上の大圏航路、多様体データ空間上の最短補間をすべて支配する。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Planetary orbits, gravitational lensing of starlight, and GPS satellite trajectories moving along spacetime geodesics of the Schwarzschild/Kerr metric with zero gravitational 'force'.",
        "detail_ja": "惑星公転、重力レンズによる光線の湾曲、GPS衛星軌道を「重力という力を受ける運動」ではなく曲がった時空の真っ直ぐな測地線運動として記述する一般相対性理論。"
      },
      {
        "domain": "earth_astro",
        "detail": "Transoceanic aviation routing and seismic wave ray-tracing along geodesics of the WGS84 oblate Earth ellipsoid and radially stratified mantle.",
        "detail_ja": "回転楕円体地球（WGS84）上の大洋横断航空ルート設計および地球内部の屈折率分布に従う地震波レイトレーシング。"
      },
      {
        "domain": "bio_med",
        "detail": "Large Deformation Diffeomorphic Metric Mapping (LDDMM) shooting geodesics on shape manifolds to track Alzheimer's hippocampal atrophy over longitudinal MRI scans.",
        "detail_ja": "微分同相写像群上の測地線変形（LDDMM）によって経時脳MRIスキャン間の海馬萎縮軌道を定量追跡する計算解剖学（Computational Anatomy）。"
      }
    ]
  },
  "spc_riemann_curvature_tensor": {
    "essence": "The full 4-index Riemann tensor captures tidal gravitational forces, parallel-transport holonomy errors, and exact integrability obstructions to flattening curved spaces.",
    "essence_ja": "4階のリーマン曲率テンソルは平行移動の非可換性を余すことなく記録し、ブラックホール近傍の潮汐力や曲面の平坦展開不可能性を完全に決定する。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Geodesic deviation (tidal gravity) and LIGO gravitational waves: passing ripples in the Riemann/Weyl curvature tensor stretch and squeeze laser interferometer arms transversely.",
        "detail_ja": "近接する自由落下粒子を引き離す潮汐力（測地線偏差）の正体であり、LIGO重力波望遠鏡がレーザー干渉で直接検出する時空の曲率さざ波。"
      },
      {
        "domain": "chem_mat",
        "detail": "Continuum theory of crystal defects and non-Euclidean elastic sheets where incompatible thermal/growth strains induce a nonzero Riemann tensor forcing 3D buckling into leaves and flowers.",
        "detail_ja": "植物の葉や花びらの不均一成長シートにおいて、目標計量のリーマン曲率テンソルが非ゼロとなることで平面に収まらず自発的に3次元フリル形状へ座屈する非ユークリッド弾性力学。"
      },
      {
        "domain": "eng_signal",
        "detail": "Inertial navigation and strapdown gyroscope drift compensation accounting for curved-Earth and attitude-manifold holonomy.",
        "detail_ja": "航空機・潜水艦の慣性航法システムにおける回転空間と地球曲率のホロノミー補正。"
      }
    ]
  },
  "spc_chern_class": {
    "essence": "Integral Chern classes quantize global phase-winding of complex quantum wavefunctions—explaining why the Quantum Hall conductivity hits universal constants accurate to one part in a billion.",
    "essence_ja": "複素ベクトル束の整数特性類であるチャーン類は、波動関数の大域的位相巻きつきを厳密な整数へ量子化し、量子ホール伝導度の10億分の1桁の普遍精度を生み出す。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Thouless-Kohmoto-Nightingale-den Nijs (TKNN) integer Quantum Hall effect: Hall conductance equals (e^2 / h) times the first Chern number of occupied electron bands—forming the metrological resistance standard.",
        "detail_ja": "量子ホール効果のホール伝導度が占有電子バンドの第1チャーン数 C_1 の厳密な整数倍 C_1・(e^2/h) となるTKNN理論（国際的な電気抵抗標準の基礎）。"
      },
      {
        "domain": "phys_em",
        "detail": "Topological photonics crafting Chern photonic crystals whose chiral edge laser modes route light around sharp corners and fabrication defects with zero backscattering.",
        "detail_ja": "非ゼロのチャーン数を持つフォトニック結晶により、鋭角の曲がり角や製造欠陥があっても後方散乱ゼロで一方向へ光を導波するトポロジカル光回路・レーザー。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Second Chern class integral int tr(F wedge F) / (8 pi^2) classifying 4D Yang-Mills instanton tunneling numbers in quantum chromodynamics.",
        "detail_ja": "量子色力学（QCD）の4次元ユークリッド時空において、真空状態間のトンネル効果を担うヤン＝ミルズ・インスタントン解を分類する第2チャーン数。"
      }
    ]
  },
  "spc_sectional_curvature": {
    "essence": "Two-plane sectional curvature signs control whether nearby trajectories focus (positive) or diverge exponentially (negative)—driving chaotic mixing, manifold learning embeddings, and mechanical stability.",
    "essence_ja": "各2次元断面の断面曲率の正負は、近接する測地線軌道が収束するか（正）指数的に発散するか（負）を直接決定し、カオス混合や多様体埋め込み選択の指針を与える。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Arnold's geometric hydrodynamics and Maupertuis mechanics: negative sectional curvature on the volume-preserving diffeomorphism group SDiff drives exponential divergence of nearby fluid trajectories and weather forecasts.",
        "detail_ja": "アーノルドの幾何学的流体力学：非圧縮流体運動を記述する体積保存微分同相群の断面曲率が多くの方向で負となるため、初期の大気状態の微小誤差が指数関数的に拡大し長期予測限界を生む機構。"
      },
      {
        "domain": "cs_ai",
        "detail": "Mixed-curvature product representation learning (S^a x E^b x H^c) matching positive sectional curvature to cyclic data, zero to grids, and negative sectional curvature to hierarchical trees.",
        "detail_ja": "データの局所断面曲率に合わせて球面（正曲率・周期構造）×ユークリッド（零曲率）×双曲空間（負曲率・木構造）の直積多様体へ低歪み埋め込みを行う幾何学的表現学習。"
      },
      {
        "domain": "math_bridge",
        "detail": "Pinching and Soul classifications: complete simply connected manifolds whose sectional curvatures are pinched strictly above 1/4 of their maximum are homeomorphic (and diffeomorphic) to spheres.",
        "detail_ja": "すべての断面曲率が最大値の 1/4 より真に大きく挟まれている単連結完備多様体は位相的に球面と同相になる（球面定理）という曲率とトポロジーの密接な結合。"
      }
    ]
  },
  "spc_ricci_curvature": {
    "essence": "Contracting Riemann curvature into the symmetric Ricci tensor directly links matter-energy to spacetime gravity in Einstein's equations, drives Perelman's Ricci-flow surgery, and detects network bottlenecks.",
    "essence_ja": "断面曲率の方向平均であるリッチ曲率は、アインシュタイン重力場方程式の左辺そのものをなし、リッチフローによる空間の平滑化や複雑ネットワークのボトルネック検出まで活躍する。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Einstein's gravitational field relation R_(mu nu) - (1/2) R g_(mu nu) = (8 pi G / c^4) T_(mu nu) equating spacetime Ricci curvature directly to local matter-energy-momentum density.",
        "detail_ja": "時空のリッチ曲率テンソルと物質・エネルギー運動量テンソルを直接結びつけ、ブラックホールから宇宙膨張までを記述するアインシュタイン重力場理論の中核。"
      },
      {
        "domain": "cs_ai",
        "detail": "Ollivier-Ricci and Forman-Ricci discrete graph curvature identifying negatively curved bottleneck bridges in social/biological networks and rewiring Graph Neural Networks against oversquashing.",
        "detail_ja": "グラフ上の離散オリヴィエ＝リッチ曲率で負曲率のボトルネック辺を特定し、コミュニティ抽出やグラフニューラルネットワークの情報詰まり（Oversquashing）解消リワイヤリングを実行。"
      },
      {
        "domain": "bio_med",
        "detail": "Discrete Ricci curvature network fragility differentiating resilient healthy metabolic/gene-regulatory networks from cancer cell signaling pathways.",
        "detail_ja": "遺伝子制御・タンパク質相互作用ネットワークの離散リッチ曲率を計測し、がん細胞特有の頑健性や創薬標的となる脆弱ボトルネック経路を同定するシステム生物学。"
      }
    ]
  }
};
