window.MATH_ATLAS_APPS_03 = {
  "structure": {
    "essence": "Abstracting operations and invariants into algebraic structures reveals how symmetry governs conservation laws, quantized states, error-free communication, and high-dimensional computation.",
    "essence_ja": "演算と不変量を代数構造として抽象化することで、対称性が物理の保存則、量子状態、誤り訂正通信、高次元データ計算をいかに支配しているかを統一的に解き明かす。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Noether's theorem linking continuous symmetries to energy, momentum, and angular momentum conservation; principal-axis diagonalization of rigid-body inertia tensors; normal-mode decomposition of coupled harmonic oscillators.",
        "detail_ja": "連続対称性とエネルギー・運動量・角運動量保存則を結ぶネーターの定理、剛体の慣性テンソルの主軸対角化、連成調和振動子の基準振動（ノーマルモード）分解。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Hilbert-space state vectors and Hermitian observable operators; selection rules for atomic and nuclear transitions from rotational symmetry; topological phases of matter classified by symmetry-protected invariants.",
        "detail_ja": "ヒルベルト空間の状態ベクトルとエルミート観測量演算子、回転対称性に基づく原子・原子核遷移の選択則、対称性保護トポロジカル相（SPT相）の分類。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Lorentz and Poincaré spacetime symmetries; Standard Model SU(3)×SU(2)×U(1) local gauge invariance governing strong, weak, and electromagnetic interactions; Einstein stress-energy-momentum tensor algebra.",
        "detail_ja": "ローレンツ群・ポアンカレ群による時空対称性、強い力・弱い力・電磁力を支配する標準模型のSU(3)×SU(2)×U(1)局所ゲージ不変性、アインシュタイン方程式のエネルギー・運動量テンソル代数。"
      },
      {
        "domain": "chem_mat",
        "detail": "Molecular orbital classification and IR/Raman vibrational spectroscopy via point groups; 230 3D crystallographic space groups for X-ray diffraction; electronic band structures in periodic crystal lattices.",
        "detail_ja": "点群による分子軌道の分類と赤外・ラマン振動分光、X線回折構造解析を支える3次元結晶の230空間群、周期結晶格子における電子バンド構造理論。"
      },
      {
        "domain": "cs_ai",
        "detail": "Dense tensor contractions and matrix multiplications in GPU/TPU deep learning; geometric deep learning and equivariant neural networks preserving 3D rotational/permutation symmetries; SVD-based low-rank model compression.",
        "detail_ja": "GPU/TPU上の深層学習における高次元テンソル縮約と行列積、3次元回転や置換対称性を保つ同変ニューラルネットワーク（幾何学的深層学習）、特異値分解による低ランクモデル圧縮。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Elliptic-curve and finite-field group arithmetic in TLS/HTTPS public-key cryptography; lattice-based post-quantum encryption (ML-KEM/Kyber); Reed-Solomon and BCH algebraic error-correcting codes.",
        "detail_ja": "TLS/HTTPS公開鍵暗号を担う有限体・楕円曲線群の演算、耐量子格子暗号（ML-KEM/Kyber）、QRコードや衛星通信を守るリード・ソロモン符号およびBCH代数誤り訂正符号。"
      },
      {
        "domain": "eng_signal",
        "detail": "State-space linear control systems for aerospace autopilots; rigid-body SE(3) transformation matrices in robot kinematics and 3D computer graphics rendering pipelines; MIMO wireless precoding matrices.",
        "detail_ja": "航空宇宙オートパイロットの状態空間線形制御、ロボット運動学や3DCGレンダリングパイプラインにおける剛体変換群SE(3)の表現行列、MIMO無線通信のプリコーディング行列。"
      }
    ]
  },
  "str_equations": {
    "essence": "Equating balanced quantities translates unknown physical, chemical, or economic states into solvable algebraic constraints where invariance under identical operations isolates exact solutions.",
    "essence_ja": "釣り合う量を等号で結ぶことで、未知の物理量・化学量・経済状態を代数的な制約条件へと翻訳し、両辺への同一操作による不変性から厳密解を導き出す。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Static force and torque equilibrium equations for bridges, trusses, and levers; conservation of energy and momentum balance equations in elastic/inelastic collisions; ideal gas law state-variable solving.",
        "detail_ja": "橋梁・トラス構造やてこにおける力とモーメントの静力学つり合い方程式、弾性・非弾性衝突におけるエネルギーと運動量の保存方程式、状態方程式からの未知変数導出。"
      },
      {
        "domain": "phys_em",
        "detail": "Kirchhoff's current and voltage loop laws in DC/AC resistor networks; Wheatstone bridge resistance balancing for precision strain-gauge sensors; Ohm's law impedance matching in transmission lines.",
        "detail_ja": "直流・交流回路網におけるキルヒホッフの電流則・電圧則、精密ひずみゲージ計測に用いるホイートストンブリッジの抵抗平衡条件、オームの法則とインピーダンス整合計算。"
      },
      {
        "domain": "chem_mat",
        "detail": "Stoichiometric balancing of chemical reaction equations by atom conservation; acid-base titration equivalence point and Henderson-Hasselbalch buffer pH equations; chemical equilibrium mass-action balance.",
        "detail_ja": "原子数保存に基づく化学反応式の化学量論係数決定、酸塩基滴定の当量点計算とヘンダーソン・ハッセルバルヒ緩衝液pH方程式、質量作用の法則による化学平衡計算。"
      },
      {
        "domain": "econ_fin",
        "detail": "Supply-demand market-clearing price equilibrium; break-even volume and net present value (NPV) discount equations; double-entry accounting balance sheet identity (Assets = Liabilities + Equity).",
        "detail_ja": "需要と供給が一致する市場均衡価格の算出、損益分岐点売上高および正味現在価値（NPV）割引方程式、複式簿記の貸借対照表恒等式（資産＝負債＋純資産）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Constraint satisfaction solvers in UI layout engines (Cassowary algorithm in iOS Auto Layout); symbolic equation solving in computer algebra systems; unification equations in type inference compilers.",
        "detail_ja": "UIレイアウトエンジン（iOS Auto Layout等のCassowaryソルバ）における制約充足計算、数式処理システムでの記号方程式求解、コンパイラの型推論における単一化（ユニフィケーション）方程式。"
      },
      {
        "domain": "bio_med",
        "detail": "Pharmacokinetic steady-state drug dosage and clearance balance equations; Fick's principle for cardiac output estimation from oxygen consumption; alveolar gas exchange equilibrium.",
        "detail_ja": "薬物動態学における定常状態の投薬速度とクリアランス平衡式、酸素消費量から心拍出量を推定するフィックの原理、肺胞ガス交換の分圧平衡式。"
      }
    ]
  },
  "str_symmetry": {
    "essence": "Invariance under reflection, rotation, and translation constrains permissible physical responses, eliminates redundant degrees of freedom, and dictates geometric packing and wave interference patterns.",
    "essence_ja": "鏡映・回転・並進に対する不変性は、許容される物理応答を強く制限し、冗長な自由度を削減するとともに、空間充填や波動干渉の幾何学的パターンを決定する。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Symmetric boundary conditions simplifying beam deflection and drumhead vibration modes; chiral vs. achiral aerodynamic/hydrodynamic propeller wakes; bilateral symmetry in animal and vehicle locomotion stability.",
        "detail_ja": "対称境界条件による梁のたわみや太鼓膜振動モードの簡約化、プロペラ後流のキラリティ（鏡像非対称性）流体解析、動物や航空機における左右対称性と運動安定性。"
      },
      {
        "domain": "phys_em",
        "detail": "Method of image charges exploiting planar mirror symmetry in electrostatics; symmetrical waveguide modes and photonic crystal bandgaps; optical polarization rotation in chiral metamaterials.",
        "detail_ja": "静電場における鏡映対称性を利用した鏡像法（電気影像法）、対称導波管モードとフォトニック結晶のバンドギャップ、キラル・メタマテリアルにおける偏光回転（旋光性）。"
      },
      {
        "domain": "chem_mat",
        "detail": "Molecular chirality (enantiomers) governing drug receptor binding vs. toxicity; quasicrystal 5-fold Penrose aperiodic tilings (Shechtman); fullerene C60 icosahedral symmetry and honeycomb graphene lattices.",
        "detail_ja": "医薬品受容体への結合と毒性を分ける分子のキラリティ（鏡像異性体）、準結晶における5回対称ペンローズ非周期タイリング、フラーレンC60の正二十面体対称性とグラフェンのハニカム格子。"
      },
      {
        "domain": "bio_med",
        "detail": "Icosahedral viral capsid self-assembly (Caspar-Klug theory for adenoviruses and HIV); bilateral vs. pentamerous radial symmetry in developmental morphogenesis; homochirality of L-amino acids and D-sugars in life.",
        "detail_ja": "正二十面体ウイルスカプシドの自己組織化（Caspar-Klug理論）、発生生物学における左右相称と五放射相称の形態形成、生命におけるL-アミノ酸とD-糖のホモキラリティ。"
      },
      {
        "domain": "art_music",
        "detail": "Islamic girih geometric tilings and Alhambra mosaics; M.C. Escher's interlocking tessellations; retrograde, inversion, and transposition symmetries in J.S. Bach's contrapuntal fugues and serial music.",
        "detail_ja": "イスラム建築のギリフ幾何学タイルとアルハンブラ宮殿のモザイク、エッシャーの敷き詰め版画、J.S.バッハの対位法フーガや十二音技法における逆行・反行・移調の対称性。"
      },
      {
        "domain": "cs_ai",
        "detail": "Data augmentation via reflections and rotations in computer vision; translational weight-sharing in Convolutional Neural Networks (CNNs); symmetry-breaking heuristics in SAT solvers and combinatorial search.",
        "detail_ja": "画像認識における反転・回転データ拡張、畳み込みニューラルネットワーク（CNN）の並進重み共有、SATソルバや組合せ探索における対称性破壊（Symmetry Breaking）高速化。"
      }
    ]
  },
  "str_linear": {
    "essence": "Vectors encode multi-component states and directed quantities, while matrices represent linear superpositions and coordinate transformations that can be composed and parallelized at massive scale.",
    "essence_ja": "ベクトルは多成分の状態や向きを持つ量を表現し、行列は重ね合わせの原理と座標変換を記述することで、変換の合成と超並列計算を可能にする。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "3D force, velocity, and torque vector resolution in Newtonian mechanics; coupled spring-mass stiffness matrices; finite-element method (FEM) global structural stiffness matrices K·u = f.",
        "detail_ja": "ニュートン力学における3次元の力・速度・トルクのベクトル分解、連成ばね質量系の剛性行列、有限要素法（FEM）の構造解析における全体剛性マトリクス方程式 K・u = f。"
      },
      {
        "domain": "phys_em",
        "detail": "Nodal and mesh admittance/impedance matrix equations in SPICE circuit simulators; Jones and Mueller 2×2/4×4 matrices for polarized light propagation through lenses and waveplates; ABCD ray transfer matrices in laser cavities.",
        "detail_ja": "回路シミュレータSPICEの節点アドミタンス行列方程式、偏光光学素子を通る光線を記述するジョーンズ行列・ミュラー行列、レーザー共振器設計のABCD光線行列。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Pauli spin matrices and multi-qubit quantum gate unitary matrices (Hadamard, CNOT); Heisenberg's matrix mechanics formulation of atomic energy transitions; density matrices for mixed quantum states.",
        "detail_ja": "パウリ行列とマルチ量子ビット論理ゲート（アダマール、CNOT）のユニタリ表現行列、ハイゼンベルクの行列力学による原子遷移記述、混合状態を表す密度行列。"
      },
      {
        "domain": "cs_ai",
        "detail": "Word and document vector embeddings (Word2Vec, LLM token embeddings); attention Query-Key-Value matrix multiplications in Transformer architectures; batch GEMM operations on GPU Tensor Cores.",
        "detail_ja": "単語・文書のベクトル埋め込み（LLMトークン埋め込み）、Transformerの自己注意機構におけるQuery-Key-Value行列積、GPU Tensor Coreによる大規模バッチ汎用行列積（GEMM）。"
      },
      {
        "domain": "eng_signal",
        "detail": "4×4 homogeneous perspective projection, view, and model matrices in OpenGL/DirectX/Vulkan vertex shaders; Kalman filter state-transition and covariance matrices for autonomous vehicle sensor fusion; discrete cosine transform matrices in JPEG.",
        "detail_ja": "3DCG頂点シェーダ（Vulkan/DirectX）における4×4同次座標変換・透視投影行列、自動運転センサーフュージョンのカルマンフィルタ状態遷移・共分散行列、JPEG画像圧縮の離散コサイン変換行列。"
      },
      {
        "domain": "econ_fin",
        "detail": "Leontief input-output matrices modeling inter-industry production flows across national economies; Markowitz portfolio return vectors and asset covariance matrices; Markov transition matrices for credit-rating migration.",
        "detail_ja": "一国の産業間の財の流れを記述するレオンチェフ産業連関表（投入産出行列）、マルコビッツのポートフォリオ収益ベクトルと共分散行列、信用格付け遷移のマルコフ推移行列。"
      },
      {
        "domain": "bio_med",
        "detail": " stoichiometric flux-balance matrices in metabolic network engineering; gene-expression single-cell RNA-seq count matrices; CT/MRI tomographic projection system matrices A·x = b.",
        "detail_ja": "代謝ネットワーク工学における化学量論フラックス均衡行列、単一細胞RNA-seqの遺伝子発現カウント行列、CT・MRI断層画像再構成における投影システム行列 A・x = b。"
      }
    ]
  },
  "str_polynomials": {
    "essence": "Closed under addition, multiplication, and differentiation, polynomials provide universal algebraic approximations and capture resonant frequencies, stability poles, and geometric intersections via their roots.",
    "essence_ja": "加法・乗法・微分について閉じた多項式は普遍的な関数近似基盤を与え、その根（零点）の配置によって共振周波数、システムの安定極、幾何学的な交点を完全に決定する。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Parabolic projectile trajectories and kinematic equations; characteristic polynomials determining resonant frequencies and damping regimes (underdamped, critically damped, overdamped) of mechanical suspensions.",
        "detail_ja": "放物運動の軌道方程式、機械サスペンションの共振周波数および減衰特性（不足減衰・臨界減衰・過減衰）を判別する特性多項式の根。"
      },
      {
        "domain": "eng_signal",
        "detail": "Transfer-function poles and zeros in s-domain/z-domain IIR/FIR digital filters; Routh-Hurwitz polynomial root criteria for aircraft flight-control stability; Bézier and B-spline parametric curves in CAD and vector fonts.",
        "detail_ja": "デジタルフィルタ（FIR/IIR）伝達関数の極と零点の設計、航空機飛行制御の安定性を判定するラウス・フルビッツの多項式判別法、CADやフォントを描くベジェ曲線・B-スプライン多項式。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Van der Waals cubic equation of state solving for liquid-vapor phase coexistence and critical points; virial polynomial expansions of real gas pressure; Landau free-energy quartic polynomials modeling second-order phase transitions.",
        "detail_ja": "気液相転移と臨界点を記述するファン・デル・ワールス三次状態方程式、実在気体のビリアル多項式展開、二次相転移と自発的対称性の破れを表すランダウ自由エネルギーの四次多項式。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Shamir's Secret Sharing via Lagrange polynomial interpolation over finite fields; Cyclic Redundancy Check (CRC-32) generator polynomials in Ethernet and ZIP files; polynomial commitments (KZG) in zero-knowledge zk-SNARKs.",
        "detail_ja": "ラグランジュ多項式補間を用いたシャミアの秘密分散法、イーサネットやZIPファイルの誤り検出を担うCRC生成多項式、ゼロ知識証明（zk-SNARKs）におけるKZG多項式コミットメント。"
      },
      {
        "domain": "cs_algo",
        "detail": "Ray-tracing intersection tests with quadric, cubic, and quartic torus surfaces; Chebyshev polynomial minimax approximations in math libraries (libm); Fast Fourier Transform (FFT) fast multiprecision polynomial multiplication.",
        "detail_ja": "レイトレーシングにおける二次曲面や四次トーラス面との交点方程式求解、標準数値計算ライブラリ（libm）のチェビシェフ多項式近似、FFTを用いた高速多項式乗算。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Orthogonal polynomials (Hermite, Laguerre, Legendre) forming exact wavefunctions of the quantum harmonic oscillator and hydrogen atom orbitals.",
        "detail_ja": "量子調和振動子や水素原子軌道の厳密な波動関数を構成する直交多項式系（エルミート多項式・ラゲール多項式・ルジャンドル多項式）。"
      }
    ]
  },
  "str_groups": {
    "essence": "Axiomatizing reversible transformations with associative composition and inverses captures the exact algebraic skeleton of permutations, discrete symmetries, and cryptographic trapdoors.",
    "essence_ja": "結合法則と逆元をもつ可逆な変換を公理化することで、置換操作、離散的な対称性、暗号学的一方向性関数の背後にある純粋な代数骨格を抽出する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Symmetric permutation group S_N dictating Bose-Einstein symmetric vs. Fermi-Dirac antisymmetric multi-particle wavefunctions (Pauli exclusion principle); discrete parity (P), charge-conjugation (C), and time-reversal (T) symmetry groups.",
        "detail_ja": "対称群（置換群）S_Nによるボース粒子の対称波動関数とフェルミ粒子の反対称波動関数（パウリの排他律）の分類、パリティ(P)・荷電共役(C)・時間反転(T)の離散対称群。"
      },
      {
        "domain": "chem_mat",
        "detail": "32 molecular point groups (C_2v for water, T_d for methane, O_h for octahedral complexes) determining dipole moments, optical activity, and crystal-field d-orbital splitting.",
        "detail_ja": "水分子(C_2v)・メタン(T_d)・八面体錯体(O_h)などの分子点群による電気双極子モーメントや旋光性の有無判定、および配位子場理論におけるd軌道のエネルギー分裂解析。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Diffie-Hellman key exchange, ElGamal encryption, and Schnorr/ECDSA digital signatures built on the hardness of the Discrete Logarithm Problem in cyclic groups; permutation-box (S-box/P-box) group properties in block ciphers.",
        "detail_ja": "巡回群上の離散対数問題の困難性に基づくディフィー・ヘルマン鍵共有・ECDSAデジタル署名、ブロック暗号の換字・転置設計における置換群の解析。"
      },
      {
        "domain": "cs_algo",
        "detail": "Schreier-Sims permutation group algorithms solving Rubik's Cube optimal bounds (God's Number = 20) and graph isomorphism testing (Babai's quasipolynomial algorithm); Cayley graphs designing low-diameter supercomputer interconnection networks.",
        "detail_ja": "ルービックキューブの最短手数証明（神の数＝20）やグラフ同型判定（Babaiの準多項式時間アルゴリズム）を支えるシュライアー・シムズ置換群アルゴリズム、スパコン結合網を設計するケイリーグラフ。"
      },
      {
        "domain": "art_music",
        "detail": "12-tone chromatic pitch-class cyclic/dihedral group D_12 governing musical transpositions and inversions; bell-ringing (campanology) change-ringing Hamiltonian paths through symmetric groups S_n; Rubik's Cube and 15-puzzle parity invariants.",
        "detail_ja": "12平均律ピッチクラスの二面体群D_12による移調・反行の音楽理論、英国の組鐘（チェンジ・リンギング）における対称群S_n上のハミルトン路生成、15パズルやルービックキューブの不可能性を証明する偶奇置換不変量。"
      }
    ]
  },
  "str_wallpaper": {
    "essence": "Geometric compatibility between discrete translations and point rotations restricts periodic tilings to exactly 17 planar wallpaper groups and 230 3D space groups, cataloging every possible crystal lattice in nature.",
    "essence_ja": "離散的な並進と回転の幾何学的両立条件（結晶学的制限）により、周期的な空間充填は平面で17種類の文様群、3次元で230種類の空間群に厳密に限定され、自然界の全結晶格子を分類する。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "X-ray, neutron, and electron crystallography identifying materials via systematic Bragg diffraction absences across the 230 Fedorov-Schönflies space groups and 14 Bravais lattices; protein crystal structure determination in structural biology.",
        "detail_ja": "14種のブラベー格子と230種の空間群に基づくX線・中性子・電子線回折の消滅則解析、金属・半導体・無機材料および創薬ターゲット蛋白質の立体結晶構造決定。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Bloch's theorem for electrons in periodic crystal potentials; Brillouin zone high-symmetry k-points; topological crystalline insulators protected by wallpaper and space-group nonsymmorphic glide/screw symmetries.",
        "detail_ja": "周期結晶ポテンシャル中の電子に対するブロッホの定理とブリルアンゾーンの高対称点解析、映進（グライド）や螺旋軸などの空間群対称性に守られたトポロジカル結晶絶縁体。"
      },
      {
        "domain": "phys_em",
        "detail": "2D and 3D photonic crystals and metasurfaces engineered with hexagonal or square wallpaper symmetries to open complete electromagnetic bandgaps and guide lossless optical modes.",
        "detail_ja": "六方格子や正方格子の文様群対称性を設計して完全電磁バンドギャップを発現させ、無損失光導波路を実現する2次元・3次元フォトニック結晶とメタサーフェス。"
      },
      {
        "domain": "earth_astro",
        "detail": "Mineralogy classification of silicates, quartz, diamond, and perovskite mantle phases under high-pressure space-group transitions inside planetary interiors.",
        "detail_ja": "惑星内部の高温高圧下における石英・ダイヤモンド・ペロブスカイト相などの鉱物相転移と結晶空間群に基づく地球深部鉱物学。"
      },
      {
        "domain": "art_music",
        "detail": "Complete realization of the 17 wallpaper groups in Moorish ceramic tilework, traditional Japanese kimono/kumiko patterns (Asanoha, Seigaiha, Kagome), textile printing, and architectural facades.",
        "detail_ja": "イスラム建築のタイル装飾、日本の伝統文様・組子細工（麻の葉・青海波・籠目など）、テキスタイル印刷や建築ファサードにおける17種類の壁紙群デザインの展開。"
      },
      {
        "domain": "cs_ai",
        "detail": "Crystal generative AI models (DiffCSP, MatterGen, GNoME) conditioning diffusion networks directly on space-group symmetry constraints to discover millions of stable novel battery and superconductor materials.",
        "detail_ja": "空間群の対称性制約を直接組み込んだ結晶構造生成AI（GNoME、MatterGenなど）による新規バッテリー材料や超伝導候補物質の大規模探索。"
      }
    ]
  },
  "str_rings_fields": {
    "essence": "Rings unify number-like and polynomial-like arithmetic with ideals capturing modular divisibility, while finite (Galois) fields provide exact, overflow-free arithmetic over fixed bit-widths.",
    "essence_ja": "環とイデアルは整数と多項式の整除・剰余構造を統一し、有限体（ガロア体）は固定ビット幅のデジタル回路上で丸め誤差や桁あふれのない四則演算を実現する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "AES (Rijndael) block cipher S-box inversion over GF(2^8); Reed-Solomon erasure/error-correcting codes in QR codes, Blu-ray discs, RAID-6 storage, and Voyager/Mars deep-space telemetry; Galois/Counter Mode (AES-GCM) authentication over GF(2^128).",
        "detail_ja": "拡大体GF(2^8)上の逆元演算を用いたAES暗号のS-box設計、QRコード・Blu-ray・RAID-6・深宇宙探査通信を守るリード・ソロモン誤り訂正符号、GF(2^128)上の高速認証暗号AES-GCM。"
      },
      {
        "domain": "eng_signal",
        "detail": "Maximum-length Linear Feedback Shift Registers (LFSRs) from primitive polynomials over GF(2) generating GPS Gold spreading codes, CDMA wireless channels, and radar pulse-compression sequences.",
        "detail_ja": "GF(2)上の原始多項式に基づく線形帰還シフトレジスタ（LFSR）によるM系列生成、GPS衛星のゴールド符号・CDMA無線スペクトラム拡散通信・レーダーパルス圧縮。"
      },
      {
        "domain": "cs_algo",
        "detail": "Number-Theoretic Transform (NTT) over prime finite fields F_p for exact fast integer/polynomial multiplication without floating-point rounding errors; Chinese Remainder Theorem parallel modular arithmetic.",
        "detail_ja": "素数位数有限体F_p上の数論変換（NTT）による丸め誤差ゼロの超高速多倍長整数・多項式乗算、中国剰余定理を用いた並列モジュラ演算アルゴリズム。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Discrete Weyl-Heisenberg Pauli operators and mutually unbiased bases (MUBs) constructed over finite fields GF(p^n) for quantum state tomography and stabilizer quantum error-correcting codes.",
        "detail_ja": "有限体GF(p^n)上で構成される離散ワイル・ハイゼンベルク演算子と相互不偏基底（MUB）、量子状態トモグラフィおよびスタビライザー量子誤り訂正符号の設計。"
      },
      {
        "domain": "math_bridge",
        "detail": "Algebraic number rings of integers (Dedekind domains) restoring unique factorization via prime ideals; Gröbner bases of polynomial ideals powering automated geometric theorem proving.",
        "detail_ja": "代数的整数環（デデキント整域）における素イデアル分解の一意性回復、多項式イデアルのグレブナー基底による幾何定理の自動証明と連立代数方程式求解。"
      }
    ]
  },
  "str_vec_spaces": {
    "essence": "Decomposing a vector space along an operator's eigenvectors decouples tangled multi-variable dynamics into independent scalar modes scaled purely by their eigenvalues.",
    "essence_ja": "作用素の固有ベクトルを基底としてベクトル空間を分解することで、複雑に絡み合った多変数の運動や結合を、固有値倍されるだけの独立なスカラーモードへと完全に分離する。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Natural resonant frequencies and normal vibration modes of tall buildings under earthquake excitation, suspension bridges (Tacoma Narrows flutter prevention), acoustic cavities, and guitar strings.",
        "detail_ja": "地震動を受ける超高層ビルや吊り橋（フラッター共振防止）の固有振動数と固有振動モード解析、音響キャビティや弦楽器の定在波モード分解。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Time-independent Schrödinger equation H|ψ⟩ = E|ψ⟩ where quantized energy levels of atoms, molecules, and semiconductors are exact eigenvalues of the Hamiltonian operator in Hilbert space.",
        "detail_ja": "定常状態シュレーディンガー方程式 H|ψ⟩ = E|ψ⟩ において、原子・分子・半導体の量子化されたエネルギー準位がヒルベルト空間上のハミルトニアン演算子の固有値として定まる原理。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Orr-Sommerfeld hydrodynamic linear stability eigenvalue analysis predicting laminar-to-turbulent transition; acoustic and magnetohydrodynamic (MHD) Alfvén wave speeds as eigenvalues of hyperbolic flux Jacobians.",
        "detail_ja": "層流から乱流への遷移を予測するオール・ゾンマーフェルト線形安定性固有値解析、圧縮性流体やプラズマMHD方程式の流束ヤコビアン固有値としての音速・アルヴェーン波速度。"
      },
      {
        "domain": "cs_ai",
        "detail": "Google's PageRank web-authority vector as the dominant eigenvector of the hyperlink transition matrix; Principal Component Analysis (PCA) via covariance matrix eigenvectors; spectral graph clustering using Graph Laplacian Fiedler eigenvectors.",
        "detail_ja": "ウェブの重要度を決めるGoogle PageRankの主固有ベクトル計算、共分散行列の固有ベクトルによる主成分分析（PCA）、グラフラプラシアンのフィードラー固有ベクトルによるスペクトルクラスタリング。"
      },
      {
        "domain": "eng_signal",
        "detail": "Closed-loop pole placement and LQR optimal state feedback stability in robotics and flight control; MUSIC and ESPRIT subspace eigenvalue algorithms for high-resolution radar/sonar direction-of-arrival estimation.",
        "detail_ja": "ロボット・飛行制御における閉ループ系の極配置（固有値制御）とLQR最適レギュレータ安定化、レーダー・ソナーの到来方向を超分解能推定するMUSIC法・ESPRIT部分空間固有値法。"
      },
      {
        "domain": "chem_mat",
        "detail": "Hückel molecular orbital and Kohn-Sham Density Functional Theory (DFT) secular eigenvalue problems predicting HOMO-LUMO gaps, chemical reactivity, and color of conjugated organic dyes.",
        "detail_ja": "ヒュッケル分子軌道法およびコーン・シャム密度汎関数理論（DFT）の永年固有値問題によるHOMO-LUMOエネルギーギャップ、化学反応性、有機色素の発色波長予測。"
      },
      {
        "domain": "bio_med",
        "detail": "Leslie age-structured population matrix dominant eigenvalue yielding long-term species growth rates; epidemic reproduction threshold R_0 as the spectral radius of the next-generation transmission matrix.",
        "detail_ja": "年齢構造をもつ個体群動態（レスリー行列）の最大固有値による長期人口増加率予測、感染症次世代行列のスペクトル半径（最大固有値）としての基本再生産数 R_0 の算出。"
      }
    ]
  },
  "str_galois": {
    "essence": "By mapping intermediate field extensions bijectively to subgroups of root-permutation symmetries, Galois theory reveals exactly when algebraic, differential, or geometric problems admit closed-form solutions.",
    "essence_ja": "中間体の拡大構造を解の置換対称性（ガロア群）の部分群と一対一に対応させることで、代数方程式・微分方程式・作図問題が閉じた公式で解けるための必要十分条件を暴き出す。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Frobenius automorphisms and Galois group actions accelerating pairing-based cryptography (BLS12-381 signatures in Ethereum), elliptic-curve point counting (Schoof-Elkies-Atkin), and Ring-LWE cyclotomic field post-quantum lattice schemes.",
        "detail_ja": "フロベニウス自己同型とガロア群作用を活用したペアリング暗号（ブロックチェーンBLS署名）の高速化、楕円曲線位数計算（SEA法）、円分体のガロア構造を用いた耐量子格子暗号（Ring-LWE）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Differential Galois theory (Picard-Vessiot theory and Risch algorithm) powering Mathematica, Maple, and SymPy to decide whether an elementary function has a closed-form symbolic integral or ODE solution.",
        "detail_ja": "微分ガロア理論（ピカール・ヴェシオ理論およびリッシュのアルゴリズム）により、数式処理ソフト（MathematicaやSymPy）が初等関数の不定積分や微分方程式の閉じた解の有無を厳密判定する機構。"
      },
      {
        "domain": "phys_classical",
        "detail": "Morales-Ramis differential Galois theorem proving analytic non-integrability and onset of deterministic chaos in the three-body gravitational problem, heavy asymmetrical tops, and Hénon-Heiles celestial potentials.",
        "detail_ja": "モラレス・ラミスの微分ガロア定理による重力三体問題、非対称剛体コマ、エノン・ハイレス天体ポテンシャルなどの解析的非可積分性とカオス発現の厳密証明。"
      },
      {
        "domain": "eng_signal",
        "detail": "Galois automorphism groups of algebraic geometry codes and BCH/Goppa error-correcting codes bounding minimum Hamming distances via trace maps between field extensions.",
        "detail_ja": "拡大体間のトレース写像とガロア自己同型を用いたBCH符号・ゴッパ符号（McEliece耐量子暗号の基盤）および代数幾何符号の最小ハミング距離設計。"
      },
      {
        "domain": "math_bridge",
        "detail": "Resolution of classical compass-and-straightedge impossibilities (trisecting the angle, doubling the cube, regular polygons) and Abel-Ruffini unsolvability of quintic equations; Langlands program connecting Galois representations to automorphic forms.",
        "detail_ja": "定規とコンパスによる作図不可能問題（角の三等分・倍積問題・正多角形）と5次方程式のべき根非可解性の解決、およびガロア表現と保型形式を結ぶ現代数学のラングランズ・プログラム。"
      }
    ]
  },
  "str_lie": {
    "essence": "Linearizing smooth manifolds of continuous transformations into tangent Lie algebras with commutator brackets turns nonlinear global symmetries into tractable linear algebra and differential conservation laws.",
    "essence_ja": "滑らかな連続変換の多様体（リー群）を接空間のリー環（交換子積をもつ線形空間）へと線形化することで、非線形な大域的対称性を扱いやすい線形代数と微分保存則へと還元する。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Standard Model Yang-Mills gauge theory built on local U(1), SU(2), and SU(3) Lie groups predicting photons, W/Z bosons, and 8 gluons; Lorentz SO+(1,3) and Poincaré Lie algebras classifying relativistic mass and spin.",
        "detail_ja": "U(1)・SU(2)・SU(3)局所リー群対称性から光子・W/Zボソン・8種のグルーオンを導く標準模型ヤン・ミルズゲージ理論、ローレンツ群SO+(1,3)とポアンカレリー環による相対論的粒子の質量・スピン分類。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Angular momentum algebra [J_i, J_j] = iℏε_ijk J_k of SO(3)/SU(2) governing atomic spin-orbit coupling and MRI spin precession; SU(3) flavor Eightfold Way (Gell-Mann) predicting quarks and the Ω⁻ baryon; unitary gate synthesis in su(2^n).",
        "detail_ja": "原子のスピン軌道相互作用やMRI核スピン歳差運動を支配するSO(3)/SU(2)角運動量リー代数、クォークとΩ⁻粒子を予言したゲルマンのSU(3)八道説、量子コンピュータのユニタリゲート合成。"
      },
      {
        "domain": "phys_classical",
        "detail": "Euler-Poincaré equations on SO(3) for spacecraft attitude dynamics and gyroscopes; symplectic group Sp(2n,R) and Poisson-bracket Lie algebras preserving phase-space volume in Hamiltonian celestial mechanics (geometric integrators).",
        "detail_ja": "人工衛星の姿勢力学やジャイロスコープを記述するSO(3)上のオイラー・ポアンカレ方程式、ハミルトン天体力学の位相空間体積を保存するシンプレクティック群Sp(2n,R)と幾何学的数値積分法。"
      },
      {
        "domain": "eng_signal",
        "detail": "Screw theory and twists/wrenches in se(3) Lie algebra for robotic manipulator kinematics, humanoid locomotion, and drone visual-inertial SLAM state estimation (Invariant Extended Kalman Filter on SE(3)).",
        "detail_ja": "リー環se(3)のツイスト（螺旋理論）を用いたロボットアーム運動学とヒューマノイド制御、ドローン自律航法のVisual-Inertial SLAMにおけるSE(3)上の不変拡張カルマンフィルタ。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Lie point-symmetry reductions of Navier-Stokes and boundary-layer PDEs yielding exact similarity solutions (Blasius flow, Taylor-Sedov blast waves); infinite-dimensional diffeomorphism group SDiff governing ideal incompressible vorticity.",
        "detail_ja": "ナビエ・ストークス方程式や境界層偏微分方程式のリー点対称性簡約による厳密相似解（ブラジウス境界層・セドフ爆風波）の導出、理想非圧縮流体の渦度を支配する体積保存微分同相群。"
      },
      {
        "domain": "cs_ai",
        "detail": "SE(3)-equivariant Transformers and Lie-group neural networks (AlphaFold2 IPA frames, Equiformer) achieving high data efficiency in 3D protein folding, molecular force fields, and point-cloud recognition.",
        "detail_ja": "AlphaFold2の立体フレーム更新や分子力場予測・3次元点群認識において高いデータ効率を実現するSE(3)同変Transformerおよびリー群ニューラルネットワーク。"
      }
    ]
  },
  "str_rep_theory": {
    "essence": "Realizing abstract symmetry groups as concrete linear operators decomposed into irreducible building blocks explains spectral degeneracies, forbidden transitions, and generalized Fourier transforms on non-abelian spaces.",
    "essence_ja": "抽象的な対称群を具体的な線形作用素（行列）として実現し、既約表現という最小単位へ分解することで、エネルギースペクトルの縮退、遷移の選択則、非可換空間上のフーリエ解析を統一的に解明する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Wigner's theorem classifying every elementary particle as an irreducible projective representation of the Poincaré group; Clebsch-Gordan coefficients and Wigner-Eckart theorem dictating multi-electron angular momentum addition and optical selection rules.",
        "detail_ja": "素粒子をポアンカレ群の既約射影表現として定義するウィグナーの定理、多電子系の角運動量合成と光遷移の選択則を決定するクレブシュ・ゴルダン係数およびウィグナー・エッカルトの定理。"
      },
      {
        "domain": "chem_mat",
        "detail": "Decomposing molecular 3N displacement coordinates into irreducible representations to predict exact counts of IR-active vs. Raman-active vibrational peaks; Symmetry-Adapted Linear Combinations (SALCs) of atomic orbitals.",
        "detail_ja": "分子の3N変位座標を点群の既約表現へ分解して赤外吸収活性モードとラマン散乱活性モードの本数を厳密予言する振動分光法、対称適合軌道（SALC）による分子軌道構築。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Grand Unified Theories (SU(5), SO(10), E_6) embedding quarks and leptons into unified chiral representations; anomaly cancellation checks via trace identities of gauge representations.",
        "detail_ja": "クォークとレプトンを単一の既約表現に統合する大統一理論（SU(5), SO(10), E_6）、ゲージ表現のトレース恒等式による量子アノマリー相殺条件の検証。"
      },
      {
        "domain": "cs_ai",
        "detail": "Spherical harmonics and Clebsch-Gordan tensor products building SO(3)-equivariant convolutional layers (e3nn, Tensor Field Networks) for accurate interatomic potential simulations.",
        "detail_ja": "球面調和関数とクレブシュ・ゴルダンテンソル積を組み合わせてSO(3)回転同変畳み込み層（e3nn等）を構築する原子間ポテンシャル機械学習シミュレータ。"
      },
      {
        "domain": "eng_signal",
        "detail": "Non-abelian Fast Fourier Transforms on SO(3) and S_n for 3D cryo-EM molecular orientation alignment, spherical panoramic audio/image filtering, and ranked-voting data analysis.",
        "detail_ja": "回転群SO(3)や対称群S_n上の非可換高速フーリエ変換を用いたクライオ電子顕微鏡の3次元分子配向アライメント、全方位球面音響・画像フィルタリング、順位付けデータ解析。"
      }
    ]
  },
  "str_free_groups": {
    "essence": "Free of relations beyond inverse cancellation, free groups exhibit exponential tree-like growth and non-amenability, powering paradoxical decompositions, optimal expander networks, and topological fundamental groups.",
    "essence_ja": "逆元の相殺以外に一切の関係式をもたない自由群は、指数関数的に分岐する木構造と非従順性（Non-amenability）を示し、逆説的分割、最適エクスパンダー通信網、空間の基本群の基盤となる。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Ramanujan expander graphs and Lubotzky-Phillips-Sarnak cryptographic hash functions constructed via quotients of non-amenable groups, guaranteeing rapid random-walk mixing and high fault resilience in distributed networks.",
        "detail_ja": "非従順群や自由群の商構造から構成されるラマヌジャン・エクスパンダーグラフと暗号学的ハッシュ関数、分散P2Pネットワークにおける高速ランダムウォーク混合と高耐障害性通信網。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Topological quantum computing and non-abelian anyon braiding on punctured 2D surfaces whose fundamental group π_1 is a free group; fracton and hyperbolic holographic quantum error-correcting codes on Cayley trees (Bethe lattices).",
        "detail_ja": "基本群π_1が自由群となる穴あき2次元面上の非可換エニオン編み目操作（トポロジカル量子計算）、自由群のケイリー木（ベーテ格子）上の双曲ホログラフィック量子誤り訂正符号。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Exact solvability of statistical-mechanics Ising, Potts, and percolation phase transitions on the Bethe lattice (the Cayley graph of a free product/free group) serving as mean-field cavity approximations in spin glasses.",
        "detail_ja": "自由群のケイリーグラフであるベーテ格子上のイジング模型・パーコレーション相転移の厳密解、およびスピングラス理論におけるキャビティ平均場近似。"
      },
      {
        "domain": "cs_algo",
        "detail": "Nielsen and Stallings foldings for automata, regular expression minimization, and word-problem decision algorithms in formal language theory and computational topology.",
        "detail_ja": "ストーリングス折り畳みアルゴリズムによるオートマトン・正規表現の解析と、計算トポロジーおよび形式言語理論における語の問題（Word Problem）の高速判定。"
      },
      {
        "domain": "math_bridge",
        "detail": "Banach-Tarski paradoxical sphere duplication rooted in embedding the free group F_2 inside 3D rotations SO(3) (contrasting with 2D amenable Euclidean motions where area is finitely additive); universal presentation of all groups as quotients of free groups.",
        "detail_ja": "3次元回転群SO(3)への2生成自由群F_2の埋め込みに起因するバナッハ・タルスキーの球体倍増パラドックス（従順群である2次元運動群との本質的差異）、および任意の群を生成元と関係式で表す普遍構成。"
      }
    ]
  },
  "str_tensors": {
    "essence": "Tensor products unify multilinear couplings and composite state spaces in coordinate-independent form, while exterior (Grassmann) algebra encodes oriented volumes, fluxes, and antisymmetric fermionic states.",
    "essence_ja": "テンソル積は多重線形な結合と複合系の状態空間を座標系に依らない形で統合し、外積代数（グラスマン代数）は向き付けられた体積要素、フラックス、反対称なフェルミオン状態を記述する。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Riemann curvature, Ricci, metric g_μν, and stress-energy T_μν tensors ensuring general covariance in Einstein's field equations; electromagnetic field-strength 2-form F = dA unifying E and B fields cleanly via exterior calculus.",
        "detail_ja": "一般共変性を保証するアインシュタイン方程式の計量テンソルg_μν・リーマン曲率・エネルギー運動量テンソルT_μν、外積微分形式の2形式 F = dA による電場と磁場の完全統一表現。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Cauchy stress tensor σ_ij, strain-rate tensor, and fourth-order anisotropic elasticity stiffness tensor C_ijkl in continuum solid mechanics, composite aerospace structures, and viscoelastic non-Newtonian fluid rheology.",
        "detail_ja": "連続体力学・航空機複合材料設計・非ニュートン粘弾性流体レオロジーにおけるコーシー応力テンソルσ_ij、ひずみ速度テンソル、4階異方性弾性コンプライアンス／剛性テンソルC_ijkl。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Composite multi-qubit Hilbert spaces H_A ⊗ H_B where non-factorizable states define quantum entanglement (Bell states); Tensor Network states (MPS, PEPS, MERA) simulating strongly correlated quantum many-body systems; Slater determinants in exterior algebra Λ^N H.",
        "detail_ja": "積状態に分解できない構造として量子もつれ（エンタングルメント）を定義する複合ヒルベルト空間 H_A ⊗ H_B、強相関多体系を計算するテンソルネットワーク（MPS, PEPS, MERA）、外積代数Λ^N H上のスレーター行列式。"
      },
      {
        "domain": "cs_ai",
        "detail": "Multi-dimensional tensor representations (batch × channel × height × width) in PyTorch/JAX; CP, Tucker, and Tensor-Train (TT) decompositions compressing billion-parameter LLM layers and recommender-system interaction cubes.",
        "detail_ja": "PyTorch/JAXの多次元テンソル表現、CP分解・タッカー分解・テンソルトレイン（TT）分解を用いた大規模言語モデル（LLM）の重み圧縮および推薦システムの多次元相互作用解析。"
      },
      {
        "domain": "bio_med",
        "detail": "Diffusion Tensor MRI (DTI) measuring the 3×3 water self-diffusion tensor at every brain voxel to reconstruct 3D white-matter neural tractography for neurosurgical planning.",
        "detail_ja": "脳内の水分子拡散をボクセルごとの3×3対称拡散テンソルとして計測し、脳神経外科手術計画のために白質神経線維束を3次元可視化する拡散テンソルMRI（DTI・トラクトグラフィ）。"
      },
      {
        "domain": "phys_em",
        "detail": "Dielectric permittivity ε_ij and magnetic permeability tensors in birefringent crystals (calcite, lithium niobate electro-optic modulators) and piezoelectric stress-charge coupling tensors in ultrasound transducers.",
        "detail_ja": "複屈折結晶や光変調器（ニオブ酸リチウム）における誘電率テンソルε_ij、超音波振動子や水晶発振子を駆動する3階圧電結合テンソル。"
      }
    ]
  },
  "str_monster": {
    "essence": "The Classification of Finite Simple Groups provides the complete periodic table of indivisible finite symmetries, culminating in the Monster group whose 196,883-dimensional representation bridges modular forms, lattices, and string theory.",
    "essence_ja": "有限単純群の分類定理はそれ以上分解できない有限対称性の完全な一覧を与え、最大の散在型単純群モンスターは196,883次元表現を通じて保型形式、高次元格子、頂点作用素代数を深く結びつける。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Monstrous Moonshine (Conway-Norton, Borcherds) realizing the Monster group as the exact symmetry group of 2D chiral conformal field theory / bosonic string compactified on the 24-dimensional Leech lattice orbifold; Mathieu M_24 moonshine in K3 superstring compactifications and 3D AdS quantum gravity.",
        "detail_ja": "24次元リーチ格子オービフォールド上にコンパクト化されたボソン弦理論／2次元共形場理論の対称性としてモンスター群が現れるモンストラス・ムーンシャイン（ボーチャーズ）、K3超弦コンパクト化におけるマシュー群M_24ムーンシャインと3次元量子重力。"
      },
      {
        "domain": "cs_crypto",
        "detail": "24-dimensional Leech lattice and binary Golay code G_24 (whose automorphism group is the sporadic Mathieu simple group M_24) achieving optimal sphere packing and error correction on the Voyager 1 & 2 Jupiter/Saturn transmissions and vector quantizers.",
        "detail_ja": "散在型単純群マシュー群M_24を自己同型群にもつ24次元2元ゴレイ符号G_24（ボイジャー探査機の木星・土星画像伝送に採用）および24次元空間最密球充填を達成するリーチ格子ベクトル量子化。"
      },
      {
        "domain": "cs_algo",
        "detail": "CFSG-powered polynomial/quasipolynomial bounds for permutation group algorithms, Babai's graph isomorphism breakthrough (using structural limits on primitive simple groups), and Cayley expander graph constructions over PSL(2,q).",
        "detail_ja": "有限単純群の分類定理（CFSG）を援用したBabaiのグラフ同型判定準多項式時間アルゴリズムの計算量保証、および射影特殊線形単純群PSL(2,q)上の高速エクスパンダーグラフ構成。"
      },
      {
        "domain": "math_bridge",
        "detail": "Modular j-invariant Fourier coefficients (196884 = 1 + 196883) linking elliptic curves and modular functions directly to finite group representation dimensions via Generalized Kac-Moody algebras.",
        "detail_ja": "楕円モジュラーj関数のフーリエ係数（196884 = 1 + 196883）とモンスター群の既約表現次元の一致を一般化カッツ・ムーディ代数によって証明した数論・群論の架け橋。"
      }
    ]
  },
  "str_categories": {
    "essence": "Shifting focus from internal elements to compositional morphisms, functors, and universal adjunctions establishes a rigorous meta-language for modular software design, quantum circuits, and cross-disciplinary structural translation.",
    "essence_ja": "対象の内部要素ではなく射（プロセス）の合成、関手、普遍的な随伴関係に焦点を移すことで、モジュラーなソフトウェア設計、量子回路合成、異分野間の構造翻訳を記述する厳密なメタ言語を与える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Functors, applicatives, monads (handling IO, state, exceptions, async promises), and lenses in functional programming languages (Haskell, Scala, Rust, TypeScript); categorical semantics of typed lambda calculus (Cartesian Closed Categories) and relational database schema migration via functorial data models.",
        "detail_ja": "関数型プログラミング（Haskell, Scala, Rust等）における関手・モナド（副作用・非同期処理・例外の安全な合成）とレンズ、カルテシアン閉圏による型付きラムダ計算の意味論、関手的データモデルによるデータベーススキーマ移行。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Symmetric monoidal dagger-compact categories and ZX-calculus string diagrams enabling diagrammatic quantum circuit optimization, compiler verification (PyZX, Quantinuum TKET), and Topological Quantum Field Theory (TQFT) functors Z: Cob_n → Vect.",
        "detail_ja": "対称モノイダル圏とZX計算（ストリング図式）を用いた量子回路の図式的最適化とコンパイラ検証（PyZX, TKET）、コボルディズム圏からベクトル空間圏への関手として定式化される位相的場の量子論（TQFT）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Compositional deep learning framing backpropagation, automatic differentiation, and message-passing Graph Neural Networks as compositional lenses and para-categories; sheaf-theoretic multi-sensor fusion.",
        "detail_ja": "誤差逆伝播法（自動微分）やグラフニューラルネットワークの階層的合成を圏論的レンズおよびパラ圏として統一設計する合成的深層学習（Categorical Deep Learning）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Behavioral systems theory and signal-flow string diagrams modeling interconnected electrical circuits, Markov processes, Petri nets, and cyber-physical control systems via decorated/structured cospans.",
        "detail_ja": "装飾付きコスパン（Structured Cospans）と信号流ストリング図式を用いて、大規模電気回路網・ペトリネット・制御システムの階層的結合を厳密モデル化する応用圏論システム工学。"
      },
      {
        "domain": "math_bridge",
        "detail": "Universal properties (products, limits, colimits) and Galois/free-forgetful adjunctions unifying algebraic topology (homotopy/homology functors), algebraic geometry, and categorical logic.",
        "detail_ja": "極限・余極限の普遍性と自由・忘却随伴関手により、代数的トポロジー（ホモロジー関手）、代数幾何学、圏論的論理学を単一の普遍概念で統合する現代数学の基盤。"
      }
    ]
  },
  "str_comm_alg": {
    "essence": "Analyzing commutative polynomial rings through ideals, modules, and exact chain complexes turns nonlinear systems of algebraic equations and topological holes into computable linear-algebraic invariants.",
    "essence_ja": "可換な多項式環をイデアル・加群・完全系列（チェイン複体）を通じて解析することで、非線形な連立代数方程式や空間のトポロジー的「穴」を計算可能なホモロジー不変量へと変換する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Gröbner bases and Buchberger/F4 algorithms solving inverse kinematics of 6-DOF serial/parallel Stewart-platform robots, multi-view camera pose calibration in 3D computer vision, and multidimensional filter bank design.",
        "detail_ja": "グレブナー基底（ブッフベルガー／F4アルゴリズム）を用いた6自由度ロボットアームおよびスチュワート並列機構の逆運動学厳密求解、3Dコンピュータビジョンの多視点カメラ姿勢推定。"
      },
      {
        "domain": "cs_ai",
        "detail": "Persistent homology in Topological Data Analysis (TDA) computing homology modules over polynomial rings F[t] to extract noise-robust multi-scale features from high-dimensional point clouds, protein pockets, and neural network loss landscapes.",
        "detail_ja": "位相的データ解析（TDA）におけるパーシステントホモロジー加群（多項式環F[t]上の次数付き加群）の分解による、高次元点群・蛋白質結合ポケット・時系列データからのノイズ耐性特徴抽出。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Algebraic cryptanalysis of multivariate public-key cryptosystems (MPKC) and ZK-friendly arithmetization hashes (Poseidon, MiMC) via ideal elimination, Gröbner degree of regularity, and syzygy bounds.",
        "detail_ja": "多変数公開鍵暗号やゼロ知識証明向け算術ハッシュ（Poseidon, MiMC）の安全性評価における、イデアル消去法・グレブナー基底の正則度（Degree of Regularity）解析。"
      },
      {
        "domain": "phys_quantum",
        "detail": "BRST-BV homological quantization of gauge theories where physical observables emerge as cohomology classes of ghost-field chain complexes; CSS homological quantum error-correcting codes (toric and LDPC quantum codes) built from ∂_1 ∘ ∂_2 = 0.",
        "detail_ja": "ゴースト場のチェイン複体のコホモロジー類として物理的観測量を抽出するゲージ理論のBRST-BV量子化、境界作用素条件 ∂_1∘∂_2 = 0 から直接構築されるホモロジー量子誤り訂正符号（トーラス符号・量子LDPC符号）。"
      },
      {
        "domain": "bio_med",
        "detail": "Algebraic statistics and chemical reaction network theory using binomial toric ideals to identify multistationarity switches in cellular signaling pathways and phylogenetic tree invariants.",
        "detail_ja": "トーリック二項イデアルを用いた代数統計学と化学反応ネットワーク理論による、細胞内シグナル伝達経路の双安定スイッチ判定および分子系統樹の不変量解析。"
      }
    ]
  },
  "str_schemes": {
    "essence": "Schemes unify continuous geometric spaces with discrete arithmetic over prime ideals (including infinitesimal nilpotent tangents), while topoi generalize set theory and geometry into sheaf-theoretic universes with internal constructive logic.",
    "essence_ja": "スキームは連続的な幾何空間と素イデアル上の離散的な数論（無限小の冪零接構造を含む）を単一の空間概念に統合し、トポスは集合論と幾何学を層（Sheaf）の宇宙へと拡張して内部論理を与える。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Arithmetic schemes over Spec(Z) and reduction modulo p powering elliptic-curve and hyperelliptic-curve cryptography, Schoof point counting, and isogeny-based cryptographic protocols.",
        "detail_ja": "Spec(Z)上の算術スキームと素数法pでの還元理論に基づく楕円曲線・超楕円曲線暗号、有理点位数計算、および同種写像（Isogeny）暗号プロトコルの数論幾何基盤。"
      },
      {
        "domain": "cs_algo",
        "detail": "Topos theory providing sound models for intuitionistic higher-order type theories, guarded recursion for reactive/concurrent programming, and sheaf-theoretic distributed consensus and contextuality analysis.",
        "detail_ja": "直観主義高階型理論や並行リアクティブシステム（Guarded Recursion）の健全なモデルを与えるトポス内部論理、および層（Sheaf）を用いた分散合意・センサー整合性検証。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Moduli schemes of Riemann surfaces and Calabi-Yau varieties (including non-reduced nilpotent deformation schemes) governing perturbative string worldsheet amplitudes and supersymmetric vacuum landscapes.",
        "detail_ja": "冪零元による無限小変形を含むリーマン面およびカラビ・ヤウ多様体のモジュライ・スキームによる、摂動弦理論のワールドシート振幅と超対称真空ランドスケープの解析。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Bohr topos and Isham-Döring topos approaches to quantum foundations, phrasing Kochen-Specker quantum contextuality as the non-existence of global sections of the spectral presheaf over commutative subalgebras.",
        "detail_ja": "可換部分代数上のスペクトル前層が大域切断をもたないこととしてコッヘン・スペッカーの量子文脈依存性を幾何学的に定式化するボーア・トポス量子基礎論。"
      },
      {
        "domain": "math_bridge",
        "detail": "Deligne's proof of the Weil conjectures via étale cohomology of schemes, Wiles's modularity proof of Fermat's Last Theorem using deformation rings and group schemes, and Faltings's Mordell theorem.",
        "detail_ja": "スキームのエタール・コホモロジーによるヴェイユ予想の解決（ドリーニュ）、群スキームと変形環を駆使したフェルマーの最終定理の証明（ワイルズ）、モーデル予想の解決（ファルティングス）。"
      }
    ]
  },
  "str_voa": {
    "essence": "Vertex Operator Algebras axiomatize operator product expansions of chiral quantum fields on Riemann surfaces, weaving infinite-dimensional Lie symmetries, modular invariance, and sporadic finite groups into a single algebraic fabric.",
    "essence_ja": "頂点作用素代数（VOA）はリーマン面上のカイラル量子場の演算子積展開（OPE）を公理化し、無限次元リー対称性、モジュラー不変性、散在型有限群を単一の代数構造へと織り上げる。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Chiral algebras of 2D Conformal Field Theories (Virasoro and Kac-Moody WZW models) describing relativistic string worldsheet excitations, AdS_3/CFT_2 holographic black-hole microstate counting, and 4D N=2 superconformal field theories (Beem-Rastelli chiral algebra correspondence).",
        "detail_ja": "弦理論のワールドシート励起を記述する2次元共形場理論（ヴィラソロ代数・WZW模型）、AdS_3/CFT_2ホログラフィーにおけるブラックホール微視的状態数計算、4次元N=2超共形場理論のカイラル代数対応。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Edge modes of Fractional Quantum Hall Effect (FQHE) droplets (Moore-Read Pfaffian states) and chiral topological superconductors whose boundary quasi-particles obey VOA fusion rules and non-abelian braiding statistics.",
        "detail_ja": "分数量子ホール効果（Moore-Readパフィアン状態）やカイラル・トポロジカル超伝導体のエッジ励起モードの記述、およびVOAの融合則（Fusion Rules）に従う非可換エニオン準粒子の統計性。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Critical 2D statistical mechanics at second-order phase transitions—2D Ising model, tricritical Ising, and Potts models—whose universal critical exponents and partition functions are classified by unitary minimal-model VOAs.",
        "detail_ja": "2次元イジング模型やポッツ模型の臨界点（二次相転移）における普遍的臨界指数とモジュラー不変分配関数を完全分類するユニタリ極小モデル頂点作用素代数。"
      },
      {
        "domain": "math_bridge",
        "detail": "Frenkel-Lepowsky-Meurman Moonshine Module V^♮ realizing the Monster group as VOA automorphisms, and the Geometric Langlands program on algebraic curves formulated via critical-level affine Kac-Moody VOAs (Frenkel-Ben-Zvi).",
        "detail_ja": "モンスター群を自己同型群として実現したムーンシャイン加群V^♮（FLM構成）、および臨界レベルのアフィン・カッツ・ムーディVOAを用いた代数曲線上の幾何学的ラングランズ対応。"
      }
    ]
  },
  "str_determinants": {
    "essence": "As the unique alternating multilinear volume-scaling factor of a linear transformation, the determinant tests invertibility, tracks orientation reversal, and links local coordinate stretching to global integral conservation.",
    "essence_ja": "線形変換による向き付き体積の拡大率を与える唯一の交代多重線形形式として、行列式は可逆性の判定、鏡映による向きの反転検出、変数変換時の積分体積要素の補正を一手に担う。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Jacobian determinants in curvilinear coordinate transformations (spherical/cylindrical); Liouville's theorem det(dΦ_t) = 1 proving Hamiltonian phase-space volume preservation; Wronskian determinants testing independence of oscillation solutions.",
        "detail_ja": "球座標・円筒座標など曲線座標変換のヤコビアン（関数行列式）、ハミルトン力学系の位相空間体積保存を示すリウヴィルの定理 det(dΦ_t)=1、振動解の一次独立性を判定するロンスキアン行列式。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Deformation gradient determinant J = det(F) tracking local material compression, expansion, and strict incompressibility constraint (J = 1) in rubber hyperelasticity and Navier-Stokes fluid flows.",
        "detail_ja": "連続体力学と超弾性ゴム解析・非圧縮流体シミュレーションにおいて、局所的な体積膨張・圧縮率および完全非圧縮条件（J = det(F) = 1）を支配する変形勾配テンソルの行列式。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Slater determinants constructing antisymmetric N-electron fermionic wavefunctions in Hartree-Fock quantum chemistry; Faddeev-Popov functional determinants in gauge-field path integrals.",
        "detail_ja": "ハートリー・フォック量子化学計算においてパウリの排他律を自動的に満たすN電子フェルミオン波動関数（スレーター行列式）、ゲージ場の経路積分におけるファデーエフ・ポポフ行列式。"
      },
      {
        "domain": "cs_ai",
        "detail": "Change-of-variables log-determinant Jacobians in Normalizing Flows (RealNVP, Glow) for exact generative probability density estimation; Determinantal Point Processes (DPPs) enforcing diverse recommendation and subset selection; Gaussian covariance det(Σ) in Mahalanobis anomaly detection.",
        "detail_ja": "生成AIの正規化フロー（Normalizing Flows）における厳密な対数尤度計算を支えるヤコビアン対数行列式、推薦結果の多様性を保証する行列式点過程（DPP）、多次元ガウス分布の共分散行列式 det(Σ)。"
      },
      {
        "domain": "cs_algo",
        "detail": " exact orientation predicates (2D/3D signed area/volume determinants) in Delaunay triangulation, convex hull, and CAD mesh collision algorithms; Kirchhoff's Matrix-Tree theorem counting spanning trees of a network via cofactor determinants.",
        "detail_ja": "ドロネー三角形分割・凸包・CADメッシュ衝突判定における点の左右／表裏を厳密判定する符号付き体積行列式、キルヒホッフの行列木定理によるネットワーク全域木総数の余因子行列式計算。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Invariant spacetime 4-volume element √(-det g_μν) d^4x in the Einstein-Hilbert action and curved-spacetime field equations.",
        "detail_ja": "曲がった時空におけるアインシュタイン・ヒルベルト作用および場の方程式の座標不変な4次元時空体積要素 √(-det g_μν) d^4x。"
      }
    ]
  },
  "str_svd": {
    "essence": "Factoring any rectangular matrix into orthogonal input directions, non-negative singular scaling gains, and orthogonal output directions yields optimal low-rank approximations and stable pseudoinverses for ill-posed problems.",
    "essence_ja": "任意の矩形行列を「直交入力基底・非負の特異値ゲイン・直交出力基底」へと分解することで、エッカート・ヤングの意味で最適な低ランク近似と悪条件問題の安定な擬似逆行列を与える。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "LoRA (Low-Rank Adaptation) fine-tuning and weight compression of Large Language Models; Netflix-prize collaborative filtering matrix factorization; Latent Semantic Analysis (LSA) and Principal Component Analysis (PCA) dimensionality reduction.",
        "detail_ja": "大規模言語モデル（LLM）の省メモリ微調整LoRAおよび重み行列の低ランク圧縮、推薦システムの協調フィルタリング行列分解、潜在意味解析（LSA）と主成分分析（PCA）。"
      },
      {
        "domain": "eng_signal",
        "detail": "MIMO 5G/Wi-Fi wireless channel decomposition into parallel interference-free spatial streams (beamforming); Moore-Penrose pseudoinverse solving redundant robot manipulator Jacobian inverse kinematics near singularities; Kabsch-Umeyama 3D point-cloud registration.",
        "detail_ja": "5G/Wi-FiのMIMO無線通信路を干渉のない並列空間ストリームへ直交分離するビームフォーミング、特異姿勢近傍でのロボット冗長逆運動学の擬似逆行列制御、3次元点群の位置合わせ（Kabschアルゴリズム）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Schmidt decomposition of bipartite quantum states directly measuring von Neumann entanglement entropy from singular values; Density Matrix Renormalization Group (DMRG) truncation of Matrix Product States.",
        "detail_ja": "複合量子系のシュミット分解により特異値から直接算出されるフォン・ノイマン量子もつれエントロピー、密度行列繰り込み群（DMRG）における行列積状態の最適低ランク切断。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Proper Orthogonal Decomposition (POD) and Dynamic Mode Decomposition (DMD) extracting coherent vortex structures from turbulent wind-tunnel PIV snapshots and weather velocity fields.",
        "detail_ja": "乱流風洞実験や気象流場データから支配的な渦コヒーレント構造を抽出する固有直交分解（POD）および動的モード分解（DMD）。"
      },
      {
        "domain": "bio_med",
        "detail": "Tikhonov-regularized truncated SVD reconstructing deblurred MRI/CT images and magnetoencephalography (MEG/EEG) brain-source localization; clutter filtering separating blood flow from tissue motion in Doppler ultrasound.",
        "detail_ja": "打ち切り特異値分解（TSVD）正則化によるCT/MRI画像再構成と脳磁図（MEG）信号源推定、超音波ドップラー血流イメージングにおける組織クラッタ雑音除去。"
      },
      {
        "domain": "earth_astro",
        "detail": "Empirical Orthogonal Functions (EOFs) identifying El Niño-Southern Oscillation (ENSO) sea-surface temperature modes; seismic tomography regularized inversion of Earth's mantle structure.",
        "detail_ja": "海面水温データからエルニーニョ現象（ENSO）などの気候変動主モードを抽出する経験的直交関数（EOF）解析、および地震波トモグラフィによる地球マントル構造の逆問題推定。"
      }
    ]
  },
  "str_clifford": {
    "essence": "Embedding inner and exterior products into a single associative geometric algebra where vectors square to lengths naturally generates double-cover spinor rotations (720° periodicity) and relativistic fermionic wave equations.",
    "essence_ja": "内積と外積を単一の結合的な幾何代数に統合してベクトルの二乗を長さに等しくすることで、720度周期の二重被覆スピノル回転と相対論的フェルミ粒子の波動方程式が自然に立ち現れる。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Dirac gamma matrices Cl(1,3) linearizing the relativistic Klein-Gordon operator to yield the Dirac equation, predicting electron spin-1/2 and antimatter (positrons); Majorana and Weyl chiral spinors in neutrino physics and 10D/11D superstring theory.",
        "detail_ja": "時空クリフォード代数Cl(1,3)のディラックγ行列により相対論的波動演算子の平方根をとって電子のスピン1/2と反物質（陽電子）を予言したディラック方程式、ニュートリノ物理や超弦理論のマヨラナ／ワイル・スピノル。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Pauli algebra Cl(3,0) governing Bloch-sphere qubit rotations and Stern-Gerlach spinors; Jordan-Wigner transformation mapping 1D interacting spin chains to Majorana fermion Clifford algebras in topological Kitaev quantum wires.",
        "detail_ja": "量子ビット回転とスピノルを記述するパウリ代数Cl(3,0)、ヨルダン・ウィグナー変換によるスピン鎖のマヨラナ・フェルミオン化とキタエフ・トポロジカル超伝導量子ワイヤの解析。"
      },
      {
        "domain": "eng_signal",
        "detail": "Unit quaternions (even subalgebra Cl⁺(3,0)) and Motor/Conformal Geometric Algebra Cl(4,1) eliminating gimbal lock in spacecraft attitude control, Unreal/Unity 3D skeletal animation SLERP interpolation, and robotic kinematics.",
        "detail_ja": "偶部分代数としての四元数（クォータニオン）および共形幾何代数Cl(4,1)による人工衛星姿勢制御のジンバルロック解消、3DCG骨格アニメーションの球面線形補間（SLERP）、ロボット運動学。"
      },
      {
        "domain": "phys_em",
        "detail": "Spacetime Algebra unifying Maxwell's four vector/curl equations into the single invertible geometric-product equation ∇F = J in electromagnetic wave and plasma analysis.",
        "detail_ja": "時空幾何代数（Spacetime Algebra）によりマクスウェルの4本の方程式を単一の可逆な微分方程式 ∇F = J へと統合する電磁波・相対論的プラズマ解析。"
      },
      {
        "domain": "cs_ai",
        "detail": "Clifford Group Equivariant Neural Networks and Geometric Algebra Transformers processing multivectors (scalars, vectors, bivectors, pseudoscalars) simultaneously for PDE fluid surrogates and 3D scene understanding.",
        "detail_ja": "スカラー・ベクトル・バイベクトル（面要素）を一体化したマルチベクトル上で演算を行うクリフォード幾何代数ニューラルネットワークによる流体力学サロゲート計算と3D空間認識。"
      }
    ]
  },
  "str_quantum_groups": {
    "essence": "Deforming universal enveloping Lie algebras into non-cocommutative Hopf algebras equipped with antipodes and Yang-Baxter R-matrices unlocks exact solutions of 2D lattice models, knot invariants, and anyonic braiding.",
    "essence_ja": "リー環の普遍包絡環を余積と対掌射およびヤン・バクスターR行列をもつホップ代数（量子群）へとq-変形することで、可積分格子模型の厳密解、結び目不変量、エニオン統計を導出する。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Yang-Baxter equation R_12 R_13 R_23 = R_23 R_13 R_12 yielding exact Bethe-ansatz free energies and correlation functions of 1D XXZ Heisenberg quantum spin chains and 2D six-vertex ice statistical models.",
        "detail_ja": "ヤン・バクスター方程式と量子逆散乱法（ベーテ仮設）により、1次元XXZハイゼンベルク量子スピン鎖や2次元6頂点氷格子統計力学模型の分配関数と相関関数を厳密求解する可積分系物理。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Modular tensor categories from quantum groups U_q(sl_2) at roots of unity describing Fibonacci and Ising non-abelian anyons for fault-tolerant topological quantum computation.",
        "detail_ja": "1のべき根における量子群 U_q(sl_2) の表現圏（モジュラー・テンソル圏）によるフィボナッチ・エニオンの編み目統計記述と誤り耐性トポロジカル量子計算ゲート設計。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Connes-Kreimer Hopf algebra of Feynman diagrams organizing perturbative renormalization counterterms in Quantum Field Theory via antipode recursion; Witten-Reshetikhin-Turaev SU(2) Chern-Simons 3D gauge invariants.",
        "detail_ja": "場の量子論における摂動くりこみ計算の発散相殺項をホップ代数の対掌射（アンチポード）漸化式として体系化したコンヌ・クライマーのファインマン図形代数、および3次元チャーン・サイモンズゲージ理論。"
      },
      {
        "domain": "math_bridge",
        "detail": "Jones polynomial, HOMFLY-PT, and Vassiliev knot/link invariants constructed directly from quantum-group R-matrix representations; Lusztig's canonical bases in geometric representation theory.",
        "detail_ja": "量子群のR行列トレースから直接構成されるジョーンズ多項式などの結び目・絡み目不変量、およびルスティグの標準基底による幾何学的表現論の深化。"
      }
    ]
  },
  "str_infty_cat": {
    "essence": "Retaining an infinite tower of higher homotopies between morphisms instead of truncating to strict equalities provides the native algebraic framework for spaces, derived geometry, and fully local topological field theories.",
    "essence_ja": "射のあいだの等式を厳密等号へ切り詰めるのではなく無限階層のホモトピー同値を保持することで、位相空間、導来幾何学、局所的な位相的場の理論を整合的に記述する枠組みを与える。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": " Baez-Dolan-Lurie Cobordism Hypothesis classifying fully extended n-dimensional Topological Quantum Field Theories (TQFTs) via fully dualizable objects in symmetric monoidal (∞,n)-categories; higher-form gauge symmetries and n-gerbes in string/M-theory.",
        "detail_ja": "対称モノイダル(∞,n)-圏の完全双対化可能対象によって局所的位相的場の量子論（拡張TQFT）を完全分類するコボルディズム仮説（ルーリーの定理）、弦・M理論における高次形式ゲージ対称性。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Higher-categorical classification of gapped topological phases of matter, anomaly inflow in (d+1)-dimensional bulk-boundary correspondence, and non-invertible fusion higher symmetries in condensed-matter lattice models.",
        "detail_ja": "物性物理におけるギャップのあるトポロジカル物質相の高次圏分類、バルク・エッジ対応のアノマリー流入、および非可逆（Non-invertible）高次対称性の融合構造記述。"
      },
      {
        "domain": "cs_algo",
        "detail": "Homotopy Type Theory (HoTT) and Voevodsky's Univalent Foundations implemented in proof assistants (Cubical Agda, Coq, Lean libraries), where types behave as ∞-groupoids and isomorphic data structures can be formally identified.",
        "detail_ja": "型を∞-亜群とみなし同型なデータ構造を等価として扱えるホモトピー型理論（HoTT・一価性公理）と、定理証明支援系（Cubical Agda等）による高信頼プログラム形式検証。"
      },
      {
        "domain": "math_bridge",
        "detail": "Unification of stable homotopy theory (spectra), derived algebraic geometry, and categorical sheaf descent where homotopy limits/colimits satisfy clean universal properties.",
        "detail_ja": "安定ホモトピー論（スペクトル）、導来代数幾何学、ホモトピー極限・層降下理論において、古典的な三角圏の欠陥を解消し普遍性を回復する現代数学の基礎言語。"
      }
    ]
  },
  "str_derived_cat": {
    "essence": "Inverting quasi-isomorphisms between chain complexes preserves total cohomological information in one unified object, while perverse sheaves extend local differential analysis cleanly across singular geometric strata.",
    "essence_ja": "チェイン複体間の擬同型を可逆化することでコホモロジーの全階層情報を単一の対象として保持し、偏屈層（Perverse Sheaves）によって特異点をもつ空間上でも美しい双対性と微分解析を成立させる。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Kontsevich's Homological Mirror Symmetry identifying the bounded derived category of coherent sheaves D^b(Coh X) (B-model open-string D-branes on Calabi-Yau manifolds) with the Fukaya A_∞-category of Lagrangian submanifolds (A-model symplectic D-branes); Bridgeland stability conditions governing BPS D-brane decay walls.",
        "detail_ja": "カラビ・ヤウ多様体上のBモデルDブレーンを表す連接層の導来圏 D^b(Coh X) と、Aモデルシンプレクティック幾何の深谷圏の同値を主張するホモロジー的ミラー対称性（コンツェビッチ）、およびBPSブレーンの崩壊壁を記述するブリッジランド安定性条件。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Riemann-Hilbert correspondence linking regular holonomic D-modules (systems of linear PDEs for Feynman integrals and conformal blocks) to perverse sheaves; sheaf-theoretic microlocal analysis of wave propagation past singular obstacles.",
        "detail_ja": "ファインマン積分や共形ブロックが満たすホロノミック線形偏微分方程式系（D加群）と偏屈層を結ぶリーマン・ヒルベルト対応、および特異障害物まわりの波動伝播の超局所層解析。"
      },
      {
        "domain": "cs_ai",
        "detail": "Derived sheaf theory and constructible cosheaves over stratified cell complexes modeling multi-modal sensor networks, persistent cohomology stability, and cellular sheaf neural networks.",
        "detail_ja": "層状セル複体上の構成可能層・余層および導来圏の手法を応用したマルチモーダル・センサーネットワーク統合、パーシステント・コホモロジー安定性解析。"
      },
      {
        "domain": "math_bridge",
        "detail": "Intersection cohomology restoring Poincaré duality on singular algebraic varieties, Ngô Bảo Châu's proof of the Fundamental Lemma via perverse sheaves on Hitchin fibrations, and Kazhdan-Lusztig representation theory.",
        "detail_ja": "特異代数多様体上でポアンカレ双対性を回復する交叉コホモロジー、ヒッチン束上の偏屈層分解を用いたゴ・バオ・チャウによるラングランズ基本補題の証明、カジュダン・ルスティグ予想の解決。"
      }
    ]
  },
  "str_linear_maps": {
    "essence": "The Rank-Nullity theorem enforces a strict conservation law of dimensions: every input degree of freedom of a linear operator either survives faithfully in the observable image or vanishes into the unobservable kernel.",
    "essence_ja": "階数・退化次数の定理は次元の厳密な保存則を表す。線形写像のすべての入力自由度は、観測可能な「像（Image）」として生き残るか、観測不能な「核（Kernel）」へ消えるかのいずれかに二分される。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Compressed sensing (L1 reconstruction from underdetermined A·x = y exploiting large nullspaces); nullspace projection control in 7-DOF redundant robotic arms avoiding obstacles without disturbing end-effector pose; observability/controllability rank tests.",
        "detail_ja": "巨大な核（零空間）をもつ劣決定観測行列からスパース信号を復元する圧縮センシング（高速MRI撮像）、7自由度冗長ロボットアームの手先位置を保ったまま肘で障害物を避ける零空間射影制御。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Parity-check matrix H of LDPC (5G/Wi-Fi 6) and Hamming error-correcting codes where valid codewords are defined precisely as the kernel ker(H) = {c : H·c = 0} and the image H·y yields error syndromes.",
        "detail_ja": "5GやWi-Fiを支えるLDPC符号およびハミング符号において、正しい符号語空間をパリティ検査行列Hの核 ker(H) = {c : Hc = 0} として定義し、像 Hy をエラーシンドロームとして誤り位置を特定する機構。"
      },
      {
        "domain": "phys_classical",
        "detail": "Maxwell-Calladine structural rigidity theorem counting zero-energy floppy mechanisms (kernel of equilibrium matrix) versus self-stress states (kernel of transpose) in civil trusses, origami metamaterials, and tensegrity domes.",
        "detail_ja": "建築トラス・折り紙メタマテリアル・テンセグリティ構造において、つり合い行列の核（不安定なゼロエネルギー変形機構）と転置の核（自己釣合い応力状態）を結びつけるマクスウェル・カラダイン剛性定理。"
      },
      {
        "domain": "bio_med",
        "detail": "Flux Balance Analysis (FBA) of genome-scale cellular metabolism where steady-state reaction flux pathways live in the right nullspace ker(S) of the stoichiometric matrix S; CT imaging artifacts from sinogram nullspace invisible modes.",
        "detail_ja": "ゲノムスケール代謝工学（Flux Balance Analysis）において化学量論行列Sの核 ker(S) として同定される定常代謝経路空間、およびCT断層撮影の角度不足による零空間アーチファクト解析。"
      },
      {
        "domain": "phys_em",
        "detail": "Kirchhoff graph incidence matrix kernel yielding independent circuit mesh loops and image yielding admissible branch voltage drops; electromagnetic gauge freedom living in the kernel of the exterior derivative operator.",
        "detail_ja": "回路網グラフ接続行列の核として抽出される独立閉路電流と像としての枝電圧空間、電磁ポテンシャルのゲージ自由度を微分作用素の核として捉える定式化。"
      },
      {
        "domain": "cs_ai",
        "detail": "Low-rank bottleneck layers in autoencoders compressing high-dimensional image/text manifolds onto lower-dimensional latent images; overparameterized neural network interpolation along Jacobian nullspaces.",
        "detail_ja": "オートエンコーダの低ランクボトルネック層による高次元データの低次元潜在像への射影、過剰パラメータ深層回路のヤコビアン零空間に沿った損失最小化ダイナミクス。"
      }
    ]
  },
  "str_dual_space": {
    "essence": "Pairing state vectors with linear measurement functionals separates 'states' from 'probes' and naturally defines adjoint transpose operators, constraint Lagrange multipliers, and reciprocal wavevector lattices.",
    "essence_ja": "状態ベクトルと線形測定汎関数（コベクトル）を対にすることで「状態」と「測定プローブ」を明確に区別し、随伴（転置）作用素、制約のラグランジュ乗数、結晶の逆格子空間を自然に導く。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Dirac bra-ket formalism pairing ket state vectors |ψ⟩ ∈ H with dual bra measurement functionals ⟨φ| ∈ H* via the Riesz representation theorem to compute transition probability amplitudes ⟨φ|ψ⟩.",
        "detail_ja": "ディラックのブラ・ケット記法において、状態ケットベクトル |ψ⟩ と双対空間の測定ブラ汎関数 ⟨φ| ∈ H* をリースの表現定理によって対にし、遷移確率振幅 ⟨φ|ψ⟩ を計算する量子力学の根幹。"
      },
      {
        "domain": "phys_classical",
        "detail": "Legendre transformation mapping tangent velocities v ∈ T_q M to dual canonical momenta p ∈ T*_q M in Hamiltonian phase space; virtual work pairing generalized displacements δq with dual generalized forces Q.",
        "detail_ja": "ラグランジュ力学の速度ベクトル（接空間）をルジャンドル変換によって双対な正準運動量コベクトル（余接空間）へ写すハミルトン力学、仮想仕事の原理における仮想変位と一般化力の双対ペアリング。"
      },
      {
        "domain": "chem_mat",
        "detail": "Reciprocal lattice vectors b_i ∈ V* dual to direct crystal Bravais vectors a_j (⟨b_i, a_j⟩ = 2πδ_ij), directly governing X-ray Bragg diffraction patterns, Brillouin zones, and electron momentum dispersion.",
        "detail_ja": "実空間の結晶ブラベー格子ベクトルに対する双対基底としての逆格子ベクトル（⟨b_i, a_j⟩ = 2πδ_ij）によるX線ブラッグ回折スポット配置とブリルアンゾーンの決定。"
      },
      {
        "domain": "cs_ai",
        "detail": "Reverse-mode Automatic Differentiation (backpropagation) propagating loss covectors (gradients in the dual space V*) backward via adjoint pullback maps dF* across billion-parameter neural networks.",
        "detail_ja": "深層学習の誤差逆伝播法（リバースモード自動微分）の本質である、損失関数の勾配コベクトル（双対空間V*の元）を線形化写像の随伴引き戻し dF* によって出力層から入力層へ逆伝播させる計算機構。"
      },
      {
        "domain": "econ_fin",
        "detail": "Linear programming duality pairing primal physical resource quantities x ∈ V with dual shadow prices / marginal valuations y ∈ V* (Arrow-Debreu state prices in arbitrage-free financial markets).",
        "detail_ja": "線形計画双対定理において物理的な生産・資源配分ベクトル（主空間V）と潜在価格・限界価値ベクトル（双対空間V*）を対にする経済均衡解析および無裁定金融市場の状態価格理論。"
      },
      {
        "domain": "earth_astro",
        "detail": "Adjoint-state 4D-Var data assimilation in numerical weather forecasting (ECMWF, JMA) computing sensitivities of forecast errors with respect to millions of satellite/radar initial observations in a single backward dual pass.",
        "detail_ja": "数値気象予報（4次元変分法データ同化）において、随伴（双対）方程式を1回逆時間積分するだけで数百万個の初期観測値に対する予報誤差感度を同時算出する随伴法。"
      }
    ]
  },
  "str_min_char_poly": {
    "essence": "Every square matrix satisfies its own characteristic and minimal polynomials (Cayley-Hamilton), bounding matrix powers to finite degree and linking trace/determinant invariants directly to spectral dynamics.",
    "essence_ja": "あらゆる正方行列が自身の固有多項式・最小多項式を零化する（ケイリー・ハミルトンの定理）ことで、無限べき乗や行列関数が有限次多項式に帰着し、トレースと行列式からスペクトル挙動が決定される。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Kalman controllability and observability rank criteria derived directly via Cayley-Hamilton finite expansion [B, AB, ..., A^(n-1)B]; closed-form state-transition matrix exponential e^(At) computation and Ackermann pole-placement formula.",
        "detail_ja": "ケイリー・ハミルトンの定理から直接導かれるカルマンの可制御性・可観測性行列の有限次数判定条件、状態遷移行列指数関数 e^(At) の閉じた計算、およびアッカーマンの極配置公式。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Rivlin-Ericksen representation theorems in non-Newtonian continuum mechanics using Cayley-Hamilton trace identities (I_1, I_2, I_3 principal invariants) to express isotropic nonlinear stress-strain constitutive laws with at most quadratic tensor powers.",
        "detail_ja": "連続体力学と非ニュートン流体構成則において、ケイリー・ハミルトンの定理と3つの主不変量（I_1, I_2, I_3）を用いて任意の等方非線形応力テンソル関数を最大2次のテンソルべき和へ簡約する表現定理。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Berlekamp-Massey algorithm finding the shortest LFSR (minimal polynomial of a sequence) for Reed-Solomon error-locator decoding and stream-cipher linear complexity cryptanalysis; Wiedemann's sparse linear solver over finite fields (used in RSA integer factorization).",
        "detail_ja": "リード・ソロモン復号の誤り位置特定やストリーム暗号解析を担うバーレカンプ・マッシー法（最小多項式導出）、およびRSA素因数分解の巨大疎行列求解に使われるヴィーデマン最小多項式アルゴリズム。"
      },
      {
        "domain": "chem_mat",
        "detail": "Chemical graph theory characteristic polynomials of molecular adjacency matrices encoding conjugated π-electron Hückel energies and topological Sachs ring-counting invariants.",
        "detail_ja": "分子グラフ隣接行列の固有多項式による共役π電子エネルギー準位（ヒュッケル法）の算出と、ザックスの定理による分子環構造のトポロジカル不変量解析。"
      },
      {
        "domain": "cs_algo",
        "detail": "Krylov subspace iterative methods (GMRES, Arnoldi, Conjugate Gradient) approximating A⁻¹b by implicitly constructing low-degree minimal-residual polynomials of million-dimensional sparse matrices.",
        "detail_ja": "数百万次元の疎行列連立方程式 A・x = b に対し、最小多項式の低次近似を暗黙的に構成して高速収束させるクリロフ部分空間反復法（GMRES法・共役勾配法）。"
      }
    ]
  },
  "str_jordan_form": {
    "essence": "When an operator lacks a full basis of eigenvectors, Jordan blocks isolate the exact nilpotent shear couplings that produce polynomial-times-exponential resonance growth and exceptional-point phase transitions.",
    "essence_ja": "固有ベクトルだけでは空間を張れない非対角化可能な作用素において、ジョルダン細胞は冪零（ニルポテント）な結合項を完全に分離し、多項式×指数型の臨界増大や例外点現象を記述する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Non-Hermitian photonics and PT-symmetric coupled laser microcavities operating at Exceptional Points (EPs)—where eigenvalues and eigenvectors coalesce into nontrivial Jordan blocks—achieving ultra-sensitive square-root/cube-root frequency-splitting nanoparticle sensors.",
        "detail_ja": "非エルミート光学およびPT対称結合レーザー共振器において、固有値と固有ベクトルが合体して非自明なジョルダン標準形となる「例外点（Exceptional Point）」を利用した超高感度ナノ粒子光センサー。"
      },
      {
        "domain": "phys_classical",
        "detail": "Critically damped mechanical shock absorbers and RLC circuits exhibiting t·e^(-γt) secular decay from a 2×2 Jordan block; secular resonance instability in coupled celestial and structural systems with repeated natural frequencies.",
        "detail_ja": "2×2ジョルダン細胞から生じる t・e^(-γt) 型の減衰応答を利用した自動車サスペンションや計器の臨界減衰設計、重複固有振動数をもつ連成振動系の永年項共鳴不安定性解析。"
      },
      {
        "domain": "eng_signal",
        "detail": "Linear time-invariant (LTI) state-space realization in Jordan and Rational (Companion/Controllable) Canonical Forms, diagnosing repeated-pole polynomial instability t^(k-1)e^(λt) in feedback control loops.",
        "detail_ja": "制御理論における伝達関数の有理標準形（可制御正準形）およびジョルダン正準形による状態空間実現と、重複極が引き起こす t^(k-1)e^(λt) 発散モードの安定性限界診断。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Non-normal shear-flow operators (plane Couette and pipe Poiseuille flows) where near-Jordan defective eigenspaces cause massive transient algebraic energy growth preceding subcritical turbulence.",
        "detail_ja": "管内ポアズイユ流やクエット剪断流において、ジョルダン縮退に近い非正規（Non-normal）線形作用素が引き起こす巨大な過渡的エネルギー増幅と亜臨界乱流遷移メカニズム。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Petrov algebraic classification of the Weyl gravitational curvature tensor via Jordan canonical forms of complex 3×3 matrices, distinguishing Schwarzschild/Kerr black holes (Type D) from transverse gravitational radiation (Type N); Logarithmic Conformal Field Theories.",
        "detail_ja": "ワイル重力曲率テンソルのジョルダン標準形に基づくペトロフ分類（ブラックホール時空のD型と重力波放射のN型の厳密分類）、および対数項相関をもつ対数的共形場理論（Logarithmic CFT）。"
      }
    ]
  },
  "str_bilinear_forms": {
    "essence": "Diagonalizing symmetric quadratic forms separates energy curvature into positive, negative, and zero inertia counts—an invariant signature (Sylvester's law) that distinguishes stable minima, saddle instabilities, and Lorentzian spacetime.",
    "essence_ja": "対称二次形式を主軸変換し、座標変換で不変な正・負・零の符号数（シルベスターの慣性法則）を抽出することで、安定極小点、鞍点不安定性、ミンコフスキー時空の因果構造を厳密に判別する。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Rigid-body rotational kinetic energy ω^T I ω diagonalized into three orthogonal principal axes of inertia (explaining tennis-racket Dzhanibekov intermediate-axis flip); Hessian potential energy positivity testing mechanical equilibrium stability.",
        "detail_ja": "剛体の回転運動エネルギー二次形式 ω^T I ω の慣性主軸変換（ジャニベコフ効果／中間軸回転不安定性の解明）、ポテンシャルエネルギーのヘッセ二次形式の正定値性による力学平衡点の安定判別。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Minkowski spacetime metric η_μν of invariant Lorentzian signature (-,+,+,+) (or (+,-,-,-)) partitioning events into timelike causal cones, null light cones, and spacelike intervals.",
        "detail_ja": "シルベスターの慣性符号数 (-,+,+,+) で特徴づけられるミンコフスキー時空計量二次形式により、事象間距離を時間的（因果的）・光的（光円錐）・空間的領域へ不変に分割する相対性理論の根幹。"
      },
      {
        "domain": "eng_signal",
        "detail": "Lyapunov quadratic energy functions V(x) = x^T P x (P ≻ 0) certifying asymptotic stability of nonlinear robots and power grids via Linear Matrix Inequalities (LMIs); Linear-Quadratic Regulator (LQR) optimal control cost functionals.",
        "detail_ja": "正定値二次形式リアプノフ関数 V(x) = x^T P x と線形行列不等式（LMI）を用いた非線形ロボット・電力網の大域的漸近安定性保証、およびLQR最適制御の評価関数設計。"
      },
      {
        "domain": "econ_fin",
        "detail": "Markowitz mean-variance portfolio optimization minimizing positive-definite risk variance w^T Σ w; convexity verification of econometric utility and option pricing surfaces via Hessian inertia.",
        "detail_ja": "マルコビッツの平均・分散ポートフォリオ最適化における正定値共分散二次形式 w^T Σ w（投資リスク）の最小化、計量経済学における効用関数・価格曲面の凸性判定。"
      },
      {
        "domain": "cs_ai",
        "detail": "Mahalanobis distance (x-μ)^T Σ⁻¹ (x-μ) for multivariate Gaussian anomaly detection; saddle-point escape analysis via Hessian negative eigenvalue index in deep neural network non-convex optimization; Mercer kernel Gram matrix positive-semidefiniteness in SVMs.",
        "detail_ja": "多次元異常検知のマハラノビス距離二次形式、深層学習の非凸損失曲面におけるヘッセ行列の負の慣性指数を用いた鞍点脱出解析、サポートベクターマシン（SVM）カーネル行列の半正定値条件。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Thermodynamic stability requiring concavity of entropy / positivity of the free-energy Hessian quadratic form, whose loss of positive-definiteness signals spinodal phase decomposition.",
        "detail_ja": "熱力学的安定性条件としてのヘルムホルツ／ギブズ自由エネルギー二次変分の正定値性と、その正定値性が破れる境界として定式化されるスピノーダル相分離線。"
      }
    ]
  },
  "str_matrix_decomp": {
    "essence": "Schur triangularization guarantees numerically backward-stable spectral computation for any matrix, Polar decomposition splits distortion cleanly into pure stretch times pure rotation, and Cauchy-Binet expands sub-volume projections.",
    "essence_ja": "シューア上三角化は任意の行列に対する数値的に極めて安定なスペクトル計算を保証し、極分解は変形を「純粋な伸縮×純粋な回転」へと分離し、コーシー・ビネ公式は部分体積射影を展開する。",
    "items": [
      {
        "domain": "phys_fluid",
        "detail": "Polar decomposition F = R·U = V·R of the deformation gradient tensor in finite-strain continuum mechanics, factoring arbitrary large material motion into frame-indifferent pure stretch U (Biot strain) and rigid rotation R.",
        "detail_ja": "有限変形連続体力学（ゴム超弾性や金属塑性加工）において、変形勾配テンソル F = R・U を客観性（座標枠無差別性）をもつ純粋伸縮テンソルUと剛体回転行列Rへ厳密分離する極分解。"
      },
      {
        "domain": "cs_algo",
        "detail": "Francis QR algorithm computing Schur decompositions inside LAPACK/NumPy/MATLAB (`eig`) for backward-stable eigenvalue solving and matrix functions (`expm`, `sqrtm`); Bartels-Stewart solver for Sylvester/Lyapunov equations.",
        "detail_ja": "LAPACK・NumPy・MATLABの固有値ソルバ（QR法）や行列指数・平方根関数計算の心臓部であるシューア分解による後方安定数値計算、およびシルベスター／リアプノフ行列方程式の高速求解。"
      },
      {
        "domain": "eng_signal",
        "detail": "Orthogonal Procrustes polar-factor projection projecting noisy 3×3 estimated rotation matrices back onto exact SO(3) in aerospace attitude sensors, AR/VR head tracking, and continuum-mechanics animation skinning.",
        "detail_ja": "航空宇宙姿勢センサ・AR/VRヘッドトラッキング・3DCG物理アニメーションにおいて、ノイズで歪んだ3×3変換行列から極分解の直交因子を取り出して厳密な回転群SO(3)へ最近接射影する手法。"
      },
      {
        "domain": "cs_ai",
        "detail": "k-Determinantal Point Processes (k-DPPs) using Cauchy-Binet determinant expansions to sample diverse, non-redundant mini-batches and search results in polynomial time; unitary/orthogonal RNN weight parameterization via Schur/polar projections.",
        "detail_ja": "コーシー・ビネ公式の部分行列式和展開を利用して検索結果やミニバッチの多様性サンプリングを多項式時間で実行する行列式点過程（DPP）、直交極分解射影による深層回路の勾配消失防止。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Polar decomposition of non-unitary open-system Kraus operators and two-photon squeezing/interferometer matrices; Cauchy-Binet multi-fermion Slater overlap determinants in quantum Monte Carlo.",
        "detail_ja": "開放量子系のクラウス演算子や光干渉計伝達行列の極分解、および量子モンテカルロ法における多フェルミオン・スレーター波動関数の重なり積分（コーシー・ビネ展開）。"
      }
    ]
  },
  "str_nonneg_matrices": {
    "essence": "Gershgorin disks confine all eigenvalues inside easily computed row-sum circles, while Perron-Frobenius guarantees a unique strictly positive dominant eigenvector governing steady-state equilibrium of positive flow networks.",
    "essence_ja": "ゲルシュゴリン円板は固有値計算なしに全固有値の存在領域を対角成分中心の円内に封じ込め、ペロン・フロベニウスの定理は非負ネットワークの定常均衡を支配する唯一の正の主固有ベクトルを保証する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Perron-Frobenius theorem guaranteeing existence, uniqueness, and power-iteration convergence of Google's PageRank vector, eigenvector centrality in social networks, and Sinkhorn matrix scaling in Optimal Transport.",
        "detail_ja": "ペロン・フロベニウスの定理によるGoogle PageRankスコアやSNS固有ベクトル中心性の唯一存在とべき乗法収束保証、最適輸送問題におけるシンクホーン非負行列スケーリング。"
      },
      {
        "domain": "econ_fin",
        "detail": "Hawkins-Simon viability condition and Perron-Frobenius positive price/output equilibrium in Leontief multi-sector input-output macroeconomic models; stationary distributions of ergodic Markov chains in credit risk.",
        "detail_ja": "レオンチェフ産業連関モデルにおいて全産業が正の純生産と正の均衡価格をもつことを保証するペロン・フロベニウス／ホーキンス・サイモン条件、エルゴード的マルコフ連鎖の唯一な定常分布。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Transfer-matrix method in 1D/2D lattice statistical mechanics (Ising and polymer models) where positivity of Boltzmann weights e^(-βE) > 0 ensures a non-degenerate Perron-Frobenius largest eigenvalue and absence of 1D phase transitions.",
        "detail_ja": "統計力学の転送行列法においてボルツマン因子 e^(-βE) > 0 の正値性とペロン・フロベニウスの定理から最大固有値の非縮退が導かれ、有限範囲1次元系では相転移が起きないことの厳密証明。"
      },
      {
        "domain": "eng_signal",
        "detail": "Gershgorin circle theorem verifying diagonal-dominance decentralized stability of AC/DC smart microgrids, multi-agent drone consensus networks, and MIMO Rosenbrock Nyquist array controllers without full eigendecomposition.",
        "detail_ja": "ゲルシュゴリンの円板定理と優対角行列条件を用いて、巨大固有値計算を行わずにスマートグリッド電力網・複数ドローン合意制御・MIMO多変数制御系の安定性を分散保証する設計法。"
      },
      {
        "domain": "bio_med",
        "detail": "Stable age distribution in demographic Leslie matrices and endemic threshold R_0 > 1 stability in multi-patch compartmental epidemiological SIR/SEIR transmission matrices.",
        "detail_ja": "人口学・生態学のレスリー非負行列における安定年齢構成への収束、および多地域感染症拡大モデル（次世代非負行列）のスペクトル半径による流行収束・定着判定。"
      },
      {
        "domain": "cs_algo",
        "detail": "Convergence rate bounding of Jacobi and Gauss-Seidel iterative PDE solvers for diagonally dominant finite-difference Poisson matrices via Gershgorin spectral radius estimates.",
        "detail_ja": "偏微分方程式の差分法ポアソン行列における優対角性とゲルシュゴリン円板評価を用いたヤコビ法・ガウス＝ザイデル反復ソルバの収束保証。"
      }
    ]
  },
  "str_cosets_quotients": {
    "essence": "Partitioning a group into equal-sized cosets and factoring out normal invariant subgroups collapses irrelevant internal gauge or syndrome redundancies to expose the true quotient observable structure.",
    "essence_ja": "群を同サイズの剰余類に分割し、正規部分群で割った商群をとることで、冗長な内部ゲージ自由度やノイズの揺らぎをひとまとめに潰し、本質的な観測可能構造だけを抽出する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Coset decoding (standard array syndrome table) of linear block codes and lattice coset codes Z^n / Λ in 5G modems and lattice-based wiretap/post-quantum cryptography (LWE over Z_q = Z/qZ).",
        "detail_ja": "線形誤り訂正符号のコセット（剰余類）シンドローム復号法、高速モデムのトレリス・コセット格子符号 Z^n/Λ、および商環 Z/qZ 上の耐量子格子暗号（LWE暗号）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "CSS and stabilizer quantum error-correcting codes storing logical qubits in quotient cosets N(S)/S of the Pauli normalizer modulo the stabilizer subgroup, protecting quantum coherence from physical bit/phase-flip errors.",
        "detail_ja": "スタビライザー部分群Sの正規化群N(S)による商群・剰余類 N(S)/S として論理量子ビットを符号化し、局所ノイズから量子情報を保護するスタビライザー量子誤り訂正符号。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Spontaneous symmetry breaking (Higgs mechanism, chiral pions, liquid crystals, superfluids) where degenerate vacuum states form the coset manifold G/H of the broken group G modulo the unbroken subgroup H; physical gauge configurations as A / G modulo gauge transformations.",
        "detail_ja": "ヒッグス機構・超流動・液晶などの自発的対称性の破れにおいて、縮退した真空多様体（南部・ゴールドストーンボソン空間）が元の対称群Gと残存対称群Hの剰余類空間 G/H として完全に決定される原理。"
      },
      {
        "domain": "chem_mat",
        "detail": "Crystal point groups realized directly as the quotient G / T of the 3D space group G modulo its normal subgroup T of lattice translations; classification of crystal domain walls and topological defects via coset spaces.",
        "detail_ja": "3次元結晶の空間群Gを正規部分群である並進格子群Tで割った商群 G/T としての結晶点群の導出、および強誘電体・磁性体のドメインウォールや渦欠陥の剰余類空間分類。"
      },
      {
        "domain": "cs_algo",
        "detail": "Todd-Coxeter coset enumeration and Kociemba's two-phase Rubik's Cube solver descending through subgroup coset chains (G_0 ⊃ G_1 ⊃ G_2) to prune quadrillions of states into millisecond searches.",
        "detail_ja": "部分群列の剰余類空間（コセット）を段階的に降りることで4325京通りの状態空間をミリ秒単位で探索するルービックキューブの2フェーズ解法（Kociembaアルゴリズム）とトッド・コクセター剰余類列挙法。"
      }
    ]
  },
  "str_group_actions": {
    "essence": "The Orbit-Stabilizer theorem equates an object's orbit size to symmetry broken from its stabilizer, while Burnside's lemma and Pólya enumeration count distinct configurations modulo symmetry without brute-force listing.",
    "essence_ja": "軌道・安定化群の定理は対称性の破れの度合いから軌道の大きさを決定し、バーンサイドの補題（ポリアの数え上げ）は対称な重複を除いた本質的に異なるパターン総数を総当たりなしで瞬時に算出する。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Pólya-Burnside enumeration counting structural and stereoisomers of substituted benzenes, alkanes, substituted fullerenes C_60X_k, and coordination complexes before wet-lab synthesis; Wyckoff site multiplicities in crystal unit cells via Orbit-Stabilizer.",
        "detail_ja": "ポリア＝バーンサイドの数え上げ定理による置換ベンゼン・アルカン・フラーレン誘導体 C_60X_k の構造異性体・立体異性体総数の理論予測、および軌道・安定化群定理による結晶単位胞内のワイコフ位置多重度計算。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Wigner's 'Little Group' (stabilizer subgroup of a reference four-momentum p_μ under Lorentz group action) classifying massive particles via SO(3) spin s and massless photons/gravitons via ISO(2) helicity ±λ.",
        "detail_ja": "ローレンツ群の4元運動量空間への群作用における安定化群（ウィグナーの小群 Little Group）により、有質量粒子のスピン（SO(3)）と質量ゼロの光子・重力子のヘリシティ（ISO(2)）を導く素粒子分類。"
      },
      {
        "domain": "cs_algo",
        "detail": "Symmetry reduction in model checking (SPIN, Murphi) collapsing state-space explosion over group orbits of identical concurrent threads/processors; canonical orbit representatives in BDDs and SAT/MIP solvers; switching-circuit equivalence classes.",
        "detail_ja": "並列システムのモデル検査（形式検証）において同一プロセス置換の群軌道ごとに状態を圧縮して状態爆発を防ぐ対称性簡約、論理回路の入力置換同値類数え上げ、SATソルバの軌道代表元探索。"
      },
      {
        "domain": "cs_ai",
        "detail": "Homogeneous spaces G/H as domains for group-equivariant spherical and SE(3) CNNs (planetary climate models, 3D medical volumes), where feature maps transform cleanly along group-action orbits.",
        "detail_ja": "等質空間（軌道空間 G/H）上の群同変畳み込みニューラルネットワーク（球面気象AIや3次元医用画像認識）における特徴マップの群作用変換設計。"
      },
      {
        "domain": "art_music",
        "detail": "Counting distinct musical chords and scales (351 pitch-class sets modulo transposition Z_12, 224 modulo inversion D_12), necklace/bracelet bead designs, and non-equivalent Sudoku grids (5,472,730,538 grids via Burnside).",
        "detail_ja": "12平均律における移調・反行で同一視した本質的に異なる和音・音階スケールの総数算出、ネックレスデザインの数え上げ、バーンサイドの補題による本質的に異なる数独盤面総数（約54.7億通り）の厳密計算。"
      }
    ]
  },
  "str_sylow_pgroups": {
    "essence": "Sylow's theorems guarantee prime-power subgroups of maximal order and tightly constrain their counts via modular congruences, exposing the local prime-by-prime building blocks and centers of any finite group.",
    "essence_ja": "シローの定理は任意の有限群の中に素数べき位数の極大部分群が必ず存在し、その個数が強い合同条件を満たすことを保証することで、有限対称性の内部構造を素数ごとに解剖する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Multi-qubit Pauli/Clifford groups and extraspecial 2-groups (of order 2^(2n+1)) governing stabilizer quantum error correction, randomized benchmarking, non-Clifford resource-state distillation, and discrete Wigner negativity.",
        "detail_ja": "n量子ビットのパウリ群（位数 2^(2n+1) の超特殊2-群：有限p-群の代表例）の非自明な中心構造を利用したスタビライザー量子誤り訂正、クリフォード回路検証、非クリフォード資源状態蒸留。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Pohlig-Hellman discrete-logarithm attack decomposing group arithmetic into prime-power Sylow subgroups—dictating the strict security standard that cryptographic elliptic-curve and Diffie-Hellman groups must avoid small prime-power subgroup orders.",
        "detail_ja": "群を素数べき位数のシロー部分群へ分解して離散対数を解読するポーリヒ・ヘルマン攻撃と、それを防ぐために楕円曲線暗号やDH鍵共有で「大きな素数位数の部分群」を必須とする現代暗号設計基準。"
      },
      {
        "domain": "cs_algo",
        "detail": "Sylow subgroup computation and p-group nilpotent central-series algorithms in computational algebra systems (GAP, Magma) and polynomial-time graph isomorphism reductions via p-group imprimitivity.",
        "detail_ja": "計算機代数システム（GAP, Magma）のシロー部分群・p-群中心列アルゴリズム、およびグラフ同型判定アルゴリズム（Luksのアルゴリズム）における有限2-群・p-群の分割統治帰着。"
      },
      {
        "domain": "math_bridge",
        "detail": "Proving non-simplicity of finite groups purely from arithmetic of their order |G|, classifying small-order groups, and realizing the Fundamental Theorem of Algebra and Galois solvability criteria via Sylow 2-subgroups.",
        "detail_ja": "位数 |G| の素因数分解のみから有限群の非単純性を即座に判定する手法、シロー2-部分群と奇数位数議論を組み合わせた代数学の基本定理のガロア理論的別証明。"
      }
    ]
  },
  "str_solvable_groups": {
    "essence": "Jordan-Hölder guarantees that every finite group factors uniquely into simple composition factors, while solvable groups—built from cascaded abelian steps—demarcate radical algebraic solvability and fast recursive transforms.",
    "essence_ja": "ジョルダン・ヘルダーの定理は有限群の単純因子への一意分解を保証し、アーベル群の階段状積み上げからなる可解群は、代数方程式のべき根可解性と高速再帰アルゴリズムの境界を画定する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Generalized Cooley-Tukey Fast Fourier Transforms (FFTs) on finite groups achieving near-linear O(|G| log |G|) complexity precisely by recursing down normal composition series of solvable and supersolvable groups; Luks's polynomial-time solvable-group graph isomorphism.",
        "detail_ja": "クーリー・テューキー型高速フーリエ変換（FFT）を非可換有限群へ一般化する際、可解群・超可解群の正規組成列に沿って再帰分割することで高速計算を達成する群FFTアルゴリズム。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Barrington's theorem and quantum/classical circuit complexity separating shallow constant-depth NC^1 Boolean/quantum circuits (characterized by non-solvable group word problems like A_5) from ACC^0 circuits simulated by solvable groups; non-abelian anyon universality requiring non-solvable braid groups.",
        "detail_ja": "浅い論理回路計算量クラスを非可解群（A_5）と可解群で完全に分離するバリントンの定理、および万能量子計算が可能なトポロジカル・エニオン模型に非可解な組紐表現が必要となる物理的条件。"
      },
      {
        "domain": "phys_classical",
        "detail": "Liouville-Picard-Vessiot integrability of ODEs and classical mechanics where a differential equation is solvable by quadratures (integrals and exponentials) if and only if the identity component of its differential Galois group is a solvable algebraic group.",
        "detail_ja": "常微分方程式および古典力学系が求積法（有限回の積分と指数関数）で厳密に解けるための必要十分条件が「微分ガロア群の単位元連結成分が可解群であること」に帰着する可積分性判定。"
      },
      {
        "domain": "math_bridge",
        "detail": "Galois's criterion proving general quintic and higher-degree polynomials cannot be solved by radicals because A_n (n ≥ 5) is non-abelian simple; Feit-Thompson Odd Order Theorem proving every group of odd order is solvable.",
        "detail_ja": "交代群 A_n (n≧5) が非可換単純群であることから5次以上の方程式のべき根解の公式の不可能性を導くガロアの主定理、およびすべての奇数位数有限群が可解であることを示したファイト・トンプソンの定理。"
      }
    ]
  },
  "str_group_extensions": {
    "essence": "Semidirect products N ⋊ H and group cohomology H²(G,A) classify all ways to assemble a normal subgroup with a quotient symmetry—capturing rigid motions (translations plus rotations) and projective quantum phases.",
    "essence_ja": "半直積 N ⋊ H と群コホモロジー拡大 H²(G,A) は、正規部分群と商群を貼り合わせるすべての方法を分類し、剛体運動（並進＋回転）や量子力学の射影位相・結晶の非共型空間群を統一的に記述する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Special Euclidean rigid-motion group SE(3) = R³ ⋊ SO(3) (translations twisted by rotations) forming the foundational state manifold for 6-DOF robot kinematics, autonomous vehicle LiDAR odometry, and 3D computer graphics scene graphs; affine wavelet group R ⋊ R⁺.",
        "detail_ja": "並進群R³に回転群SO(3)が作用する半直積としてのユークリッド運動群 SE(3) = R³ ⋊ SO(3) に基づくロボット工学・自動運転SLAM・3DCG空間変換、および連続ウェーブレット変換を支えるアフィン半直積群 ax+b。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Poincaré group ISO(1,3) = R^(1,3) ⋊ O(1,3) unifying spacetime translations with Lorentz boosts/rotations; Bargmann central extension of the Galilean group by U(1) explaining mass superselection in non-relativistic quantum mechanics; Virasoro central extension.",
        "detail_ja": "時空並進とローレンツ変換の半直積であるポアンカレ群 ISO(1,3) = R^(1,3) ⋊ O(1,3)、ガリレイ群のU(1)中心拡大（バーグマン群）による非相対論的量子力学の質量超選択則の導出。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Symmetry-Protected Topological (SPT) phases of matter in 1D spin chains (such as the Haldane S=1 AKLT phase) classified directly by second group cohomology extensions H²(G, U(1)) classifying projective boundary representations.",
        "detail_ja": "1次元量子スピン鎖のハルデン相（AKLT模型）をはじめとする対称性保護トポロジカル（SPT）物質相が、端状態の射影表現すなわち2次群コホモロジー中心拡大 H²(G, U(1)) によって完全分類される物性理論。"
      },
      {
        "domain": "chem_mat",
        "detail": "Distinction among the 230 crystallographic space groups between the 73 symmorphic space groups (split semidirect products T ⋊ P) and the 157 nonsymmorphic space groups (non-split extensions with screw axes and glide planes enforcing Dirac/Weyl band crossings).",
        "detail_ja": "230種の結晶空間群における73種の共型空間群（分裂する半直積 T ⋊ P）と157種の非共型空間群（螺旋軸・映進面を伴う非分裂拡大であり、トポロジカル半金属のバンド交差を強制する）の構造分類。"
      }
    ]
  },
  "str_pid_modules": {
    "essence": "The structure theorem over Principal Ideal Domains and Smith Normal Form diagonalize integer and polynomial matrices into invariant torsion and free factors, computing topological homology and linear control invariants exactly.",
    "essence_ja": "単項イデアル整域（PID）上の構造定理とスミス標準形は、整数係数や多項式係数の行列を自由部分とねじれ（単因子）へ対角化し、空間のホモロジー群や線形制御系の不変構造を厳密計算する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Smith Normal Form over Z computing integral homology groups H_k(X; Z) (Betti numbers of free rank plus torsion subgroups like Z/2Z in non-orientable surfaces) in computational topology libraries (GUDHI, Ripser, Dionysus).",
        "detail_ja": "計算トポロジーおよび位相的データ解析において、境界整数行列のスミス標準形を計算することで自由階数（ベッチ数：穴の数）とねじれ部分群（向き付け不可能性など）を厳密算出するアルゴリズム。"
      },
      {
        "domain": "eng_signal",
        "detail": "MIMO linear systems viewed as modules over the PID k[s] (or k[z]), where Smith-McMillan Normal Form of rational transfer matrices extracts exact transmission poles, multivariable transmission zeros, and decoupling controllability indices.",
        "detail_ja": "多入力多出力（MIMO）線形制御系を多項式PID環 k[s] 上の加群として定式化し、伝達関数行列のスミス・マクミラン標準形から多変数系の厳密な極と伝送零点・非干渉化構造を抽出する現代制御理論。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Hermite and Smith Normal Forms over Z generating canonical public bases for lattice-based cryptography and solving linear Diophantine systems; structure of finite abelian elliptic-curve rational point groups E(F_q) ≅ Z/n_1Z ⊕ Z/n_2Z.",
        "detail_ja": "整数行列のエルミート標準形・スミス標準形を用いた格子暗号の標準公開基底生成と線形ディオファントス方程式求解、有限体上の楕円曲線有理点群 E(F_q) の有限アーベル群構造（2巡回群直和）解析。"
      },
      {
        "domain": "chem_mat",
        "detail": "Superlattice sub-grid indexing and derivative alloy crystal enumeration (Hart-Forcade algorithm) using Smith Normal Form of integer supercell transformation matrices to count all unique atomic configurations.",
        "detail_ja": "合金や超格子結晶の材料探索（第一原理計算）において、整数スーパーセル変換行列のスミス標準形を用いてすべての独立な原子配置超格子を漏れなく列挙するHart-Forcadeアルゴリズム。"
      },
      {
        "domain": "math_bridge",
        "detail": "Unified proof of both the Fundamental Theorem of Finitely Generated Abelian Groups (PID = Z) and Rational/Jordan Canonical Forms of linear operators (PID = F[x] acting via x·v = T(v)) from a single module decomposition theorem.",
        "detail_ja": "PID = Z とおけば「有限生成アーベル群の基本定理」を、PID = F[x]（作用素Tによる多項式作用）とおけば「行列の有理標準形・ジョルダン標準形」を単一の定理から同時に導出する代数学の統一美。"
      }
    ]
  },
  "str_noetherian": {
    "essence": "Hilbert's Basis Theorem guarantees that every ideal in a multivariable polynomial ring is generated by finitely many equations, ensuring termination of algebraic algorithms and finite definability of geometric shapes.",
    "essence_ja": "ヒルベルトの基底定理は多変数多項式環のいかなる無限個の制約条件（イデアル）も必ず有限個の多項式で生成できることを保証し、代数アルゴリズムの有限時間停止と幾何学図形の有限記述を裏付ける。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Guaranteed finite-step termination of Buchberger's Gröbner basis algorithm (via the Ascending Chain Condition on monomial lead ideals); Petri-net and vector addition system verification (Dickson's lemma proving termination of infinite-state concurrent protocols).",
        "detail_ja": "単項式イデアルの昇鎖条件（ネーター性）によるブッフベルガーのグレブナー基底計算アルゴリズムの有限ステップ停止保証、ディクソンの補題を用いた無限状態並行システム（ペトリネット）検証の停止性証明。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Hilbert's invariant theory proving that the ring of polynomial gauge/Lorentz/rotational invariants of any physical field representation is finitely generated, guaranteeing a finite basis of independent effective-field-theory Lagrangian operators.",
        "detail_ja": "ヒルベルトの不変式論（基底定理誕生の動機）により、ローレンツ群やゲージ群のもとで不変な多項式環が有限生成となることから、有効場の理論（EFT）の各次元ラグランジアン項が有限個の独立基底で表せる保証。"
      },
      {
        "domain": "eng_signal",
        "detail": "Multidimensional (2D/3D) FIR filter bank synthesis and behavioral PDE/difference control systems (Oberst duality) where Noetherian polynomial modules ensure finite-order difference-equation representations.",
        "detail_ja": "多次元（画像・映像2D/3D）FIRフィルタバンク合成や行動論的システム制御理論において、多変数多項式ネーター加群の性質からシステムの有限階差分方程式表現を導く設計理論。"
      },
      {
        "domain": "cs_ai",
        "detail": "Invariant polynomial feature rings for point-cloud and molecular machine learning where Noetherian finiteness ensures a finite separating set of invariant descriptors.",
        "detail_ja": "分子や3D点群の機械学習において、回転・置換不変な多項式特徴量環がネーター性により有限個の基本不変量で生成され、形状の完全識別が可能となる理論基盤。"
      },
      {
        "domain": "math_bridge",
        "detail": "Primary decomposition (Lasker-Noether theorem) decomposing any algebraic set into finitely many irreducible geometric components—generalizing prime factorization of integers to higher-dimensional varieties.",
        "detail_ja": "任意のイデアルの準素イデアル分解（ラスカー・ネーターの定理）により、あらゆる代数図形が有限個の既約成分の和集合へ一意的に分解される（整数の素因数分解の高次元幾何化）原理。"
      }
    ]
  },
  "str_field_ext": {
    "essence": "The Multiplicative Tower Law [L:K] = [L:F][F:K] and uniqueness of finite fields GF(p^n) with cyclic multiplicative groups provide rigidly structured multi-level arithmetic for modern error correction and cryptography.",
    "essence_ja": "拡大次数の乗法公式 [L:K]=[L:F][F:K] と素数べき位数有限体 GF(p^n) の一意構造・乗法群の巡回性は、現代の誤り訂正符号や公開鍵暗号に階層的で高速な代数演算基盤を提供する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Tower-field composite extensions GF(((2² )² )² ) = GF(2^8) shrinking AES hardware S-box silicon gate area by over 50%; optimal extension fields GF(p^12) = GF(((p² )² )³) accelerating pairing-based cryptography (BN254, BLS12-381 in zk-SNARKs and Ethereum).",
        "detail_ja": "拡大体の塔 GF(((2²)²)²) = GF(2^8) を利用してAES暗号回路のハードウェア面積を半減させる省電力LSI設計、および GF(((p²)²)³) = GF(p^12) の塔構造を用いたペアリング暗号（イーサリアム・zk-SNARKs）の超高速演算。"
      },
      {
        "domain": "eng_signal",
        "detail": "Primitive elements (generators of GF(2^m)^×) constructing BCH and Reed-Solomon error-correcting codes in 5G control channels, SSD flash memory controllers, optical submarine cables, and maximum-length radar/GPS m-sequences.",
        "detail_ja": "有限体の原始元（巡回乗法群 GF(2^m)^× の生成元）を用いたSSDフラッシュメモリコントローラ・海底光ケーブル・5G通信向けBCH／リード・ソロモン誤り訂正符号とM系列擬似乱数生成。"
      },
      {
        "domain": "cs_algo",
        "detail": "Quasi-Monte Carlo Sobol and Niederreiter low-discrepancy sequences built over GF(2) polynomial field arithmetic for fast convergence in photorealistic CGI path tracing (Blender/ Arnold) and high-dimensional integral estimation.",
        "detail_ja": "GF(2)上の多項式体演算を用いて構成されるソボル列・ニーダーライター超一様分布列による、映画品質3DCGレイトレーシング（パストレーシング）のモンテカルロノイズ高速収束。"
      },
      {
        "domain": "econ_fin",
        "detail": "Finite-field low-discrepancy sequences accelerating multi-asset exotic derivative and CVA Monte Carlo pricing on Wall Street trading desks from O(N^(-1/2)) to near O(N^(-1)).",
        "detail_ja": "有限体演算に基づく準モンテカルロ法により、多資産エキゾチック・デリバティブ価格評価の収束速度を従来の O(N^(-1/2)) からほぼ O(N^(-1)) へ大幅に高速化する金融工学計算。"
      },
      {
        "domain": "math_bridge",
        "detail": "Immediate impossibility proof of doubling the cube (degree [Q(∛2):Q] = 3) and trisecting general angles (degree 3) via the Tower Law since compass-and-straightedge intersections only produce power-of-two extensions 2^k.",
        "detail_ja": "定規とコンパスの交点座標が拡大次数 2^k の体の塔しか作れないことと乗法公式を組み合わせ、次数3の立方体倍積問題（∛2）や角の三等分が不可能であることを数行で示す古典幾何問題の完全解決。"
      }
    ]
  },
  "str_artin_wedderburn": {
    "essence": "Artin-Wedderburn decomposes any semisimple algebra into block matrix rings over division algebras (R, C, or H by Frobenius), explaining the universal block-diagonal architecture of quantum observables and space-time wireless codes.",
    "essence_ja": "アルティン・ウェダーバーンの定理は半単純環を多元体（実数・複素数・四元数）上の全行列環の直積へとブロック分解し、量子観測量代数や誤り耐性空間、MIMO時空間符号の普遍構造を決定する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Noiseless subsystems and Decoherence-Free Subspaces (DFS) in open quantum computing: the interaction algebra generated by Lindblad noise operators decomposes via Artin-Wedderburn into ⊕_k (M_{n_k}(C) ⊗ I_{m_k}), storing protected qubits inside the untouched I_{m_k} tensor factors; Dyson's Threefold Way (R, C, H division rings) classifying random-matrix and topological superconductor symmetries.",
        "detail_ja": "開放量子系の環境ノイズ演算子代数をアルティン・ウェダーバーン分解した際の単位行列因子 I_{m_k} としてデコヒーレンスフリー部分空間（ノイズレス量子ビット）を抽出する量子誤り回避理論、および実数・複素数・四元数の3多元体によるダイソン3分類（ランダム行列・超伝導対称性）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Cyclic Division Algebras (non-commutative division rings with non-vanishing determinants for all non-zero codewords) forming Golden Codes and Perfect Space-Time Block Codes (STBCs) in Wi-Fi/LTE MIMO multi-antenna wireless transmissions.",
        "detail_ja": "非零元の行列式が決してゼロにならない非可換多元体（巡回多元体）を用いて、フェージング通信路でのダイバーシティ利得を最大化するMIMO無線通信の時空間ブロック符号（Golden符号）設計。"
      },
      {
        "domain": "eng_signal",
        "detail": "Hamilton's quaternion division ring H (the unique 4D associative real division algebra) enabling singularity-free 3D attitude integration in Kalman filters, flight controllers, and quaternion-valued color image Fourier processing.",
        "detail_ja": "フロベニウスの定理が保証する唯一の4次元実結合多元体「四元数（クォータニオン）H」による航空機・宇宙機の特異点フリー姿勢カルマンフィルタおよびRGBカラー画像の四元数フーリエ信号処理。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Connes-Chamseddine Noncommutative Geometry deriving the Standard Model SU(3)×SU(2)×U(1) gauge-Higgs-Einstein Lagrangian from the finite semisimple Artin-Wedderburn algebra C ⊕ H ⊕ M_3(C).",
        "detail_ja": "コンヌの非可換幾何学において、有限半単純代数 C ⊕ H ⊕ M_3(C) のアルティン・ウェダーバーン構造から標準模型のSU(3)×SU(2)×U(1)ゲージ場・ヒッグス場と重力を統一導出する試み。"
      }
    ]
  },
  "str_characters": {
    "essence": "Maschke's complete reducibility and Schur's Lemma collapse representation matrices into basis-independent trace characters whose orthogonality table decomposes coupled quantum states and molecular vibrations by simple inner products.",
    "essence_ja": "マシュケの完全可約性とシューアの補題は、高次元の表現行列を基底に依らないトレース（指標表）へと凝縮し、指標の直交関係の内積計算だけで量子準位の縮退や分子振動モードを瞬時に分解する。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Character tables of molecular point groups (C_2v, D_6h, T_d, I_h) routinely used by chemists to determine IR and Raman vibrational peak counts, Jahn-Teller distortion instabilities, ligand-field d-orbital splittings, and Woodward-Hoffmann orbital correlation diagrams.",
        "detail_ja": "化学で日常的に使われる点群の指標表と直交還元公式による赤外・ラマン分光スペクトル本数の予測、ヤーン・テラー歪みの判定、遷移金属錯体の配位子場分裂と分子軌道相関図の作成。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Schur's Lemma proving that eigenstates of a symmetry-invariant Hamiltonian [H, U(g)] = 0 must share exact energy degeneracy across each d-dimensional irreducible representation (explaining atomic p=3, d=5, f=7 shell degeneracies and crystal band touchings).",
        "detail_ja": "ハミルトニアンと可換な対称性があるとき、シューアの補題によって各d次元既約表現内の状態が必ず同じエネルギー固有値に厳密縮退すること（原子のp・d・f軌道縮退や結晶バンド縮退）の数学的証明。"
      },
      {
        "domain": "cs_algo",
        "detail": "Diaconis's character-theoretic Upper Bound Lemma determining exact card-shuffling and Markov-chain Monte Carlo (MCMC) mixing cutoffs (7 riffle shuffles for 52 cards) via symmetric-group S_n characters.",
        "detail_ja": "対称群 S_n の指標理論（ダイアコニスの上限補題）を用いたマルコフ連鎖モンテカルロ法（MCMC）の収束混ざり時間およびトランプ52枚のリフルシャッフル必要回数（7回で急峻に一様化）の厳密解析。"
      },
      {
        "domain": "cs_ai",
        "detail": "Fourier analysis on permutation and finite groups via irreducible characters powering permutation-invariant set/graph neural networks and multi-object tracking association.",
        "detail_ja": "既約指標に基づく対称群上のフーリエ解析を応用した多物体追跡（Multi-Object Tracking）の確率的割当推論および置換不変ニューラルネットワークのスペクトル設計。"
      }
    ]
  },
  "str_induced_reps": {
    "essence": "Induction lifts local symmetries of a stabilizer subgroup to global representations on the full group, while Frobenius Reciprocity dualizes global-to-local restriction with local-to-global construction.",
    "essence_ja": "誘導表現は小さな安定化部分群の局所的な対称性を群全体の表現へと持ち上げ、フロベニウス相互律は「全体の部分への制限」と「局所から全体への誘導」が完全な随伴双対であることを示す。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Mackey-Wigner induced representation construction building every relativistic quantum particle state space on the full Poincaré group by inducing from irreducible spin/helicity representations of Wigner's Little Group (SO(3) for m > 0, ISO(2) for m = 0).",
        "detail_ja": "ウィグナー＝マッキーの誘導表現法により、運動量安定化部分群（小群 SO(3) または ISO(2)）のスピン・ヘリシティ表現からポアンカレ群全体の相対論的素粒子ヒルベルト空間を厳密構成する場の量子論の基礎。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Topological Quantum Chemistry (Bradlyn-Elcoro-Bernevig) inducing Band Representations of crystal space groups from local atomic Wyckoff-site orbitals—identifying topological insulators and Weyl semimetals precisely when valence bands cannot be expressed as induced atomic representations.",
        "detail_ja": "局所ワイコフ原子軌道の点群表現から結晶空間群全体への誘導表現（素バンド表現 EBR）を構成し、誘導表現の和で書けないバンドをトポロジカル絶縁体・半金属として全物質網羅探索する「トポロジカル量子化学」。"
      },
      {
        "domain": "cs_ai",
        "detail": "Cohen-Welling Steerable Equivariant CNNs formulated precisely as induced representations Ind_H^G(ρ) mapping local fiber features (transforming under rotation subgroup H = SO(2) or SO(3)) to global feature fields over G = SE(2) or SE(3).",
        "detail_ja": "局所回転群 H = SO(3) のファイバー特徴表現からユークリッド運動群全体 G = SE(3) への誘導表現 Ind_H^G(ρ) として定式化されるSteerable同変畳み込みニューラルネットワークの一般理論。"
      },
      {
        "domain": "math_bridge",
        "detail": "Artin L-functions and Brauer's induction theorem in algebraic number theory factoring non-abelian Galois L-functions into abelian Hecke L-functions of subgroups.",
        "detail_ja": "ブラウアーの誘導定理とフロベニウス相互律により、非可換ガロア表現のアルティンL関数を部分群の1次元アーベル指標L関数の積・商へ分解する代数的整数論の中核手法。"
      }
    ]
  },
  "str_lie_exp": {
    "essence": "The exponential map exp: g → G and Baker-Campbell-Hausdorff series translate flat tangent Lie-algebra velocities into curved Lie-group trajectories, preserving exact geometric constraints during numerical integration and optimization.",
    "essence_ja": "指数写像 exp: g → G とベイカー・キャンベル・ハウスドルフ（BCH）公式は、平坦な接空間（リー代数）の微小速度を曲がったリー群多様体上の軌道へと正確に写し、幾何学的拘束を厳密に保った積分と最適化を可能にする。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Lie-group exponential/logarithm maps on SO(3) and SE(3) (Rodrigues rotation formula) driving nonlinear bundle adjustment and pose-graph optimization in visual SLAM (ORB-SLAM3, GTSAM, Ceres) for autonomous cars, surgical robots, and AR headsets.",
        "detail_ja": "ロドリゲスの回転公式（SO(3)/SE(3)の指数写像と対数写像）を用い、接リー代数上でガウス・ニュートン更新を行って自動運転車やARグラスの3次元自己位置推定を行うVisual SLAM（ORB-SLAM3, GTSAM）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Time-evolution unitary U(t) = exp(-iHt/ℏ) and Suzuki-Trotter product decompositions (derived from Baker-Campbell-Hausdorff commutator bounds) compiling multi-body Hamiltonians into gate sequences on superconducting and trapped-ion quantum computers.",
        "detail_ja": "時間発展ユニタリ演算子 exp(-iHt/ℏ) に対し、BCH交換子展開に基づく鈴木・トロッター分解を適用して量子化学ハミルトニアンを量子コンピュータの基本論理ゲート列へとコンパイルする量子シミュレーション。"
      },
      {
        "domain": "phys_classical",
        "detail": "Symplectic Yoshida splitting integrators and Crouch-Grossman / Munthe-Kaas Lie-group ODE solvers using BCH series to integrate solar-system orbits and rigid-body attitude over millions of years without energy drift or orthogonality loss.",
        "detail_ja": "BCH公式を用いた吉田シンプレクティック分割積分法およびリー群数値積分法（Munthe-Kaas法）による、数億年スケールの太陽系惑星軌道計算や人工衛星姿勢のエネルギードリフトゼロ・直交性完全保存シミュレーション。"
      },
      {
        "domain": "bio_med",
        "detail": "Log-Euclidean metric on the symmetric positive-definite manifold SPD(3) via matrix exp/log enabling fast, swelling-free averaging, interpolation, and statistical atlas registration of brain Diffusion Tensor MRI scans.",
        "detail_ja": "正定値対称行列多様体上の行列指数・対数写像（Log-Euclidean計量）により、行列式の膨張アーティファクトを起こさずに脳拡散テンソルMRI画像を高速補間・統計平均化する医用画像解析。"
      }
    ]
  },
  "str_root_systems": {
    "essence": "Geometric angle and length ratios of reflection vectors reduce the classification of all continuous simple Lie symmetries to four infinite classical families (A, B, C, D) and five exceptional Dynkin diagrams (G_2, F_4, E_6, E_7, E_8).",
    "essence_ja": "鏡映ベクトルの角度と長さ比の厳しい幾何学条件により、すべての連続単純リー対称性は4つの古典族（A, B, C, D）とたった5つの例外型ディンキン図形（G_2, F_4, E_6, E_7, E_8）へと完全に分類される。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Heterotic E_8 × E_8 superstring gauge anomaly cancellation (Green-Schwarz mechanism); F-theory geometric engineering where Kodaira ADE elliptic-fiber singularities directly generate Standard Model and GUT (A_4=SU(5), D_5=SO(10), E_6) gauge bosons and chiral matter.",
        "detail_ja": "ヘテロティック超弦理論における例外リー群 E_8 × E_8 ゲージ・アノマリー相殺、およびF理論コンパクト化のADE特異点（ディンキン図形）から大統一理論（SU(5), SO(10), E_6）ゲージ場を幾何学的に創発させる理論。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Zamolodchikov's exact E_8 integrable scattering theory predicting 8 excitations with golden-ratio mass ratio m_2/m_1 = (1+√5)/2 in the critical 2D Ising model under magnetic field—experimentally confirmed by neutron scattering in CoNb_2O_6 quantum spin chains.",
        "detail_ja": "磁場中臨界イジング模型を支配する例外型E_8ルート系可積分理論が予言した8種の準粒子質量比（黄金比 m_2/m_1 = 1.618...）と、準1次元磁性体 CoNb_2O_6 の中性子散乱実験による見事な実証。"
      },
      {
        "domain": "cs_crypto",
        "detail": "The E_8 root lattice achieving the proven optimal sphere packing in 8 dimensions (Viazovska's Fields Medal proof), deployed in high-rate trellis-coded V.34 modems, vector quantization speech/video codecs, and lattice wiretap coding.",
        "detail_ja": "8次元ユークリッド空間で厳密に最密な球充填を達成するE_8ルート格子（ヴィヤゾフスカのフィールズ賞業績）を用いた高効率ベクトル量子化データ圧縮・高速モデム格子符号化。"
      },
      {
        "domain": "math_bridge",
        "detail": "ADE universality connecting Dynkin diagrams simultaneously to Platonic solids (McKay correspondence), Arnold's simple catastophe singularities, quiver Gabriel representations, and cluster algebras.",
        "detail_ja": "同じADEディンキン図形が正多面体群（マッカイ対応）、特異点解消（アルノルドのカタストロフ分類）、箙（えびら）の表現論（ガブリエルの定理）に共通して現れる数学界随一の普遍対応。"
      }
    ]
  },
  "str_compact_lie": {
    "essence": "Peter-Weyl generalizes Fourier series to all compact Lie groups using orthogonal matrix elements of irreducible representations, while Cartan-Weyl highest weights index every multiplet and its trace character systematically.",
    "essence_ja": "ピーター・ワイルの定理はフーリエ級数をあらゆるコンパクト・リー群上の既約表現行列要素へと一般化し、最高ウェイト理論とワイル指標公式はすべての多重項スペクトルを整数格子点として体系的に統御する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Highest-weight multiplets (isospin & hypercharge weight diagrams) organizing baryon octets, decuplets, and charmed hadrons in SU(3)/SU(4) quark models; Haar random unitary integration and unitary t-designs via Weyl integration/character formulas in quantum benchmarking.",
        "detail_ja": "最高ウェイト図（アイソスピン・超電荷格子）によるSU(3)クォーク模型のバリオン八重項・十重項の分類、およびワイル積分公式・ハール測度を用いた量子回路ランダムベンチマーキング（ユニタリt-デザイン）解析。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Lattice Quantum Chromodynamics (Lattice QCD) placing SU(3) color gauge links on spacetime edges and expanding the Wilson action over compact SU(3) characters via Peter-Weyl; Loop Quantum Gravity spin-network basis states spanning L²(SU(2)^E) via Peter-Weyl theorem.",
        "detail_ja": "格子量子色力学（Lattice QCD）におけるコンパクトSU(3)群上のハール経路積分と強結合ピーター・ワイル文字展開、およびループ量子重力理論においてピーター・ワイル分解から導かれるスピンネットワーク量子空間基底。"
      },
      {
        "domain": "cs_ai",
        "detail": "Spherical CNNs and SO(3)/SU(2) equivariant neural networks expanding signals on spheres and 3D rotation manifolds in Wigner D-matrix bases (the explicit Peter-Weyl basis of SO(3)) for global weather forecasting (FourCastNet/SFNO) and cryo-EM reconstruction.",
        "detail_ja": "SO(3)上のピーター・ワイル直交基底であるウィグナーD行列展開を用いた球面CNNおよび3D回転同変深層学習による全球気象予測AIやクライオ電子顕微鏡3次元構造再構成。"
      },
      {
        "domain": "earth_astro",
        "detail": "Spherical harmonic expansions (Peter-Weyl decomposition of L²(SO(3)/SO(2))) mapping Earth's GRACE satellite gravity geoid field, geomagnetic multipoles, and Cosmic Microwave Background (CMB) Planck angular power spectra.",
        "detail_ja": "コンパクト商空間 S² = SO(3)/SO(2) のピーター・ワイル分解である球面調和関数展開を用いたGRACE衛星重力ジオイド地図、地球磁場解析、およびプランク衛星の宇宙マイクロ波背景放射（CMB）角度パワースペクトル解析。"
      }
    ]
  },
  "str_localization": {
    "essence": "Formally inverting elements outside a prime ideal acts as an algebraic microscope that zooms in on a single geometric subvariety or frequency pole while discarding all unrelated distant components.",
    "essence_ja": "素イデアルの外側の元を形式的に分母へ入れて可逆化（局所化）することは、無関係な遠方の成分をすべて消し去り、注目する一点や部分図形・極の近傍だけを拡大観察する「代数的顕微鏡」として機能する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Mikusinski operational calculus and algebraic control theory constructing causal rational transfer functions k(s) and stable proper transfer rings RH_∞ by localizing polynomial rings k[s] outside the unstable right half-plane.",
        "detail_ja": "多項式環 k[s] において右半平面に零点をもたない安定多項式集合で局所化することにより、安定なプロパー伝達関数環を構築してPID・H∞制御器を代数設計する既約分解アプローチ。"
      },
      {
        "domain": "cs_algo",
        "detail": "Local Gröbner bases and standard bases in Singular/Macaulay2 localizing at the origin maximal ideal to analyze robot workspace kinematic singularities without interference from spurious solutions elsewhere.",
        "detail_ja": "数式処理システム（Singular等）において原点極大イデアルでの局所環スタンダード基底を計算し、遠方の無関係な解に邪魔されずロボット機構の特異姿勢近傍の挙動だけを高速解析する手法。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Equivariant localization in supersymmetric Quantum Field Theory (Nekrasov instanton partition functions and Pestun localization on S⁴), localizing infinite-dimensional path integrals onto fixed-point loci in localized equivariant cohomology rings.",
        "detail_ja": "超対称場の量子論（ネクラソフ分配関数やペストゥンの球面局所化）において、同変コホモロジー環の局所化を用いて無限次元経路積分を有限次元の固定点積分へと厳密帰着させる非摂動計算。"
      },
      {
        "domain": "math_bridge",
        "detail": "Local-to-global principle in commutative algebra and scheme theory: constructing the structure sheaf O_X on Spec(R) via localized rings R_p at every prime ideal p, and p-adic valuation rings Z_(p) in number theory.",
        "detail_ja": "アフィンスキーム Spec(R) の構造層 O_X を各素イデアルでの局所化 R_p から構成する現代代数幾何学の根幹、および素数pごとの整除性を切り出す数論の局所体・付値環 Z_(p)。"
      }
    ]
  },
  "str_local_rings": {
    "essence": "Focusing on a ring with a unique maximal ideal lets Nakayama's Lemma lift finite linear checks on the tangent residue field to the full local neighborhood, while m-adic completion unlocks formal Taylor/p-adic power-series approximations.",
    "essence_ja": "唯一の極大イデアルをもつ局所環では、中山の補題によって剰余体（一点の接空間）での線形代数的検証が近傍全体へ持ち上がり、完備化によって形式べき級数（テイラー展開）やp進数による極限近似が可能になる。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Catastrophe theory and bifurcation singularity classification (Thom-Mather determinacy theorems) using Nakayama's Lemma inside the local ring of smooth germs E_n to prove when a finite Taylor polynomial captures exact structural buckling and optical caustic shapes (fold, cusp, swallowtail).",
        "detail_ja": "カタストロフ理論と分岐理論（トム・マザーの有限決定性定理）において、関数芽の局所環上で中山の補題を適用し、構造物の座屈や光の火面（コースティクス：折り目・カスプ・燕の尾）が高次項を切り捨てた有限次テイラー展開で完全決定されることを証明する手法。"
      },
      {
        "domain": "cs_algo",
        "detail": "Hensel lifting in m-adic and p-adic completions powering fast polynomial factorization, exact sparse linear system solving over Q, and Newton-Puiseux series root-tracking in computer algebra compilers.",
        "detail_ja": "p進完備化・イデアル進完備化におけるヘンゼルの補題（ニュートン法の代数版）を用いた、数式処理システムでの超高速多項式因数分解および厳密有理数連立方程式ソルバ。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Formal deformation quantization (Kontsevich star-product over formal power-series completions C[[ℏ]]) and formal moduli deformation rings of Calabi-Yau complex structures in string theory.",
        "detail_ja": "プランク定数ℏに関する完備局所べき級数環 C[[ℏ]] 上の変形量子化（コンツェビッチのスター積）、および弦理論における複素構造の形式変形環の解析。"
      },
      {
        "domain": "math_bridge",
        "detail": "p-adic integers Z_p (completion of Z_(p)) and Mazur's Galois representation deformation rings (completed Noetherian local rings) forming the engine of Wiles's R = T modularity theorem proving Fermat's Last Theorem.",
        "detail_ja": "p進整数環 Z_p の構成、およびワイルズによるフェルマーの最終定理証明の心臓部となったガロア表現の普遍変形環（完備ネーター局所環）における R = T 定理。"
      }
    ]
  },
  "str_krull_dim_regular": {
    "essence": "Equating Krull chain dimension with minimal tangent generator count defines smoothness purely algebraically (Regular Local Rings), while Hilbert's Syzygy Theorem guarantees finite linear resolution of all higher relation dependencies.",
    "essence_ja": "素イデアル鎖の長さ（クルル次元）と極大イデアルの最小生成元数（接空間次元）の一致によって「滑らかさ（非特異性）」を純代数的に定義し、ヒルベルトのシジジー定理は関係式の連鎖が有限回で必ず終わることを保証する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Spline finite-element spaces on triangulated CAD meshes (Schenck-Stillman homological spline formula), where free resolutions and syzygies of polynomial ideals determine exact dimensions and bases of C^r-smooth bivariate/trivariate engineering splines for Isogeometric Analysis.",
        "detail_ja": "CADやアイソジオメトリック構造解析（IGA）の三角形・四面体メッシュ上のC^r級滑らかスプライン関数空間において、多項式シジジー（関係式の自由分解）から基底関数の次元と構成を厳密決定する手法。"
      },
      {
        "domain": "cs_ai",
        "detail": "Singular Learning Theory (Sumio Watanabe's WAIC and WBIC information criteria): because deep neural networks have non-regular singular parameter spaces where the Fisher matrix degenerates, resolution of singularities and local algebraic dimension/learning coefficients replace naive parameter counting in generalization bounds.",
        "detail_ja": "渡辺澄夫の特異学習理論（WAIC情報量規準）：深層学習のパラメータ空間が正則局所環にならない特異点を無数に含むため、単純なパラメータ次元ではなく特異点解消と実対数閾値（局所代数次元）が汎化誤差を支配する原理。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Plethystic Hilbert series and syzygy generators counting gauge-invariant chiral-ring operators and relations on supersymmetric vacuum moduli spaces (Cohen-Macaulay and Gorenstein Calabi-Yau singularities where depth equals Krull dimension).",
        "detail_ja": "超対称ゲージ理論の真空モジュライ空間（深さとクルル次元が一致するコーエン・マコーレー／ゴレンシュタイン特異点）において、シジジー分解とヒルベルト級数からゲージ不変演算子の生成元と拘束関係式を数え上げる手法。"
      },
      {
        "domain": "math_bridge",
        "detail": "Auslander-Buchsbaum-Serre theorem proving every regular local ring has finite global homological dimension and is automatically a Unique Factorization Domain (UFD), establishing smoothness stability under localization.",
        "detail_ja": "「正則局所環 ⇔ 大域ホモロジー次元が有限」を示したアウスランダー・ブックスバウム・セールの定理により、滑らかな多様体の局所環が一意分解整域（UFD）であることと特異点のホモロジー的特徴づけを確立。"
      }
    ]
  },
  "str_integral_ext": {
    "essence": "Noether Normalization projects any arbitrarily tangled affine algebraic variety onto a clean flat coordinate space via a finite-to-one branched cover, while Going-Up/Down theorems preserve dimension fibers faithfully.",
    "essence_ja": "ネーターの正規化補題は複雑に絡み合った任意の代数多様体を有限対1の分岐被覆として標準ユークリッド座標空間へ射影し、Going-Up/Down定理はそのファイバーに沿った次元構造の保存を保証する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Cylindrical Algebraic Decomposition (CAD) and Noether-position coordinate changes in symbolic equation solvers (Maple, Mathematica, Singular), putting polynomial systems into triangular integral position so all complex solutions are isolated with finite multiplicity.",
        "detail_ja": "数式処理ソフトの連立代数方程式ソルバにおいて、ネーター正規化による一般座標変換を施すことで解集合を有限分岐被覆（三角形式の整拡大）へ帰着させ、次元削減と全解分離を確実に実行するアルゴリズム。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Rings of algebraic integers O_K (integral closure of Z in cyclotomic and number fields K) forming the core mathematical lattice structure of NIST post-quantum encryption standards (Ring-LWE / Module-LWE in ML-KEM and ML-DSA) and Number Field Sieve RSA factoring.",
        "detail_ja": "有理整数環Zの円分体における整閉包（代数的整数環 O_K）を直接高次元格子として利用するNIST標準耐量子暗号（Ring-LWE / ML-KEM・ML-DSA）および数体篩法（RSA素因数分解）の代数基盤。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Seiberg-Witten spectral curves in 4D N=2 supersymmetric Yang-Mills gauge theory realized as finite integral branched coverings of a base Riemann surface encoding BPS monopole/dyon masses.",
        "detail_ja": "4次元N=2超対称ヤン・ミルズ理論の低エネルギー有効解を与えるサイバーグ・ウィッテン曲線が、基底リーマン面上の有限整分岐被覆として構成されBPSモノポール質量を決定する構造。"
      },
      {
        "domain": "math_bridge",
        "detail": "Direct algebraic proof of Hilbert's Weak Nullstellensatz via Noether Normalization, normalization of singular curves/varieties via integral closure, and ramification/splitting of primes in Dedekind domains.",
        "detail_ja": "ネーター正規化補題を用いたヒルベルトの零点定理の明快な証明、整閉包をとることによる特異代数曲線の正規化（特異点解消の第一段階）、およびデデキント整域における素イデアル分解理論。"
      }
    ]
  },
  "str_flatness": {
    "essence": "Flatness guarantees that geometric fibers vary continuously without sudden dimension jumps or vanishing anomalies, while Faithfully Flat Descent patches local constructions over covers into unique global objects.",
    "essence_ja": "平坦性（Flatness）はパラメータを動かした際に幾何学的ファイバーの次元や不変量が不連続にジャンプしない「連続な族」を保証し、忠実平坦降下は被覆上の局所的構成を唯一の大域的対象へと貼り合わせる。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Moduli spaces of stable curves (Deligne-Mumford compactification M̄_{g,n}) and Hilbert schemes classifying flat families of worldsheets and instantons so string amplitudes and Witten-Kontsevich intersection numbers remain invariant across degenerations.",
        "detail_ja": "弦理論の摂動振幅やインスタントンモジュライ計算において、リーマン面が退化する極限でも種数やヒルベルト多項式が保存される「平坦族（ドリーニュ・マンフォード安定曲線族）」の上で積分を定義する幾何基盤。"
      },
      {
        "domain": "eng_signal",
        "detail": "Differential flatness in nonlinear control theory (Fliess-Lévine-Martin-Rouchon, backed by flatness of difference/differential modules): parameterizing quadrotor drone 3D trajectories and autonomous car parking paths algebraically via 'flat outputs' without integrating nonlinear ODEs.",
        "detail_ja": "非線形制御理論における「微分平坦性（Differential Flatness）」：クアッドローター・ドローンのアクロバット軌道生成や自動駐車経路計画において、微分方程式の数値積分なしに平坦出力の代数微分だけで全制御入力を瞬時に逆算する技術。"
      },
      {
        "domain": "math_bridge",
        "detail": "Grothendieck's Hilbert and Quot schemes parameterizing flat families of subschemes with constant Hilbert polynomial, and Faithfully Flat Descent underpinning étale cohomology, Galois descent, and algebraic stacks.",
        "detail_ja": "ファイバーのヒルベルト多項式の不変性と同値な平坦性によって構成されるヒルベルト・スキーム、およびエタール位相・ガロア降下・代数的スタック理論を支える忠実平坦降下定理。"
      }
    ]
  },
  "str_varieties_null": {
    "essence": "Hilbert's Nullstellensatz establishes an exact dictionary between geometry (algebraic varieties of polynomial zeros) and algebra (radical ideals), converting geometric impossibility and containment into computable polynomial certificates.",
    "essence_ja": "ヒルベルトの零点定理は「幾何学（多項式の共通零点図形）」と「代数学（根基イデアル）」の完全な翻訳辞書を打ち立て、図形の非交差や包含関係を計算可能な多項式恒等式の検証へと変換する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Nullstellensatz & Positivstellensatz certificates in formal hardware multiplier verification (verifying 64-bit ALU arithmetic circuits in Intel/AMD chips via Gröbner ideal membership 1 ∈ I), SAT/SMT polynomial algebraic proof systems, and SOS (Sum-of-Squares) optimization.",
        "detail_ja": "CPUの64ビット乗算器回路のバグ不存在証明（不良状態イデアルに 1 ∈ I が成り立つことを零点定理で代数証明する形式検証）および二乗和（SOS）半正定値緩和による大域的多項式最適化。"
      },
      {
        "domain": "eng_signal",
        "detail": "Multiview geometry in 3D computer vision (Structure from Motion in ARKit, COLMAP, photogrammetry) modeling epipolar/trifocal constraints as algebraic varieties and solving minimal 5-point camera pose problems via ideal elimination.",
        "detail_ja": "3Dコンピュータビジョン（SfM写真測量やARカメラ姿勢推定）において多視点エピポーラ拘束を射影代数多様体としてモデル化し、5点アルゴリズム等の連立多項式をイデアル消去法でリアルタイム求解する技術。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Quantum entanglement classification (SLOCC equivalence classes of multi-qubit states via secant varieties and Segre varieties) and algebraic certificates testing Kochen-Specker non-colorability and Bell-inequality bounds.",
        "detail_ja": "セグレ多様体と割線多様体を用いた多量子ビット量子もつれ状態の分類、およびコッヘン・スペッカーの定理の着色不可能性を零点定理（1 ∈ I）によって計算機証明する量子基礎論。"
      },
      {
        "domain": "bio_med",
        "detail": "Phylogenetic algebraic geometry (Cavender-Felsenstein and Kimura evolutionary tree invariants) identifying true evolutionary tree topologies of DNA sequences as algebraic varieties defined by vanishing phylogenetic rank polynomials.",
        "detail_ja": "DNA塩基配列の進化モデルから導かれる確率分布が特定の代数多様体をなすことを利用し、系統不変多項式の零点判定によって真の生物進化系統樹トポロジーを復元する代数統計学。"
      }
    ]
  },
  "str_scheme_morphisms": {
    "essence": "Proper morphisms generalize topological compactness to relative algebraic families so images remain closed and invariants stay finite, while Nagata compactification embeds any open physical moduli space cleanly inside a complete boundary.",
    "essence_ja": "固有射（Proper Morphism）はハウスドルフ空間のコンパクト性を相対的な代数族へ一般化して閉像と有限コホモロジーを保証し、永田コンパクト化は任意の開いたモジュライ空間を境界付きの完備空間へと埋め込む。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Fulton-MacPherson / Kontsevich compactifications of configuration spaces of points on worldsheets ensuring UV/IR finiteness and well-defined Stokes boundary cancellation of Feynman/string scattering integrals; properness of Hitchin fibrations in 4D gauge dualities.",
        "detail_ja": "点配置空間のコンパクト化（フルトン・マクファーソン／コンツェビッチ構成）によりファインマン積分や弦散乱振幅の発散境界項とストークスの定理を厳密制御する数理物理、およびヒッチン固有射の完全可積分系。"
      },
      {
        "domain": "eng_signal",
        "detail": "Projective compactification eliminating 'solutions escaping to infinity' (Bézout theorem completeness) in homotopy continuation polynomial solvers (Bertini, HomotopyContinuation.jl) for robotics design and AC power-flow grid equations.",
        "detail_ja": "ロボット機構設計や電力網潮流方程式のホモトピー連続法ソルバにおいて、アフィン空間を射影空間へコンパクト化（固有化）することで追跡解の無限遠逃走を防ぎ全解を確実に捕捉する数値代数幾何。"
      },
      {
        "domain": "math_bridge",
        "detail": "Valuative criterion of properness testing completeness via discrete valuation rings, Zariski's Main Theorem factoring quasi-finite maps into open immersions plus finite covers, and Hironaka's resolution of singularities via proper blow-ups.",
        "detail_ja": "離散付値環による固有性の付値判定法、準有限射を開埋め込みと有限射に分解するザリスキの主定理、および固有射であるブローアップの反復による広中平祐の特異点解消定理。"
      }
    ]
  },
  "str_coherent_serre": {
    "essence": "Coherent sheaves unify smooth vector bundles with singular boundary-localized states, while Serre Vanishing kills higher cohomological obstructions at high twist and Serre Duality pairs degrees k and n-k via the canonical bundle.",
    "essence_ja": "連接層は滑らかなベクトル束と部分多様体上に局在する特異状態を一つの枠組みに統合し、セールの消滅定理とセール双対性は標準束を介して余次元間のコホモロジーを美しく対称化する。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Type IIB string D-branes wrapped on lower-dimensional submanifolds of Calabi-Yau 3-folds (where trivial canonical bundle K_X ≅ O_X yields symmetric Serre Duality H^k ≅ (H^(3-k))*), modeled directly as coherent sheaves counting chiral quark/lepton generations via sheaf cohomology H¹(X, E); ADHM construction of Yang-Mills instantons via coherent sheaves on CP³.",
        "detail_ja": "カラビ・ヤウ3次元多様体（標準束が自明でセール双対性が対称化する）の低次元サイクルに巻き付いたDブレーンを連接層として記述し、層コホモロジー次元から素粒子の世代数を算出する超弦現象論、およびADHMヤン・ミルズ・インスタントン構成。"
      },
      {
        "domain": "phys_em",
        "detail": "Penrose twistor transform mapping massless spin-s relativistic wave equations (Maxwell electromagnetism, linearized Einstein gravity) in 4D Minkowski space directly into sheaf cohomology classes H¹(PT⁺, O(-2s-2)) on projective twistor space.",
        "detail_ja": "ペンローズのツイスター理論において、4次元時空のマクスウェル電磁場方程式や線形重力波の質量ゼロ自由場を、射影ツイスター空間上の連接層コホモロジー H¹(PT⁺, O(-2s-2)) の元へと線形変換する対応。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Algebraic-Geometry (Goppa/Tsfasman-Vlăduț-Zink) error-correcting codes exceeding the Gilbert-Varshamov asymptotic bound by evaluating sections H⁰(C, L) of line bundles on curves over finite fields, with minimum distance and dimension governed directly by Riemann-Roch and Serre Duality.",
        "detail_ja": "有限体上の代数曲線上の直線束切断 H⁰(C, L) を用い、リーマン・ロッホの定理とセール双対性によって符号長・次元・最小ハミング距離を厳密設計して古典的限界（ギルバート・バルシャモフ限界）を打ち破った代数幾何符号。"
      },
      {
        "domain": "math_bridge",
        "detail": "Hirzebruch-Riemann-Roch and Grothendieck-Riemann-Roch theorems expressing holistic Euler characteristics χ(X, F) of coherent sheaves through topological Chern and Todd characteristic classes.",
        "detail_ja": "セール消滅定理で有限次元性が保証される連接層コホモロジーのオイラー標数を、チャーン類とトッド類の位相的積分で表すヒルツェブルフ／グロタンディーク＝リーマン・ロッホの定理。"
      }
    ]
  },
  "str_adjunctions_kan": {
    "essence": "Adjoint functors capture the optimal universal approximation between two worlds (free construction vs. forgetful observation), and Mac Lane showed that 'all concepts are Kan extensions'—subsuming limits, induction, and optimal interpolation.",
    "essence_ja": "随伴関手は2つの異なる世界のあいだの「最も効率的な普遍的翻訳（自由構成と忘却観測）」を定式化し、カン拡張は極限・誘導表現・最適補間などあらゆる普遍構成を単一の概念へと統合する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Cousot-Cousot Abstract Interpretation in static program analyzers (Astrée verifying Airbus A380 flight-control C code) built as Galois connections (poset adjunctions α ⊣ γ); currying adjunction (- × A) ⊣ (-)^A; Codensity monad (Right Kan extension) accelerating DSL interpreters from O(n²) to O(n) and functorial database migration via Σ ⊣ Δ ⊣ Π Kan extensions.",
        "detail_ja": "エアバス飛行制御コード検証（Astrée静的解析器）の基盤である抽象解釈理論（ガロア接続＝順序圏の随伴関手 α ⊣ γ）、関数型言語のカリー化随伴、右カン拡張（Codensityモナド）によるDSL高速化およびカン拡張の随伴三つ組（Σ ⊣ Δ ⊣ Π）によるデータベース統合。"
      },
      {
        "domain": "cs_ai",
        "detail": "UMAP dimensionality-reduction algorithm (McInnes-Healy-Melville) explicitly derived via an adjunction between fuzzy simplicial sets and metric spaces, and Left/Right Kan extensions formalizing zero-shot representation transfer and equivariant feature pooling.",
        "detail_ja": "高次元データ可視化の標準手法UMAPの論文設計基盤そのものである「距離空間とファジィ単体的集合の間の随伴関手」、およびカン拡張による教師なし表現転移・マルチスケール特徴集約の圏論的定式化。"
      },
      {
        "domain": "eng_signal",
        "detail": "Kalman duality (controllability vs. observability and LQR optimal control vs. Kalman-Bucy state estimation) and signal-flow network interconnection adjunctions in categorical cyber-physical systems engineering.",
        "detail_ja": "制御理論におけるカルマン双対性（可制御性と可観測性、LQR最適制御とカルマンフィルタ状態推定の随伴双対構造）および信号流ネットワークの階層結合における随伴設計。"
      },
      {
        "domain": "math_bridge",
        "detail": "Freyd's Adjoint Functor Theorem constructing Stone-Čech compactifications, free groups/algebras, abelianizations, sheafifications, and Frobenius reciprocity (Ind ⊣ Res ⊣ Coind) from preservation of limits alone.",
        "detail_ja": "極限保存条件のみからストーン・チェッフコンパクト化、自由群構成、層の構成（層化関手）、表現論のフロベニウス相互律（誘導・制限・余誘導の随伴三つ組）の存在を一挙に保証するフレイドの随伴関手定理。"
      }
    ]
  },
  "str_abelian_cats": {
    "essence": "Abelian categories axiomatize kernels, cokernels, and exact sequences so diagram-chasing tools like the Snake and Five Lemmas automatically stitch local invariants into global connecting homomorphisms across topology, algebra, and physics.",
    "essence_ja": "アーベル圏は核・余核・完全系列の振る舞いを公理化し、蛇の補題や五項補題などの図式追跡によって、局所的な計算から大域的な障害（連結準同型）を自動的に浮かび上がらせる。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Zigzag and multi-parameter persistent homology in Topological Data Analysis using long exact Mayer-Vietoris sequences and Snake-Lemma connecting homomorphisms to stitch local point-cloud patches into global topological barcodes.",
        "detail_ja": "大規模点群データの位相的データ解析（TDA）において、蛇の補題から導かれるマイヤー・ヴィートリス長完全系列を用いて分割パッチの局所ホモロジーから全体形状のパーシステント・バーコードを高速合成する手法。"
      },
      {
        "domain": "phys_relativity",
        "detail": "BRST gauge cohomology and anomaly descent equations in Quantum Field Theory where Snake-Lemma connecting maps δ: H^k → H^(k+1) translate classical gauge invariance violations at one loop into Wess-Zumino consistency conditions and chiral anomalies.",
        "detail_ja": "場の量子論のBRSTコホモロジーおよびアノマリー降下方程式において、短完全系列に対する蛇の補題の連結準同型 δ が量子カイラル・アノマリー（ウェス・ズミノ整合条件）を系統的に生成する機構。"
      },
      {
        "domain": "eng_signal",
        "detail": "Malgrange-Oberst duality identifying linear shift-invariant PDE/difference behavioral control systems with an opposite abelian category of finitely presented polynomial modules, where exact sequences correspond directly to subsystem interconnections and quotient observers.",
        "detail_ja": "行動論的システム制御理論（Malgrange-Oberst双対性）において、線形偏微分・差分制御システムと有限表示加群のアーベル圏を反変同値で結び、短完全系列によって部分システム分解と状態オブザーバを厳密設計する理論。"
      },
      {
        "domain": "math_bridge",
        "detail": "Freyd-Mitchell Embedding Theorem legitimizing element-wise diagram chasing (Five Lemma, Nine Lemma, Snake Lemma) inside abstract sheaf categories where objects have no literal set-theoretic global elements.",
        "detail_ja": "大域的な「元」が存在しない抽象的な層のアーベル圏においても、あたかも通常の加群の元を追跡するかのように蛇の補題や五項補題の図式追跡証明を行ってよいことを保証するフレイド・ミッチェルの埋め込み定理。"
      }
    ]
  },
  "str_proj_inj_flat": {
    "essence": "Replacing a complicated singular or constrained module by an exact chain resolution of free, projective, or injective building blocks turns non-exact nonlinear obstructions into routine linear-algebraic chain computations.",
    "essence_ja": "複雑な制約やねじれを持つ加群を、扱いやすい射影加群・入射加群・平坦加群の完全系列（分解）に置き換えることで、非自明な障害や特異性をルーチンな線形代数のチェイン計算へと還元する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Quillen-Suslin Theorem (Serre's conjecture proving projective modules over k[x_1,...,x_n] are free) applied directly in multidimensional signal processing (Youla-Bongiorno, Park-Woodburn algorithm) to synthesize unimodular completion filter banks for lossless 2D/3D video/wavelet subband coding and MIMO control.",
        "detail_ja": "「多項式環上の射影加群はすべて自由加群である」というキレン・ススリンの定理（セール予想）の建設的アルゴリズムを直接応用した、画像・映像の無損失多次元ウェーブレット・フィルタバンクのユニモジュラ補完設計。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Koszul projective/free resolutions inside Tate-BV-BRST quantization resolving degenerate gauge constraint surfaces (where naive phase-space division fails) by introducing antifield/ghost grading towers.",
        "detail_ja": "拘束条件が退化する複雑なゲージ理論のBV（バタリン・ヴィルコヴィスキー）量子化において、コシュール自由・射影分解を導入して反場（アンチフィールド）の階層を構築し特異拘束面を解消する手法。"
      },
      {
        "domain": "cs_algo",
        "detail": "Free resolution algorithms (Schreyer's theorem in Macaulay2 / Singular / CoCoA) computing Hilbert functions and Castelnuovo-Mumford regularity to bound worst-case Gröbner basis memory/time complexity before execution.",
        "detail_ja": "数式処理システム（Macaulay2, Singular）のシュライアー自由分解アルゴリズムによるカステルヌオーヴォ・マンフォード正則度の算出と、多項式系求解の計算量上限予測。"
      },
      {
        "domain": "math_bridge",
        "detail": "Swan's theorem equating topological vector bundles over compact spaces X with finitely generated projective modules over C(X) (linking non-trivial Möbius/Hopf bundles to non-free projective modules), and Grothendieck's proof that sheaf categories have enough injectives.",
        "detail_ja": "コンパクト空間上の位相的ベクトル束と連続関数環上の有限生成射影加群を完全同一視するスワンの定理（非自明なねじれ束＝自由でない射影加群）、および層の圏が十分な入射的対象をもつことを示した東北論文の基盤。"
      }
    ]
  },
  "str_ext_tor": {
    "essence": "Derived functors Ext and Tor measure the exact failure of Hom and Tensor Product to preserve exactness—quantifying infinitesimal geometric deformations, extension obstructions, and excess intersection multiplicities.",
    "essence_ja": "導来関手 Ext と Tor は、準同型関手 Hom とテンソル積が完全系列を保ち損ねる「誤差」を精密に計測することで、幾何構造の無限小変形、拡大の障害、図形どうしの過剰な交わり重複度を数値化する。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Open-string spectrum between intersecting Type IIB D-branes E and F given directly by Ext^k(E, F): Ext⁰ counts tachyon/Higgs condensates, Ext¹ parameterizes massless chiral matter & brane moduli deformations, and Ext² captures superpotential obstructions; Serre's Tor intersection formula Σ (-1)^i length Tor_i(O_Y, O_Z) counting exact intersection numbers.",
        "detail_ja": "超弦理論において2枚のDブレーン（連接層E, F）間に張られた開弦の質量ゼロ物質状態が Ext¹(E, F) で、ポテンシャル変形障害が Ext²(E, F) で直接与えられ、セールのTor交点公式が部分多様体の厳密な交点重複度を与える幾何物理対応。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Universal Coefficient Theorem expressing cohomology with arbitrary U(1) or Z_n coefficients via Ext¹(H_{k-1}(X;Z), G) and homology via Tor_1—essential for classifying torsion topological phases of matter and crystalline SPT invariants.",
        "detail_ja": "普遍係数定理における Ext¹ 項と Tor_1 項が整数ホモロジーのねじれ（Torsion）を拾い上げることで、結晶対称性や時間反転対称性に守られたねじれトポロジカル超伝導体・絶縁体相を精密分類する物性理論。"
      },
      {
        "domain": "eng_signal",
        "detail": "Behavioral PDE control theory characterizing controllability (torsion-freeness: Ext¹(M, R) = 0 or vanishing torsion submodules) and autonomy of distributed parameter systems (flexible robot beams, transmission lines) purely via Ext modules.",
        "detail_ja": "分布定数系（柔軟ロボットアームや伝送線路の偏微分制御系）が可制御であるための必要十分条件を、システム加群Mの導来関手 Ext¹ の消滅（ねじれ自由性）によって純代数的に自動判定する制御理論。"
      },
      {
        "domain": "math_bridge",
        "detail": "Kodaira-Spencer-Grothendieck deformation theory where first-order deformations live in Ext¹ and obstructions to lifting live in Ext²; group cohomology H^n(G, A) = Ext^n_{Z[G]}(Z, A) unifying Galois cohomology and class field theory.",
        "detail_ja": "一次無限小変形が Ext¹ に、高次への持ち上げ障害が Ext² に宿る変形理論の一般原理、および群コホモロジー H^n(G, A) = Ext^n_{Z[G]}(Z, A) による類体論・ガロアコホモロジーの統一。"
      }
    ]
  },
  "str_spectral_seq": {
    "essence": "Spectral sequences compute intractable global invariants by filtering a space or double complex into manageable layers and iteratively turning pages (E_1 ⇒ E_2 ⇒ ... ⇒ E_∞) as successive higher-order differentials cancel out.",
    "essence_ja": "スペクトル系列は、一挙には計算不能な巨大な空間や二重複体を階層（フィルトレーション）にスライスし、ページをめくる逐次近似（E_1 ⇒ E_2 ⇒ ... ⇒ E_∞）によって高次の相互作用を段階的に相殺しながら極限の不変量を算出する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Atiyah-Hirzebruch Spectral Sequence (AHSS) computing K-theory and cobordism groups from ordinary crystal Brillouin-zone cohomology—serving as a standard tool in condensed matter physics for classifying interacting Symmetry-Protected Topological (SPT) phases and crystalline Majorana modes.",
        "detail_ja": "結晶ブリルアンゾーンの通常のコホモロジー（E_2ページ）から出発し、高次微分 d_2, d_3 の障害判定を経てK理論やコボルディズム群を算出するアティヤ・ヒルツェブルフ・スペクトル系列（トポロジカル絶縁体・超伝導体の標準分類計算機）。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Leray-Serre and Hodge-to-de Rham spectral sequences computing cohomology of fibered Calabi-Yau manifolds (elliptic/K3 fibrations in F-theory and heterotic-IIA string duality) and BRST gauge-ghost multi-graded perturbative complexes.",
        "detail_ja": "楕円ファイバー構造をもつカラビ・ヤウ多様体（F理論や弦双対性）のコホモロジーを底空間とファイバーから段階計算するルレイ・セール・スペクトル系列、およびBRST多重複体の摂動コホモロジー計算。"
      },
      {
        "domain": "phys_classical",
        "detail": "Birkhoff-Gustavson normal form perturbation theory and adiabatic multiscale PDE homogenization formulated as spectral sequences of filtered Lie algebras, eliminating fast oscillations page by page to isolate slow secular resonant dynamics.",
        "detail_ja": "非線形振動論・天体摂動論のバーコフ標準形計算をフィルトレーション付きリー代数のスペクトル系列として定式化し、ページを進めるごとに速い振動項を消去して遅い共鳴永年項だけを抽出する漸近解析。"
      },
      {
        "domain": "cs_ai",
        "detail": "Mayer-Vietoris and persistent homology spectral sequences parallelizing topological barcode computation across distributed GPU/cluster covers of massive 3D brain-connectome and cosmological datasets.",
        "detail_ja": "巨大な脳コネクトームや宇宙大規模構造データの位相的データ解析（TDA）において、被覆分割ごとのマイヤー・ヴィートリス・スペクトル系列を用いてパーシステントホモロジーを分散並列計算するアルゴリズム。"
      }
    ]
  },
  "str_morita_k0": {
    "essence": "Morita equivalence reveals when distinct non-commutative rings share identical module representation worlds, while Grothendieck's K_0 group turns irreversible direct-sum decompositions into formal subtraction integers encoding stable topological charges.",
    "essence_ja": "森田同値は見かけの異なる非可換環がまったく同じ表現の世界（加群の圏）をもつ条件を明かし、グロタンディークK_0群は直和しかできないベクトル束や射影加群に「形式的な引き算」を導入して安定なトポロジカル電荷を取り出す。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Kitaev's Periodic Table of Topological Insulators and Superconductors using topological K-theory K_0 / KO_0 (and Bott/Clifford Morita 2-fold and 8-fold periodicity Cl_{n+8} ∼_M Cl_n) to classify all 10 symmetry classes of gapped free-fermion phases, Quantum Hall Chern numbers, and protected boundary states across dimensions.",
        "detail_ja": "クリフォード代数の森田同値（実8周期・複素2周期のボット周期性）とグロタンディークK群（K_0, KO_0）を用いて、量子ホール効果からトポロジカル絶縁体・超伝導体までの全10対称性クラスを空間次元ごとに完全分類した「キタエフの周期表」。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Witten-Minasian-Moore classification showing that Type IIA/IIB/Type I string D-brane Ramond-Ramond charges are classified not by ordinary differential cohomology, but by K-theory K(X) (capturing tachyon condensation brane-antibrane annihilation [E] - [E] = 0 in K_0); Seiberg-Witten noncommutative torus T²_θ T-duality as C*-algebra Morita equivalence.",
        "detail_ja": "超弦理論においてDブレーンと反Dブレーンの対消滅（タキオン凝縮：[E]-[E]=0）を自然に記述するためDブレーン電荷がK群 K_0(X) で分類されるというウィッテンの発見、および非可換トーラス上のT双対性と森田同値の一致。"
      },
      {
        "domain": "cs_algo",
        "detail": "Grothendieck group completion turning commutative monoids (natural numbers, resource multisets, Petri-net markings, polynomial semirings) into abelian groups with formal inverses in verified type systems and compiler polyhedral loop analysis.",
        "detail_ja": "可換モノイドから逆元をもつアーベル群を普遍構成する「グロタンディーク群構成（自然数から整数への拡張の一般化）」の、定理証明支援系（Lean/Coq）の形式算術ライブラリおよびリソース消費型システムへの応用。"
      },
      {
        "domain": "math_bridge",
        "detail": "Atiyah-Singer Index Theorem expressing analytical elliptic PDE indices via topological K_0 classes, Krull-Schmidt unique indecomposable decomposition in quiver/finite-dimensional representations, and algebraic K-theory linking number-theoretic class groups to geometry.",
        "detail_ja": "楕円型微分作用素の解析的指数をK_0群の位相的指数と結ぶアティヤ・シンガーの指数定理、クルル・シュミットの直既約一意分解定理、およびイデアル類群を高次元化した代数的K理論。"
      }
    ]
  }
};
