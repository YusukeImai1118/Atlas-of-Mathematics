window.MATH_ATLAS_APPS_THM_01 = {
  "gauss_sum": {
    "essence": "Pairing reversed arithmetic progressions collapses O(n) sequential additions into closed-form quadratic polynomials, directly linking discrete triangular/square lattice counts to continuous area integration.",
    "essence_ja": "等差数列を逆順に重ねて対称ペアを作ることで O(n) 回の逐次加算を閉じた二次式へと簡約し、離散的な格子点の数え上げと連続的な面積積分を結びつける。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Galileo's odd-number law of free fall (distances traveled in equal time intervals follow 1 : 3 : 5 : 7, summing to s = ½gt²); discrete work sums of Hooke-law springs; center-of-mass coordinates of stepped masonry.",
        "detail_ja": "ガリレオの落体法則（等時間間隔の落下距離が 1 : 3 : 5 : 7 の奇数比となり合計距離が平方数 ½gt² になる現象）、フックの法則に従う段階的バネ仕事和、階段状構造物の重心計算。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Hydrogen atom principal shell degeneracy (n-th energy shell holds 2 × (1 + 3 + 5 + ... + (2n−1)) = 2n² electrons across s, p, d, f orbitals); 1D harmonic oscillator zero-point and ladder level sums.",
        "detail_ja": "水素原子の主殻縮退度（s, p, d, f 軌道の状態数 1+3+5+…+(2n−1)=n² にスピン2倍を掛けた 2n² 個の電子収容則）、量子調和振動子のエネルギー準位和。"
      },
      {
        "domain": "cs_algo",
        "detail": "Exact worst-case comparison counts n(n−1)/2 in Bubble Sort, Insertion Sort, and Selection Sort; all-pairs handshake/collision complexity in brute-force N-body simulations; triangular matrix memory indexing.",
        "detail_ja": "バブルソート・挿入ソート・選択ソートの最悪比較回数 n(n−1)/2 の厳密評価、N体問題総当たり衝突判定の計算量解析、対称・三角行列の1次元メモリ圧縮インデックス。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Full-mesh network key-provisioning scale (n(n−1)/2 symmetric pairwise keys required in classical networks, motivating Diffie–Hellman and RSA public-key cryptography to reduce key explosion to O(n)).",
        "detail_ja": "フルメッシュ通信網の共通鍵爆発問題（n拠点間で n(n−1)/2 個の秘密鍵が必要となる制約が、鍵数を O(n) に削減する公開鍵暗号誕生の直接的動機となった）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Rule-of-78s and linear amortization schedules for installment loans; Metcalfe's network-value law scaling with n(n−1)/2 pairwise user connections; arithmetic gradient present-value annuities.",
        "detail_ja": "分割払いローンの定額償却・78分法利息配分、ユーザー間ペア接続数 n(n−1)/2 に比例するメトカーフのネットワーク価値法則、等差増減年金の現在価値評価。"
      }
    ]
  },
  "konigsberg_bridges": {
    "essence": "Abstracting spatial geometry into vertex-edge incidence reveals that local degree parity completely governs global single-stroke traversability, founding both graph theory and topology.",
    "essence_ja": "距離や形状を捨象して頂点と辺の接続関係のみに抽象化することで、局所的な次数の偶奇（パリティ）が大域的な一筆書き可能性を決定することを示し、グラフ理論と位相幾何学の基礎を築いた。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Shotgun DNA genome assembly via De Bruijn graphs (Pevzner's Eulerian path formulation reconstructs billion-base chromosomes in linear time by finding an Eulerian trail over k-mer overlaps instead of an NP-hard Hamiltonian path).",
        "detail_ja": "ド・ブラン（De Bruijn）グラフを用いた次世代DNAゲノムアセンブリ（NP困難なハミルトン路ではなく k-mer 重複グラフ上のオイラー路探索に帰着させ、数十億塩基対の配列を線形時間で復元）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Chinese Postman Problem (optimal snowplow, garbage-truck, and street-sweeper routing via minimum-weight odd-vertex matching); CMOS VLSI transistor Euler-path layout minimizing diffusion breaks on silicon chips.",
        "detail_ja": "中国人郵便配達問題（奇頂点間の最小重みマッチングによる除雪車・ごみ収集車・検針ルートの最短巡回計画）、CMOS半導体VLSI設計における拡散層分割を最小化するオイラー路ゲート配置。"
      },
      {
        "domain": "eng_signal",
        "detail": "Continuous toolpath planning for CNC laser cutters, 3D FDM extruder nozzles, and PCB drill/plotter heads to eliminate non-cutting air travel and thermal nozzle oozing.",
        "detail_ja": "3Dプリンタのノズル一筆書き積層経路、CNCレーザー加工機や基板プロッタの空走（ジャンプ移動）を最小化する連続ツールパス生成。"
      },
      {
        "domain": "math_bridge",
        "detail": "Direct ancestor of 1-dimensional simplicial homology over Z/2Z (1-cycles as even-degree subgraphs), network Kirchhoff current conservation laws, and Fleury/Hierholzer linear-time graph algorithms.",
        "detail_ja": "Z/2Z 係数1次元単体ホモロジー（偶次数部分グラフ＝1-サイクル）の原型であり、キルヒホッフ電流保存則や Hierholzer 線形時間オイラー路アルゴリズムの基礎。"
      }
    ]
  },
  "triangle_180": {
    "essence": "Measuring the angular excess or defect of geodesic triangles from 180° turns an elementary polygon sum into an intrinsic local probe of surface and spacetime Gaussian curvature.",
    "essence_ja": "測地線三角形の内角の和と180°とのズレ（球面過剰・双曲不足）が囲まれた領域の曲率積分に一致するため、外側の高次元空間に出ることなく内部測量だけで空間の曲がりを検出できる。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Geodetic triangulation networks across continents (Legendre's theorem on spherical excess ε = Area/R² used since Gauss's Hanover survey to calibrate continental surveying, GPS reference ellipsoids, and ocean navigation).",
        "detail_ja": "大陸規模の測地三角測量網（ガウスのハノーファー測量以来使われる球面過剰 ε = 面積/R² のルジャンドル補正、GPS基準楕円体上の測地線計算、大圏航法）。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Cosmic Microwave Background (CMB) acoustic-peak cosmology (Planck/WMAP use a 13.8-billion-light-year cosmic triangle to verify that the observable universe's spatial curvature Ω_k ≈ 0 sums to 180°); light-ray triangle excess around stars and black holes.",
        "detail_ja": "宇宙マイクロ波背景放射（CMB）音響ピークによる宇宙曲率測定（138億光年スケールの巨大三角形の内角和が180°であることから平坦宇宙 Ω_k ≈ 0 を実証）、太陽やブラックホール近傍の光線三角形の重力レンズ角度過剰。"
      },
      {
        "domain": "phys_em",
        "detail": "Pancharatnam–Berry geometric phase in polarization optics, where cycling light polarization along a geodesic triangle on the Poincaré sphere induces a phase shift equal to half the spherical angle excess.",
        "detail_ja": "偏光光学におけるパンチャラトナム＝ベリー幾何学的位相（ポアンカレ球上の測地線三角形に沿って偏光状態を変化させると球面過剰の半分の位相差が生じる現象）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Discrete angle-defect curvature estimation at 3D triangle-mesh vertices in computer graphics, CAD fairing, and LiDAR point-cloud surface reconstruction.",
        "detail_ja": "3DCG・CAD曲面処理・LiDAR点群再構成において、ポリゴンメッシュ頂点まわりの三角形内角和の360°からの角度欠損（Angle Defect）として離散ガウス曲率を高速算出する技術。"
      },
      {
        "domain": "art_music",
        "detail": "M. C. Escher's Circle Limit woodcuts on the Poincaré hyperbolic disk (where every triangle's angles sum to strictly less than 180°) and geodesic dome architectural tessellations.",
        "detail_ja": "ポアンカレ双曲円板上に内角和180°未満の三角形タイルを無限敷き詰めしたエッシャーの『円の極限』木版画、およびバックミンスター・フラーのジオデシック・ドーム建築設計。"
      }
    ]
  },
  "pythagoras": {
    "essence": "Orthogonal decomposition makes squared length additive across independent axes, defining the universal Euclidean, Lorentzian, and infinite-dimensional Hilbert metric of physical reality and data.",
    "essence_ja": "直交分解によって独立方向の二乗長さが加法的に分離される性質は、3次元ユークリッド空間からミンコフスキー時空、無限次元ヒルベルト空間、高次元データ空間に至る普遍的な距離とエネルギーの物差しを定める。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Decomposition of force, velocity, and momentum vectors into orthogonal components; kinetic energy additivity ½m(vx² + vy² + vz²); resultant amplitude of quadrature oscillations.",
        "detail_ja": "力・速度・運動量ベクトルの直交成分分解、3次元運動エネルギー ½m(vx²+vy²+vz²) の直交加法性、直交振動の合成振幅計算。"
      },
      {
        "domain": "phys_em",
        "detail": "AC circuit impedance triangle Z² = R² + (XL − XC)² and apparent power triangle S² = P² + Q² in electrical power grids; electromagnetic field energy density u ∝ |E|² + c²|B|².",
        "detail_ja": "交流電気回路のインピーダンス三角形 Z² = R² + (XL−XC)²、送電網の有効・無効・皮相電力三角形 S² = P² + Q²、電磁場エネルギー密度の直交成分和。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Minkowski spacetime invariant interval ds² = −c²dt² + dx² + dy² + dz² (hyperbolic Pythagorean theorem governing relativistic time dilation τ = t√(1 − v²/c²) and Einstein's energy-momentum relation E² = (pc)² + (mc²)²).",
        "detail_ja": "特殊相対性理論のミンコフスキー不変時空間隔 ds² = −c²dt² + dx² + dy² + dz²（双曲版ピタゴラス定理によるウラシマ効果の時間遅れ導出およびエネルギー・運動量関係式 E² = (pc)² + (mc²)²）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Born probability normalization ∑|ψi|² = 1 in complex Hilbert space; unitary quantum-gate state conservation on Bloch spheres; orthogonal projection measurement probabilities.",
        "detail_ja": "複素ヒルベルト空間におけるボルン確率振幅の二乗和保存 ∑|ψi|² = 1、量子コンピュータのユニタリゲート操作によるノルム不変性、直交射影測定。"
      },
      {
        "domain": "earth_astro",
        "detail": "GPS trilateration solving 3D receiver coordinates from 4 satellite pseudorange spheres; seismic hypocenter localization; astronomical parallax distance measurements.",
        "detail_ja": "4機の衛星からの擬似距離球面交点によるGPS 3次元測位（三辺測量）、地震波到達時刻差からの震源決定、年周視差による恒星距離測量。"
      },
      {
        "domain": "cs_ai",
        "detail": "L2 Euclidean distance and cosine similarity in vector databases, k-means/k-NN clustering, mean-squared error (MSE) regression loss, and variance additivity σ²(X+Y) = σ²(X) + σ²(Y) for independent random variables.",
        "detail_ja": "AIベクトル検索のL2ユークリッド距離とコサイン類似度、k-meansクラスタリング、最小二乗誤差（MSE）損失関数、独立確率変数の分散加法性 σ²(X+Y)=σ²(X)+σ²(Y)。"
      },
      {
        "domain": "eng_signal",
        "detail": "3D graphics ray-tracing intersection shaders, collision bounding-sphere checks in game physics engines, and Quadrature Amplitude Modulation (I² + Q²) in digital radio receivers.",
        "detail_ja": "3DCGレイトレーシングの交差判定シェーダ、ゲーム物理エンジンの球体衝突判定、デジタル無線通信の直交振幅変調（I²+Q²包絡線検波）。"
      }
    ]
  },
  "five_platonic": {
    "essence": "The curvature constraint that convex corner angles sum to less than 360° (equivalently 1/p + 1/q > 1/2 via Euler's formula) restricts finite 3D rotational symmetry groups to a rigid catalog of five regular polyhedra.",
    "essence_ja": "立体頂点に集まる正多角形の内角和が360°未満でなければならない幾何学的拘束（1/p + 1/q > 1/2）が、3次元空間の有限回転対称群と正多面体をわずか5種類に厳格に制限する。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Icosahedral viral capsids (Caspar–Klug theory explaining why adenovirus, herpesvirus, poliovirus, and bacteriophages assemble 60-subunit icosahedral protein shells to maximize enclosed genome volume with minimal genetic code); radiolarian skeletons.",
        "detail_ja": "正二十面体型ウイルスカプシド（アデノウイルス・ポリオウイルス・ヘルペスウイルスが最小の遺伝情報で最大容積の殻を自己組織化するキャスパー＝クルーグ理論）、放散虫の正多面体珪酸骨格。"
      },
      {
        "domain": "chem_mat",
        "detail": "VSEPR molecular coordination geometries (tetrahedral CH4 and sp³ diamond, octahedral SF6 and transition-metal d-orbital crystal-field splitting, icosahedral boron B12 clusters, and truncated-icosahedral C60 Buckminsterfullerene).",
        "detail_ja": "分子と結晶の配位幾何（メタンCH4やダイヤモンドの正四面体sp³結合、六フッ化硫黄SF6や遷移金属錯体の正八面体結晶場分裂、ホウ素B12クラスターの正二十面体構造、C60フラーレンの切頂二十面体）。"
      },
      {
        "domain": "earth_astro",
        "detail": "Discrete Global Grid Systems (DGGS) and icosahedral atmospheric general circulation models (NICAM, ICON global weather simulators subdivide an icosahedron to avoid polar coordinate singularities on Earth's sphere).",
        "detail_ja": "全球気候・気象シミュレーションの正二十面体格子（日本の「富岳」NICAMや欧州ICON気象モデルが北極・南極の座標特異点を解消するため正二十面体細分割メッシュを採用）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Ambisonic 3D spatial-audio microphone arrays (tetrahedral and dodecahedral loudspeaker/mic rigs for uniform spherical harmonic sampling) and isotropic Monte Carlo ray-sampling directions.",
        "detail_ja": "3D立体音響アンビソニックスの正四面体マイクアレイ・正十二面体無指向性スピーカー（球面調和関数を均一サンプリングする音響計測機器）。"
      },
      {
        "domain": "math_bridge",
        "detail": "McKay correspondence connecting the finite subgroups of SU(2) (binary tetrahedral, octahedral, icosahedral groups) directly to the E6, E7, E8 exceptional Dynkin diagrams of Lie theory and singularity resolution.",
        "detail_ja": "マッカイ対応（正多面体の二項回転群であるSU(2)有限部分群が、例外型リー環 E6, E7, E8 のディンキン図形および特異点解消と1対1に対応する関係）。"
      }
    ]
  },
  "fundamental_arith": {
    "essence": "Every positive integer decomposes uniquely into prime building blocks, endowing the multiplicative integers with an infinite-dimensional orthogonal coordinate system indexed by all primes.",
    "essence_ja": "すべての自然数が素数の積としてただ一通りに分解されることで、乗法の世界に「全素数を独立な座標軸とする無限次元格子」が与えられ、数論的構造と計算困難性の源泉となる。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Security foundation of RSA encryption, Rabin cryptosystems, and Paillier homomorphic encryption (multiplying two 2048-bit primes takes microseconds, while inverting unique prime factorization resists classical supercomputers).",
        "detail_ja": "RSA公開鍵暗号・Rabin暗号・Paillier準同型暗号の安全性基盤（大きな2素数の乗算は高速に計算できる一方、一意な素因数分解を逆算する問題は古典計算機では困難となる）。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Bost–Connes quantum statistical mechanical system and the 'primon' Bose gas, whose grand canonical partition function at inverse temperature β equals the Riemann zeta function ζ(β) = ∏(1 − p^{−β})^{−1} via unique prime factorization.",
        "detail_ja": "ボスト＝コンヌ量子統計力学系および自由ボース気体（プライモン気体）模型（素数を独立な素励起エネルギー ln p とみなすことで、算術の基本定理がそのまま分配関数＝オイラー積 ζ(β) を与える）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Gödel numbering of syntax trees and Turing programs via prime exponents 2^a 3^b 5^c ...; open-addressing hash-table prime bucket sizing; Chinese Remainder Theorem multi-prime modular arithmetic accelerators.",
        "detail_ja": "素数のべき乗 2^a 3^b 5^c… を用いた論理式・プログラムのゲーデル数化、ハッシュテーブルの素数バケット設計、多素数剰余演算（RNS）による高速大整数DSP演算。"
      },
      {
        "domain": "art_music",
        "detail": "5-limit and 7-limit Just Intonation musical harmony (Euler's Tonnetz lattice maps prime factors 2, 3, 5 to octaves, pure fifths, and pure major thirds) and polyrhythmic phase-cycle alignment.",
        "detail_ja": "純正律音楽のオイラー音網（Tonnetz：素因数 2, 3, 5 をオクターブ・完全五度・長三度の独立軸に対応させる和声格子）およびポリリズム周期設計。"
      },
      {
        "domain": "math_bridge",
        "detail": "Prototype for Dedekind's ideal factorization in algebraic number rings (created precisely because unique element factorization fails in rings like Z[√−5]), p-adic valuations Q_p, and Euler products of L-functions.",
        "detail_ja": "Z[√−5] 等での素元分解の一意性崩壊を克服するために生まれたデデキントのイデアル論、p進数体 Q_p の付値理論、およびゼータ関数・L関数のオイラー積表示の出発点。"
      }
    ]
  },
  "fibonacci_golden": {
    "essence": "Because φ = [1; 1, 1, ...] has the slowest-converging continued fraction of all irrational numbers, Golden-Ratio rotations maximally resist rational resonance and pack discrete elements without radial clumping.",
    "essence_ja": "黄金比 φ = [1; 1, 1, …] はすべての無理数の中で連分数近似が最も遅い「最も有理数になりにくい無理数」であるため、周期的共鳴の回避や重なりのない最適空間充填を実現する。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "KAM (Kolmogorov–Arnold–Moser) theorem in Hamiltonian chaos and celestial mechanics: invariant phase-space tori with Golden-Ratio winding numbers are the very last quasi-periodic orbits to survive resonant perturbation breakdown.",
        "detail_ja": "ハミルトン力学系のKAM（コルモゴロフ＝アーノルド＝モーザー）理論（摂動に対して有理共鳴を起こしにくい黄金比回転数の準周期軌道トーラスがカオス崩壊に最後まで生き残る現象）。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Magnetic confinement fusion in tokamaks and stellarators, where irrational safety-factor winding profiles near noble/golden ratios suppress MHD magnetic-island tearing modes; Douady–Couder ferrofluid droplet phyllotaxis.",
        "detail_ja": "核融合トカマク・ステラレータにおける磁力線回転変換（黄金比などの貴金属無理数比の安全係数により磁気島共鳴崩壊を抑制）、磁性流体液滴のフィロタキシス自己組織化実験。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Fibonacci anyons in topological quantum computing (non-Abelian quasiparticles whose fusion Hilbert-space dimension grows as F_n with quantum dimension φ, enabling universal fault-tolerant braiding gates); E8 spin-chain mass ratio φ observed in CoNb2O6.",
        "detail_ja": "トポロジカル量子計算のフィボナッチ・エニオン（融合空間次元がフィボナッチ数で増大し組紐操作だけで万能誤り耐性量子ゲートを構成）、強磁性体 CoNb2O6 の量子臨界点で観測された E8 準粒子質量比 φ。"
      },
      {
        "domain": "bio_med",
        "detail": "Botanical phyllotaxis (137.5° golden divergence angle packing 34 clockwise and 55 counterclockwise parastichy spirals in sunflower heads, pinecones, and succulent rosettes to maximize sunlight and seed density); golden-angle radial MRI k-space sampling.",
        "detail_ja": "植物の葉序フィロタキシス（黄金角 137.5° 発散によりヒマワリ種子や松ぼっくりが 34対55 本の螺旋を描き隙間なく充填する構造）、心臓などのリアルタイム動的MRI撮影における黄金角ラジアルk空間サンプリング。"
      },
      {
        "domain": "cs_algo",
        "detail": "Amortized O(1) decrease-key Fibonacci heaps accelerating Dijkstra's shortest-path and Prim's MST algorithms; worst-case step bound of Euclid's GCD algorithm (Lamé's theorem); derivative-free Golden-Section 1D optimization.",
        "detail_ja": "ダイクストラ最短経路法を高速化するフィボナッチヒープ（償却 O(1) 優先度更新）、ユークリッド互除法の最悪ステップ数評価（ラメの定理）、微分不要の1次元黄金分割探索アルゴリズム。"
      },
      {
        "domain": "chem_mat",
        "detail": "1D Fibonacci quasicrystal superlattices and icosahedral Al–Mn Dan Shechtman quasicrystals exhibiting sharp Bragg diffraction peaks scaled by powers of the golden ratio φ.",
        "detail_ja": "シェヒトマンが発見した正二十面体 Al-Mn 準結晶および1次元フィボナッチ光学超格子（並進周期を持たないにもかかわらず回折ピーク間隔が黄金比 φ のべき乗で並ぶ物質）。"
      }
    ]
  },
  "pigeonhole_thm": {
    "essence": "Comparing cardinalities of domain and codomain forces unavoidable collisions whenever more objects map into fewer buckets, yielding sharp existence proofs and irrational Diophantine approximation bounds without constructive search.",
    "essence_ja": "定義域と値域の要素数の大小比較だけから「入れ物より多くの物を入れれば必ず衝突が起きる」ことを保証し、具体的な探索なしに解の存在や無理数のディオファントス近似精度を厳密に導く。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Kolmogorov–Shannon impossibility proof of universal lossless data compression (no bijection/injection can shrink every n-bit file, so compressing some files must lengthen others); hash-table collision lower bounds; finite-automaton pumping lemma.",
        "detail_ja": "万能可逆データ圧縮の不可能性証明（すべてのファイルを1ビット以上縮めるアルゴリズムは鳩の巣原理により単射になれず必ず膨張する入力が存在する）、ハッシュ衝突の理論下界、正規言語の反復補題。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Guaranteed existence of collisions in cryptographic hash functions (SHA-256 maps arbitrary-length messages into 2^256 digests), unicity distance in information-theoretic cipher security, and pigeonhole attacks on short MAC tags.",
        "detail_ja": "暗号学的ハッシュ関数（SHA-256等）における衝突の必然的存在証明、情報理論的暗号の一意性距離評価、短い認証タグに対する衝突限界解析。"
      },
      {
        "domain": "earth_astro",
        "detail": "Dirichlet's Diophantine approximation theorem |α − p/q| < 1/q² powering calendar intercalation cycles (Gregorian 400-year leap cycle, 19-year Metonic lunisolar cycle) and mechanical planetary gear ratios (Antikythera mechanism, Huygens planetarium).",
        "detail_ja": "ディリクレの有理数近似定理 |α−p/q| < 1/q² に基づく太陽太陰暦の置閏法（19年7閏のメトン周期やグレゴリオ暦）およびホイヘンス天文時計・歯車減速機の最適歯数比設計。"
      },
      {
        "domain": "math_bridge",
        "detail": "Engine behind Siegel's lemma in transcendental number theory (Thue–Siegel–Roth theorem), Minkowski's geometry-of-numbers lattice-point theorem, and Ramsey theory guaranteeing monochromatic cliques inside large chaotic graphs.",
        "detail_ja": "超越数論のジーゲルの補題（トゥエ＝ジーゲル＝ロスの定理）、数の幾何学におけるミンコフスキー格子点定理、および大きなグラフの中に規則的構造を見出すラムゼー理論の基礎を与える。"
      }
    ]
  },
  "birthday_bayes": {
    "essence": "Pairwise collision probabilities grow quadratically across O(n²) pairs (crossing 50% at √N samples), while Bayes' rule rigorously inverts forward likelihoods into posterior beliefs weighted by base-rate priors.",
    "essence_ja": "n個の標本間のペア数は O(n²) で急増するため衝突確率は全体の平方根 √N 個で50%を突破し、ベイズの定理は事前確率（有病率等のベースレート）を織り込んで「結果から原因の事後確率」を厳密に逆算する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Birthday collision attacks dictating cryptographic digest lengths (an n-bit hash breaks in 2^{n/2} operations, forcing SHA-256 over 128-bit MD5 to achieve 128-bit security); Pollard's rho discrete-logarithm and integer-factorization algorithms.",
        "detail_ja": "誕生日攻撃による暗号ハッシュ長設計基準（nビットハッシュは平方根の 2^{n/2} 回計算で衝突が見つかるため128ビット安全性の達成に256ビット長のSHA-256が必須となる）、ポラードのρ法による素因数分解・離散対数解読。"
      },
      {
        "domain": "bio_med",
        "detail": "Clinical diagnostic base-rate calibration (avoiding false-positive panic in rare-disease screening by multiplying sensitivity/specificity with population prevalence); forensic DNA profile match evaluation; Bayesian adaptive clinical trials.",
        "detail_ja": "医療検査・がん検診における偽陽性パラドックスの補正（感度・特異度だけでなく有病率＝事前確率を掛けて真の陽性適中率を算出）、法医学DNA鑑定の証拠評価、ベイズ適応型治験デザイン。"
      },
      {
        "domain": "cs_ai",
        "detail": "Bayesian neural networks and Gaussian Process active learning, Naive Bayes spam/text filters, variational autoencoders (VAEs), and MCMC posterior sampling (Stan/PyMC) across modern probabilistic machine learning.",
        "detail_ja": "ガウス過程ベイズ最適化、ナイーブベイズ分類器、変分オートエンコーダ（VAE）の事後分布近似、MCMC（マルコフ連鎖モンテカルロ）統計モデリング全般。"
      },
      {
        "domain": "eng_signal",
        "detail": "Recursive Bayesian filtering—Kalman filters, Extended/Unscented Kalman filters, and Particle filters—powering autonomous-vehicle SLAM localization, Apollo spacecraft navigation, and radar target tracking.",
        "detail_ja": "再帰的ベイズ推定としてのカルマンフィルタ・粒子フィルタ（自動運転車のLiDAR自己位置推定SLAM、アポロ宇宙船の軌道航法、航空管制レーダー追尾）。"
      },
      {
        "domain": "phys_relativity",
        "detail": "LIGO–Virgo gravitational-wave parameter estimation (Bilby Bayesian inference extracting black-hole masses, spins, and luminosity distances from noisy chirp waveforms) and cosmological ΛCDM parameter constraints.",
        "detail_ja": "LIGO-Virgo重力波天文学におけるベイズ推定（雑音に埋もれたチャープ波形から連星ブラックホールの質量・スピン・距離の事後分布を抽出）および宇宙論パラメータ推定。"
      },
      {
        "domain": "cs_algo",
        "detail": "UUIDv4 collision risk engineering in distributed cloud databases, Flajolet–Martin / HyperLogLog streaming cardinality estimators, and Bayesian A/B testing in web systems.",
        "detail_ja": "分散クラウドDBの128ビットUUID衝突確率設計、大規模ストリーム処理のHyperLogLogユニーク数推定、WebサービスのベイズA/Bテスト。"
      }
    ]
  },
  "picks_theorem": {
    "essence": "Decomposing lattice polygons into unimodular elementary triangles of area 1/2 converts continuous 2D area integration into an exact discrete census of interior and boundary grid points (A = I + B/2 − 1).",
    "essence_ja": "格子多角形を面積 1/2 の基本単模三角形に分割することで、連続的な面積計算を「内部格子点数＋境界格子点数/2 − 1」という純粋な離散点カウントへと厳密に変換する。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Digital GIS raster-grid land parcel area estimation, satellite remote-sensing pixel polygon integration, and forestry dot-planimeter surveying maps.",
        "detail_ja": "地理情報システム（GIS）におけるラスタ格子からの土地面積計測、衛星リモートセンシング画像のポリゴン画素面積算出、森林測量用ドット・プラニメータ。"
      },
      {
        "domain": "eng_signal",
        "detail": "Rasterized polygon coverage and sub-pixel anti-aliasing area computation on discrete integer pixel grids in 2D vector graphics engines and CAD lithography masks.",
        "detail_ja": "2Dベクタグラフィックスの整数ピクセル格子ラスタライズ面積計算、半導体リソグラフィマスクにおける格子多角形面積検証。"
      },
      {
        "domain": "chem_mat",
        "detail": "Counting atomic sites, step-edge boundary defects, and surface coverage densities on 2D crystalline terraces and graphene/crystal cleavage facets.",
        "detail_ja": "結晶表面テラスや2次元薄膜ファセットにおける内部原子サイト数とステップ端（境界）原子サイト数の計数による表面被覆面積評価。"
      },
      {
        "domain": "math_bridge",
        "detail": "2D prototype of Ehrhart polynomials counting lattice points in dilated high-dimensional polytopes (central to integer linear programming), toric varieties in algebraic geometry, and Minkowski's geometry of numbers.",
        "detail_ja": "高次元格子多面体の整数点を数えるエルハート（Ehrhart）多項式（整数計画法や組合せ最適化の基盤）、代数幾何のトーリック多様体、ミンコフスキーの数の幾何学への直接の入り口。"
      }
    ]
  },
  "ftc": {
    "essence": "Inverting local rates of change against global accumulation collapses infinite Riemann sums into boundary evaluations of an antiderivative, making differential equations the universal predictive engine of science.",
    "essence_ja": "「瞬間の変化率（微分）」と「全体の積み重ね（積分）」が互いに逆演算であることを示すことで、無限個の微小量の極限和を原始関数の両端の差へと帰着させ、微分方程式による定量予測を可能にした。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Newtonian kinematics and dynamics (recovering trajectory x(t) from velocity v(t) and acceleration a(t) = F/m); work-energy theorem ∫F·dx = Δ(½mv²) and impulse-momentum theorem ∫F dt = Δp.",
        "detail_ja": "ニュートン運動方程式の積分による軌道予測（加速度 a=F/m から速度・位置を復元）、仕事と運動エネルギーの定理 ∫F dx = Δ(½mv²) および力積と運動量の関係 ∫F dt = Δp。"
      },
      {
        "domain": "phys_em",
        "detail": "Electrostatic potential difference V(b) − V(a) = −∫E·dl; capacitor charge accumulation Q(t) = ∫I(t)dt and inductor flux linkage Φ(t) = ∫V(t)dt in analog electronics.",
        "detail_ja": "電場線積分から電位差を求める V(b)−V(a) = −∫E·dl、電気回路におけるコンデンサ蓄積電荷 Q(t)=∫I dt とインダクタ磁束鎖交数 Φ(t)=∫V dt の双対関係。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Exact state-function differentials in thermodynamics (internal energy ΔU, enthalpy ΔH, and entropy ΔS = ∫dQ_rev/T depend solely on initial and final equilibrium states rather than path details).",
        "detail_ja": "熱力学の状態量（内部エネルギーU、エンタルピーH、エントロピー ΔS = ∫dQ_rev/T）が完全微分の積分として途中の経路によらず始状態と終状態のみで決まる法則。"
      },
      {
        "domain": "eng_signal",
        "detail": "PID (Proportional–Integral–Derivative) industrial feedback controllers balancing instantaneous error (P), accumulated past offset (I), and predicted rate of change (D) in robotics, drones, and chemical plants; inertial navigation IMU dead-reckoning.",
        "detail_ja": "ロボット・ドローン・産業制御の基幹をなすPID制御（現在誤差P・過去蓄積積分I・未来変化率微分Dの統合）、慣性航法装置（IMU加速度計の二階積分による位置推定）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Recovering total cost and consumer/producer surplus from marginal cost and marginal utility curves; continuous-time compound discounting and capital stock accumulation K(T) = K(0) + ∫I(t)dt.",
        "detail_ja": "限界費用・限界効用関数の積分から総費用や消費者・生産者余剰を算出するミクロ経済学、連続複利割引現在価値と資本蓄積方程式。"
      },
      {
        "domain": "bio_med",
        "detail": "Pharmacokinetic drug exposure (Area Under the plasma-concentration Curve, AUC = ∫C(t)dt, governing antibiotic and chemotherapy dosing) and cardiac output measurement via indicator-dilution Stewart–Hamilton integrals.",
        "detail_ja": "薬物動態学における血中濃度時間曲線下面積（AUC = ∫C(t)dt：抗がん剤や抗菌薬の投与量設計指標）、色素希釈法による心拍出量積分計測。"
      },
      {
        "domain": "cs_algo",
        "detail": "Summed-area tables (Viola–Jones integral images in computer vision computing any rectangular pixel sum in O(1) via 4 corner lookups—the discrete 2D Fundamental Theorem of Calculus) and prefix-sum GPU parallel scans.",
        "detail_ja": "コンピュータビジョンの積分画像（Summed-Area Table：離散版微分積分学の基本定理により任意の矩形領域の画素和を四隅4点の加減算 O(1) で算出）およびGPU並列プレフィックス和。"
      }
    ]
  },
  "euler_identity": {
    "essence": "Extending exponential growth to imaginary arguments unifies rotation, oscillation, and decay into a single algebraic operation e^{iθ} = cos θ + i sin θ, turning differential equations of waves into simple polynomial algebra.",
    "essence_ja": "指数関数を虚数領域へ拡張することで「成長・減衰」と「回転・振動」を e^{iθ} = cos θ + i sin θ の一式に統合し、波の微分・積分や位相合成を指数法則の代数計算へと変換する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Unitary time evolution ψ(t) = e^{−iHt/ℏ}ψ(0) of the Schrödinger equation, Feynman path-integral probability amplitudes ∑e^{iS/ℏ} where classical mechanics emerges from stationary phase interference, and superconducting Josephson phase junctions.",
        "detail_ja": "シュレーディンガー方程式のユニタリ時間発展演算子 e^{−iHt/ℏ}、古典力学を位相干渉の停留点として導くファインマン経路積分 ∑e^{iS/ℏ}、超伝導ジョセフソン接合のマクロ量子位相差。"
      },
      {
        "domain": "phys_em",
        "detail": "Steinmetz AC circuit phasor analysis (replacing LC/RC sinusoidal differential equations with complex algebraic impedances Z_L = iωL and Z_C = 1/(iωC)); monochromatic electromagnetic plane waves E₀e^{i(k·r − ωt)} and Fresnel diffraction.",
        "detail_ja": "交流回路のフェーザ法（インダクタ iωL・キャパシタ 1/iωC の複素インピーダンスにより微分方程式を四則演算に変換）、電磁平面波 E₀e^{i(k·r−ωt)} の伝播・干渉・回折光学。"
      },
      {
        "domain": "phys_classical",
        "detail": "Damped and driven harmonic oscillators e^{(−γ + iω)t} unifying exponential friction decay γ and sinusoidal oscillation ω in suspension systems, earthquake-tuned mass dampers, and acoustic resonators.",
        "detail_ja": "減衰強制振動解 e^{(−γ+iω)t}（摩擦減衰率 γ と固有振動数 ω を1つの複素指数に統合し、自動車サスペンション・超高層ビル制振ダンパー・音響共鳴器を解析）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Fast Fourier Transform (FFT) roots-of-unity twiddle factors W_N^k = e^{−2πik/N}; Laplace/Z-transform pole-zero stability maps in flight control systems; analytic IQ quadrature signals.",
        "detail_ja": "高速フーリエ変換（FFT）の1のN乗根回転因子 e^{−2πik/N}、航空機や制御系の安定性を複素平面上の極配置で判定するラプラス変換・Z変換。"
      },
      {
        "domain": "cs_crypto",
        "detail": "5G NR, Wi-Fi 6/7, and Starlink OFDM (Orthogonal Frequency-Division Multiplexing) wireless modulation packing thousands of non-interfering complex e^{2πik t/T} subcarriers into radio spectrum.",
        "detail_ja": "5G通信・Wi-Fi・地上デジタル放送を支える直交周波数分割多重（OFDM：複素指数キャリア e^{2πikt/T} の直交性により数千本の搬送波を干渉ゼロで高密度多重化）。"
      },
      {
        "domain": "bio_med",
        "detail": "MRI transverse nuclear-spin precession M_xy(t) = M₀e^{−t/T₂}e^{−iω₀t}, where gradient magnetic fields encode patient anatomy directly into spatial complex phase factors for k-space image reconstruction.",
        "detail_ja": "MRI（磁気共鳴画像診断）における水素原子核スピンの横磁化歳差運動 M₀e^{−t/T₂}e^{−iω₀t} と傾斜磁場による複素位相空間エンコーディング。"
      },
      {
        "domain": "math_bridge",
        "detail": "Exponential map exp : g → G bridging Lie algebras to Lie groups (here iR → U(1)), Chebyshev/trigonometric identities via De Moivre's theorem, and Dirichlet/Fourier harmonic analysis on abelian groups.",
        "detail_ja": "リー環からリー群への指数写像 exp : iR → U(1) の原型、ド・モアブルの定理による三角恒等式の代数的導出、および可換群上の調和解析の基礎。"
      }
    ]
  },
  "basel_problem": {
    "essence": "Equating the infinite Weierstrass root product of sin(x)/x with its Taylor series (or applying Parseval's energy identity to Fourier waves) links discrete reciprocal power sums ∑n^{−2k} directly to powers of π.",
    "essence_ja": "sin(x)/x の無限乗積展開（零点分解）とテイラー級数の係数比較、あるいはフーリエ級数のパーセバル等式を通じて、離散的な自然数の逆べき乗和 ∑n^{−2k} と円周率 π を結びつける。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Planck's blackbody radiation integration yielding the Stefan–Boltzmann law j* = σT⁴: integrating photon Bose–Einstein modes ∫x³/(e^x − 1)dx = 6ζ(4) = π⁴/15 places Euler's even-zeta powers of π directly into stellar luminosity and thermal infrared physics.",
        "detail_ja": "プランク黒体放射分布からシュテファン＝ボルツマンの法則 σT⁴ を導く定積分（ボース分布積分 ∫x³/(e^x−1)dx = 6ζ(4) = π⁴/15 にオイラーの偶数ゼータ値 π⁴/90 が直接出現し恒星光度や赤外線放射を決定）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "1D Casimir vacuum zero-point attraction force between conducting plates (regularized mode sums and thermal Matsubara frequency sums ∑1/(n² + a²)), Sommerfeld electronic specific-heat expansion in metals (proportional to ζ(2) = π²/6 → π²/3 k_B²T), and Bose–Einstein condensation critical temperature.",
        "detail_ja": "金属中の自由電子比熱を与えるゾンマーフェルト展開（フェルミ面近傍の積分に ζ(2)=π²/6 が現れ電子比熱係数を決定）、カシミール効果および有限温度場の理論の松原周波数総和、ボース＝アインシュタイン凝縮臨界温度。"
      },
      {
        "domain": "cs_algo",
        "detail": "Probabilistic analysis of Euclid's GCD algorithm and lattice visibility: the probability that two random integers are coprime is exactly 1/ζ(2) = 6/π² ≈ 60.79%, governing random fraction reduction and visible lattice points from the origin.",
        "detail_ja": "無作為に選んだ2つの自然数が互いに素である確率 1/ζ(2) = 6/π² ≈ 60.79%（ユークリッド互除法の平均計算量解析、既約分数生成効率、原点から見通せる格子点密度を支配）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Exact Parseval total power evaluation of sawtooth and triangular waveforms in audio synthesis and switched-mode power electronics (harmonic amplitudes 1/n carry power ∑1/n² = π²/6).",
        "detail_ja": "シンセサイザーやスイッチング電源におけるノコギリ波・三角波の高調波エネルギー総和評価（振幅 1/n の倍音列の全電力がパーセバルの等式により ∑1/n² = π²/6 と厳密一致）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Starting point for Riemann's analytic zeta function ζ(s), Bernoulli numbers giving all even values ζ(2k), Weierstrass infinite-product factorization of entire functions, and multiple zeta values (MZVs) in Feynman-diagram periods.",
        "detail_ja": "リーマン・ゼータ関数 ζ(s) 研究の原点、ベルヌーイ数による全偶数点 ζ(2k) の決定、整関数のワイエルシュトラス無限乗積展開、および素粒子ファインマン図形計算に現れる多重ゼータ値（MZV）理論の礎。"
      }
    ]
  },
  "euler_polyhedron": {
    "essence": "Alternating sums of 0D vertices, 1D edges, and 2D faces cancel under local subdivision, producing a rigid topological invariant χ = V − E + F = 2 − 2g that counts global holes regardless of stretching or bending.",
    "essence_ja": "頂点V・辺E・面Fの交代和 V−E+F はメッシュをどれだけ細かく分割・変形しても打ち消し合って不変に保たれ、曲面の大域的な穴の数 g のみで決まるオイラー標数 χ = 2−2g を与える。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Fullerene carbon-cage theorem: in any trivalent carbon cage made of pentagons F₅ and hexagons F₆, Euler's V − E + F = 2 cancels F₆ completely and forces F₅ = 12, explaining why C₆₀, C₇₀, and every closed carbon nanotube cap contain 12 pentagons; also underlies Gibbs's phase rule and silica/zeolite network rigidity.",
        "detail_ja": "フラーレンの五員環12個定理（五角形と六角形からなる閉じた炭素ケージでは六角形の枚数が何枚でも V−E+F=2 から六角形項が完全に消去され、C60もカーボンナノチューブ先端も必ず五角形がちょうど12枚になる法則）。"
      },
      {
        "domain": "eng_signal",
        "detail": "3D CAD boundary-representation (B-Rep) 'Euler operators' validating watertight manifold solids for 3D printing and CNC machining; half-edge mesh data structures and valence-6 triangle/hex remeshing in subdivision surfaces.",
        "detail_ja": "3DCAD・3Dプリント用ソリッドモデリングの整合性を保証する「オイラー演算子」（水密多様体メッシュの穴・自己交差検知）、ピクサー等の細分割曲面（Subdivision Surface）における特異頂点数制御。"
      },
      {
        "domain": "phys_quantum",
        "detail": "'t Hooft's 1/N_c planar-diagram expansion in Quantum Chromodynamics (QCD) and matrix models: Feynman ribbon graphs on surfaces of Euler characteristic χ = 2 − 2g − b carry weight N^χ, linking gauge theories directly to string-worldsheet genus expansions.",
        "detail_ja": "量子色力学（QCD）におけるトフーフトの大N平面図形展開（ファインマン・リボングラフが描かれる曲面のオイラー標数 χ = V−E+F に応じて寄与が N^χ で重み付けされ、ゲージ理論と弦理論の種数展開を直結）。"
      },
      {
        "domain": "bio_med",
        "detail": "Topological Data Analysis (TDA) and Euler Characteristic Curves quantifying trabecular bone porosity in osteoporosis micro-CT scans, brain vascular networks, and viral capsid defect rules.",
        "detail_ja": "トポロジカル・データ解析（TDA）におけるオイラー標数曲線を用いた骨粗鬆症マイクロCT画像の海綿骨空隙率定量化、脳血管網の形態診断、ウイルスカプシドの12個の五量体規則。"
      },
      {
        "domain": "earth_astro",
        "detail": "Delaunay triangulation and Voronoi tessellation memory-allocation bounds in GIS terrain Digital Elevation Models (E ≈ 3V − 6, F ≈ 2V − 4 guarantees strictly O(V) storage for planar maps).",
        "detail_ja": "GIS数値標高モデル（DEM）のドロネー三角形分割・ボロノイ図における計算資源保証（V−E+F=2 から平面三角形網は必ず E ≤ 3V−6, F ≤ 2V−4 の線形サイズ O(V) に収まる）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Birthplace of algebraic topology: generalized to Poincaré's alternating Betti-number sum χ = ∑(−1)^k b_k, Lefschetz fixed-point theory, Gauss–Bonnet curvature integration, and Riemann–Roch/Hirzebruch index formulas.",
        "detail_ja": "代数的トポロジーの出発点であり、ベッチ数の交代和 χ = ∑(−1)^k b_k、レフシェッツ不動点定理、ガウス＝ボンネの定理、リーマン＝ロッホの定理へと発展した不変量の元祖。"
      }
    ]
  },
  "fundamental_algebra": {
    "essence": "Algebraic closure of the complex numbers C guarantees that every degree-n polynomial splits completely into n linear factors, ensuring that every linear operator and differential system possesses a full spectrum of eigenvalues and modes.",
    "essence_ja": "複素数体 C が代数的に閉じている（n次多項式が重複を含め必ずn個の複素根へと一次因数分解される）ことにより、あらゆる線形変換や線形微分方程式が欠落のない固有値・固有モードを持つことが保証される。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Transfer-function pole-zero factorization H(s) = K∏(s − z_i)/∏(s − p_j) in aerospace autopilot control, digital IIR/FIR audio filter cascades (decomposing high-order filters into stable biquad stages), and Routh–Hurwitz / Nyquist stability design.",
        "detail_ja": "航空機オートパイロットや制御系の伝達関数 H(s) の極・零点因数分解（すべての極が複素左半平面にあれば安定）、高次デジタルIIRフィルタを安定な2次バイクアッド段の直列接続へ分解する音響DSP設計。"
      },
      {
        "domain": "phys_classical",
        "detail": "Characteristic equations det(K − ω²M) = 0 and det(A − λI) = 0 guaranteeing complete normal-mode and damped-resonance solutions for multi-story seismic structures, suspension bridges, and coupled mechanical oscillators.",
        "detail_ja": "多層建築物の耐震構造・吊り橋・連成振動系における特性多項式 det(A−λI)=0 が必ず複素領域に全固有振動・減衰モード解を持つことの数学的保証。"
      },
      {
        "domain": "phys_em",
        "detail": "Dispersion relations D(ω, k) = 0 in waveguides, photonic crystals, and plasma waves, where complex roots k(ω) seamlessly unify propagating waves (real k) and evanescent tunneling/attenuation modes (imaginary k).",
        "detail_ja": "光導波路・フォトニック結晶・プラズマ中の分散関係式 D(ω, k)=0 において、実数根（伝播波）と複素根（エバネッセント減衰波）を統一的に抽出するモード解析。"
      },
      {
        "domain": "cs_algo",
        "detail": "Jordan canonical form and Schur triangularization in numerical linear algebra libraries (LAPACK QR eigenvalue algorithms rely on complex eigenvalue existence even for real asymmetric matrices); homotopy continuation solvers for robotic kinematics.",
        "detail_ja": "数値線形代数（LAPACKのQR法など実非対称行列であっても複素固有値・シューア分解が必ず存在する性質に基づくアルゴリズム）、ロボット逆運動学の多項式系を解くホモトピー連続法。"
      },
      {
        "domain": "math_bridge",
        "detail": "Foundation of Hilbert's Nullstellensatz bridging commutative algebra ideals to complex algebraic geometry varieties, partial-fraction decomposition of all rational functions for symbolic integration, and topological winding-number proofs.",
        "detail_ja": "有理関数の部分分数分解（すべての有理関数が初等関数で不定積分可能になる根拠）、および多変数へと一般化され可換環論と代数幾何を結ぶヒルベルトの零点定理（Nullstellensatz）の1変数基盤。"
      }
    ]
  },
  "gauss_17gon": {
    "essence": "Decomposing cyclotomic roots of unity e^{2πi/n} via cyclic Galois subgroups of power-of-2 order reduces geometric compass-and-straightedge constructibility to nested quadratic radicals controlled by Fermat primes 2^{2^k} + 1.",
    "essence_ja": "円周等分方程式 z^n − 1 = 0 のガロア群が2のべき乗位数の部分群列を持つとき（フェルマー素数 2^{2^k}+1）、1のn乗根が平方根の入れ子だけで表せ、幾何学の作図問題を純粋な体拡大の代数問題へと還元する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Rader's and Bluestein's prime-length Fast Fourier Transform (FFT) algorithms: using primitive-root cyclic permutations of (Z/pZ)^×—the same Gauss period permutation structure Gauss introduced for p = 17—to compute prime-length DFTs in O(N log N) time.",
        "detail_ja": "素数点数に対する高速フーリエ変換（RaderのFFTアルゴリズム：ガウスが正17角形で発見した原始根による既約剰余群 (Z/pZ)^× の巡回置換トリックそのものを使って素数長DFTを巡回畳み込みへ変換し O(N log N) 化）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Choice of public RSA exponent e = 65537 = F₄ = 2^{2⁴} + 1 (the fifth Fermat prime governing the constructible 65537-gon, widely adopted in TLS/HTTPS certificates because its binary weight of two 1-bits enables fast modular encryption in 16 squarings and 1 multiplication); Ring-LWE post-quantum lattice cryptography over power-of-2 cyclotomic fields.",
        "detail_ja": "HTTPS/TLS通信証明書で標準採用されているRSA公開指数 e = 65537（第5フェルマー素数 F₄ = 2¹⁶+1 であり、二進表記で1が2個のみとなるため16回の二乗と1回の乗算で高速な暗号化が可能）、および円分体上の耐量子格子暗号（CRYSTALS-Kyber/ML-KEM）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Schönhage–Strassen and Fermat Number Transform (FNT) exact big-integer multiplication modulo Fermat numbers 2^{2^k} + 1 without floating-point rounding error; mathematical theory of origami constructibility (Huzita–Hatori axioms solving cubics to construct regular 7- and 9-gons impossible by compass).",
        "detail_ja": "フェルマー数体上の数論変換（FNT：丸め誤差ゼロの巨大整数高速乗算アルゴリズム）、および定規とコンパスでは不可能な正7角形・正9角形を3次方程式解法で折る折り紙幾何学（藤田＝羽鳥の公理）との対比基準。"
      },
      {
        "domain": "math_bridge",
        "detail": "Birthplace of cyclotomic fields Q(ζ_n), Gaussian periods, and Kummer's ideal numbers—directly sparking Galois theory, Kronecker–Weber abelian class field theory, and algebraic number theory.",
        "detail_ja": "ガウス周期と円分体 Q(ζ_n) の理論を切り開き、ガロア理論の誕生、クンマーの理想数、クロネッカー＝ウェーバーの定理（類体論）へと直結した現代代数学の原点。"
      }
    ]
  },
  "quadratic_reciprocity": {
    "essence": "Gauss's quadratic reciprocity law establishes a global symmetry relating modular square solvability between distinct odd primes p and q, while Fermat's two-square theorem characterizes primes p ≡ 1 (mod 4) via prime splitting in the Gaussian integer ring Z[i].",
    "essence_ja": "互いに異なる奇素数 p と q の間で「mod q で平方剰余か」と「mod p で平方剰余か」が対称的な規則で対応し、さらに p ≡ 1 (mod 4) の素数がガウス整数環 Z[i] 上で2平方和に分解される算術法則を与える。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Goldwasser–Micali semantically secure probabilistic public-key encryption (based directly on the Quadratic Residuosity Problem), Rabin signature/encryption schemes, Solovay–Strassen primality testing via O(log n) Jacobi-symbol reciprocity flips, and Clifford Cocks's classified GCHQ identity-based encryption.",
        "detail_ja": "平方剰余問題に基づくゴールドワッサー＝ミカリ確率的公開鍵暗号（意味論的安全性を初めて達成）、Rabin暗号、ヤコビ記号の相互法則を用いて割り算・素因数分解なしに O(log n) で計算するソロヴェイ＝シュトラッセン素数判定法。"
      },
      {
        "domain": "phys_classical",
        "detail": "Manfred Schroeder's Quadratic-Residue Acoustic Diffusers installed on concert-hall and recording-studio walls: well depths d_n ∝ n² mod p scatter sound waves with a flat power spectrum across angles via constant-magnitude Gauss sums.",
        "detail_ja": "コンサートホールや録音スタジオの壁面に設置されるシュレーダー音響拡散体（Quadratic Residue Diffuser：溝の深さを平方剰余 n² mod p に設計することでガウス和の平坦スペクトル特性により音波を全方向へ均一拡散）。"
      },
      {
        "domain": "phys_em",
        "detail": "2D coded-aperture X-ray/gamma-ray space telescopes (Modified Uniformly Redundant Arrays, MURA, built from Legendre quadratic-residue symbols) and sub-wavelength metasurface radar/optical diffusers.",
        "detail_ja": "ルジャンドル平方剰余記号配列で構成される宇宙X線・ガンマ線望遠鏡の符号化開口マスク（MURA：レンズが使えない高エネルギー光子の高S/N比結像）および電磁メタサーフェス拡散板。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Degeneracy of 2D square-billiard quantum eigenstates and lattice theta-function sums ∑e^{−π(m²+n²)t} governed by Fermat's two-square decomposition r₂(N) in Gaussian integers Z[i]; Talbot optical carpet fractional revivals governed by quadratic Gauss sums.",
        "detail_ja": "2次元正方形量子ビリヤードのエネルギー準位縮退度（自然数を2平方和で表す方法の数 r₂(N) がガウス整数環 Z[i] の素元分解で決まる現象）、および二次ガウス和が支配する光学タルボット効果の分数再生像。"
      },
      {
        "domain": "math_bridge",
        "detail": "Seed of Artin's general reciprocity law in abelian class field theory and its vast non-abelian generalization—the Langlands Program connecting Galois representations to automorphic L-functions.",
        "detail_ja": "高次べき剰余相互法則からアルティンの一般相互法則（アーベル類体論）を生み、さらには現代数学最大の統一計画である非可換ラングランズ・プログラムへと進化した源流。"
      }
    ]
  },
  "fermat_rsa": {
    "essence": "Lagrange's group-order periodicity forces modular exponentiation a^{φ(N)} ≡ 1 (mod N) to wrap back cleanly to the identity, creating a cryptographic trapdoor that anyone can lock forward with public (N, e) while only the prime-factor owner knowing φ(N) = (p−1)(q−1) can invert.",
    "essence_ja": "既約剰余群の位数周期性により mod N のべき乗が φ(N)=(p−1)(q−1) 周期で元に戻る性質を利用し、公開鍵 (N, e) で誰でも施錠でき、素因数 p, q から周期 φ(N) を知る者だけが逆指数 d で復号できる「一方向落とし戸関数」を実現する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "RSA encryption and digital signatures securing HTTPS/TLS web commerce, SSH authentication, code-signing certificates, EMV chip credit cards, and e-passports; Diffie–Hellman key exchange and Schnorr/DSA protocols in finite-field multiplicative groups.",
        "detail_ja": "インターネットHTTPS/TLS通信・SSH認証・OS/アプリのコード署名・ICクレジットカード（EMV）・電子パスポートを守るRSA暗号と電子署名、および有限体乗法群上のディフィー＝ヘルマン鍵共有。"
      },
      {
        "domain": "cs_algo",
        "detail": "Miller–Rabin probabilistic primality test (refining Fermat's a^{n−1} ≡ 1 mod n witness check to screen 2048-bit random primes in milliseconds inside OpenSSL) and Pollard's p − 1 integer factorization algorithm.",
        "detail_ja": "OpenSSL等の暗号ライブラリで数千ビットの巨大素数をミリ秒で選別するミラー＝ラビン素数判定法（フェルマーテスト a^{n−1} ≡ 1 mod n の精密化）、およびポラードの p−1 素因数分解法。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Shor's quantum factoring algorithm: a quantum computer prepares a superposition ∑|x⟩|a^x mod N⟩ and applies the Quantum Fourier Transform to extract the Fermat–Euler period r of a^x mod N, factoring N in polynomial time O((log N)³) and motivating the NIST post-quantum cryptography transition.",
        "detail_ja": "ショアの量子素因数分解アルゴリズム（フェルマー＝オイラーのべき乗剰余関数 a^x mod N の周期 r を量子並列重ね合わせと量子フーリエ変換で多項式時間抽出しRSAを解読するため、世界的な耐量子暗号移行を駆動）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Chaum's RSA blind signatures enabling untraceable digital cash and anonymous electronic voting, verifiable delay functions (VDFs) via sequential modular squaring in time-lock puzzles, and interbank SWIFT PKI settlement security.",
        "detail_ja": "ブラインド署名によるプライバシー保護型デジタル通貨・匿名電子投票プロトコル、逐次モジュラ二乗計算を用いた時間ロック暗号（Verifiable Delay Functions）、国際銀行間SWIFT決済のPKI基盤。"
      }
    ]
  },
  "kepler_conics": {
    "essence": "Solving Newton's inverse-square central force F = −GMm/r²r̂ via angular-momentum and Laplace–Runge–Lenz vector conservation transforms a nonlinear 3D vector ODE into exact closed conic sections parameterized by orbital energy.",
    "essence_ja": "逆二乗中心力 −GMm/r² の微分方程式において角運動量ベクトルとラプラス＝ルンゲ＝レンツベクトルが保存されるため、3次元非線形運動が軌道エネルギー符号に応じた楕円・放物線・双曲線の円錐曲線へと厳密に閉じ込められる。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Spacecraft astrodynamics: Hohmann minimum-fuel transfer ellipses to Mars, hyperbolic gravity-assist slingshots (Voyager, Cassini, Parker Solar Probe), geostationary communication rings, Molniya high-eccentricity polar orbits, and exoplanet radial-velocity/transit Keplerian fitting.",
        "detail_ja": "宇宙機軌道設計（火星探査のホーマン遷移楕円軌道、ボイジャーやはやぶさ等の双曲線スイングバイ加速、静止気象・通信衛星軌道）、および系外惑星ドップラー・トランジット観測のケプラー軌道決定。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Rutherford hyperbolic alpha-particle Coulomb scattering (identifying the atomic nucleus via the repulsive inverse-square conic cross-section) and Wolfgang Pauli's 1926 operator derivation of the hydrogen atom E_n = −13.6 eV/n² spectrum using the quantum Runge–Lenz vector.",
        "detail_ja": "ラザフォードのクーロン双曲線散乱公式（アルファ粒子散乱角分布から原子核を発見）、および量子化したルンゲ＝レンツ保存量を用いて水素原子の 1/n² エネルギー準位と l 縮退を導いたパウリの代数的解法。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Precision benchmark for General Relativity: deviations from Newton–Kepler closed ellipses reveal Mercury's anomalous 43 arcsec/century perihelion precession, binary-pulsar gravitational-wave orbital decay, and S2 star orbits around the Milky Way's supermassive black hole Sgr A*.",
        "detail_ja": "一般相対性理論の精密検証基準（閉じたケプラー楕円からの微小なズレとして水星近日点移動 43秒角/世紀、連星パルサーの重力波軌道減衰、銀河中心ブラックホール Sgr A* を周回する恒星S2の相対論的歳差を検出）。"
      },
      {
        "domain": "phys_em",
        "detail": "Optical and RF focus-reflection duality of conics: parabolic dish antennas and Cassegrain telescopes focus parallel plane waves to one receiver point; ellipsoidal lithotripsy reflectors focus acoustic shockwaves from one focus to shatter kidney stones at the second focus.",
        "detail_ja": "円錐曲線の焦点反射特性を用いたパラボラアンテナ・反射望遠鏡（平行波を焦点へ集光）、および回転楕円面リフレクタの第一焦点で発生させた衝撃波を第二焦点の腎結石だけに集中させて非侵襲破砕する医療装置（ESWL）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Bertrand's theorem proving that only r^{−2} gravity and r^{+1} Hooke-law springs produce closed orbits for all bound initial conditions, alongside Levi-Civita and Kustaanheimo–Stiefel spinor regularization of two-body collision singularities.",
        "detail_ja": "あらゆる束縛初期条件で閉軌道を描く中心力ポテンシャルは逆二乗則 −k/r と調和振動子 kr² の2つしか存在しないことを示すベルトランの定理、および二体衝突特異点のスピノル正則化理論。"
      }
    ]
  },
  "law_large_numbers": {
    "essence": "Combinatorial concentration of binomial weights C(n, k)p^k(1−p)^{n−k} around the expected value forces empirical averages of independent noisy trials to converge almost surely to deterministic expectations as sample size n → ∞.",
    "essence_ja": "二項係数 C(n,k) の組合せ的重みが期待値周辺に圧倒的に集中することで、個々は予測不能なランダム試行であっても試行回数 n → ∞ で標本平均が真の期待値へと確率1で収束する。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Thermodynamic limit of statistical mechanics: for N ≈ 6 × 10²³ gas molecules, relative pressure and density fluctuations scale as 1/√N ≈ 10^{−12}, deriving deterministic macroscopic gas laws PV = Nk_BT from microscopic molecular collisions.",
        "detail_ja": "統計力学の熱力学極限（アボガドロ数 N ≈ 10²³ 個の気体分子集団では相対ゆらぎが 1/√N ≈ 10^{−12} に潰れるため、ミクロのランダム衝突から状態方程式 PV = Nk_BT などの決定論的なマクロ熱力学法則が創発する）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Actuarial foundation of all life, health, and catastrophe insurance pooling (converting catastrophic individual uncertainty into predictable aggregate loss ratios), casino house-edge certainty, and portfolio diversification across uncorrelated assets.",
        "detail_ja": "生命保険・損害保険の保険数理基盤（個人の予測不能な事故・死亡リスクを大集団でプールすることで全体の支払損害率を期待値へ安定化）、カジノの控除率設計、無相関資産への分散投資。"
      },
      {
        "domain": "cs_algo",
        "detail": "Monte Carlo integration in high dimensions (evaluating 1000-dimensional integrals in particle physics, path-traced CGI global illumination, and AlphaGo tree rollouts with dimension-independent O(1/√N) error where grid quadrature suffers the curse of dimensionality).",
        "detail_ja": "高次元モンテカルロ法（格子数値積分が次元の呪いで破綻する数百次元積分を、素粒子散乱計算・3DCGパストレーシング大域照明・ゲーム木探索ロールアウトにおいて次元に依存しない誤差 O(1/√N) で計算）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Empirical Risk Minimization (ERM) and PAC statistical learning theory (Vapnik–Chervonenkis uniform laws of large numbers guaranteeing that neural-network training loss on large datasets generalizes to unseen test distributions).",
        "detail_ja": "機械学習における経験損失最小化（ERM）とPAC学習理論（訓練データ数を増やしたときに経験誤差が真の汎化誤差へ一様収束することを保証するVC一様大数の法則）。"
      },
      {
        "domain": "bio_med",
        "detail": "Hardy–Weinberg allelic equilibrium in large populations (suppressing random genetic drift ∝ 1/√N_e so Mendel's binomial (p + q)² = p² + 2pq + q² genotype ratios stabilize) and randomized controlled trial (RCT) sample-size power calculations.",
        "detail_ja": "集団遺伝学のハーディ＝ワインベルグ平衡（大集団では遺伝的浮動が抑えられメンデルの二項展開 (p+q)² = p² + 2pq + q² の遺伝子型頻度が安定する法則）および臨床ランダム化比較試験の症例数設計。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Asymptotic Equipartition Property (AEP) in Shannon information theory: long sequences of n symbols concentrate on the 'typical set' of size ≈ 2^{nH(X)}, enabling lossless source coding and data compression.",
        "detail_ja": "シャノン情報理論の漸近的等分配性（AEP：長さ n の記号列が大数の法則によってサイズ約 2^{nH} の「典型集合」にほぼ100%集中し、情報源符号化・データ圧縮を可能にする原理）。"
      }
    ]
  },
  "gaussian_clt": {
    "essence": "Repeated convolution of arbitrary finite-variance distributions washes out higher cumulants under characteristic-function scaling e^{−t²/2}, making the Gaussian e^{−x²} (normalized via polar integration to √π) the universal fixed-point attractor of additive randomness.",
    "essence_ja": "有限分散を持ついかなる確率分布も独立和の畳み込みを繰り返すと高次キュムラントが減衰し特性関数が e^{−t²/2} へ収束するため、極座標積分で √π に正規化されるガウス分布 e^{−x²} が加算ノイズの普遍的不動点となる。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Maxwell–Boltzmann molecular velocity distribution f(v) ∝ e^{−mv²/(2k_BT)} in kinetic gas theory, Einstein's Brownian diffusion kernel P(x, t) = (4πDt)^{−1/2}e^{−x²/(4Dt)}, and statistical partition-function saddle-point integrals.",
        "detail_ja": "気体分子運動論のマクスウェル＝ボルツマン速度分布 f(v) ∝ e^{−mv²/2k_BT}、アインシュタインのブラウン運動拡散核 (4πDt)^{−1/2}e^{−x²/4Dt}、および統計力学分配関数の鞍点ガウス積分。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Quantum harmonic oscillator ground-state wavefunction ψ₀(x) ∝ e^{−mωx²/(2ℏ)} saturating Heisenberg's minimum uncertainty ΔxΔp = ℏ/2, laser coherent states, and Wick's theorem / Gaussian functional integrals in free quantum field theory.",
        "detail_ja": "ハイゼンベルク不確定性原理の下限 ΔxΔp = ℏ/2 を達成する量子調和振動子のガウス基底状態とレーザー・コヒーレント状態、および場の量子論における自由場ガウス経路積分（ウィックの定理）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Denoising Diffusion Probabilistic Models (Stable Diffusion, Sora, DALL·E progressively corrupt images into isotropic Gaussian noise via CLT and train neural networks to reverse it), Gaussian Processes, He/Xavier weight initialization, and GELU activations.",
        "detail_ja": "画像・動画生成AIの拡散モデル（Stable DiffusionやSoraが中心極限定理に基づき段階的にガウス雑音化したデータを逆拡散復元）、ガウス過程回帰、深層学習のHe/Xavier重み初期化とGELU活性化関数。"
      },
      {
        "domain": "eng_signal",
        "detail": "Johnson–Nyquist thermal white noise in RF receivers (AWGN channels), linear Kalman state estimators (exact Bayesian optimality under Gaussian noise), and Gabor/Gaussian scale-space blur kernels.",
        "detail_ja": "電子回路・無線受信機の熱雑音モデル（加法性白色ガウス雑音 AWGN）、ガウス雑音下で厳密なベイズ最適推定となるカルマンフィルタ、画像処理のガウシアン平滑化スケール空間。"
      },
      {
        "domain": "earth_astro",
        "detail": "Gauss's original astronomical invention: justifying Least-Squares orbit fitting (recovering Asteroid Ceres in 1801) as the Maximum Likelihood Estimator under Gaussian telescope measurement errors; CERN 5σ particle-discovery significance thresholds (Higgs boson).",
        "detail_ja": "ガウス自身による小惑星ケレス再発見のための最小二乗法（望遠鏡の独立観測誤差和がガウス分布に従う下での最尤推定と一致）、および素粒子物理学（ヒッグス粒子発見）の 5σ 統計的有意水準。"
      },
      {
        "domain": "bio_med",
        "detail": "Ronald Fisher's polygenic inheritance model (explaining why continuous traits like human height follow a bell curve despite discrete Mendelian genes, because hundreds of independent loci sum together) and clinical Z-score / p-value biostatistics.",
        "detail_ja": "フィッシャーの多遺伝子遺伝モデル（メンデル遺伝が離散的であるにもかかわらず身長などの量的形質が数百個の遺伝子座の加算効果＝中心極限定理によって正規分布する理由の解明）および臨床統計検定。"
      },
      {
        "domain": "econ_fin",
        "detail": "Log-normal asset return baselines in Black–Scholes option pricing, Value-at-Risk (VaR) portfolio confidence intervals, and Six-Sigma industrial quality control.",
        "detail_ja": "連続時間金融モデルにおける対数収益率の正規近似とリスク管理指標（VaR）、および製造業のシックス・シグマ品質管理。"
      }
    ]
  },
  "fourier_theorem": {
    "essence": "Orthogonality of complex exponentials e^{iωt} defines a unitary Hilbert-space rotation (Plancherel energy conservation) that diagonalizes every translation-invariant differential and convolution operator into pointwise frequency multiplication.",
    "essence_ja": "複素指数関数系 e^{iωt} の直交性がエネルギー（L²ノルム）を完全保存するユニタリ変換（無限次元ピタゴラス定理）を与え、平行移動不変なあらゆる微分方程式や畳み込み積分を周波数空間での単純な掛け算へと同時対角化する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Position-momentum wavefunction duality ψ̃(p) = ℱ[ψ(x)] directly forcing Heisenberg's uncertainty principle ΔxΔp ≥ ℏ/2 via Fourier bandwidth-duration reciprocity; Felix Bloch's crystal momentum bands in solid-state semiconductors.",
        "detail_ja": "位置波動関数 ψ(x) と運動量波動関数 ψ̃(p) が互いにフーリエ変換対をなすことによるハイゼンベルク不確定性原理 ΔxΔp ≥ ℏ/2 の数学的必然性、および半導体結晶のブロッホ電子バンド理論。"
      },
      {
        "domain": "phys_em",
        "detail": "Fraunhofer far-field optical diffraction (a converging lens forms a 2D spatial Fourier transform of the incident wavefield at its focal plane), radio spectrum allocation, and Fourier-Transform Infrared (FTIR) spectroscopy.",
        "detail_ja": "フラウンホーファー光学回折（凸レンズの焦点面には入射光振幅の2次元空間フーリエ変換が光速で物理的に結像する）、電波周波数スペクトル解析、フーリエ変換赤外分光光度計（FTIR）。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Fourier's original 1822 heat-conduction PDE ∂u/∂t = α∇²u, where high-frequency spatial temperature spikes decay exponentially as e^{−αk²t} while low-frequency modes persist.",
        "detail_ja": "フーリエ自身が1822年に理論を創始した熱伝導方程式 ∂u/∂t = α∇²u の解析（空間周波数 k の温度ムラが e^{−αk²t} で指数減衰し高周波の鋭い角から滑らかに平均化される現象）。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Kolmogorov K41 homogeneous turbulence energy cascade E(k) ∝ ε^{2/3}k^{−5/3} across wavenumber scales and pseudo-spectral Navier–Stokes supercomputer solvers.",
        "detail_ja": "乱流のコルモゴロフ −5/3 乗則エネルギースペクトル E(k) ∝ k^{−5/3}（大渦から小渦への波数空間エネルギーカスケード）およびナビエ＝ストークス方程式の擬スペクトル数値流体計算。"
      },
      {
        "domain": "bio_med",
        "detail": "CT X-ray tomography via the Fourier Slice Theorem (1D Fourier transforms of Radon X-ray projections populate 2D k-space slices), MRI raw k-space 2D/3D inverse FFT imaging, and Rosalind Franklin / Nobel cryo-EM X-ray crystallography reconstructing DNA & protein structures from Bragg diffraction amplitudes.",
        "detail_ja": "X線CTスキャンの投影切断面定理、MRIが直接計測するk空間データからの2D/3D逆FFT断層画像再構成、およびX線結晶構造解析（DNA二重らせんやタンパク質の回折像から電子密度を逆変換）。"
      },
      {
        "domain": "eng_signal",
        "detail": "JPEG/WebP/H.264/HEVC video Discrete Cosine Transform (DCT) compression, MP3/AAC psychoacoustic audio coding, active noise-canceling headphones, and Cooley–Tukey O(N log N) Fast Fourier Transform DSP chips.",
        "detail_ja": "JPEG画像・H.264/HEVC動画の離散コサイン変換（DCT）高圧縮符号化、MP3/AACオーディオ圧縮、ノイズキャンセリング音響処理、クーリー＝テューキー高速フーリエ変換（FFT）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Wi-Fi, 4G LTE, and 5G OFDM modulation via hardware IFFT/FFT transceivers, plus Quantum Fourier Transform (QFT) phase interference inside Shor's factoring algorithm.",
        "detail_ja": "5G・Wi-Fi無線通信チップ内で毎秒数百万回実行されるOFDM変復調（IFFT/FFT）、およびショアの素因数分解を支える量子フーリエ変換（QFT）。"
      }
    ]
  },
  "cauchy_residue": {
    "essence": "Holomorphic rigidity (∂f/∂z̄ = 0) renders complex contour integrals invariant under homotopy away from singularities, reducing definite real integrals and infinite series to local 2πi × Residue evaluations at enclosed poles.",
    "essence_ja": "正則関数の剛性により閉曲線積分が極を避ける連続変形で不変に保たれるため、実軸上では原始関数を求めにくい定積分や無限級数和を特異点まわりの 2πi×留数の和へと帰着させる。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Feynman propagator pole prescription ∫d⁴p/(p² − m² + iε) enforcing causal time-ordered particle/antiparticle propagation in Quantum Field Theory; Matsubara imaginary-frequency summations in finite-temperature many-body physics; 2D Conformal Field Theory Ward identities and Virasoro operator product expansions.",
        "detail_ja": "場の量子論のファインマン伝播関数における +iε 極回避処方（粒子が未来へ・反粒子が過去へ伝播する因果律を留数積分で実装）、有限温度統計場の松原周波数和、2次元共形場理論（CFT）の演算子積展開。"
      },
      {
        "domain": "phys_em",
        "detail": "Kramers–Kronig causality dispersion relations linking the real refractive index n(ω) of any optical medium to the principal-value integral of its imaginary absorption κ(ω) via upper-half-plane analyticity.",
        "detail_ja": "光学媒質のクラマース＝クローニッヒ分散関係式（「原因より前に応答は出ない」という因果律が複素周波数上半平面の正則性と等価になり、屈折率 n(ω) と吸収係数 κ(ω) が留数・ヒルベルト変換で完全に結びつく法則）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Nyquist encirclement stability criterion (Cauchy's argument principle counting unstable right-half-plane closed-loop poles in feedback amplifiers and fly-by-wire aircraft) and Bromwich inverse Laplace / Z-transform contour evaluation.",
        "detail_ja": "フィードバック制御系・増幅器のナイキスト安定判別法（コーシーの偏角の原理により開ループ周波数軌跡の回転数から不安定な右半平面極の個数を非破壊検知）、逆ラプラス変換（ブロムウィッチ積分）と逆Z変換。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Blasius theorem and Kutta–Joukowski airfoil lift formula L = ρ_∞ V_∞ Γ, computing aerodynamic pressure forces and moments around conformally mapped wing profiles directly from the residue of the complex velocity potential w'(z).",
        "detail_ja": "航空力学のブラジウスの公式とクッタ＝ジュコーフスキー揚力定理 L = ρVΓ（翼型まわりの圧力積分を複素速度ポテンシャル微分 (dw/dz)² の留数計算へ帰着させ循環 Γ から揚力を厳密導出）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Riemann's explicit prime-counting formula expressing π(x) as a residue sum over nontrivial zeros ρ of −ζ'(s)/ζ(s), saddle-point steepest-descent asymptotics, and Flajolet–Sedgewick analytic combinatorics.",
        "detail_ja": "ゼータ対数微分 −ζ'(s)/ζ(s) の極（零点）の留数和として素数個数関数 π(x) を書き下すリーマンの明示公式、鞍点法漸近展開、および母関数の特異点留数からアルゴリズム計算量を導く解析的組合せ論。"
      }
    ]
  },
  "stokes_theorem": {
    "essence": "Adjoint duality ∫_Ω dω = ∫_{∂Ω} ω between the exterior derivative d and the boundary operator ∂ unifies the Fundamental Theorem of Calculus, Green's, Curl, and Divergence theorems, pairing local differential conservation laws with global de Rham topological invariants.",
    "essence_ja": "外微分作用素 d と境界作用素 ∂ の随伴双対性 ∫_Ω dω = ∫_{∂Ω} ω によって微積分学の基本定理・グリーン・ガウス発散・回転定理を単一の式に統合し、局所的な場の発散・渦度と境界上のフラックス・トポロジー（ド・ラーム双対性）を直結する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Exact unification of Maxwell's equations between differential form (dF = 0, d⋆F = J) and integral laws (Gauss's electric/magnetic flux laws, Faraday's induction ∮E·dl = −dΦ_B/dt, and Ampère–Maxwell circulation around wires and transformers).",
        "detail_ja": "マクスウェル電磁気学の微分形（dF=0, d⋆F=J）と積分形（ガウスの電束・磁束法則、ファラデー電磁誘導法則 ∮E·dl = −dΦ_B/dt、アンペール＝マクスウェル周回法則）の完全な同値変換。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Kelvin's circulation theorem and Helmholtz vortex laws (explaining tornado vortex tubes, smoke rings, and wingtip trailing vortices via ∬(∇×u)·dS = ∮u·dl), plus Finite-Volume Navier–Stokes CFD solvers balancing cell-face mass/momentum fluxes.",
        "detail_ja": "流体力学のケルビン循環定理とヘルムホルツ渦定理（竜巻・煙の輪・航空機翼端渦の不滅性を渦度面積分＝周回循環で記述）、および検査体積界面フラックス保存に基づく有限体積法（FVM）数値流体解析。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Aharonov–Bohm quantum interference phase Δφ = (e/ℏ)∮A·dl = (e/ℏ)∬B·dS (where electrons respond to magnetic flux enclosed inside an inaccessible region via non-trivial first de Rham cohomology H¹ ≠ 0), Dirac magnetic monopole quantization, and Berry curvature Chern numbers in Quantum Hall and topological insulators.",
        "detail_ja": "アハラノフ＝ボーム効果（磁場ゼロの穴の周囲を回る電子がド・ラーム非自明な1形式ポテンシャル ∮A·dl = Φ_B の位相を感じる現象）、ディラック磁気単極子の電荷量子化、量子ホール効果のベリー曲率積分。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Covariant 4-dimensional divergence theorem translating local stress-energy conservation ∇_μ T^{μν} = 0 and current continuity ∂_μ J^μ = 0 into conserved global charges across spacelike hypersurfaces, ADM black-hole mass, and Chern–Simons holography.",
        "detail_ja": "4次元曲がった時空における共変発散定理（局所連続の式 ∂_μ J^μ = 0 から空間超曲面上の全電荷保存を導出、ブラックホールのADM質量・コマール積分、チャーン＝サイモンズ境界双対性）。"
      },
      {
        "domain": "phys_classical",
        "detail": "Poincaré–Cartan integral invariants ∮p_i dq^i = ∬dp_i ∧ dq^i proving Liouville's phase-space volume conservation in Hamiltonian mechanics and symplectic integrators for billion-year planetary simulations.",
        "detail_ja": "ハミルトン解析力学のポアンカレ＝カルタン積分不変量 ∮p dq = ∬dp∧dq（リウヴィルの相空間体積保存定理の幾何学的本質であり、太陽系長期軌道計算のシンプレクティック数値積分器を基礎付ける）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Discrete Exterior Calculus (DEC) and Finite-Element Whitney forms on 3D meshes, digital planimeter area computation via Green's ∮(x dy − y dx)/2, and Poisson surface reconstruction from 3D laser scans.",
        "detail_ja": "3DCG・電磁界FEMシミュレーションの離散外微分（DEC：ストークスの定理をメッシュ単体上で丸め誤差なく厳密保存するホイットニー形式）、グリーンの定理による境界輪郭線からの面積計測。"
      }
    ]
  },
  "gauss_bonnet": {
    "essence": "Integrating local intrinsic Gaussian curvature K over a closed surface cancels all smooth geometric deformations to yield an exact quantized multiple 2πχ(M) = 2π(2 − 2g) of the global topological Euler characteristic.",
    "essence_ja": "閉曲面上の局所的なガウス曲率 K を全面積分すると、滑らかな計量変形に伴う局所変化が相殺され、穴の数 g のみで決まる大域的な位相不変量 2πχ = 2π(2−2g) に一致する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "TKNN / Chern topological insulator quantization (1985 and 2016 Physics Nobel Prizes): integrating Berry curvature over the 2D Brillouin-zone torus yields an integer Chern number σ_xy = ν(e²/h) via complex-bundle Gauss–Bonnet–Chern, rendering Quantum Hall conductance insensitive to crystal impurities.",
        "detail_ja": "整数量子ホール効果とトポロジカル絶縁体のTKNNチャーン数（ガウス＝ボンネ＝チャーン定理によりブリルアン帯トーラス上のベリー曲率積分が厳密な整数に量子化され、不純物や欠陥に一切乱されない無散逸伝導を実現）。"
      },
      {
        "domain": "phys_relativity",
        "detail": "2D Einstein–Hilbert gravity action ∫R√g d²x = 4πχ in string-theory worldsheet perturbation (governing string splitting/joining interaction weights g_s^{−χ}), Hawking's theorem that 4D stationary black-hole event horizons must have spherical S² topology, and Lovelock higher-dimensional Gauss–Bonnet gravity.",
        "detail_ja": "超弦理論の2次元世界面アインシュタイン＝ヒルベルト作用が 4πχ となって弦の分岐・結合結合定数 g_s^{−χ} を支配する原理、4次元定常ブラックホールの事象の地平面トポロジーが球面 S² に限られるホーキングの定理。"
      },
      {
        "domain": "bio_med",
        "detail": "Helfrich lipid-bilayer cell-membrane elasticity E = ∫(½κ(2H − c₀)² + κ̄K)dA: because ∫K dA = 2πχ is topologically invariant by Gauss–Bonnet, the saddle-splay modulus κ̄ contributes energy changes only during topological fission or fusion events such as endocytosis, viral budding, and cell division.",
        "detail_ja": "細胞膜脂質二重層のヘルフリッヒ弾性エネルギー（ガウス曲率項 ∫K dA = 2πχ は細胞が変形している間は定数で効かず、細胞分裂・エンドサイトーシス・ウイルス出芽など膜が千切れてトポロジー χ が変わる瞬間にのみエネルギー障壁を制御）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Conformal UV texture parameterization, architectural freeform gridshell flattening (measuring exact angle defects required to bend flat steel/glass sheets into stadium roofs), and conformal brain-cortex mapping.",
        "detail_ja": "3DCGテクスチャUV展開の歪み最小化（平坦化に必要なコーン特異点配置設計）、自由曲面建築のガラス・鋼板パネル展開設計、大脳皮質しわ構造の共形球面マッピング。"
      },
      {
        "domain": "chem_mat",
        "detail": "Topological defect charges (disclinations) on curved nematic liquid-crystal shells and graphene/boron-nitride cones, where Gauss–Bonnet forces total defect winding charges on any closed spherical droplet to sum to +2 (e.g., four +1/2 defects at tetrahedral corners).",
        "detail_ja": "球面ネマチック液晶液滴や曲面結晶におけるトポロジカル欠陥（回位）の総電荷則（ガウス＝ボンネ定理により球面上の液晶配向場は必ず合計 +2 の渦欠陥を持たねばならず、正四面体頂点に4個の +1/2 欠陥が自己組織化する）。"
      }
    ]
  },
  "galois_quintic": {
    "essence": "Translating field extensions into finite permutation groups of roots shows that polynomial solvability by radicals requires a chain of abelian normal subgroups—a condition obstructed at degree 5 by the non-abelian simple group A₅.",
    "essence_ja": "方程式の解の対称性を置換群（ガロア群）へ翻訳することで、「べき根による解の公式の存在」が「正規部分群の可解列の存在」と完全に同値であることを突き止め、5次交代群 A₅ の単純性から解の公式の不可能性を証明した。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Explains why numerical eigenvalue routines (such as LAPACK QR iteration) must be iterative rather than closed-form: finding eigenvalues of a general n × n matrix for n ≥ 5 requires roots of a degree-n characteristic polynomial, which admits no general radical formula; also underlies Risch's differential Galois algorithm deciding symbolic integrability in computer algebra.",
        "detail_ja": "5×5以上の行列の固有値計算に閉じた代数公式が原理的に存在せずQR法などの反復アルゴリズムが必須となる数学的証明、および微分ガロア理論（リッシュのアルゴリズム）による数式処理ソフト（Mathematica等）の初等関数積分可能性判定。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Galois Fields GF(2^n) and GF(p^k)—the finite fields discovered by Galois—power AES-256 Rijndael byte S-boxes in GF(2⁸), GCM authenticated encryption, Elliptic-Curve Cryptography, and Reed–Solomon / BCH error-correcting codes in every SSD, QR code, and spacecraft.",
        "detail_ja": "ガロアが創始した有限体（ガロア体 GF(2^n), GF(p^k)）によるAES共通鍵暗号（GF(2⁸)上の逆元演算）、楕円曲線暗号、およびQRコード・SSDストレージ・深宇宙探査機を守るリード＝ソロモン誤り訂正符号。"
      },
      {
        "domain": "phys_classical",
        "detail": "Morales–Ramis differential Galois obstruction to integrability in celestial mechanics and dynamical systems (proving rigorously when the three-body problem, heavy-top dynamics, and Hénon–Heiles potentials fail to admit analytic constants of motion).",
        "detail_ja": "天体力学・非線形力学系におけるモラレス＝ラミスの微分ガロア可積分性判定理論（三体問題や非対称剛体コマに解析的な第一積分＝保存量が存在せずカオスに至ることを厳密証明）。"
      },
      {
        "domain": "earth_astro",
        "detail": "Algebraic unsolvability in radicals of Euler–Lagrange 5th-degree collinear quintic polynomial for L₁, L₂, L₃ Lagrange libration points (requiring Newton–Raphson root-finding for James Webb Space Telescope halo-orbit stationkeeping).",
        "detail_ja": "太陽・地球系のラグランジュ点 L₁, L₂, L₃（ジェイムズ・ウェッブ宇宙望遠鏡の軌道拠点）の位置を定めるオイラーの5次方程式が一般にべき根で解けず数値反復法を要する理由。"
      },
      {
        "domain": "math_bridge",
        "detail": "Model for modern 'geometry ↔ group' dualities: covering spaces and fundamental groups π₁(X), Grothendieck's étale fundamental group, Lie symmetry groups of PDEs, and the Langlands Program for Gal(Q̄/Q).",
        "detail_ja": "トポロジーの被覆空間と基本群 π₁ の対応、偏微分方程式のリー対称群、グロタンディークのスキーム上のガロア理論、および絶対ガロア群 Gal(Q̄/Q) の表現を解明するラングランズ・プログラムの直接の設計図。"
      }
    ]
  },
  "cantor": {
    "essence": "Constructing an object that differs from the n-th listed candidate at its n-th coordinate proves |S| < |𝒫(S)| for every set S, establishing an unending hierarchy of uncountable infinities and creating the universal self-referential diagonalization engine.",
    "essence_ja": "リストのn番目の要素とn桁目で意図的に異なる新しい要素を構成する「対角線論法」により任意の集合で |S| < |2^S| を証明し、非可算無限の階層を打ち立てるとともに計算理論・論理学の普遍的な限界証明エンジンを生んだ。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Direct proof that almost all real numbers and functions are uncomputable: all possible Python/C++/Turing programs form a countable set ℵ₀, whereas real numbers R and functions N → {0,1} have continuum cardinality 2^{ℵ₀} > ℵ₀; Time and Space Hierarchy Theorems in complexity theory.",
        "detail_ja": "すべてのプログラム（有限文字列）は可算無限個 ℵ₀ しかないのに実数や関数 N→{0,1} は非可算無限個 2^{ℵ₀} 存在するため、「計算不可能な実数・問題の方が圧倒的多数である」ことの即時証明、および計算量理論の時間・領域階層定理。"
      },
      {
        "domain": "math_bridge",
        "detail": "Master template behind Russell's Paradox (forcing ZFC axiomatic set theory), Gödel's Diagonal Lemma for Incompleteness, Turing's Halting Problem, Tarski's Undefinability of Truth, and Baire Category / Lebesgue measure theory distinguishing countable measure-zero sets from the continuum.",
        "detail_ja": "ラッセルのパラドックス（ZFC公理的集合論の誕生）、ゲーデルの不完全性定理の対角化補題、チューリングの停止性問題、タルスキの真理定義不可能性、およびルベーグ測度論（可算集合の測度ゼロ性）を生んだ全ての母体。"
      },
      {
        "domain": "phys_classical",
        "detail": "Cantor ternary fractal sets (uncountable yet of Lebesgue measure zero) appearing as cross-sections of strange attractors in dissipative chaotic oscillators, hierarchical ring gaps, and Devil's Staircase mode-locking plateaus.",
        "detail_ja": "非可算無限個の点を持ちながら長さ（ルベーグ測度）がゼロであるカントール集合フラクタルが、散逸カオス力学系のストレンジ・アトラクタ断面やモード同期の「悪魔の階段」として物理系に出現。"
      },
      {
        "domain": "econ_fin",
        "detail": "Lawvere's categorical fixed-point unification showing that Cantor diagonalization also explains why no finite/countable forecast catalog can self-consistently predict adversarial market or strategic game responses that diagonalize against public predictions.",
        "detail_ja": "ローヴェアの圏論的対角線不動点定理を通じた自己参照予測の不可能性（公開された予測モデルに対して常に逆を突く対角線戦略が構成できるゲーム理論的限界）。"
      }
    ]
  },
  "spectral_svd": {
    "essence": "Every Hermitian/normal operator diagonalizes in an orthonormal eigenbasis and every arbitrary matrix factors as A = UΣV* into orthogonal singular modes, turning coupled high-dimensional operators into ranked independent 1D scalings.",
    "essence_ja": "エルミート（対称）作用素は直交固有基底で完全対角化され、任意の行列も直交特異ベクトルによって A = UΣV* へと分解されるため、複雑に絡み合った高次元線形作用を重要度順の独立な1次元スケーリングへと解きほぐす。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Dirac–von Neumann mathematical foundation of Quantum Mechanics: physical observables (energy H, momentum p, spin S) correspond to self-adjoint operators whose real spectra give the possible measurement outcomes, while Schmidt SVD decomposition |Ψ⟩ = ∑σ_k|u_k⟩|v_k⟩ defines bipartite quantum entanglement entropy.",
        "detail_ja": "量子力学の基本公理そのもの（すべての物理観測量は自己共役作用素であり、スペクトル定理が保証する実固有値のみが測定値として現れる）、および量子もつれエントロピーを定量化するシュミット分解（波動関数の特異値分解）とDMRGテンソルネットワーク。"
      },
      {
        "domain": "phys_classical",
        "detail": "Principal axes of the 3×3 symmetric inertia tensor I (explaining stable vs. tennis-racket Dzhanibekov tumbling rotation), Cauchy stress/strain principal axes in structural mechanics, and decoupled normal modes of vibrating bridges and molecules.",
        "detail_ja": "剛体の慣性モーメントテンソルの主軸変換（安定回転軸とジャニベコフ効果の解明）、連続体力学における応力・ひずみテンソルの主応力分解、建築・分子の連成振動の基準振動（ノーマルモード）分離。"
      },
      {
        "domain": "cs_ai",
        "detail": "Principal Component Analysis (PCA) dimensionality reduction, LoRA (Low-Rank Adaptation ΔW = BA) fine-tuning of billion-parameter Large Language Models, Netflix/collaborative-filtering recommender matrix factorization, and Eckart–Young optimal low-rank model compression.",
        "detail_ja": "主成分分析（PCA）による高次元データの次元圧縮、大規模言語モデル（LLM）を省メモリで追加学習するLoRA（低ランク適応）、エッカート＝ヤングの定理に基づく最適低ランク行列近似と推薦システム。"
      },
      {
        "domain": "cs_crypto",
        "detail": "MIMO (Multiple-Input Multiple-Output) multi-antenna beamforming in 5G and Wi-Fi 6/7: computing the SVD H = UΣV* of the wireless channel matrix decomposes radio propagation into parallel non-interfering spatial eigen-streams that increase data throughput.",
        "detail_ja": "5G・Wi-FiマルチアンテナMIMO空間多重通信（無線伝搬路行列 H = UΣV* をリアルタイム特異値分解することで、空間上に干渉しない複数の独立並列データストリームを形成し通信速度を何倍にも増大）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Moore–Penrose pseudoinverse A⁺ = VΣ⁺U* solving ill-posed inverse problems in robotic inverse kinematics, Tikhonov-regularized image deblurring, Total Least Squares 3D camera calibration (homography/essential matrix SVD), and subspace MUSIC radar direction-of-arrival.",
        "detail_ja": "ムーア＝ペンローズ擬似逆行列 A⁺ = VΣ⁺U* による冗長ロボットアームの逆運動学制御、3次元コンピュータビジョンのカメラ姿勢推定（Essential行列SVD）、レーダー到来方向推定（MUSIC法）。"
      },
      {
        "domain": "earth_astro",
        "detail": "Empirical Orthogonal Functions (EOF = spatiotemporal SVD) isolating El Niño–Southern Oscillation (ENSO) and Arctic Oscillation climate modes from global sea-surface temperature satellite grids.",
        "detail_ja": "気象学・海洋学の経験的直交関数（EOF解析：地球規模の海面水温・気圧データ行列の特異値分解によってエルニーニョ南方振動ENSOなどの主要気候変動モードを抽出）。"
      }
    ]
  },
  "riemann_mapping": {
    "essence": "Every simply connected proper planar domain maps bijectively and angle-preservingly onto the unit disk, while every Riemann surface admits a unique constant-curvature metric (+1 spherical, 0 flat, or −1 hyperbolic), standardizing arbitrary 2D geometries.",
    "essence_ja": "単連結な平面領域はどんなに複雑な境界形状でも角度を保ったまま（共形に）単位円板へ1対1変換でき、さらに任意の曲面は曲率 +1, 0, −1 のいずれかの標準幾何へ一意化されるため、複雑形状上の偏微分方程式を円板上で厳密に解ける。",
    "items": [
      {
        "domain": "phys_fluid",
        "detail": "Joukowski and Schwarz–Christoffel conformal airfoil transformations mapping uniform flow around a simple circle (with circulation) directly into exact irrotational flow and lift pressure distributions around sharp-trailed aircraft wings and turbine cascades.",
        "detail_ja": "ジュコーフスキー変換・シュワルツ＝クリストッフェル共形写像による翼型空力設計（単純な円柱まわりの渦付きポテンシャル流を等角写像で航空機翼断面へ移し、複雑な翼面上の流速・揚力分布を解析的に導出）。"
      },
      {
        "domain": "phys_em",
        "detail": "2D electrostatic capacitance, high-voltage insulator breakdown fields, microstrip RF waveguide impedances, and Leonhardt–Pendry 'Transformation Optics' metamaterial cloaking solved by conformally mapping irregular conductors to concentric cylinders or parallel plates.",
        "detail_ja": "マイクロストリップ高周波伝送路・高電圧電極・コンデンサの2次元ラプラス電場解析（複雑断面を平行平板や同心円へ等角写像して静電容量や電界集中を厳密計算）および変換光学メタマテリアル設計。"
      },
      {
        "domain": "phys_thermo",
        "detail": "2D critical phenomena and Schramm–Loewner Evolution (SLE) / Conformal Field Theory (Smirnov's Fields-Medal proof of conformal invariance of 2D Ising spin clusters and percolation thresholds across arbitrary domains via Riemann conformal maps).",
        "detail_ja": "2次元臨界相転移の共形不変性とシュラム＝レヴナー発展（SLE：イジング強磁性臨界点やパーコレーション境界の確率フラクタルがリーマン共形写像で領域形状によらず普遍法則に従うスミルノフのフィールズ賞業績）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Discrete Ricci flow and harmonic/conformal parameterization in 3D computer graphics (flattening arbitrary genus-0 and higher-genus 3D scanned human faces onto canonical disk/hyperbolic UV domains without angular shear distortion).",
        "detail_ja": "3DCGメッシュ処理における離散一意化・離散リッチフロー（任意の複雑な3Dスキャン顔形状や臓器曲面を角度歪みゼロで標準円板・球面・双曲円板へUV展開しテクスチャ貼りや形状位置合わせを実行）。"
      },
      {
        "domain": "bio_med",
        "detail": "Computational neuroanatomy: conformally mapping folded cerebral cortex hemispheres and colonoscopic CT surfaces onto the Riemann sphere or unit disk to compare cortical lesions across patients and flatten virtual colonoscopy views.",
        "detail_ja": "計算神経解剖学と医療画像処理（複雑に折りたたまれたヒト大脳皮質を球面へ、あるいは大腸CT内壁を平面へ等角展開して病変比較やバーチャル内視鏡診断を行う技術）。"
      }
    ]
  },
  "markov_pagerank": {
    "essence": "Positivity of transition matrices traps directional cones so Perron–Frobenius guarantees a unique dominant real eigenvalue with a strictly positive eigenvector, ensuring that ergodic random walks converge exponentially fast to a single global stationary equilibrium.",
    "essence_ja": "非負・既約な遷移行列は正の錐を内部へ縮小写像するため、ペロン＝フロベニウスの定理により厳密に正の成分を持つ唯一の最大固有ベクトルが存在し、いかなる初期状態からのランダムウォークも単一の定常分布へと指数収束する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Google's original PageRank web-search algorithm (modeling a random web surfer with damping α = 0.85 so the billion-page hyperlink graph becomes strictly positive and primitive, converging via power iteration to the unique Perron authority eigenvector).",
        "detail_ja": "Google検索を創業したPageRankアルゴリズム（数十億Webページのリンク行列にランダムジャンプ減衰率 α=0.85 を加えることで厳密に正の既約マルコフ行列を構成し、べき乗法で唯一のペロン定常重要度ベクトルを高速算出）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Markov Chain Monte Carlo (MCMC—Metropolis–Hastings, Gibbs, and Hamiltonian Monte Carlo) sampling high-dimensional Bayesian posteriors by engineering a Markov kernel whose unique stationary distribution equals the target distribution π(x); Reinforcement Learning MDP stationary policies.",
        "detail_ja": "マルコフ連鎖モンテカルロ法（MCMC：メトロポリス・ヘイスティングス法やギブスサンプリングにおいて目標事後分布を唯一の定常分布に持つエルゴード遷移核を設計し高次元ベイズ推論を実現）、強化学習MDPの定常分布。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Detailed balance W(i→j)e^{−βE_i} = W(j→i)e^{−βE_j} guaranteeing relaxation of master equations to the unique Boltzmann–Gibbs thermal equilibrium; Kramers–Wannier transfer-matrix dominant eigenvalue determining the exact free energy of 1D and 2D Ising spin lattices.",
        "detail_ja": "統計力学マスター方程式の詳細釣り合い条件から唯一のボルツマン＝ギブス熱平衡分布への緩和を保証する原理、およびイジング磁性模型の転送行列（Transfer Matrix）の最大ペロン固有値による熱力学自由エネルギー厳密解。"
      },
      {
        "domain": "econ_fin",
        "detail": "Leontief Input–Output national economic matrices (Hawkins–Simon / Perron–Frobenius productivity condition ρ(A) < 1 ensuring positive gross outputs satisfy consumer demand), credit-rating migration matrices, and systemic interbank contagion centrality.",
        "detail_ja": "レオンチェフ産業連関分析（経済全体の投入係数行列のペロン最大固有値 ρ(A) < 1 が全産業で正の生産水準を達成できるホーキンス＝サイモン条件を与える）、信用格付遷移行列、金融機関システミックリスク中心性。"
      },
      {
        "domain": "bio_med",
        "detail": "Leslie age-structured population projection matrices in ecology (whose Perron eigenvalue λ₁ gives exact asymptotic population growth rate and eigenvector gives stable age pyramid), plus continuous-time Markov ion-channel gating and molecular conformational folding.",
        "detail_ja": "数理生態学のレスリー年齢構造人口行列（ペロン最大固有値が長期個体群成長率を、正固有ベクトルが安定年齢ピラミッドを決定）、イオンチャネル開閉やタンパク質折り畳みのマルコフ状態モデル。"
      }
    ]
  },
  "shannon_coding": {
    "essence": "High-dimensional sphere-packing concentration allows suitably chosen codewords in n-dimensional space to maintain non-overlapping noise spheres at any transmission rate R below channel capacity C = max I(X; Y), driving decoding error exponentially to zero without sacrificing throughput.",
    "essence_ja": "高次元空間における確率集中と球充填の幾何学により、通信路容量 C = max I(X;Y) 未満のいかなる伝送速度 R でも雑音球が重ならない符号配置が存在し、速度を落とさぬままブロック長とともに誤り率を限りなくゼロへ漸近できる。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Capacity-approaching Turbo codes, Low-Density Parity-Check (LDPC) codes, and Arikan's Polar codes operating in 5G NR smartphones, Wi-Fi 6/7, DVB-S2 satellite links, and optical fiber backbones within fractions of a decibel of the Shannon–Hartley limit C = B log₂(1 + SNR).",
        "detail_ja": "シャノン限界 C = B log₂(1+S/N) のわずか数十分の1デシベル手前まで迫る5Gスマートフォン・Wi-Fi 6/7・光海底ケーブルの実用誤り訂正符号（LDPC低密度パリティ検査符号・Polar符号・ターボ符号）。"
      },
      {
        "domain": "earth_astro",
        "detail": "Deep-space telemetry from Voyager 1 & 2, Mars rovers, and James Webb Space Telescope (recovering crisp planetary images across billions of kilometers at picowatt signal powers buried beneath cosmic thermal noise via Reed–Solomon / Convolutional / LDPC codes).",
        "detail_ja": "ボイジャー深宇宙探査機・火星ローバー・JWST宇宙望遠鏡の極微弱テレメトリ通信（数十億km彼方から熱雑音レベル以下に埋もれて届くピコワット信号を畳み込み・リード＝ソロモン・LDPC符号で無誤り復元）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Reed–Solomon finite-field polynomial codes recovering damaged QR codes (tolerating up to 30% area loss), RAID-6 cloud server erasure coding, ECC DRAM cosmic-ray bit-flip protection, and NAND flash SSD controllers.",
        "detail_ja": "最大30%が汚損・欠損しても完全復元するQRコードのリード＝ソロモン有限体多項式符号、データセンターRAID-6/分散ストレージ消失訂正符号、宇宙線ソフトエラーを防ぐサーバーECCメモリとSSDコントローラ。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Quantum Error Correction (Shor 9-qubit, Steane, and Surface codes) extending Shannon's subspace redundancy to protect fragile quantum superpositions against both bit-flip X and phase-flip Z decoherence below the fault-tolerant threshold.",
        "detail_ja": "量子誤り訂正符号（ショア符号・スタビライザー表面符号：複製不可能定理の制約下でシャノンの冗長部分空間の思想をヒルベルト空間へ拡張し、ビット反転と位相反転デコヒーレンスを同時訂正して誤り耐性量子計算を実現）。"
      },
      {
        "domain": "bio_med",
        "detail": "Information-theoretic analysis of the 64-codon genetic code (degeneracy minimizing single-nucleotide mutation damage to amino-acid hydrophobicity), DNA archival data storage, and neural spike-train mutual-information capacity in sensory neuroscience.",
        "detail_ja": "64コドン遺伝暗号の誤り耐性構造解析（1塩基突然変異によるアミノ酸性質変化を最小化する縮退配置）、合成DNAデジタルデータ長期保存の誤り訂正設計、視神経・聴覚神経スパイク列の情報伝送容量評価。"
      }
    ]
  },
  "wallpaper_aperiodic": {
    "essence": "Compatibility between lattice translations and discrete rotations restricts periodic 2D symmetries to 2-, 3-, 4-, and 6-fold axes (yielding 17 wallpaper groups), whereas higher-dimensional cut-and-project slices and local matching rules produce 5-fold Penrose and single-tile 'einstein' aperiodic order without translational repeats.",
    "essence_ja": "格子並進と両立する回転対称性は結晶学的制限により 2, 3, 4, 6 回回転に限られ平面周期文様をちょうど17群に限定する一方、高次元格子の無理数断面射影や局所接合規則は5回対称ペンローズタイルや単一形状「アインシュタイン」非周期秩序を生み出す。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "2D surface crystallography (graphene p6mm, MoS₂ p3m1, LEED/STM crystal surface classification via the 17 plane groups, extended to 230 3D Fedorov space groups in X-ray diffraction) alongside Dan Shechtman's discovery of 5-fold icosahedral quasicrystals modeled mathematically by Penrose's aperiodic tiling.",
        "detail_ja": "グラフェン（p6mm）等の2次元物質・結晶表面を完全分類する17平面群（3次元では230空間群となり全結晶X線構造解析の基盤）、およびペンローズ非周期タイリングが数学的に予言していた5回対称「準結晶」（2011年ノーベル化学賞）の原子配列解明。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Twisted bilayer graphene moiré quasicrystals and 2D photonic/phononic quasicrystal waveguides (exhibiting isotropic omnidirectional photonic bandgaps impossible in low-symmetry periodic lattices), plus topological crystalline insulator band classifications across the 17 wallpaper groups.",
        "detail_ja": "ねじれ二層グラフェン等のモアレ準結晶とトポロジカル結晶絶縁体の17平面群バンド分類、およびペンローズ準結晶配置により従来の周期格子より等方的な完全フォトニックバンドギャップを実現する光結晶デバイス。"
      },
      {
        "domain": "art_music",
        "detail": "Alhambra palace Moorish mosaics and traditional Japanese Edo Kumiko and kimono patterns (realizing the 17 wallpaper groups), M. C. Escher's interlocking tessellations, and the 2023 'Hat' and 'Spectre' aperiodic monotiles applied to non-repeating architectural facade and acoustic panel layouts.",
        "detail_ja": "アルハンブラ宮殿のイスラム幾何学装飾・日本の伝統組子細工や江戸小紋・エッシャーのだまし絵（17文様群の芸術的結晶）、および2023年発見の単一非周期タイル「ハット／スペクター」による継ぎ目反復のない建築ファサード・音響拡散パネル設計。"
      },
      {
        "domain": "cs_algo",
        "detail": "Hao Wang's domino tiling problem: because Turing-machine space-time histories encode into local tile-matching rules, deciding whether an arbitrary finite prototile set tiles the plane is undecidable—providing the computational origin of aperiodic tilings—alongside Wang-tile procedural texture synthesis in 3D graphics.",
        "detail_ja": "王（Wang）のドミノ問題（チューリング機械の計算履歴がタイルの接合規則に符号化できるため「与えられたタイル集合で平面を敷き詰められるか」が計算決定不能となり非周期タイリングの発見を生んだ計算機科学的起源）、およびゲームCGの非反復Wangタイルテクスチャ自動生成。"
      }
    ]
  },
  "godel_incompleteness": {
    "essence": "Encoding syntax and proof trees as natural numbers (Gödel numbering) enables any sufficiently rich consistent formal arithmetic to construct self-referential statements asserting their own unprovability, permanently separating semantic mathematical truth from finite axiomatic derivability.",
    "essence_ja": "論理式と証明手続きを自然数の算術へと符号化（ゲーデル数化）することで、自然数論を含む無矛盾な公理系内部に「私自身は証明できない」と述べる自己言及命題が構成され、意味論的真理が単一の有限公理系からの形式証明を永遠に超え出ることを証明した。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Conceptual precursor to Alan Turing's 1936 universal stored-program computer (Gödel numbering established that 'code is data') and Rice's Theorem proving that no static compiler analyzer or malware detector can soundly and completely decide all non-trivial semantic runtime properties.",
        "detail_ja": "ゲーデル数化によって「論理式・プログラムというコードそのものを数値データとして処理できる」ことを史上初めて示しノイマン型プログラム内蔵コンピュータとチューリング機械を直結させたほか、完全かつ健全な万能バグ検知静的解析器が原理的に作れない（ライスの定理）根拠を与える。"
      },
      {
        "domain": "math_bridge",
        "detail": "Concrete mathematical independence phenomena: Continuum Hypothesis (Cohen's forcing + Gödel's constructible universe L), Goodstein's sequence and Paris–Harrington combinatorial theorems (true statements about natural numbers unprovable in Peano Arithmetic, requiring higher set-theoretic ordinals ε₀).",
        "detail_ja": "連続体仮説のZFC独立性（ゲーデルの構成可能宇宙Lとコーエンの強制法）、およびグッドスタイン数列やパリス＝ハリントン組合せ定理のような「自然数についての真なる定理でありながらペアノ算術では証明不能で高次順序数 ε₀ を要する」具体例の発見。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Cubitt–Perez-Garcia–Wolf (2015) undecidability of the Quantum Spectral Gap Problem: embedding aperiodic Wang tilings and Turing machines into 2D quantum spin-lattice Hamiltonians proves that whether a material is gapped (insulating) or gapless (conducting) in the thermodynamic limit can be undecidable in ZFC.",
        "detail_ja": "量子多体系のスペクトルギャップ決定不能性定理（2015年 Nature：2次元量子スピン格子ハミルトニアンに計算過程を埋め込むことで、熱力学極限で物質がエネルギーギャップを持つ絶縁体かギャップレス金属かがZFC公理系から決定不能になり得ることを証明）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Design architecture of modern AI-assisted formal theorem provers (Lean 4, Coq, Isabelle/HOL) and SMT solvers (Z3): separating decidable complete fragments (Presburger arithmetic, Tarski real-closed fields) from undecidable arithmetic requiring heuristic search or stronger type universes.",
        "detail_ja": "自動定理証明器・SMTソルバ（Z3, Lean 4, Isabelle）の設計指針（不完全性を持たず完全決定可能なプレスブルガー加算算術や実閉体タルスキ理論と、探索・高階型宇宙を要する一般算術との厳密な境界画定）。"
      }
    ]
  },
  "halting_problem": {
    "essence": "Feeding a putative universal termination detector into a diagonal wrapper that loops iff predicted to halt produces an inescapable logical contradiction, delineating the hard boundary of algorithmic computability and yielding Chaitin's incompressible halting probability Ω.",
    "essence_ja": "「停止すると判定されたら無限ループし、しないと判定されたら即停止する」対角線プログラムに自身のコードを食わせることで万能停止判定器の矛盾を導き、アルゴリズムで解ける問題と解けない問題の絶対的境界（および圧縮不能な停止確率 Ω）を確定した。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Compiler optimization, static program verification, and cybersecurity boundaries: dead-code elimination, memory-leak absence, malware behavioral equivalence, and smart-contract termination cannot be decided universally for arbitrary Turing-complete code—motivating bounded gas limits (Ethereum EVM), eBPF kernel verifiers (restricting unbounded loops), and abstract interpretation.",
        "detail_ja": "コンパイラ最適化・マルウェア完全検知・デッドロック検証の理論限界を示し、イーサリアム等のスマートコントラクトにおける「Gas上限による強制停止」やLinuxカーネルeBPF検証器における「非有界ループ禁止設計」の直接の技術的根拠となっている。"
      },
      {
        "domain": "cs_ai",
        "detail": "Kolmogorov Complexity K(x) and Solomonoff Universal Induction (the mathematical gold standard of Occam's Razor and lossless MDL compression: exact K(x) is uncomputable by reduction from the Halting Problem, motivating practical neural/LZ compression approximations).",
        "detail_ja": "コルモゴロフ複雑性 K(x) とソロモノフ普遍帰納推論（オッカムの剃刀と最短記述長MDL原理の究極の数学的定式化であり、真の最短プログラム長 K(x) が停止性問題により計算不能であるため近似圧縮・統計学習モデルが不可欠となる理論基盤）。"
      },
      {
        "domain": "phys_classical",
        "detail": "Undecidability in classical dynamical systems and cellular automata: Conway's Game of Life, Rule 110, 3D stationary Euler fluid trajectories (Turing-complete fluid flows), and ray tracing among reflective mirrors admit long-term reachability questions formally equivalent to the Halting Problem.",
        "detail_ja": "コンウェイのライフゲーム・1次元セルオートマトンRule 110・3次元定常オイラー流体方程式（チューリング完全な流線軌道）において、「初期状態から特定の最終状態へ到達するか」が停止性問題と同値で計算不能になる物理的帰結。"
      },
      {
        "domain": "math_bridge",
        "detail": "Basis for Matiyasevich's negative solution to Hilbert's 10th Problem (no general algorithm decides whether arbitrary multivariate integer polynomial Diophantine equations P(x₁,...,x_k) = 0 have integer solutions), Novikov–Boone word-problem undecidability for finitely presented groups, and algorithmic unrecognizability of 4-manifolds.",
        "detail_ja": "ヒルベルト第10問題の否定的解決（マチャセビッチの定理：任意の整数係数多変数代数方程式 P=0 の整数解有無を判定する万能アルゴリズムは存在しない）、群の語の問題や4次元多様体同相判定の決定不能性を導く還元元。"
      }
    ]
  },
  "curry_howard": {
    "essence": "Identifying logical propositions with data types, constructive proofs with executable functional programs, proof normalization (cut-elimination) with program evaluation, and logical connectives with categorical products/exponentials fuses mathematical logic, software engineering, and category theory into a single discipline.",
    "essence_ja": "「命題＝データの型」「構成的証明＝その型を持つプログラム」「証明の簡約化＝プログラムの実行計算」「論理結合子＝カルテシアン閉圏の対象構成」という完全な3重同型により、数理論理学・プログラミング言語・圏論を一つの言語に統合する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Type systems of modern programming languages (Rust, Haskell, OCaml, Scala, TypeScript, Swift: sum and product algebraic data types correspond to disjunction and conjunction, generics ∀ to universal quantification, and Rust's affine ownership borrow-checker to Girard's Linear Logic preventing data races and use-after-free bugs at compile time) alongside formal verification in Lean 4, Coq, and Agda (CompCert verified C compiler, seL4 microkernel).",
        "detail_ja": "現代プログラミング言語（Haskell, OCaml, TypeScript, Swiftの代数的データ型と多相型、およびジラールの線形論理を応用してメモリ二重解放やデータ競合をコンパイル時に根絶するRustの所有権型システム）、さらにCoq/Lean 4による航空宇宙用無バグCコンパイラCompCertやseL4 OSカーネルの完全形式検証。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Formally verified cryptographic primitives and smart contracts: Project Everest / Fiat-Crypto / HACL* (verified in F* and Coq via dependent types and shipped inside Chrome, Firefox, Linux kernel, and TLS 1.3 so buffer-overflow and carry-bug exploits are mathematically impossible).",
        "detail_ja": "依存型証明支援系（Coq, F*）から抽出された完全検証済み暗号実装（Fiat-CryptoやHACL*：Chrome, Firefox, LinuxカーネルのTLS楕円曲線暗号コードとして実際に全世界で稼働し、桁上がりバグやメモリ脆弱性が数学的にゼロであることを保証）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Categorical Quantum Mechanics (Abramsky–Coecke monoidal dagger categories and ZX-calculus): because quantum states obey the No-Cloning and No-Deleting theorems (unlike classical Cartesian categories), replacing intuitionistic logic with Linear Logic yields type-safe quantum programming languages (Quipper, QWIRE) that reject qubit cloning at compile time.",
        "detail_ja": "圏論的量子力学と量子プログラミング言語（量子ビットの複製不可能定理はカルテシアン圏の対角コピー射の不在＝線形論理に正確に対応するため、線形型システムにより量子状態の不正コピーをコンパイル時に型エラーとして排除）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Neuro-symbolic AI for mathematics and code synthesis (AlphaProof, LeanDojo, formal verification workflows): coupling Large Language Models to Lean 4's dependent-type kernel filters out invalid reasoning steps because an incorrect proof fails to type-check.",
        "detail_ja": "AI自動定理証明・形式コード生成（AlphaProof等とLean 4の融合：大規模言語モデルが生成した推論を依存型チェッカで即座に検算することで、AIのハルシネーション＝論理破綻を100%排除する神経記号ハイブリッド基盤）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Voevodsky's Homotopy Type Theory (HoTT) and Univalent Foundations (interpreting types as topological spaces, terms as points, identity proofs a =_A b as continuous paths, and equivalent structures as identified), alongside constructive proof mining that extracts explicit algorithmic bounds from proofs.",
        "detail_ja": "ヴォエヴォドスキーのホモトピー型理論（HoTT／一価基礎論：型を位相空間、等号証明を空間内の連続経路と同一視し「同型な構造は等しい」を公理化）、および構成的証明から具体的計算アルゴリズムを自動抽出するプログラム抽出理論。"
      }
    ]
  },
  "prime_number_theorem": {
    "essence": "Euler's product ζ(s) = ∏_p(1 − p^{−s})^{−1} converts discrete prime multiplication into an analytic complex function whose non-vanishing on Re(s) = 1 proves that primes thin out with smooth logarithmic regularity π(x) ~ x / ln x despite wild local unpredictability.",
    "essence_ja": "オイラー積 ζ(s) = ∏(1−p^{−s})^{−1} が離散的な素数の積を複素解析関数へと変換し、直線 Re(s)=1 上にゼータの零点が存在しないという解析的性質から、個々は不規則に見える素数の密度が巨視的には滑らかな対数法則 π(x) ~ x/ln x に従うことを導く。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Guaranteed abundance of cryptographic primes for RSA, Diffie–Hellman, and Elliptic-Curve key generation: near N = 2^{2048}, roughly 1 in every ln(2^{2048})/2 ≈ 710 odd integers is prime, allowing key generators to sample fresh primes rapidly from a pool of roughly 10^{613} candidates.",
        "detail_ja": "RSA・DH鍵生成の成立保証（2048ビット整数付近でも奇数約710個に1個という高い頻度で素数が存在するため乱数試行で瞬時に素数鍵を生成でき、かつ総数は約 10^{613} 個に達するため他者と素数が偶然一致する危険が皆無となる）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Runtime complexity bounds of number-theoretic algorithms (Eratosthenes/Atkin sieves, AKS deterministic primality test, General Number Field Sieve sub-exponential factoring L_N[1/3, c] governed by smooth-number Dickman densities derived from PNT) and randomized fingerprinting primes in Karp–Rabin string search.",
        "detail_ja": "一般数体篩法（GNFS）の準指数時間計算量評価（滑らかな数の密度解析）、カープ＝ラビン高速文字列検索のランダム素数法選択、素数テーブルのメモリ割り当て設計。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Partition-function asymptotics of the primon gas and number-theoretic Hagedorn phase transitions: modeling primes as bosonic oscillator modes of energy E_p = ℏω ln p links the Prime Number Theorem to high-temperature Weyl asymptotic density of states via Tauberian theorems.",
        "detail_ja": "素数エネルギー準位 ln p を持つ量子ボース気体（プライモン気体）の状態密度漸近評価（タウバー型定理を通じて素数定理と統計力学における高温状態密度のワイル漸近公式が完全に対応する）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Template for Chebotarev's density theorem in algebraic number fields, Selberg's trace formula and the Prime Geodesic Theorem counting closed geodesics on hyperbolic surfaces (with length spectrum ~ e^L / L), and analytic number theory.",
        "detail_ja": "代数体の素イデアル分布を支配するチェボタレフ密度定理、および双曲多様体上の閉測地線（カオス周期軌道）の個数が素数定理と全く同じ漸近形 ~ e^L/L に従う「素測地線定理（セルバーグ跡公式）」の原型。"
      }
    ]
  },
  "noether_theorem": {
    "essence": "Every continuous differentiable symmetry of an action functional S = ∫L dt automatically annihilates the divergence of a canonical current along Euler–Lagrange trajectories, forging an exact one-to-one correspondence between continuous Lie symmetries and physical conservation laws.",
    "essence_ja": "作用汎関数 S = ∫L dt を不変に保つ連続微分可能な変換（リー群対称性）が存在するとき、オイラー＝ラグランジュ運動方程式を満たすあらゆる軌道上で対応するカレントの発散が恒等的にゼロとなり、「連続対称性と保存則の完全な1対1対応」を生み出す。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Unifies the three classical conservation laws of mechanics as consequences of spacetime symmetries: time-translation invariance yields conservation of energy, spatial-translation homogeneity yields conservation of linear momentum, and SO(3) rotational isotropy yields conservation of angular momentum.",
        "detail_ja": "古典力学の三大保存則の真の起源を統一解明（時間の並進不変性⇒エネルギー保存則、空間の並進一様性⇒運動量保存則、空間のSO(3)回転等方性⇒角運動量保存則）。"
      },
      {
        "domain": "phys_em",
        "detail": "Global U(1) electromagnetic gauge phase invariance ψ → e^{iα}ψ of charged matter actions directly yields local electric charge conservation ∂ρ/∂t + ∇·J = 0; electromagnetic field stress-energy tensor conservation yields radiation pressure and optical angular momentum.",
        "detail_ja": "荷電粒子ラグランジアンのU(1)大域位相ゲージ対称性 ψ → e^{iα}ψ から電荷保存の連続の式 ∂ρ/∂t + ∇·J = 0 を導出、また電磁場作用の時空並進・回転対称性から光子の運動量（放射圧）と角運動量保存を導出。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Noether's Second Theorem for infinite-dimensional local gauge symmetries (spacetime diffeomorphisms in General Relativity yield covariant Bianchi identities ∇_μ T^{μν} = 0 and clarify why expanding FLRW cosmology lacks global time-translation energy conservation; SU(3)×SU(2)×U(1) Yang–Mills gauge symmetries determine Standard Model color and electroweak currents).",
        "detail_ja": "ネーターの第二定理（局所無限次元対称性：一般相対論の時空微分同相不変性からビアンキ恒等式とエネルギー運動量共変保存 ∇_μ T^{μν}=0 を導き膨張宇宙で全エネルギーが保存しない理由を解明、さらに素粒子標準模型のSU(3)×SU(2)×U(1)ゲージ対称性と色荷・弱アイソスピン保存を規定）。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Particle-relabeling diffeomorphism symmetry of ideal Lagrangian fluids yields Kelvin's circulation conservation, Ertel's potential vorticity conservation (governing jet streams, hurricanes, and Rossby waves in meteorology/oceanography), and magnetohydrodynamic helicity conservation.",
        "detail_ja": "流体粒子の「ラベル付け替え対称性」から導かれるエルテルの渦位（ポテンシャル渦度）保存則およびケルビン循環保存則（地球気象の偏西風ジェット気流・台風・海洋ロスビー波を支配する流体力学最大の保存量）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Ward–Takahashi and Slavnov–Taylor identities (the quantum path-integral incarnation of Noether's theorem ensuring renormalizability and massless photons in QED/QCD), plus Goldstone's theorem predicting massless Nambu–Goldstone bosons (phonons, magnons, pions) whenever a continuous Noether symmetry breaks spontaneously.",
        "detail_ja": "場の量子論のワード＝高橋恒等式（量子ゆらぎを含めてゲージくりこみ可能性と光子質量ゼロを保証する量子版ネーター定理）、および連続対称性の自発的破れからフォノン・マグノン・パイ中間子を予言する南部＝ゴールドストーンの定理。"
      },
      {
        "domain": "eng_signal",
        "detail": "Variational integrators and Discrete Mechanics (Marsden–West discrete Noether theorem): discretizing the Lagrangian action directly rather than the ODE preserves discrete momentum and symplectic structure over long-time integrations in robotics, molecular dynamics, and spacecraft attitude simulations.",
        "detail_ja": "変分数値積分器（離散ネーターの定理：運動方程式ではなく作用積分そのものを離散化することで、ロボット制御・分子動力学・人工衛星姿勢シミュレーションにおいて運動量・角運動量を数百万ステップ後も丸め誤差レベルで厳密保存）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Geometric Deep Learning, Equivariant Neural Networks (E(3)-equivariant AlphaFold/NequIP molecular force fields), and Hamiltonian/Lagrangian Neural Networks that bake Noether conservation laws directly into AI physics surrogates.",
        "detail_ja": "幾何学的深層学習（E(3)同変グラフニューラルネットワークによる分子動力学ポテンシャルNequIPやタンパク質構造予測、およびネーター保存則をネットワーク構造自体に組み込むラグランジアン／ハミルトニアン・ニューラルネットワーク）。"
      }
    ]
  },
  "brouwer_fixed_point": {
    "essence": "Because the boundary sphere S^{n−1} is not a continuous retract of the solid ball D^n (detected by homology/homotopy H_{n−1}(S^{n−1}) = Z ≠ 0), every continuous self-map f : K → K of a compact convex set must leave at least one point unmoved: f(x*) = x*.",
    "essence_ja": "中身の詰まった球体 D^n から境界球面 S^{n−1} への連続レトラクションがホモロジー群の障害（穴の有無）によって不可能であるため、コンパクト凸集合からそれ自身へのいかなる連続写像 f も必ず不動点 f(x*) = x* を少なくとも1つ持つ。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Foundation of landmark existence theorems in mathematical economics: John Nash's 1950 proof that every finite strategic game possesses a mixed-strategy Nash Equilibrium (on a product of simplices) and Arrow–Debreu's proof of Walrasian General Competitive Equilibrium clearing supply and demand across markets simultaneously (via Kakutani's fixed-point theorem).",
        "detail_ja": "ノーベル経済学賞を2度支えた核心定理：ジョン・ナッシュによる「あらゆる有限戦略ゲームにおける混合戦略ナッシュ均衡の存在証明」、およびアロー＝ドブリューによる「全市場の需要と供給を同時に一致させるワルラス一般競争均衡価格の存在証明」（角谷の不動点定理経由）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Scarf's simplicial pivoting algorithm computing numerical economic equilibria via Sperner's Lemma (the combinatorial avatar of Brouwer's theorem), Papadimitriou's PPAD complexity class characterizing the computational hardness of finding Nash/Brouwer fixed points, and topological impossibility of wait-free distributed consensus (FLP / Herlihy–Shavit).",
        "detail_ja": "シュペルナーの補題（組合せ版ブラウワー定理）を用いたスカーフの市場均衡数値計算アルゴリズム、不動点・ナッシュ均衡計算の複雑性クラスPPADの定義、および分散システムの待機なし合意不可能性定理。"
      },
      {
        "domain": "math_bridge",
        "detail": "Infinite-dimensional Schauder and Leray–Schauder fixed-point theorems in Banach spaces: a central analytical tool proving solution existence for nonlinear elliptic and parabolic PDEs, stationary Navier–Stokes viscous fluid flows, and Peano's ODE existence theorem.",
        "detail_ja": "無限次元バナッハ空間へ拡張されたシャウダー／ルレイ＝シャウダーの不動点定理（定常ナビエ＝ストークス粘性流体方程式や非線形楕円型偏微分方程式、ペアノの常微分方程式の解の存在証明を牽引する解析学の主力エンジン）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Deep Equilibrium Models (DEQs: infinite-depth weight-tied neural networks solved directly as fixed points z* = f_θ(z*, x)), multi-agent Reinforcement Learning Markov game equilibria, and recurrent neural network steady-state attractors.",
        "detail_ja": "無限層の深層ニューラルネットワークを不動点方程式 z* = f_θ(z*, x) として定式化し省メモリで逆伝播学習する Deep Equilibrium Models（DEQ）、およびマルチエージェント強化学習の均衡解存在保証。"
      },
      {
        "domain": "earth_astro",
        "detail": "Continuous vector-field zero / stationary point guarantees on compact regions (coupled with Hairy Ball / Poincaré–Hopf theorems, guaranteeing calm-wind cyclonic eyes and amphidromic zero-tide nodal points in ocean basins).",
        "detail_ja": "連続場における停留点の存在保証（ポアンカレ＝ホップ定理と並び、大気循環における無風の台風の目や海洋潮汐の無潮点＝アンフィドロミック点の存在を位相幾何学的に保証）。"
      }
    ]
  },
  "four_color": {
    "essence": "Planar Euler curvature forces unavoidable local configurations among dual triangulation graphs, which Appel–Haken (1976) and Gonthier's Coq formalization (2005) proved reducible so every planar map is 4-colorable—inaugurating computer-assisted and formally machine-verified mathematics.",
    "essence_ja": "オイラーの多面体公式が課す平面グラフの平均次数制約から「不可避配置集合」を抽出し、それらすべてが可約であることを計算機と形式証明支援系Coqで完全検証することで全平面地図の4色塗り分けを証明し、機械検証数学の時代を切り開いた。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Graph coloring in optimizing compilers (Chaitin's register allocation models interfering CPU variables as graph vertices so k-colorability assigns variables to k hardware registers without unnecessary memory spills), conflict-free parallel job scheduling, and Gonthier's 2005 Coq formalization advancing machine-checked proof engineering.",
        "detail_ja": "コンパイラのレジスタ割り当て最適化（生存期間が重なる変数をグラフの隣接頂点として彩色しCPU物理レジスタへの詰め込みを最適化）、並列タスクの排他スケジューリング、およびゴンティエによるCoq完全形式証明（現代の形式検証ソフトウェア工学のマイルストーン）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Cellular base-station and Wi-Fi channel frequency allocation (assigning non-interfering carrier frequencies across adjacent planar coverage cells) and Goldreich–Micali–Wigderson Zero-Knowledge Proofs for Graph 3-Colorability (demonstrating possession of an NP-hard 3-coloring without revealing individual vertex colors).",
        "detail_ja": "携帯電話基地局・Wi-Fiアクセスポイントの周波数チャネル割当（隣接セル間の電波干渉を防ぐグラフ彩色）、およびグラフ3彩色問題のNP完全性を利用したゼロ知識証明プロトコル（色を一切明かさずに塗り分け知識だけを証明）。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Tutte chromatic polynomial P(G, q) as the zero-temperature antiferromagnetic q-state Potts model partition function in statistical mechanics (established by Fortuin–Kasteleyn and Baxter on 2D lattices, where q = 4 marks the critical threshold of 2D Potts phase transitions).",
        "detail_ja": "統計力学のq状態反強磁性ポッツ（Potts）模型の絶対零度分配関数（グラフ彩色多項式＝タット多項式そのものと一致し、2次元格子ではまさに q = 4 が連続相転移と一次相転移を分かつ臨界状態数となる物理的対応）。"
      },
      {
        "domain": "art_music",
        "detail": "Cartographic GIS automatic map styling, VLSI printed-circuit-board mask coloring (Multiple Patterning Lithography in sub-7nm semiconductor fabrication partitions dense layout polygons across 2-, 3-, or 4-color photomasks), and constraint-satisfaction solvers.",
        "detail_ja": "GISデジタル地図の自動配色、最先端半導体製造のマルチパターニング・リソグラフィ（微細回路パターンを干渉しない3〜4枚の露光フォトマスクへグラフ彩色分割するEDA技術）、数独などの制約充足ソルバ。"
      }
    ]
  },
  "banach_tarski": {
    "essence": "Because the 3D rotation group SO(3) contains a free non-abelian subgroup F₂ (unlike amenable 1D/2D Euclidean motions), invoking the Axiom of Choice partitions a solid ball into five non-measurable pieces that reassemble rigidly into two identical balls—proving rigorously why physical volume cannot extend to all subsets of R³.",
    "essence_ja": "1・2次元と異なり3次元回転群 SO(3) が非可換自由群 F₂ を含む（従順群でない）ため、選択公理を用いて球体を5個のルベーグ非可測集合へ分解・剛体回転させるだけで元の球が2個に複製でき、「すべての部分集合に体積を定義することは原理的に不可能である」ことを証明した。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Foundational motivation for Lebesgue Measure Theory, Borel σ-algebras, and von Neumann's theory of Amenable Groups (introduced by von Neumann in 1929 to explain why paradoxical decompositions fail in 1D and 2D yet occur in 3D), leading to Kazhdan's Property (T) and expander graph theory.",
        "detail_ja": "ルベーグ測度論とボレルσ加法族の必然性を決定づけたほか、1・2次元と3次元の違いを解明するためにフォン・ノイマンが創始した「従順群（Amenable Group）」の理論からカジュダンの性質(T)・ラマヌジャン拡大グラフへと発展した数学史的大転換点。"
      },
      {
        "domain": "cs_algo",
        "detail": "Margulis–Sullivan–Lubotzky–Phillips–Sarnak optimal Expander Graphs: resolving Ruziewicz's finitely-additive measure uniqueness problem on S² via non-amenable spectral gaps yielded explicit Ramanujan expander networks used in fault-tolerant routing, derandomization, and linear-time LDPC codes.",
        "detail_ja": "球面上の有限加法的測度の一意性（バナッハ＝タルスキーの精密化であるルジエヴィッチ問題）を非従順群のスペクトルギャップで解決した研究から、通信網・LDPC誤り訂正符号・疑似乱数生成を支える最適「ラマヌジャン拡大グラフ」が誕生した。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Foundations of quantum probability and path integrals: confirms why quantum probability measures (Gleason's theorem on Hilbert-space projections) and Wiener/Feynman functional measures must restrict observables to measurable σ-algebras, and why classical continuum space cannot be naively treated as an arbitrary set-theoretic dust of points below the Planck scale.",
        "detail_ja": "量子確率論（グリーソンの定理）や経路積分において物理的観測事象を可測ボレル集合に制限すべき数学的根拠、およびプランク長以下のミクロ極限で時空を単なる無限点集合の剛体パズルとみなせない物理的示唆。"
      }
    ]
  },
  "yoneda_lemma": {
    "essence": "Embedding any locally small category C fully and faithfully into its presheaf category [C^{op}, Set] via X ↦ Hom(−, X) proves that a mathematical object is determined up to unique isomorphism entirely by the morphisms mapping into (or out of) it.",
    "essence_ja": "任意の対象 X を「他者から X への射の集合関手 Hom(−, X)」へと忠実充満に埋め込むことで、対象の内的実体を覗かずとも他対象との関係性の総体だけで対象が同型を除き一意に決定されることを保証する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Grothendieck's 'Functor of Points' formulation in modern Algebraic Geometry and Topology: defining schemes, moduli spaces (Hilbert and Picard schemes), algebraic groups, and Eilenberg–MacLane classifying spaces BG not by coordinate patches, but directly as representable functors characterized up to unique isomorphism via Yoneda's lemma.",
        "detail_ja": "グロタンディークによる現代代数幾何・トポロジーの定式化（「点関手」アプローチによりスキーム・モジュライ空間・代数群・分類空間 BG を座標方程式ではなく表現可能関手として定義し、米田の補題から普遍対象の一意性を導く）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Continuation-Passing Style (CPS) compiler optimizations, Codensity/Yoneda functor fusion in Haskell and Scala (reducing O(n²) left-associated monadic tree traversals to single-pass O(n) via Nat(Hom(A, −), F) ≅ F(A)), and Reynolds's parametric polymorphism ('Theorems for Free').",
        "detail_ja": "関数型言語コンパイラ（Haskell, Scala等）の継続渡しスタイル（CPS変換）および米田／余密度モナド最適化（Nat(Hom(A,−), F) ≅ F(A) を利用して O(n²) かかる木構造・リスト結合を1パスの O(n) へ自動融合）とパラメトリック多相の自由定理。"
      },
      {
        "domain": "cs_ai",
        "detail": "Distributional semantics in Large Language Models and Graph Neural Networks (formalizing Firth's principle 'you shall know a word by the company it keeps' categorically, where token representations and relational database schemas are characterized by contextual morphism embeddings).",
        "detail_ja": "大規模言語モデル（LLM）やグラフニューラルネットワークの分布意味論の圏論的定式化（「単語の意味はその周囲の文脈関係の総体で決まる」という埋め込み表現原理および圏論的リレーショナルデータベース設計）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Algebraic Quantum Field Theory (Haag–Kastler net of local observables) and Topological Quantum Field Theory (Atiyah–Segal functorial cobordism), where spacetime excitations and particle sectors are characterized relationally through natural transformations of local measurement algebras.",
        "detail_ja": "代数的場の量子論（ハーグ＝カストラー局所観測量ネット）および関手的位相的場の理論（TQFT：粒子や時空領域の状態を内部構造ではなくコボルディズム射・測定関手の自然変換として関係論的に記述）。"
      }
    ]
  },
  "gelfand_stone_duality": {
    "essence": "Every commutative C*-algebra is isometrically *-isomorphic to continuous functions C₀(X) on its maximal-ideal spectrum X (and every Boolean algebra to clopen sets of a Stone space), establishing an exact duality between topological spaces and commutative observable algebras that extends to noncommutative quantum spaces.",
    "essence_ja": "すべての可換C*環はその極大イデアル空間 X 上の連続関数環 C₀(X) と等距離同型であり（ブール代数はストーン空間と双対）、「幾何学的空間」と「観測量の代数」を完全に同一視することで、非可換C*環をそのまま「量子空間」として扱う道を開いた。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Algebraic formulation of Quantum Mechanics and Alain Connes's Noncommutative Geometry: classical phase space X corresponds to the commutative observable algebra C₀(X), whereas canonical quantization [x, p] = iℏ replaces C₀(X) with a noncommutative C*-algebra realized on Hilbert space via the GNS (Gelfand–Naimark–Segal) construction; also underlies noncommutative Quantum Hall geometry.",
        "detail_ja": "量子力学とアラン・コンヌの非可換幾何学の基礎（古典相空間＝可換関数環 C₀(X) を非可換C*環へ置き換えることが量子化の本質であり、GNS構成定理によって任意の非可換C*環がヒルベルト空間上の作用素環として実現され、非可換ブリルアン帯により乱れた系の量子ホール効果も解明）。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Connes–Chamseddine Noncommutative Standard Model deriving Einstein–Hilbert gravity coupled to Yang–Mills–Higgs fields from a spectral action Tr f(D/Λ) on an 'almost-commutative' spacetime M₄ × F, alongside Algebraic QFT in curved spacetime (formulating Hawking black-hole radiation rigorously without a unique global vacuum state).",
        "detail_ja": "コンヌ＝シャムセディンの非可換幾何学標準模型（連続時空と有限非可換空間の積上のスペクトル作用からアインシュタイン重力とヒッグス・ゲージ場を統一導出）、および一意な真空が存在しない曲がった時空でのホーキング放射を厳密定式化するGNS代数的場の量子論。"
      },
      {
        "domain": "cs_algo",
        "detail": "Stone duality in formal program semantics and verification: Abramsky's 'Domain Theory in Logical Form' relates denotational state spaces of concurrent and probabilistic programs to modal and propositional program logics (where predicate transformers correspond contravariantly to continuous state maps).",
        "detail_ja": "プログラミング言語の表示的意味論と形式検証（ストーン双対性に基づくアブラムスキーの「論理形式の領域理論」により、プログラムの状態遷移空間とホーア論理・様相論理の述語変換子を完全に双対翻訳）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Direct model for Grothendieck's affine scheme duality (Commutative Rings^{op} ≃ Affine Schemes: R ↔ Spec R), Stone–Čech compactification βX, and spectral theory of normal Hilbert-space operators via continuous functional calculus f(T).",
        "detail_ja": "グロタンディークが可換環 R とアフィンスキーム Spec(R) の反変圏同値を構築する手本となったほか、ストーン＝チェック・コンパクト化や自己共役作用素の連続関数計算 f(T) を支える関数解析の基本定理である。"
      }
    ]
  },
  "ito_feynman_kac": {
    "essence": "Because Brownian paths fluctuate on scale dW_t ~ √dt so (dW_t)² = dt is non-negligible, Itô's chain rule acquires a second-order curvature drift ½σ²f''(X_t)dt—forging Feynman–Kac's exact bridge between random diffusion paths and deterministic parabolic/Schrödinger PDEs.",
    "essence_ja": "ブラウン運動は微小時間 dt に √dt スケールで激しく震えるため二乗項 (dW_t)² = dt が消えずに残り、伊藤の連鎖律に2階微分の曲率項 ½σ²f''dt が生じることで、確率微分方程式のランダム経路平均と決定論的な熱・拡散偏微分方程式がファインマン＝カッツの定理で完全一致する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Black–Scholes–Merton derivative pricing PDE: applying Itô's lemma to an option V(S_t, t) on geometric Brownian asset dynamics dS_t = μS_t dt + σS_t dW_t eliminates the stochastic dW_t term via delta-hedging and converts option valuation into a deterministic backward heat equation (or risk-neutral Feynman–Kac expectation).",
        "detail_ja": "世界のデリバティブ金融市場を動かしたブラック＝ショールズ＝マートン方程式（株価の幾何ブラウン運動に伊藤の公式を適用しデルタヘッジでランダム項 dW_t を完全消去することでオプション価格を逆時間熱方程式へと帰着させ、ファインマン＝カッツの定理によりリスク中立モンテカルロ価格評価と一致させたノーベル賞理論）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Score-Based Generative Diffusion Models (Song et al. SDE framework underlying DALL·E, Midjourney, Stable Diffusion, Sora, and AlphaFold 3): forward data corruption dX_t = f dt + g dW_t is inverted via Anderson's reverse-time Itô SDE dX_t = [f − g²∇_x log p_t(X_t)]dt + g dW̄_t and its associated Probability Flow ODE.",
        "detail_ja": "現代生成AIの主役であるスコアベース拡散モデル（Stable Diffusion, Sora, AlphaFold 3：データをノイズ化する順方向伊藤SDEに対し、アンダーソンの逆時間伊藤SDE公式を用いてニューラルネットが学習したスコア ∇log p_t でノイズから高精細画像・分子立体構造を逆生成）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Euclidean (imaginary-time t = −iτ) rigorous formulation of Quantum Mechanics via the Feynman–Kac Wiener measure: Diffusion Quantum Monte Carlo (DMC) computes ground-state energies of many-electron molecules and solids by evolving ensembles of branching Brownian walkers.",
        "detail_ja": "ファインマン経路積分の虚時間（ユークリッド時間）厳密化と拡散量子モンテカルロ法（DMC：多電子シュレーディンガー方程式の基底状態エネルギーを、ポテンシャルに応じて増殖・消滅するブラウン運動粒子のファインマン＝カッツ期待値として高精度計算）。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Langevin and Fokker–Planck equations governing colloidal Brownian particles in optical tweezers, Kramers thermal barrier-escape reaction rates, and stochastic thermodynamics (Jarzynski non-equilibrium free-energy equality).",
        "detail_ja": "光ピンセット中のコロイド粒子や非平衡ゆらぎを記述するランジュバン確率微分方程式とフォッカー＝プランク方程式の双対性、化学反応のクラマース熱活性化脱出速度、ジャルジンスキー非平衡自由エネルギー等式。"
      },
      {
        "domain": "eng_signal",
        "detail": "Continuous-time Kalman–Bucy filtering and Kushner–Zakai nonlinear stochastic filtering PDEs tracking spacecraft, missiles, and autonomous drones under continuous sensor and wind-gust white noise.",
        "detail_ja": "連続時間カルマン＝ビューシー・フィルタおよびザカイ確率偏微分方程式（突風外乱や連続センサ白色雑音を受ける宇宙機・航空機・自律ロボットの最適状態推定制御）。"
      },
      {
        "domain": "bio_med",
        "detail": "Kimura's neutral theory of molecular evolution (Wright–Fisher diffusion approximation computing fixation times of genetic mutations via backward Kolmogorov/Feynman–Kac equations) and noisy Hodgkin–Huxley / Ornstein–Uhlenbeck neuronal membrane spike thresholds.",
        "detail_ja": "木村資生の分子進化の中立説（集団内の突然変異遺伝子の固定確率と固定時間を拡散近似・後向きコルモゴロフ方程式で解明）およびシナプス雑音下の神経細胞発火閾値モデル。"
      }
    ]
  },
  "cook_levin_pcp": {
    "essence": "Encoding nondeterministic polynomial-time Turing computations into Boolean circuit clauses proves SAT is NP-complete, while the PCP Theorem arithmetizes proofs via finite-field error-correcting polynomials so any valid NP witness can be verified with high confidence by inspecting only O(1) random bits.",
    "essence_ja": "任意の非決定性多項式時間計算をブール論理式（SAT）へ帰着させることで普遍的なNP完全問題を特定し、さらにPCP定理が証明を有限体上の誤り訂正多項式へ変換することで、長大な証明であっても定数ビットのランダム検査で高い信頼度をもって検証できることを示す。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Succinct Non-Interactive Arguments of Knowledge (zk-SNARKs, zk-STARKs, Plonk, Halo2) used in Ethereum Layer-2 rollups (Starknet, zkSync, Polygon) and privacy protocols: built on the PCP Theorem and Interactive Oracle Proofs so light clients verify large batches of transactions in milliseconds by spot-checking polynomial commitments.",
        "detail_ja": "次世代ブロックチェーン（Ethereum Layer-2 ZKロールアップ：Starknet, zkSync等）やゼロ知識認証を駆動する zk-SNARKs / zk-STARKs（PCP定理の多項式低次数テストを暗号技術へ直結させ、数百万件の計算の正当性をわずか数ミリ秒の抜き打ち検査で数学的に証明）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Modern CDCL SAT/SMT solvers (MiniSat, Kissat, Z3) verifying microprocessor hardware designs, OS package dependency resolution, and automated planning, alongside hardness-of-approximation theorems (such as Håstad's PCP result proving MAX-3SAT cannot be approximated beyond 7/8 + ε in polynomial time unless P = NP).",
        "detail_ja": "産業用SAT/SMTソルバ（Z3等によるCPU回路設計のバグ検証・OSパッケージ依存解決・自動スケジューリング）、およびPCP定理が切り開いた「近似困難性理論」（P≠NPならばMAX-3SATは最適解の 7/8 を超える近似すら多項式時間不可能であることの厳密証明）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Combinatorial spectrum auctions (FCC radio-wave auctions solving NP-hard winner determination via integer programming/SAT), airline crew & vehicle-routing logistics (TSP/VRP), and computational mechanism design.",
        "detail_ja": "電波周波数オークションの勝者決定問題、航空会社クルー乗務割・物流配送計画（巡回セールスマン問題TSPや配車問題VRP）における厳密ソルバと近似保証アルゴリズムの設計指針。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Statistical physics of disordered spin glasses and phase transitions in random k-SAT: finding ground-state energies of 3D Ising spin glasses is NP-complete, while Mézard–Parisi's replica-symmetry-breaking cavity method characterizes the clause-density satisfiability threshold α_c ≈ 4.267 of random 3-SAT.",
        "detail_ja": "スピングラス統計力学とランダムk-SATの相転移（3次元イジング・スピングラスの基底状態探索がNP完全となる一方、パリのノーベル物理学賞「レプリカ対称性の破れ・キャビティ法」から3-SAT充足可能性相転移閾値 α_c ≈ 4.267 とSurvey Propagationソルバが誕生）。"
      }
    ]
  },
  "fermat_modularity": {
    "essence": "Wiles and Taylor–Wiles proved that every semistable elliptic curve over Q is modular—matching its mod-p Galois representation deformations to Hecke algebras of modular forms—so Frey's elliptic curve y² = x(x − a^p)(x + b^p) attached to a hypothetical Fermat counterexample reduces via Ribet's level-lowering theorem to a weight-2 level-2 cusp form that does not exist.",
    "essence_ja": "有理数体上の楕円曲線のガロア表現が必ず上半平面の保型形式（モジュラー形式）と一致するという谷山＝志村予想をガロア変形環 R = T 定理で証明し、フェルマー方程式の反例が導くフライ楕円曲線を「存在し得ないレベル2のカスプ形式」へと追い詰めて350年の難問に終止符を打った。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Taylor–Wiles patching and R = T modularity-lifting methods advanced modern arithmetic geometry, leading to the proof of the full Taniyama–Shimura–Weil Modularity Theorem (Breuil–Conrad–Diamond–Taylor), Serre's Modularity Conjecture (Khare–Wintenberger), and the Sato–Tate Conjecture.",
        "detail_ja": "ワイルズが発明したガロア表現のモジュラー性持ち上げ（R=T定理とテイラー＝ワイルズ・パッチング法）が現代数論を一変させ、谷山＝志村予想の完全解決、セールのモジュラー性予想、佐藤＝テイト予想の連続解決を引き起こした巨大な理論エンジン。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Structural foundation for Elliptic-Curve Cryptography (ECDSA/Ed25519 securing TLS 1.3, Signal, and cryptocurrencies) and isogeny-based cryptography: point counting #E(F_p) = p + 1 − a_p (Schoof–Elkies–Atkin algorithm using modular polynomials Φ_ℓ) and modular-curve Goppa error-correcting codes attaining Tsfasman–Vlăduț–Zink bounds above the Gilbert–Varshamov bound.",
        "detail_ja": "TLS 1.3・Signal・ビットコインを守る楕円曲線暗号の位数計算アルゴリズム（モジュラー多項式を用いるSEA法で素数法 p での点数 p+1−a_p を高速決定）、およびモジュラー曲線から構成され古典的ギルバート＝バルシャモフ限界を超える代数幾何誤り訂正符号。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Modular invariance SL(2, Z) and elliptic-curve / Calabi–Yau modularity in String Theory and black-hole microstate counting: weight-k modular forms and arithmetic attractor varieties govern exact Bekenstein–Hawking quantum entropy degeneracies of supersymmetric black holes and Type IIB S-duality.",
        "detail_ja": "超弦理論のSL(2, Z)モジュラー不変性・S双対性、および超対称ブラックホールのベッケンシュタイン＝ホーキング量子エントロピー（微視的状態数の母関数がモジュラー形式・楕円曲線アトラクタ多様体で厳密記述される数論的弦理論）。"
      }
    ]
  },
  "poincare": {
    "essence": "Evolving a 3-manifold's Riemannian metric via Hamilton's Ricci Flow ∂g_{ij}/∂t = −2R_{ij} with Perelman's W-entropy surgical neck-pinches smooths arbitrary 3D topologies into Thurston's eight canonical homogeneous geometries, proving that every closed simply connected 3-manifold is homeomorphic to the 3-sphere S³.",
    "essence_ja": "3次元多様体の計量を熱方程式のように滑らかに均すハミルトンのリッチフロー ∂g/∂t = −2Ric にペレルマンのエントロピー単調量と特異点外科手術を組み合わせることで、任意の3次元宇宙をサーストンの8つの標準幾何へと分解し、穴のない閉3次元空間が3次元球面 S³ に限られることを証明した。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Physical connection with Quantum Field Theory and Cosmology: Friedan identified Ricci Flow in 1980 as the 1-loop renormalization-group (RG) β-function flow of 2D nonlinear sigma models in string theory (with Perelman's F-functional corresponding to the string dilaton effective action), while Thurston's eight geometries classify candidate global spatial topologies tested against Cosmic Microwave Background observations.",
        "detail_ja": "実はリッチフロー自体が超弦理論・非線形シグマ模型のくりこみ群（RG）ベータ関数フローとして物理学で独立発見されており（ペレルマンのF汎関数はディラトン有効重力作用そのもの）、さらにサーストンの幾何化定理が「我々の住む3次元宇宙空間の可能な大域トポロジー8分類」を与えCMB観測による宇宙形状探査の理論基盤となった。"
      },
      {
        "domain": "eng_signal",
        "detail": "Computational Ricci Flow in 3D Computer Graphics, CAD, and Medical Imaging (Gu–Yau discrete surface and volumetric Ricci flow): evolving scanned 3D meshes to constant curvature produces low-distortion canonical parameterizations for virtual colonoscopy polyp detection, 3D surface registration, and sensor-network routing.",
        "detail_ja": "計算機リッチフローの工学・医療応用（3DCG・CADメッシュおよび大腸CT内視鏡画像・脳表スキャンデータに対し離散リッチフローを流すことで曲率を均一化し、歪みのない標準座標系を生成して大腸ポリープ自動検出や3D顔認証を実現）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Ollivier–Ricci curvature and Discrete Ricci Flow on graphs and complex networks: detecting community structure in biological and social networks and mitigating 'over-squashing' bottlenecks in Graph Neural Networks (GNNs) by rewiring negatively curved bottleneck edges in analogy with Ricci-flow surgery.",
        "detail_ja": "グラフニューラルネットワーク（GNN）と複雑ネットワーク解析における離散リッチフロー（負曲率ボトルネック辺をペレルマンの外科手術さながらに組み替えてGNNの情報詰まりOver-squashingを解消し、生体・SNSネットワークのコミュニティ構造を自動抽出）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Advanced Geometric Analysis: Perelman's monotonicity formulas and optimal-transport reduced volume enabled Brendle–Schoen's Differentiable Sphere Theorem, Bamler's higher-dimensional Ricci flow compactness theory, and the geometric classification of knot complements and 3-manifold groups.",
        "detail_ja": "幾何解析学の発展を推進（ペレルマンの最適輸送・縮約体積・単調性公式が微分可能球面定理の解決や高次元リッチフロー理論を生み、結び目補空間を含む3次元多様体トポロジーの分類を確立）。"
      }
    ]
  },
  "atiyah_singer": {
    "essence": "For any elliptic differential operator D on a compact manifold, the analytic index dim ker(D) − dim ker(D*) (net count of zero-mode solutions to a PDE) equals a purely topological characteristic-class integral ∫_M ch(σ(D))Td(M), unifying analysis, differential geometry, and algebraic topology.",
    "essence_ja": "閉多様体上の楕円型微分作用素 D に対する方程式の独立解の個数差（解析的指数 dim ker D − dim ker D*）が、空間とベクトル束の特性類積分（位相的指数）と常に厳密に一致することを証明し、偏微分方程式の解析学と幾何とトポロジーを一本に貫いた。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Quantum chiral anomalies and gauge instantons in the Standard Model and String Theory: the Adler–Bell–Jackiw axial anomaly (governing neutral pion decay π⁰ → γγ) equals the Atiyah–Singer Dirac index in Yang–Mills instanton backgrounds, while Green–Schwarz anomaly cancellation via index theory constrained consistent superstring theories to 10 dimensions with gauge groups E₈ × E₈ or SO(32).",
        "detail_ja": "素粒子標準模型のカイラル量子アノマリーとヤン＝ミルズ・インスタントン（中性パイ中間子の2光子崩壊 π⁰→γγ を記述するABJアノマリーがディラック作用素のアティヤ＝シンガー指数に一致し、グリーン＝シュワルツのアノマリー相殺条件が超弦理論を10次元・ゲージ群 E₈×E₈ または SO(32) に絞り込んだ理論基盤）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Topologically protected zero-energy boundary and vortex modes in Condensed Matter Physics: graphene's half-integer Quantum Hall zeroth Landau level, Jackiw–Rebbi soliton fractional charges in polyacetylene, and Majorana zero modes bound to topological superconductor vortices remain stable against local perturbations because their net count is an Atiyah–Singer index.",
        "detail_ja": "グラフェンの異常量子ホール効果におけるゼロエネルギー・ランダウ準位の保護、トポロジカル絶縁体表面のディラック状態、およびトポロジカル超伝導渦糸に束縛されるマヨラナ・ゼロモード（摂動や不純物で消滅しない理由がアティヤ＝シンガー指数による位相的保護）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Unifies Gauss–Bonnet (de Rham operator d + d*), Riemann–Roch–Hirzebruch (Dolbeault operator ∂̄ + ∂̄* in complex algebraic geometry), and the Hirzebruch Signature Theorem, while laying groundwork for Donaldson's 4-manifold gauge theory, Seiberg–Witten invariants, and operator K-theory.",
        "detail_ja": "ガウス＝ボンネの定理・リーマン＝ロッホ＝ヒルツェブルフの定理・符号数定理を一挙に包含する大統一公式であり、さらにゲージ理論を逆輸入して4次元異種微分構造（エキゾチック R⁴）を発見したドナルドソン理論・サイバーグ＝ウィッテン理論を生んだ源泉。"
      }
    ]
  },
  "weil_conjectures": {
    "essence": "Grothendieck's étale cohomology and Deligne's 1974 proof endowed algebraic varieties over finite fields F_q with topological Betti cohomology groups acted on by Frobenius, proving that discrete equation solution counts #X(F_{q^n}) satisfy Poincaré duality and the exact Riemann Hypothesis |α_i| = q^{w/2}.",
    "essence_ja": "穴や連続変形が見えない有限体 F_q 上の代数多様体に「エタール・コホモロジー」というトポロジーの目を授け、フロベニウス自己準同型の固有値が厳密に |α_i| = q^{w/2}（有限体上のリーマン予想）を満たすことを証明して、離散方程式の解の個数評価に究極の精度を与えた。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Hasse–Weil bounds |#C(F_q) − (q + 1)| ≤ 2g√q governing Elliptic-Curve and Hyperelliptic-Curve Cryptography security, Algebraic-Geometry Goppa Error-Correcting Codes over curves with many rational points, and Deligne's Kloosterman/exponential-sum bounds guaranteeing low cross-correlation in CDMA and 5G wireless spreading sequences.",
        "detail_ja": "楕円曲線・超楕円曲線暗号の安全性を規定するハッセ＝ヴェイユ境界 |#C(F_q)−(q+1)| ≤ 2g√q、有理点を多数持つ曲線から作られる高性能な代数幾何誤り訂正符号、およびドリーニュの指数和（クルースターマン和）評価に基づくCDMA/5G無線拡散符号の低相関・擬似乱数性保証。"
      },
      {
        "domain": "cs_algo",
        "detail": "Explicit Ramanujan Expander Graphs (Lubotzky–Phillips–Sarnak) and derandomization / hashing constructions: proving that LPS graphs achieve the optimal spectral gap bound λ ≤ 2√(p−1) relies directly on Deligne's proof of the Weil Conjectures (via Ramanujan–Petersson bounds).",
        "detail_ja": "理論上最良のスペクトルギャップを持つ「ラマヌジャン拡大グラフ」（LPS構成）の証明そのものがドリーニュのヴェイユ予想解決（ラマヌジャン＝ピーターソン予想の解決）に立脚しており、高速通信ネットワーク・乱数削減アルゴリズム・暗号ハッシュ関数を支える。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Candelas–de la Ossa–Rodriguez-Villegas Calabi–Yau Mirror Symmetry over finite fields: counting F_{q^n}-rational points on quintic Calabi–Yau 3-folds via Weil zeta functions matches Picard–Fuchs periods of mirror string compactifications and Feynman-integral motives.",
        "detail_ja": "カラビ＝ヤウ多様体のミラー対称性と数論的弦理論（5次カラビ＝ヤウ3次元多様体の有限体上の有理点個数をヴェイユのゼータ関数で計算するとミラー双対多様体の周期積分と一致する現象、および高ループ素粒子ファインマン積分のモチーフ理論）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Gave birth to modern Algebraic Geometry: Grothendieck's schemes, sites, topoi, motives, l-adic étale cohomology, and Beilinson–Bernstein–Deligne perverse sheaves (key to geometric representation theory and Ngo's Fundamental Lemma).",
        "detail_ja": "ヴェイユ予想を解くためにグロタンディークが築いたスキーム・トポス・エタールコホモロジー・モチーフとドリーニュの偏屈層（Perverse Sheaves）が、現代の代数幾何・表現論・ゴ・バオ・チャウの基本補題解決すべての共通基盤となった。"
      }
    ]
  },
  "monstrous_moonshine": {
    "essence": "Borcherds proved Conway and Norton's conjecture that the Fourier coefficients of Klein's modular j-function (196884 = 1 + 196883, ...) are graded dimensions of an infinite-dimensional Monster Vertex Operator Algebra—the chiral symmetry algebra of a 24D Leech-lattice orbifold string theory acted upon by the ~8 × 10^{53}-element Monster simple group.",
    "essence_ja": "複素関数論のモジュラー j 関数の係数 196884 が約 8×10^{53} 個の元を持つ最大の散在型単純群「モンスター」の最小表現次元 196883 + 1 に一致する謎を、24次元リーチ格子上に巻かれたボソン弦の頂点作用素代数（VOA）の対称性としてボーチャーズが完全解明した。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "2D Conformal Field Theory (CFT), bosonic string compactification on the 24-dimensional Leech lattice R^{24}/Λ₂₄ orbifold, and Witten's 2007 proposal on pure AdS₃ quantum gravity (whose candidate extremal CFT partition function at central charge c = 24 is j(τ) − 744, relating Bekenstein–Hawking BTZ black-hole entropy to ln 196883), alongside Mathieu and Umbral Moonshine for K3 string compactifications.",
        "detail_ja": "24次元リーチ格子オービフォールド上のボソン弦理論と2次元共形場理論（CFT）、ウィッテンによる3次元純粋AdS量子重力理論のホログラフィック双対予想（中心電荷 c=24 の極限分配関数が j(τ)−744 となりBTZブラックホールのエントロピーがモンスター表現次元と一致）、およびK3曲面超弦理論のマシュー／アンブラル・ムーンシャイン。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Vertex Operator Algebras (VOAs) and Kac–Moody chiral algebras governing Fractional Quantum Hall edge modes, 2D critical Ising/Potts/WZW spin chains, and non-Abelian anyon braiding in topological condensed matter.",
        "detail_ja": "ムーンシャイン解決のために数学的厳密化が達成された頂点作用素代数（VOA）が、分数量子ホール効果のカイラル端状態、ウェス＝ズミノ＝ウィッテン（WZW）スピン鎖模型、非可換エニオン準粒子の融合則を記述する標準数学言語となった。"
      },
      {
        "domain": "math_bridge",
        "detail": "Unified three seemingly unrelated continents—Finite Simple Group classification (Monster group M), Modular Forms / Automorphic Functions, and Infinite-Dimensional Generalized Kac–Moody (Borcherds) Lie Algebras via denominator identities.",
        "detail_ja": "有限単純群分類の最大散在群（モンスター群）・保型形式論（モジュラー関数）・無限次元一般カッツ＝ムーディ（ボーチャーズ）リー環という3つの異なる領域を、頂点作用素代数と保型無限乗積公式によって結びつけた統合成果。"
      }
    ]
  },
  "green_tao": {
    "essence": "Even though primes have asymptotic density zero among integers, embedding primes inside a pseudorandom 'majorant' sieve weight allows a Transference Principle to lift Szemerédi's ergodic and combinatorial structure-versus-randomness theorem to sparse sets, proving that the primes contain arithmetic progressions of every finite length k.",
    "essence_ja": "素数は自然数の中で密度ゼロに薄まっていくにもかかわらず、素数を擬似ランダムな「優関数（篩の重み）」の中に埋め込む「転移原理（Transference Principle）」を発明することでセメレディの定理を疎集合へ拡張し、素数の中に任意の長さ k の等差数列が無数に存在することを証明した。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Cross-fertilization with Compressed Sensing (Candès–Romberg–Tao): techniques separating Fourier structure from incoherent pseudorandomness and L¹ transference helped establish Compressed Sensing, reducing clinical MRI acquisition times severalfold and advancing sparse reconstruction in radar and radio interferometry.",
        "detail_ja": "「フーリエ構造と擬似ランダム性の分離・疎な信号の再構成」という解析手法がキャンデス＝ロムバーグ＝タオの圧縮センシング（Compressed Sensing）の確立と連動し、臨床MRI撮像時間の大幅な短縮や電波天文学・レーダー画像再構成の高速化に寄与した。"
      },
      {
        "domain": "cs_algo",
        "detail": "Gowers uniformity norms U^k, higher-order Fourier analysis, and Dense Model Transference Theorems supporting sublinear Property Testing algorithms, Reed–Muller locally testable and decodable codes, and Impagliazzo–Trevisan–Tulsiani pseudorandomness and leakage-resilient cryptography.",
        "detail_ja": "証明の核であるガワーズ一様性ノルム・高次フーリエ解析・密モデル転移定理が計算機科学へ波及し、巨大データを全走査せず定数回サンプリングで検査する「性質テスト」、リード＝マラー局所復号符号、暗号の漏洩耐性・擬似乱数理論の基盤となった。"
      },
      {
        "domain": "math_bridge",
        "detail": "Combined Analytic Number Theory (Goldston–Pintz–Yıldırım prime sieves), Ergodic Theory on nilmanifolds (Host–Kra and Ziegler nilsequences), and Additive Combinatorics into a unified framework determining asymptotic counts for finite-complexity linear prime patterns.",
        "detail_ja": "解析的整数論（篩法）・エルゴード理論（べき零多様体上の力学系）・加法的組合せ論という3大分野を融合させ、素数の線形パターン全般を解明する現代加法的整数論の黄金時代を開いた。"
      }
    ]
  },
  "faltings_mordell": {
    "essence": "When an algebraic curve over Q has topological genus g ≥ 2 (two or more handles in its complex Riemann surface), Arakelov height bounds on moduli spaces of abelian varieties force its set of rational points C(Q) to be finite—contrasting with g = 0 (0 or infinitely many points) and g = 1 (a finitely generated abelian group).",
    "essence_ja": "有理数体上の代数曲線が定める複素リーマン面の穴の数（種数 g）が有理点集合の構造を規定し、g ≥ 2 のすべての曲線においてアラケロフ高さ理論とアーベル多様体のモジュライ剛性から有理数解が高々有限個に限定されることを示す。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Immediate corollary that Fermat's equation x^n + y^n = z^n (whose projective curve X^n + Y^n = 1 has genus g = (n−1)(n−2)/2 ≥ 3 for every n ≥ 4) admits at most finitely many coprime integer solutions for each exponent n ≥ 4—proved simultaneously alongside the Shafarevich and Tate Conjectures on abelian varieties and Galois representations.",
        "detail_ja": "n ≥ 4 のフェルマー曲線 X^n + Y^n = 1 は種数 g = (n−1)(n−2)/2 ≥ 3 を持つため、各 n ≥ 4 ごとにフェルマー方程式の互いに素な整数解が高々有限個に限られることを直ちに導き、あわせてアーベル多様体に関するシャファレヴィッチ予想とテイト予想を同時に解決した。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Explains why curve-based public-key cryptography centers on genus g = 1 Elliptic Curves (and small-genus Jacobians): g = 0 conics admit elementary rational parameterizations, whereas g ≥ 2 curves have only finitely many rational points on C(Q) and carry no group law directly, so g = 2, 3 hyperelliptic cryptosystems operate instead inside the g-dimensional Jacobian variety J(C).",
        "detail_ja": "公開鍵暗号において種数 g=1 の楕円曲線（または低種数ヤコビ多様体）が用いられる構造的理由を与える（g=0 は有理パラメータ表示に帰着し、g ≥ 2 の曲線自体は有理点が有限個で直接の群構造を持たないため、超楕円曲線暗号では g 次元ヤコビ多様体 J(C) 上で群演算を構成する）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Effective Chabauty–Coleman and Kim's non-abelian Chabauty p-adic integration methods: turning Faltings's qualitative finiteness theorem into explicit computer-algebra algorithms (in Magma and SageMath) that determine the complete finite list of rational points on suitable higher-genus curves.",
        "detail_ja": "ファルティングスの定性的有限性定理を計算可能なアルゴリズムへと進化させたシャボーティ＝コールマン法およびキムの非可換シャボーティp進積分法（数式処理システムSageMath/Magma上で高種数ディオファントス方程式の有理数解を漏れなく完全列挙する現代計算数論）。"
      }
    ]
  },
  "viazovska_packing": {
    "essence": "Constructing radially symmetric auxiliary functions from quasimodular Eisenstein series and Jacobi theta functions that satisfy exact sign inequalities and lattice-distance zeros in both physical space and Fourier space saturates the Cohn–Elkies linear programming bound, proving that the E₈ root lattice (in 8D) and the Leech lattice Λ₂₄ (in 24D) achieve the maximum possible sphere-packing density.",
    "essence_ja": "実空間とフーリエ空間の双方で符号不等式と格子距離での零点条件を満たす動径補助関数を準モジュラー形式から構成することで、コーン＝エルキース線形計画上界を等号で飽和させ、8次元 E₈ 格子と24次元リーチ格子が最密球充填であることを証明した。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Optimal Vector Quantization and Gaussian-Channel Lattice Coding in communications and machine learning: the 24D Leech lattice Λ₂₄ (closely linked to the 24-bit Golay error-correcting code used on Voyager 1 and 2) and the 8D E₈ Gosset lattice provide high coding gain in modems, speech/image compression, low-bit neural weight quantization (such as E₈-lattice 2-bit LLM quantization in QuIP#), and lattice cryptography.",
        "detail_ja": "ボイジャー探査機の深宇宙画像伝送に用いられた24ビット・ゴレイ誤り訂正符号と密接に関わるリーチ格子 Λ₂₄ および8次元 E₈ 格子による高効率通信路格子符号・音声画像ベクトル量子化、ならびに大規模言語モデルの重み量子化（E₈格子ベクトル量子化を用いる QuIP# 等）への応用。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Universal optimality of the E₈ and Leech lattices (Cohn–Kumar–Miller–Radchenko–Viazovska, 2022): proves that E₈ and Λ₂₄ minimize energy not only for hard-sphere packing, but simultaneously for every completely monotonic repulsive pair potential (including Coulomb, Yukawa, and inverse-power r^{−s} interactions) in statistical mechanics.",
        "detail_ja": "普遍的最適性（Universal Optimality）の証明（2022年：E₈格子とリーチ格子は剛体球の詰め込みが最密なだけでなく、クーロン力・湯川ポテンシャル・逆べき乗則 r^{−s} を含むあらゆる完全単調反発ポテンシャルに対して基底状態エネルギーを同時に最小化する結晶構造であることの証明）。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Mathematical parallel with the Conformal Bootstrap in Quantum Field Theory and String Theory (Hartman–Mazáč–Rastelli): Viazovska's modular linear-programming functionals correspond directly to extremal bootstrap functionals bounding operator scaling dimensions in 2D Conformal Field Theories and AdS₃ gravitational spectra, while E₈ × E₈ serves as the gauge lattice of heterotic string theory.",
        "detail_ja": "場の量子論・超弦理論における「共形ブートストラップ法」との数学的対応（準モジュラー補助関数による線形計画上界が2次元共形場理論CFTの演算子次元上界やAdS₃量子重力スペクトル評価の極値汎関数と対応し、また E₈×E₈ 格子自体がヘテロティック超弦理論のゲージ対称性を与える）。"
      }
    ]
  },
  "riemann_hypothesis": {
    "essence": "Because Riemann's explicit formula expresses prime-counting fluctuations π(x) − Li(x) as a superposition of oscillatory modes x^ρ / ρ over the non-trivial zeros ρ = β + iγ of ζ(s), having every non-trivial zero lie on the critical line Re(s) = 1/2 is equivalent to optimal square-root error cancellation O(√x ln x) in the distribution of primes.",
    "essence_ja": "リーマンの明示公式において素数分布の誤差項はゼータの非自明零点 ρ を振動数とする「素数の倍音」x^ρ/ρ の重ね合わせで表されるため、すべての零点が臨界線 Re(s)=1/2 上に並べば素数のゆらぎが理論最小の平方根オーダー O(√x ln x) に抑えられる。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Montgomery–Odlyzko Law and Quantum Chaos (Hilbert–Pólya spectral program): pair-correlation spacings between high Riemann zeta zeros match the Gaussian Unitary Ensemble (GUE) eigenvalue repulsion of chaotic Hermitian Hamiltonians without time-reversal symmetry (such as heavy atomic nuclei, magnetized quantum billiards, and Berry–Keating xp models).",
        "detail_ja": "モンゴメリ＝オドリズコ法則と量子カオス（ゼータ関数の高次零点間隔の統計分布が、重原子核のエネルギー準位や時間反転対称性を破った量子カオス系のランダム・エルミート行列GUE固有値反発分布と高い精度で一致し、ヒルベルト＝ポリアのスペクトル予想と量子統計物理を結びつける）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Deterministic polynomial-time algorithms conditional on the Generalized Riemann Hypothesis (GRH): under GRH, Miller's primality test runs deterministically in O((log n)⁴) time (testing witnesses ≤ 2(ln n)²), small primitive roots mod p exist within polylogarithmic bounds, and mixing bounds on Cayley graphs tighten substantially.",
        "detail_ja": "一般リーマン予想（GRH）のもとで保証される決定論的多項式時間アルゴリズム（GRHを仮定するとミラー素数判定法が乱数を用いない決定論的多項式時間 O((log n)⁴) となり、素数法 p の最小原始根探索も多項式対数時間で完了することが導かれる）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Fine-grained security calibration of prime-generation intervals, smooth-number sieving heuristics in RSA/Diffie–Hellman cryptanalysis, and explicit Ramanujan-type spectral bounds for cryptographic hash walks.",
        "detail_ja": "短区間内の素数存在保証による暗号鍵生成アルゴリズムの厳密評価、数体篩法などの暗号解読計算量見積もりの基礎となる滑らかな数（Smooth Numbers）の分布精度評価。"
      },
      {
        "domain": "math_bridge",
        "detail": "Central pillar of the Grand Riemann Hypothesis for all automorphic L-functions: hundreds of conditional theorems across analytic number theory—from Goldbach/Twin-Prime sieve error terms and class numbers of imaginary quadratic fields to Chebyshev prime-race biases—await its proof.",
        "detail_ja": "すべての保型L関数に対する一般・大リーマン予想の原型をなし、素数間隔の上界評価・虚二次体の類数評価・素数の剰余類偏り（チェビシェフのバイアス）など解析的整数論の多数の条件付き定理の前提となる未解決予想。"
      }
    ]
  },
  "bsd_conjecture": {
    "essence": "Conjectures an exact local-to-global correspondence on every elliptic curve E over Q: packaging finite-field solution counts #E(F_p) across all primes into the complex Hasse–Weil L-function L(E, s) yields an analytic function whose order of vanishing ord_{s=1} L(E, s) at s = 1 equals the algebraic rank r of the rational point group E(Q) ≅ Z^r ⊕ E_{tors}.",
    "essence_ja": "各素数 p を法とする局所的な解の個数を全素数にわたって束ねた解析的ハッセ・ヴェイユL関数 L(E, s) の s = 1 における零点の位数が、大域的な有理点群の自由階数（楕円曲線の代数的ランク r）に一致すると予想する局所・大域対応の基本問題。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Tunnell's Theorem and the classical Congruent Number Problem (characterizing which integers n—such as 5, 6, 7, or 157—occur as areas of rational-sided right triangles via positive rank r ≥ 1 on y² = x³ − n²x, linked under BSD to L(E_n, 1) = 0), alongside Gross–Zagier Heegner-point heights, Kolyvagin's Euler systems (proving BSD when analytic rank is 0 or 1), and Bhargava–Shankar average rank bounds.",
        "detail_ja": "古典的な「合同数問題」（面積が自然数 n で3辺がすべて有理数の直角三角形の存在を楕円曲線 y² = x³−n²x の正ランク条件へ帰着させ、タネルの定理と L(E_n, 1) = 0 によって判定する理論）、ならびに解析的ランク0および1の場合にBSD予想を証明したグロス＝ザギエ公式とコリヴァギンのオイラー系。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Elliptic-Curve Cryptography parameter analysis, pairing-based cryptography (BLS12-381 and BN254 zk-SNARK curves), and Rubin–Silverberg torus compression: arithmetic invariants appearing in BSD—including Tate–Shafarevich groups Ш(E), Frobenius traces a_p, and Weil/Tate pairings—inform security audits of cryptographic curves.",
        "detail_ja": "楕円曲線暗号およびゼロ知識証明用ペアリング曲線（BLS12-381等）の構造解析（BSD予想の主要項に現れるテイト＝シャファレヴィッチ群 Ш(E) やフロベニウス跡 a_p、ヴェイユ／テイト・ペアリングの算術が安全な暗号曲線設計と脆弱曲線排除の理論基盤をなす）。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Arithmetic attractors of black holes in Type IIB Calabi–Yau string compactifications (Moore): supersymmetric horizon attractor equations single out Complex-Multiplication elliptic curves and Calabi–Yau varieties whose special L-function values relate to horizon entropy and flux quantization.",
        "detail_ja": "超弦理論におけるブラックホール算術アトラクタ機構（ムーアの理論：超対称ブラックホールの事象の地平面モジュライが虚数乗法を持つ楕円曲線やカラビ＝ヤウ多様体を選び出し、L関数の中心特殊値がフラックス量子化やブラックホール熱力学と交差する最先端領域）。"
      }
    ]
  },
  "langlands_program": {
    "essence": "Langlands's Grand Unified Theory posits a vast functorial reciprocity matching discrete arithmetic representations of Galois groups Gal(Q̄/Q) (Number Theory & Algebraic Geometry) to infinite-dimensional automorphic spectral representations of reductive Lie/adelic groups G(A) (Harmonic Analysis & Spectral PDEs), bridged via identical L-functions.",
    "essence_ja": "方程式と素数の対称性を司る「ガロア群の表現（数論・代数幾何）」と、連続対称空間上の波動スペクトルを司る「簡約リー群の保型表現（調和解析・微分方程式）」が、L関数の一致を介して実は同じ対象の表と裏であるとする数学の大統一ロゼッタストーン。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Kapustin–Witten (2006) gauge-theory realization of Geometric Langlands: electric-magnetic S-duality (Montonen–Olive duality exchanging electric charge e with magnetic charge 2π/e and a Lie group G with its Langlands dual group ^LG, such as SO(2n+1) ↔ Sp(2n)) in 4D N = 4 supersymmetric Yang–Mills theory compactified on a Riemann surface derives the Geometric Langlands Correspondence as 2D mirror symmetry of Hitchin moduli spaces.",
        "detail_ja": "カパスチン＝ウィッテンによる幾何学的ラングランズ対応の超対称ゲージ理論的導出（4次元 N=4 超対称ヤン＝ミルズ理論における電磁気S双対性＝モンテネン＝オリーブ双対性がゲージ群 G をラングランズ双対群 ^LG へ変換し、リーマン面上のコンパクト化によってヒッチン・モジュライ空間のミラー対称性として幾何学的ラングランズ対応を与える）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Frenkel–Gaitsgory–Kazhdan–Vilonen and Geometric Langlands connections to Gaudin integrable quantum spin chains, critical-level Kac–Moody affine algebras, and conformal blocks in 2D Conformal Field Theory (where Hecke eigensheaves and opers encode quantum integrable energy spectra).",
        "detail_ja": "ゴーダン量子可積分スピン鎖模型および2次元共形場理論（CFT）との直結（臨界レベルのアフィン・カッツ＝ムーディ代数とオペラ（Opers）を通じた幾何学的ラングランズのヘッケ固有層が、そのまま量子可積分多体系のエネルギー固有状態を与えるフレンケルらの理論）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Unifying framework encompassing Quadratic Reciprocity, Abelian Class Field Theory, Wiles's modularity theorem for elliptic curves (GL₂ over Q), Sato–Tate equidistribution, Ngô Bảo Châu's Fundamental Lemma, Fargues–Scholze p-adic geometrization of local Langlands, and the 2024 proof of the unramified Geometric Langlands Conjecture by Gaitsgory and collaborators.",
        "detail_ja": "ガウスの平方剰余の相互法則からアーベル類体論・楕円曲線のモジュラリティ定理（GL₂対応）・佐藤＝テイト予想・ゴ・バオ・チャウの基本補題・ファルグ＝ショルツェの局所p進幾何化・2024年の不分岐幾何学的ラングランズ予想の証明までを統一的な視座で結ぶ研究計画。"
      },
      {
        "domain": "cs_algo",
        "detail": "Ramanujan Conjecture for GL_n automorphic forms (established over function fields by Lafforgue) yielding higher-dimensional Ramanujan Complexes—optimal spectral-expansion simplicial complexes applied to high-rate locally testable quantum LDPC codes and low-latency network routing.",
        "detail_ja": "GL_n 保型形式のラマヌジャン予想（ラフォルグによる関数体ラングランズ解決）から構成される高次元「ラマヌジャン複体」（拡大グラフを高次元単体複体へ拡張し、次世代の量子LDPC誤り訂正符号や超低遅延ネットワーク設計へ応用）。"
      }
    ]
  },
  "p_vs_np": {
    "essence": "Asks whether every problem whose solution can be efficiently verified in polynomial time O(n^k) (class NP) can also be solved from scratch in polynomial time (class P)—mathematically testing whether exhaustive exponential search can always be bypassed by hidden algebraic or geometric structure.",
    "essence_ja": "「答えを提示されれば多項式時間で正しさを検算できる問題（NP）」のすべてが、「白紙から答え自体を多項式時間で見つけ出せる問題（P）」に含まれるかを問い、指数爆発する組合せ探索を常にショートカットする普遍的構造が存在するか否かを裁く。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Complexity-theoretic foundation of modern cryptography (Impagliazzo's 'Five Worlds'): if P = NP, public-key cryptosystems (RSA, ECC, and lattice-based ML-KEM/Dilithium), symmetric-key recovery (such as AES-256 key search in NP), hash preimage resistance, and proof-of-work protocols would all admit polynomial-time breaks, leaving only information-theoretic schemes such as One-Time Pads and Quantum Key Distribution.",
        "detail_ja": "現代デジタル社会すべての暗号安全性の大前提（もし P=NP であればRSAや楕円曲線暗号のみならず耐量子格子暗号・AES共通鍵暗号の鍵逆算・SHA-256原像探索すら多項式時間で崩壊し、情報理論的なワンタイムパッドと量子鍵配送以外すべての現代暗号が消滅する）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Guides every software engineer and operations researcher daily: proving a problem NP-hard immediately stops futile quests for exact worst-case fast algorithms and redirects effort toward parameterized FPT algorithms, linear-programming relaxations, approximation ratios, and heuristic SAT/MIP solvers across VLSI chip layout, compiler optimization, and cloud scheduling.",
        "detail_ja": "世界中のアルゴリズム設計・ソフトウェア工学の羅針盤（直面した問題がNP困難と証明された瞬間に「全入力で高速・厳密なアルゴリズム探し」から「近似アルゴリズム・パラメータ化計算量FPT・整数計画/SATヒューリスティクス」へと開発戦略を即座に切り替えさせる）。"
      },
      {
        "domain": "bio_med",
        "detail": "3D de novo protein-folding energy minimization (Berger–Leighton NP-completeness of lattice HP protein models), maximum-parsimony phylogenetic tree reconstruction, and multiple sequence alignment—clarifying why biomolecular structure predictors such as AlphaFold rely on learned evolutionary representations and heuristics rather than exact worst-case combinatorial optimization.",
        "detail_ja": "タンパク質の自由エネルギー最小立体構造探索（格子モデルでのNP完全性）・系統樹最節約推定・多重配列アライメントの計算困難性を解明し、AlphaFoldのような深層学習ヒューリスティクスが不可欠となる理論的理由を与える。"
      },
      {
        "domain": "cs_ai",
        "detail": "NP-hardness of training minimal small neural networks (Blum–Rivest), exact Bayesian network inference, and formalizing automated proof discovery (as Gödel noted in his 1956 letter to von Neumann: verifying a formal proof of length n lies in P, so P = NP would imply polynomial-time decidability for finding bounded-length formal proofs).",
        "detail_ja": "最小ニューラルネットワーク学習や厳密ベイズ推論のNP困難性、および1956年にゲーデルがフォン・ノイマンへの手紙で指摘した「長さ n の数学的証明の検算は P に属するため、もし P=NP なら数学者のひらめき＝定理証明発見そのものが完全に高速自動化できてしまう」という知能の本質問題。"
      },
      {
        "domain": "math_bridge",
        "detail": "Circuit-complexity proof barriers (Baker–Gill–Solovay relativization, Razborov–Rudich Natural Proofs, Aaronson–Wigderson algebrization) and Mulmuley's Geometric Complexity Theory (GCT) approaching P versus NP (and algebraic VP versus VNP) via algebraic geometry and representation theory of GL_n.",
        "detail_ja": "相対化・自然な証明・代数化という3大証明障壁の発見と、それを突破すべく代数幾何とリー群表現論を用いて計算複雑性を攻撃するマルムリーの幾何学的複雑性理論（GCT）など純粋数学との新たな融合領域。"
      }
    ]
  },
  "thm_002": {
    "essence": "Gödel's 1929 Completeness Theorem proves that a first-order sentence holds semantically in every mathematical model satisfying axioms T (T ⊨ φ) if and only if it admits a finite step-by-step syntactic deduction from T (T ⊢ φ), matching model-theoretic truth across arbitrary structures with finite formal derivability.",
    "essence_ja": "公理系 T を満たす無限の数学的モデルの「すべて」において意味論的に真となる一階述語命題（T ⊨ φ）は、必ず T から有限ステップの機械的な記号推論規則だけで形式証明できる（T ⊢ φ）ことを保証し、無限の意味論と有限の構文論を完全に一致させた。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Theoretical soundness-and-completeness guarantee behind Automated Theorem Provers (Vampire, E, Prover9), Prolog logic programming, and first-order verification engines (Z3, cvc5): combined with Herbrand's theorem and Robinson's resolution calculus, valid first-order entailment T ⊨ φ is recursively enumerable so systematic proof search terminates in finite steps whenever entailment holds.",
        "detail_ja": "自動定理証明器（Vampire, E）・論理型言語Prolog・SMT検証器（Z3, CVC5）の動作保証基盤（エルブランの定理およびロビンソンの導出原理と結びつき、公理系から意味的に正しい仕様 T ⊨ φ に対しては有限ステップで終了する証明木が必ず存在することを保証）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Directly yields the Compactness Theorem and Löwenheim–Skolem Theorems of Model Theory: because any formal contradiction uses only finitely many axioms, Abraham Robinson constructed Nonstandard Analysis *R containing rigorous algebraic infinitesimals dx > 0, alongside Ax–Grothendieck transfer principles lifting results from finite fields to the complex numbers C.",
        "detail_ja": "モデル理論のコンパクト性定理を直ちに導き、アブラハム・ロビンソンによる「無限小 dx > 0 を厳密に含む超準解析 *R」の無矛盾構成を実現したほか、有限体上の性質を複素数体上の代数幾何へ一挙に移すアックス＝グロタンディークの定理などの強力な転移手法を生んだ。"
      },
      {
        "domain": "cs_ai",
        "detail": "Knowledge representation, relational SQL database query containment (where Codd's relational calculus corresponds to first-order logic over finite models), and ontology reasoning engines checking consistency of formal knowledge graphs.",
        "detail_ja": "知識表現オントロジー推論の健全性・完全性基盤、およびリレーショナルデータベース理論（コッドの関係論理＝一階述語論理に基づくSQLクエリ最適化と整合性検査）。"
      }
    ]
  },
  "thm_007": {
    "essence": "By formalizing the entire proof of his First Incompleteness Theorem inside Peano Arithmetic via Hilbert–Bernays–Löb provability conditions, Gödel proved Con(T) ⇒ T ⊬ Con(T): no consistent formal system strong enough to express basic integer arithmetic can ever prove its own consistency without ascending to a strictly stronger meta-system.",
    "essence_ja": "第一不完全性定理の証明手続きそのものを算術の内部で形式化（ヒルベルト＝ベルナイス＝レーブの証明可能性条件）することで、自然数論を含む無矛盾な公理系 T は「T 自身が矛盾を含まないこと Con(T)」を決して T 内部では証明できないことを示し、ヒルベルト計画に決定的な階層限界を画した。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Type-universe architecture of formal proof-assistant kernels (Lean 4, Coq/Rocq, HOL Light, MetaCoq): explains why Coq's CIC_ω type theory cannot prove the consistency of CIC_ω within CIC_ω itself, motivating a cumulative hierarchy of Type Universes (Type_0 : Type_1 : Type_2 : ...) in which the consistency of level k is proved at level k + 1.",
        "detail_ja": "形式証明支援系カーネル（Lean 4, Coq, MetaCoq）の「型宇宙階層 Type_0 : Type_1 : Type_2 …」がなぜ無限階層として設計されねばならないかの厳密な根拠（レベル k の型理論の無矛盾性は第二不完全性定理によりレベル k 自身では決して証明できず、必ず1段上のメタ宇宙 k+1 を要する）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Origin of Ordinal Proof Theory and Reverse Mathematics: Gentzen proved the consistency of Peano Arithmetic in 1936 using finitary methods augmented by transfinite induction up to Cantor's ordinal ε₀, while Large Cardinal axioms (inaccessible, measurable, and Woodin cardinals) order extensions of ZFC along a linear hierarchy of consistency strength.",
        "detail_ja": "順序数証明論と巨大基数公理階層の誕生（ゲンツェンが超限順序数 ε₀ までの帰納法を用いてペアノ算術の無矛盾性を外側から証明する道を拓き、現代集合論ではZFCを超える巨大基数公理群がまさに「どの体系の無矛盾性を証明できるか」の一直線の強さ尺度を形成）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Löb's Theorem (□(□P → P) → □P, the modal provability counterpart of Gödel's Second Incompleteness Theorem) in Algorithmic Game Theory and Program Equilibrium (Tennenholtz): mutually source-inspecting autonomous agents can achieve provable cooperation in the one-shot Prisoner's Dilemma via Löbian provability checks without infinite regress.",
        "detail_ja": "第二不完全性定理の様相論理的結晶である「レーブの定理」を用いたアルゴリズム・ゲーム理論（「プログラム均衡」：互いのソースコードを検証し合う自律AIエージェント同士が無限後退に陥らず単発囚人のジレンマで協調均衡を達成する数理モデル）。"
      }
    ]
  }
};
