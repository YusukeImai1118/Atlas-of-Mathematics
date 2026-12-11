window.MATH_ATLAS_APPS_EXT_03 = {
  "str_symmetric_group": {
    "essence": "Capturing every possible permutation of identical elements governs multi-particle exchange statistics, combinatorial optimization, and permutation-invariant neural architectures.",
    "essence_ja": "同種要素のあらゆる置換を網羅する対称群は、多粒子系の交換統計、組合せ最適化、順序不変なニューラルネットワーク設計の骨格を支配する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Bosonic symmetric and fermionic antisymmetric multi-particle wavefunctions (Pauli exclusion principle and Slater determinants) classified by trivial and sign representations of S_n.",
        "detail_ja": "対称群 S_n の自明表現と符号表現によるボース粒子（対称）およびフェルミ粒子（反対称・パウリ排他律とスレーター行列式）の多体波動関数の分類。"
      },
      {
        "domain": "cs_ai",
        "detail": "Permutation-invariant and equivariant DeepSets, Graph Neural Networks, and attention mechanisms operating on unordered point clouds and molecular graphs.",
        "detail_ja": "順序を持たない点群データや分子グラフに対して対称群 S_n の置換不変性・同変性を保証する DeepSets、グラフニューラルネットワーク、アテンション機構。"
      },
      {
        "domain": "cs_algo",
        "detail": "Sorting network design via adjacent transpositions, Cayley-graph routing in interconnection networks, and traveling-salesperson permutation search.",
        "detail_ja": "隣接互換の積によるソーティングネットワーク設計、対称群のケイリーグラフを用いた並列計算機結合網ルーティング、巡回セールスマン問題の置換空間探索。"
      }
    ]
  },
  "str_semigroup": {
    "essence": "Associative composition without requiring reversibility models irreversible time evolution, dissipative heat flows, and sequential state-machine transitions.",
    "essence_ja": "逆操作を仮定せず結合律のみを課す半群は、不可逆な時間発展、散逸的な熱拡散プロセス、オートマトンの状態遷移列を自然に記述する。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Strongly continuous contraction semigroups (Hille-Yosida operators) governing irreversible heat diffusion, Fokker-Planck relaxation, and open quantum Lindblad master dynamics.",
        "detail_ja": "不可逆な熱伝導方程式、フォッカー・プランク緩和過程、開放量子系のリンドブラッド時間発展を支配する強連続縮小半群。"
      },
      {
        "domain": "cs_algo",
        "detail": "Syntactic transformation semigroups of finite-state automata (Krohn-Rhodes decomposition) and parallel prefix-scan (Blelloch scan) reductions over associative operators.",
        "detail_ja": "有限オートマトンの構文半群（クローン・ローズ分解）と、結合的な二項演算だけからO(log n)並列集計を実現する並列プレフィックススキャン。"
      },
      {
        "domain": "bio_med",
        "detail": "Markov transition semigroups modeling irreversible nucleotide substitution over evolutionary time in phylogenetic trees.",
        "detail_ja": "分子系統樹における進化時間に沿った不可逆なDNA塩基置換過程を記述する連続時間マルコフ遷移半群。"
      }
    ]
  },
  "str_monoid": {
    "essence": "Adding a neutral identity element to associative composition provides the universal abstraction for parallel MapReduce aggregation, formal language concatenation, and composable software pipelines.",
    "essence_ja": "結合的な合成に単位元を加えたモノイドは、大規模並列集約（MapReduce）、文字列・形式言語の連結、関数型ソフトウェア設計の普遍的な基盤を与える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Distributed MapReduce and Apache Spark fold/reduce aggregations, segment trees, and functional programming monoidal typeclasses enabling chunk-independent parallel reduction.",
        "detail_ja": "分散MapReduceやApache Sparkの並列集約、セグメント木区間クエリ、関数型プログラミングにおけるチャンク分割独立な並列畳み込み。"
      },
      {
        "domain": "eng_signal",
        "detail": "Free monoids Σ^* of symbol strings over finite alphabets forming the mathematical foundation of lexical tokenizers, regular expressions, and digital communication bitstreams.",
        "detail_ja": "有限アルファベット上の文字列全体がなす自由モノイド Σ^* による正規表現・字句解析器・デジタル通信ビット列の定式化。"
      },
      {
        "domain": "econ_fin",
        "detail": "Composable financial transaction ledgers and event-sourcing state logs with empty-batch identity and associative log concatenation.",
        "detail_ja": "空バッチを単位元としログ連結を結合演算とするイベントソーシング台帳および分散決済トランザクション履歴の一貫性管理。"
      }
    ]
  },
  "str_subgroup": {
    "essence": "Restricting to a closed reversible subset isolates residual symmetries after symmetry breaking, conserved sub-dynamics, and prime-order cryptographic workspaces.",
    "essence_ja": "閉じた可逆な部分集合（部分群）を切り出すことで、対称性の自発的破れの後に残る対称性や、暗号プロトコルの安全な素数位数部分空間を特定する。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Landau phase transitions (paramagnet to ferromagnet, liquid to crystal, Higgs mechanism) modeled as spontaneous symmetry breaking from a parent group G down to an unbroken subgroup H.",
        "detail_ja": "常磁性から強磁性、液体から結晶、ヒッグス機構に至る相転移を、親の対称群 G から破れずに残る部分群 H への自発的対称性の破れとして記述。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Prime-order Schnorr and elliptic-curve subgroups preventing Pohlig-Hellman small-subgroup confinement attacks in Diffie-Hellman key exchange and digital signatures.",
        "detail_ja": "Diffie-Hellman鍵共有やデジタル署名において小部分群閉じ込め攻撃を防ぐための素数位数シュノア部分群・楕円曲線部分群の選択。"
      },
      {
        "domain": "chem_mat",
        "detail": "Group-subgroup chains tracking crystal polymorph distortions and domain-wall twinning in ferroelectric perovskites.",
        "detail_ja": "強誘電体ペロブスカイト等の結晶相転移における構造歪みと双晶ドメイン壁を跡づける空間群の群・部分群系列。"
      }
    ]
  },
  "str_normal_subgroup": {
    "essence": "Conjugation invariance singles out frame-independent internal symmetries and gauge redundancies that can be factored out cleanly without breaking the ambient algebra.",
    "essence_ja": "共役不変性を持つ正規部分群は、座標系に依存しない内部対称性やゲージ冗長性を特定し、周囲の代数構造を壊さずに商空間へと割り算することを可能にする。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Stabilizer error-syndrome normal subgroups in quantum error-correcting codes and unobservable local gauge transformation subgroups in gauge field theories.",
        "detail_ja": "量子誤り訂正符号におけるシンドローム正規部分群の分離と、ゲージ場理論における観測にかからない局所ゲージ変換群の切り出し。"
      },
      {
        "domain": "chem_mat",
        "detail": "Translation lattice subgroup T ◁ G sitting as a normal subgroup inside every 3D crystallographic space group G so G/T yields the macroscopic crystal point group.",
        "detail_ja": "3次元結晶の空間群 G の中に常に正規部分群として含まれる並進格子群 T ◁ G（商 G/T が巨視的な結晶点群を決定する）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Kernels of all group homomorphisms—including covering-space deck transformation subgroups corresponding to regular topological covers.",
        "detail_ja": "あらゆる群準同型の核としての正規部分群と、位相幾何学における正規被覆空間の被覆変換群との完全対応。"
      }
    ]
  },
  "str_semidirect_prod": {
    "essence": "Twisting two groups together when one acts on the other builds rigid-body motion groups, spacetime Poincaré symmetries, and crystallographic space groups.",
    "essence_ja": "一方の群が他方に作用しながら結合する半直積は、剛体の並進＋回転運動群、相対論のポアンカレ群、結晶空間群を構成する基本文法である。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Euclidean rigid-body motion group SE(3) = ℝ^3 ⋊ SO(3) combining 3D translations and rotations in robotics kinematics, SLAM navigation, and spacecraft attitude-orbit coupling.",
        "detail_ja": "ロボット運動学・自律走行SLAM・宇宙機姿勢軌道制御の基礎となる3次元剛体運動群 SE(3) = ℝ^3 ⋊ SO(3)（並進と回転の半直積）。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Poincaré group ℝ^{1,3} ⋊ O(1,3) uniting spacetime translations with Lorentz boosts and rotations to classify elementary particle mass and spin (Wigner's classification).",
        "detail_ja": "時空並進とローレンツ変換の半直積であるポアンカレ群 ℝ^{1,3} ⋊ O(1,3) と、それに基づく素粒子の質量・スピン分類（ウィグナー分類）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Affine wavelet group ℝ ⋊ ℝ_{>0} combining time translation and scale dilation for continuous wavelet time-frequency transforms.",
        "detail_ja": "連続ウェーブレット時間周波数解析を生み出す、時間シフトとスケール伸縮の半直積アフィン群 ℝ ⋊ ℝ_{>0}。"
      }
    ]
  },
  "str_abelian_group": {
    "essence": "Commutative invertible operations underpin additive conservation laws, harmonic Fourier duality, and homological topological invariants.",
    "essence_ja": "順序に依存しない可逆演算（アーベル群）は、加法的保存量、フーリエ調和双対性、ホモロジー位相不変量、公開鍵暗号演算の土台をなす。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Chord-and-tangent point addition on elliptic curves E(𝔽_q) forming finite abelian groups that secure TLS, SSH, and cryptocurrency digital signatures.",
        "detail_ja": "有限体上の楕円曲線有理点群 E(𝔽_q) がなす有限アーベル群演算を用いたTLS/SSH通信暗号およびデジタル署名。"
      },
      {
        "domain": "eng_signal",
        "detail": "Pontryagin duality on locally compact abelian groups (ℝ, 𝕋, ℤ, ℤ/Nℤ) unifying continuous Fourier transforms, Fourier series, DTFT, and the Discrete Fourier Transform (FFT).",
        "detail_ja": "局所コンパクト・アーベル群（ℝ, 𝕋, ℤ, ℤ/Nℤ）上のポントリャーギン双対性による連続フーリエ変換・フーリエ級数・離散フーリエ変換（FFT）の完全統一。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Additive quantum numbers (electric charge, baryon number, lepton number) and abelian U(1) gauge symmetry of electromagnetism.",
        "detail_ja": "電荷・バリオン数・レプトン数などの加法的保存量子数と、電磁気力を支配する可換 U(1) ゲージ対称性。"
      }
    ]
  },
  "str_cyclic_group": {
    "essence": "Generated by iterating a single fundamental step, cyclic groups govern discrete periodic phenomena, roots-of-unity FFT butterflies, and discrete-logarithm cryptography.",
    "essence_ja": "単一の生成元の反復から生まれる巡回群は、離散的な周期現象、高速フーリエ変換（FFT）の回転因子、離散対数暗号を直接駆動する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Cyclic roots-of-unity groups C_N powering Cooley-Tukey Fast Fourier Transform (FFT) divide-and-conquer butterflies and cyclic redundancy checks (CRC) in Ethernet/Wi-Fi.",
        "detail_ja": "1のN乗根がなす巡回群 C_N の部分群分割を利用した高速フーリエ変換（FFT）バタフライ演算および通信フレームの巡回冗長検査（CRC）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Multiplicative cyclic groups (𝔽_p)^× and prime-order cyclic elliptic-curve groups where exponentiation is fast while the inverse Discrete Logarithm Problem is intractable.",
        "detail_ja": "有限体の乗法巡回群 (𝔽_p)^× 等における高速べき乗計算と逆向きの離散対数問題の計算困難性を利用した鍵交換プロトコル。"
      },
      {
        "domain": "art_music",
        "detail": "12-tone equal-temperament pitch-class clock group ℤ/12ℤ governing musical transpositions, circle-of-fifths generation (gcd(7,12)=1), and Euclidean rhythmic timelines.",
        "detail_ja": "12平均律の音高クラスがなす巡回群 ℤ/12ℤ による移調と、生成元7（完全五度、gcd(7,12)=1）が全12音を巡る五度圏の構造。"
      }
    ]
  },
  "str_p_group": {
    "essence": "Prime-power symmetry hierarchies with guaranteed nontrivial centers organize multi-qubit Pauli error groups and nilpotent algebraic approximations.",
    "essence_ja": "素数べき位数を持ち必ず非自明な中心を備えるp群は、マルチ量子ビットのパウリ演算子群や代数的局所構造の階層を制御する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "n-qubit Pauli group P_n of order 4·2^{2n} (a finite 2-group) whose central phase factors and abelian stabilizer subgroups form the backbone of fault-tolerant quantum computing.",
        "detail_ja": "位数 4・2^{2n} の有限 2群である n量子ビット・パウリ群 P_n と、その中心位相・安定化部分群に基づく誤り耐性量子計算。"
      },
      {
        "domain": "cs_algo",
        "detail": "Babai and Luks p-group divide-and-conquer imprimitivity algorithms forming the core bottleneck solver in graph isomorphism and computational group theory (GAP/Magma).",
        "detail_ja": "グラフ同型判定アルゴリズム（Babai・Luks）の中核サブルーチンとして機能する 2群・p群上の分割統治アルゴリズム。"
      },
      {
        "domain": "math_bridge",
        "detail": "Pro-p Galois groups encoding p-adic towers of number fields in Iwasawa arithmetic and local class field arithmetic.",
        "detail_ja": "数論における p進拡大の無限塔や局所体の分岐階層を統制する副 p群（pro-p 群）。"
      }
    ]
  },
  "str_nilpotent_group": {
    "essence": "Bounded-depth commutator brackets capture canonical Heisenberg uncertainty groups, sub-Riemannian nonholonomic steering, and polynomial-growth discrete geometries.",
    "essence_ja": "有限回の交換子で非可換性が消滅するべき零群は、量子力学のハイゼンベルク群、非ホロノミック制御（縦列駐車）、多項式増大グラフを記述する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Heisenberg group H_{2n+1} (step-2 nilpotent group) encoding position-momentum canonical commutation relations [X, P] = iℏI and coherent radar ambiguity functions.",
        "detail_ja": "位置と運動量の正準交換関係 [X, P] = iℏI を群構造として体現する2段階べき零なハイゼンベルク群 H_{2n+1} とレーダー曖昧度関数。"
      },
      {
        "domain": "eng_signal",
        "detail": "Nilpotent Lie-bracket motion planning for nonholonomic robots and parallel-parking vehicles where sideways displacement is generated by [forward, steer] commutators.",
        "detail_ja": "「前進」と「ハンドル角」の交換子ブラケットから横方向移動を生み出す自動車の縦列駐車や非ホロノミックロボットのべき零近似制御。"
      },
      {
        "domain": "math_bridge",
        "detail": "Gromov's polynomial-growth characterization: finitely generated groups with polynomial ball volume growth are precisely virtually nilpotent groups.",
        "detail_ja": "グロモフの幾何学的特徴づけにより、多項式オーダーの体積増大度を持つ離散ネットワークを正確に特徴づける仮想的べき零群。"
      }
    ]
  },
  "str_simple_group": {
    "essence": "Indivisible symmetry atoms lacking proper normal subgroups serve as the prime building blocks of all finite symmetries, expander communication graphs, and extremal error-correcting codes.",
    "essence_ja": "非自明な正規部分群を持たない「対称性の素数（単純群）」は、すべての有限対称性の最小構成要素であり、高速通信エクスパンダー網や極値符号を生み出す。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Finite simple groups of Lie type PSL(2, q) and Suzuki/Ree groups used to construct explicit optimal Ramanujan and Cayley expander networks with logarithmic diameter.",
        "detail_ja": "PSL(2, q) などのリー型有限単純群のケイリーグラフから構成される、直径が最小で断線に極めて強い最適エクスパンダー通信ネットワーク。"
      },
      {
        "domain": "eng_signal",
        "detail": "Mathieu sporadic simple groups M_{12} and M_{24} acting as automorphism groups of the binary Golay code used in Voyager 1 & 2 Jupiter/Saturn deep-space telemetry.",
        "detail_ja": "ボイジャー探査機の木星・土星画像伝送を守った2元ゴレイ誤り訂正符号の自己同型群として現れる散在型単純群（マシュー群 M_{24}）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Unsolvability of the alternating simple group A_5 (order 60, icosahedral rotation group) obstructing radical closed-form solutions of general quintic equations.",
        "detail_ja": "正二十面体の回転群と同型な最小の非可換単純群 A_5（位数60）の単純性がもたらす、一般5次方程式のべき根による解の不在。"
      }
    ]
  },
  "str_orbit": {
    "essence": "Grouping states reachable from one another under symmetry operations eliminates redundant calculations across molecular isomers, crystal Brillouin zones, and game trees.",
    "essence_ja": "対称変換で互いに移り合う状態を1つの「軌道」に束ねることで、化学異性体の数え上げ、結晶ブリルアン領域計算、探索木の重複を大幅に削減する。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Enumerating distinct chemical isomers (e.g., substituted benzenes and fullerenes) as group-action orbits and restricting electronic DFT calculations to one irreducible Brillouin-zone wedge.",
        "detail_ja": "置換ベンゼンやフラーレン誘導体の構造異性体を置換群作用の「軌道の個数」として厳密計数し、第一原理バンド計算を既約ブリルアン領域の代表点のみへ圧縮する手法。"
      },
      {
        "domain": "cs_algo",
        "detail": "Canonical orbit representatives in SAT solvers, model checking, and AlphaGo/chess endgame tablebases pruning symmetrically equivalent board states.",
        "detail_ja": "SATソルバ、システム検証モデル検査、囲碁・チェス探索木において回転・反転で同じ軌道に属する盤面を1つの代表元に枝刈りする高速化。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Coadjoint orbits in phase space and mass-shell hyperboloid orbits under the Lorentz group classifying elementary relativistic particle states.",
        "detail_ja": "ローレンツ群作用による運動量空間の質量殻双曲面軌道と、シンプレクティック幾何における余随伴軌道量子化。"
      }
    ]
  },
  "str_stabilizer": {
    "essence": "Collecting all symmetries that leave a chosen configuration or state fixed characterizes residual isotropy, optical selection rules, and quantum error-code protection.",
    "essence_ja": "特定の状態や点を動かさず固定する対称操作の集まり（安定化部分群）は、局所的な等方性、分光の選択則、量子誤り訂正の保護空間を決定づける。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Gottesman stabilizer formalism defining logical qubit subspaces as simultaneous +1 eigenspaces fixed by an abelian stabilizer subgroup of Pauli operators (surface codes).",
        "detail_ja": "パウリ演算子の可換な安定化部分群によって +1 に固定される同時固有空間として論理量子ビットを保護するゴッテスマンのスタビライザー量子誤り訂正符号（表面符号）。"
      },
      {
        "domain": "chem_mat",
        "detail": "Site-symmetry stabilizer subgroups of atomic Wyckoff positions in crystals dictating crystal-field orbital splitting, local dipole moments, and NMR chemical-shift degeneracy.",
        "detail_ja": "結晶内の原子サイト（ワイコフ位置）を固定するサイト対称性（安定化部分群）による結晶場軌道分裂・局所双極子モーメント・NMRスペクトル縮退の決定。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Wigner's 'little group' (stabilizer of a particle's reference four-momentum): SO(3) yielding discrete spin s for massive particles versus ISO(2) yielding helicity ±h for massless photons.",
        "detail_ja": "粒子の基準4元運動量を固定する安定化部分群（ウィグナーの小群）が、質量あり粒子では SO(3)（スピン量子数）、質量ゼロの光子では ISO(2)（ヘリシティ ±1）を生む機構。"
      }
    ]
  },
  "str_lie_algebra": {
    "essence": "Linearizing curved continuous transformation groups into flat tangent vector spaces with commutator brackets makes gauge physics, robot kinematics, and angular momentum computable.",
    "essence_ja": "曲がった連続変換群を単位元の接ベクトル空間と交換子ブラケット（リー代数）へ線形化することで、素粒子ゲージ場、ロボット運動学、量子角運動量の厳密計算を可能にする。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Angular momentum Lie algebra su(2) ([J_x, J_y] = iℏJ_z) quantizing atomic spin in half-integer steps, and su(3)_c eight-gluon color Lie algebra of Quantum Chromodynamics.",
        "detail_ja": "角運動量リー代数 su(2)（[J_x, J_y] = iℏJ_z）によるスピン半整数量子化の導出と、量子色力学（QCD）の8種類のグルーオン場を記述する色対称性リー代数 su(3)。"
      },
      {
        "domain": "eng_signal",
        "detail": "Spatial twist algebra se(3) (angular plus linear velocities) and screw theory in multi-joint robot manipulators, drone attitude Kalman filters, and visual odometry.",
        "detail_ja": "多関節ロボットアームのヤコビアン制御、ドローン姿勢推定カルマンフィルタ、3Dビジュアルオドメトリにおける剛体ツイスト速度リー代数 se(3)。"
      },
      {
        "domain": "phys_fluid",
        "detail": "Infinite-dimensional Lie algebra of divergence-free vector fields under the Lie bracket governing ideal incompressible Euler fluid vorticity dynamics (Arnold's geodesic formulation).",
        "detail_ja": "非圧縮理想流体のオイラー渦度方程式を無限次元体積保存微分同相群のリー代数上の測地線流として定式化するアーノルド流体力学。"
      }
    ]
  },
  "str_dynkin_diagram": {
    "essence": "Minimal finite graphs encode the complete periodic table of simple continuous symmetries, guiding Grand Unified Theories, string singularities, and dense sphere packings.",
    "essence_ja": "最小限の頂点と辺からなるディンキン図形は、連続単純対称性の完全な周期表を与え、大統一理論・弦理論の特異点・高次元最密球充填を導く。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Grand Unified Theory (GUT) gauge symmetry breaking chains A_4 = SU(5) → SU(3)×SU(2)×U(1) and D_5 = SO(10) → E_6 → E_8×E_8 heterotic superstring gauge groups read directly by deleting Dynkin nodes.",
        "detail_ja": "ディンキン図形の頂点を1つずつ削ることで直接読み取れる大統一理論およびヘテロティック超弦理論のゲージ群階層（A_4 = SU(5) ⊂ D_5 = SO(10) ⊂ E_6 ⊂ E_8）。"
      },
      {
        "domain": "eng_signal",
        "detail": "E_8 root lattice generated by the E_8 Dynkin diagram achieving optimal 8D sphere packing (Viazovska's Fields-Medal proof) and high-gain trellis constellation coding in modems.",
        "detail_ja": "E_8 ディンキン図形が生成する E_8 ルート格子による8次元空間の最密球充填（ヴィアゾフスカの解決）と高速通信モデムの多値格子符号化。"
      },
      {
        "domain": "math_bridge",
        "detail": "ADE McKay correspondence where identical A_n, D_n, E_6, E_7, E_8 Dynkin diagrams simultaneously classify Kleinian surface singularities, Platonic subgroups of SU(2), and quiver representations.",
        "detail_ja": "同じ A-D-E 型ディンキン図形が、リー代数・正多面体二項群・クライン曲面特異点・箙（クイバー）表現という全く異なる4分野を同時分類するマッカイ対応。"
      }
    ]
  },
  "str_division_ring": {
    "essence": "Allowing exact division without requiring commutative multiplication produces Hamilton's quaternion algebra—eliminating gimbal lock in 3D aerospace and graphics rotations—and optimal wireless space-time codes.",
    "essence_ja": "乗法の可換性を外しつつ非零元の割り算を保証する斜体は、ジンバルロックを解消する3次元回転の四元数体や、高速MIMO無線通信の時空間符号を生み出す。",
    "items": [
      {
        "domain": "earth_astro",
        "detail": "Unit quaternions in Hamilton's division ring ℍ tracking spacecraft, satellite, and inertial-navigation attitudes globally without Euler-angle gimbal-lock singularities.",
        "detail_ja": "ハミルトンの四元数斜体 ℍ の単位元を用いた宇宙機・人工衛星・慣性航法装置の3次元姿勢表現（オイラー角のジンバルロック特異点を完全に回避し球面補間SLERPを実現）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Cyclic division algebras over number fields yielding non-vanishing determinant (NVD) Golden Space-Time Block Codes in Wi-Fi and 4G/5G multi-antenna MIMO wireless transmission.",
        "detail_ja": "巡回斜体（多元体）の非零行列式性を利用してフェージング通信路での信号消失を防ぐ、マルチアンテナMIMO無線通信の時空間ブロック符号（Golden符号）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Quaternion neural networks and 3D computer graphics skeletal animation engines composing smooth spatial orientations with 4 floats instead of 9-entry rotation matrices.",
        "detail_ja": "3DCGの骨格アニメーションや四元数ニューラルネットワークにおいて、9成分回転行列の代わりに4成分で誤差蓄積なく空間回転を合成する計算基盤。"
      }
    ]
  },
  "str_ideal": {
    "essence": "Multiplicatively absorbing subsets package whole systems of polynomial constraints into single algebraic objects, driving error-correcting cyclic codes, robotic kinematics solvers, and lattice cryptography.",
    "essence_ja": "外部からの積を吸収するイデアルは、連立多項式制約の全体を単一の代数対象として束ね、誤り訂正符号・ロボット逆運動学求解・耐量子格子暗号を駆動する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Cyclic, BCH, and Reed-Solomon error-correcting codes defined directly as ideals (g(x)) inside polynomial quotient rings 𝔽_q[x]/(x^n - 1) in SSDs, Blu-ray discs, and satellite links.",
        "detail_ja": "SSDストレージ、Blu-ray、衛星通信のデータを保護する巡回符号・BCH符号・リード・ソロモン符号の、剰余多項式環内のイデアル (g(x)) としての構成と高速復号。"
      },
      {
        "domain": "cs_algo",
        "detail": "Polynomial ideals and Buchberger Gröbner-basis elimination solving nonlinear inverse kinematics of 6-axis industrial robot arms and CAD geometric surface intersections.",
        "detail_ja": "多項式イデアルの変数消去（グレブナー基底計算）による6軸産業用ロボットアームの非線形逆運動学の厳密求解および3次元CAD曲面交線計算。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Ideal lattices in cyclotomic rings ℤ[x]/(x^n + 1) enabling compact public keys and fast NTT multiplication in NIST post-quantum standards ML-KEM (Kyber) and ML-DSA (Dilithium).",
        "detail_ja": "円分環のイデアル格子を用いて鍵サイズ圧縮と高速数論変換（NTT）乗算を両立させたNIST標準耐量子暗号（ML-KEM / ML-DSA）。"
      }
    ]
  },
  "str_quotient_ring": {
    "essence": "Modulo-ideal arithmetic constructs custom finite fields, fast polynomial convolution rings, and automatic differentiation dual numbers out of elementary polynomials.",
    "essence_ja": "イデアルで割った剰余環は、初等的な多項式環から有限体、高速畳み込み演算環、さらには自動微分の二重数までを自在に創り出す製造装置である。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "AES Rijndael S-box byte arithmetic implemented inside the quotient ring 𝔽_2[x]/(x^8 + x^4 + x^3 + x + 1) ≅ GF(256) securing global HTTPS internet traffic and disk encryption.",
        "detail_ja": "剰余環 𝔽_2[x]/(x^8 + x^4 + x^3 + x + 1) による256元ガロア体 GF(2^8) の構成と、世界の通信・ストレージを守るAES共通鍵暗号S-boxの演算実装。"
      },
      {
        "domain": "cs_ai",
        "detail": "Ring of dual numbers ℝ[ε]/(ε^2) implementing exact machine-precision forward-mode automatic differentiation f(x + ε) = f(x) + f'(x)ε in scientific machine learning and physics engines.",
        "detail_ja": "ε^2 = 0 で割った二重数の剰余環 ℝ[ε]/(ε^2) に f(x + ε) を代入するだけで数値誤差ゼロの導関数 f'(x) を同時計算する前進モード自動微分。"
      },
      {
        "domain": "cs_algo",
        "detail": "Negacyclic polynomial quotient rings ℤ_q[x]/(x^N + 1) powering fast O(N log N) Number-Theoretic Transform (NTT) big-integer multiplication and homomorphic encryption.",
        "detail_ja": "剰余環 ℤ_q[x]/(x^N + 1) 上の数論変換（NTT）による多倍長整数乗算の O(N log N) 高速化および完全準同型暗号の暗号文多項式演算。"
      }
    ]
  },
  "str_prime_ideal": {
    "essence": "Irreducible multiplicative divisibility generalizes prime numbers to Dedekind number rings and identifies the indecomposable irreducible components of nonlinear solution spaces.",
    "essence_ja": "積の分解不可能性を表す素イデアルは、素数の概念を高次の整数環へ拡張して素因数分解を復活させるとともに、非線形解空間の既約成分を特定する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Primary/prime ideal decomposition splitting tangled nonlinear mechanical linkage equations (e.g., Stewart platforms) into distinct irreducible assembly motion modes.",
        "detail_ja": "多項式イデアルの素イデアル分解により、パラレルリンク機構（スチュワート・プラットフォーム等）の複雑な拘束条件を独立な既約動作モード成分へ分離する機構解析。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Splitting of rational primes into prime ideals in number-field orders driving the General Number Field Sieve (GNFS)—the asymptotically fastest algorithm calibrating RSA key sizes.",
        "detail_ja": "代数体の整数環における素イデアル分解を利用した一般数体篩法（GNFS）と、その計算量解析に基づくRSA公開鍵長の安全性設計。"
      },
      {
        "domain": "math_bridge",
        "detail": "Points of Spec(R) in scheme geometry where generic non-maximal prime ideals represent whole irreducible curves and surfaces together with their generic behavior.",
        "detail_ja": "スキーム Spec(R) の「点」としての素イデアル（極大でない素イデアルが曲線や曲面全体を代表する生成点として機能し、幾何学的な一般論を代数化する）。"
      }
    ]
  },
  "str_maximal_ideal": {
    "essence": "Pinpointing classical points via evaluation homomorphisms turns algebraic rings into concrete function spaces on geometric manifolds and compact spectra.",
    "essence_ja": "剰余環が体となる極大イデアルは、関数環から空間の「具体的な1点での評価」を純代数的に復元し、作用素環・幾何・最適化を結ぶ。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Gelfand-Naimark reconstruction recovering the classical phase/configuration space of a physical system as the maximal ideal spectrum of its commutative C*-algebra of observables.",
        "detail_ja": "ゲルファント＝ナイマルク双対性により、可換な物理観測量の C*環の「極大イデアル空間」として古典的な空間の点と位相を純代数的に復元する枠組み。"
      },
      {
        "domain": "eng_signal",
        "detail": "Wiener's non-vanishing Fourier Tauberian invertibility criterion proved instantaneously via maximal ideals of the Banach convolution algebra L^1(ℝ) in filter deconvolution.",
        "detail_ja": "畳み込みバナッハ環の極大イデアル理論から直ちに導かれるウィーナーの逆フィルタ存在条件（伝達関数のフーリエ変換が零点を持たないことと逆畳み込み可能性の同値性）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Constructing every finite extension field GF(p^n) by quotienting 𝔽_p[x] by the maximal ideal (f(x)) generated by an irreducible degree-n polynomial.",
        "detail_ja": "n次既約多項式が生成する極大イデアル (f(x)) で多項式環 𝔽_p[x] を割ることによる、暗号・符号用のあらゆる拡大有限体 GF(p^n) の具体的構成。"
      }
    ]
  },
  "str_module": {
    "essence": "Extending linear spaces from fields to general rings unifies time-invariant linear control systems, crystal lattice vibrations, and post-quantum module cryptography.",
    "essence_ja": "スカラーを体から一般の環へ広げた加群は、線形時不変制御システム、周期格子構造、そして次世代の耐量子加群格子暗号を単一の枠組みで扱う。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Kalman's algebraic systems formulation modeling every multi-input multi-output linear time-invariant (LTI) control system as a module over the polynomial differential/shift ring ℝ[s] or ℝ[z].",
        "detail_ja": "多入力多出力の線形時不変（LTI）制御システムを微分・シフト作用素多項式環 ℝ[s] や ℝ[z] 上の加群として定式化し、可制御性と極配置を統一するカルマンの代数的システム理論。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Module-Learning-With-Errors (Module-LWE) over polynomial rings R_q^k balancing security and efficiency at the heart of NIST post-quantum standards ML-KEM and ML-DSA.",
        "detail_ja": "自由度ランク k の多項式環加群 R_q^k 上の Module-LWE 問題に基づき、柔軟なセキュリティスケーリングと高速演算を実現するNIST標準耐量子暗号（ML-KEM / ML-DSA）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Persistence modules over the polynomial ring 𝔽[t] tracking birth and death barcodes of multi-scale topological features in Topological Data Analysis (TDA).",
        "detail_ja": "位相的データ解析（TDA）においてデータのマルチスケールな穴の発生から消滅までのバーコードを 1変数多項式環 𝔽[t] 上の次数付き加群分解として完全分類するパーシステント加群。"
      }
    ]
  },
  "str_free_module": {
    "essence": "Torsion-free coordinate grids over general rings model Bravais crystal lattices, unimodular integer optimization bases, and controllable flat trajectories.",
    "essence_ja": "一般の環の上でねじれのない基底座標を持つ自由加群は、結晶のブラヴェ格子、整数計画法のユニモジュラ基底、微分平坦制御系の設計を担う。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "3D Bravais crystal lattices and reciprocal diffraction lattices modeled as rank-3 free ℤ-modules ℤa_1 ⊕ ℤa_2 ⊕ ℤa_3 with Miller-index dual bases.",
        "detail_ja": "結晶の3次元ブラヴェ格子およびX線回折の逆格子を階数3の自由 ℤ加群 ℤa_1 ⊕ ℤa_2 ⊕ ℤa_3 とその双対基底（ミラー指数）として厳密に記述。"
      },
      {
        "domain": "cs_algo",
        "detail": "LLL and BKZ lattice basis reduction operating on free ℤ-modules ℤ^n to find short nearly-orthogonal basis vectors in integer linear programming and cryptanalysis.",
        "detail_ja": "自由 ℤ加群 ℤ^n の基底をユニモジュラ変換で短く直交に近い基底へと簡約する LLL・BKZ 格子基底簡約アルゴリズム（整数計画法および暗号安全性評価の主力）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Differentially flat multivariable control systems (drones, cranes, articulated vehicles) characterized algebraically as free modules admitting unconstrained flat outputs.",
        "detail_ja": "ドローンや多関節車両の軌道生成を簡潔化する「微分平坦システム」の、拘束条件（ねじれ）を持たない自由加群としての代数的特徴づけ。"
      }
    ]
  },
  "str_proj_module": {
    "essence": "Capturing twisted geometric vector bundles purely as direct summands of free modules links commutative algebra directly to topological insulators and noncommutative geometry.",
    "essence_ja": "ねじれた幾何学的ベクトル束を「自由加群の直和因子（射影加群）」として純代数的に捉えることで、トポロジカル絶縁体や非可換幾何を記述する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Bloch electron valence bands in topological insulators and Quantum Hall systems forming nontrivial projective modules (nonzero Chern class) that obstruct localized Wannier orbitals and force conducting edge states.",
        "detail_ja": "トポロジカル絶縁体や量子ホール系におけるブロッホ電子バンドがなす非自明な射影加群（自由加群になれないねじれが局在ワニエ軌道を阻害し、金属的なエッジ電流を必然的に生む）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Quillen-Suslin (Serre's conjecture) constructive algorithms synthesizing multidimensional lossless filter banks and completing unimodular polynomial rows in multivariable control.",
        "detail_ja": "多変数多項式環上の射影加群が自由加群であることを保証するキレン＝ススリンの構成的アルゴリズムを用いた多次元無損失フィルタバンクおよび多変数フィードバック補償器設計。"
      },
      {
        "domain": "math_bridge",
        "detail": "Serre-Swan equivalence identifying smooth/continuous vector bundles over a compact space X bijectively with finitely generated projective modules over C(X).",
        "detail_ja": "コンパクト空間 X 上の幾何学的なベクトル束の圏と、連続関数環 C(X) 上の有限生成射影加群の圏が完全に同値であることを結ぶセール＝スワン対応。"
      }
    ]
  },
  "str_inj_module": {
    "essence": "Unobstructed map extension and infinite divisibility provide canonical resolutions for sheaf cohomology, boundary-value PDE solvers, and algebraic system duality.",
    "essence_ja": "部分空間からの写像を常に障害なく全体へ拡張できる入射加群は、層のコホモロジー構成や線形偏微分方程式系の可解性双対を与える。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Malgrange-Ehrenpreis-Palamodov fundamental theorem: smooth/distribution function spaces C^∞(Ω) act as injective modules over constant-coefficient PDE rings ℝ[∂_1,...,∂_n], turning PDE compatibility into algebraic syzygies.",
        "detail_ja": "滑らかな関数空間 C^∞(Ω) が定数係数偏微分作用素環 ℝ[∂_1,...,∂_n] 上の入射加群として振る舞う性質（マルグランジュ・パラモドフ理論）を用いた線形偏微分方程式系と行動主義制御の両立条件解析。"
      },
      {
        "domain": "math_bridge",
        "detail": "Flabby/injective sheaf resolutions canonically defining sheaf cohomology H^i(X, F) across algebraic geometry, complex manifolds, and microlocal analysis.",
        "detail_ja": "代数幾何・複素多様体・超局所解析において層のコホモロジー H^i(X, F) を一意かつ普遍的に定義するための入射分解（単射的分解）。"
      }
    ]
  },
  "str_flat_module": {
    "essence": "Preserving exactness under tensor products ensures that parametrized geometric families and physical moduli spaces deform continuously without sudden dimension jumps.",
    "essence_ja": "テンソル積の下で完全性を保つ平坦加群は、パラメータ変形する図形族や物理のモジュライ空間が途中で次元ジャンプを起こさず連続的に振る舞うことを保証する。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Flatness of moduli families of Calabi-Yau manifolds and instanton gauge connections ensuring conservation of virtual dimension and anomaly-free index counts across parameter deformations.",
        "detail_ja": "超弦理論のカラビ＝ヤウ変形族やゲージ理論のインスタントン・モジュライ空間における平坦性（パラメータを動かしても状態数やヒルベルト多項式が不変に保たれる保証）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Flatness of localization rings (like rational transfer functions ℝ(s) over polynomial operators ℝ[s]) allowing poles and zeros to be inverted without creating spurious algebraic syzygy artifacts.",
        "detail_ja": "多項式作用素環 ℝ[s] 上で有理伝達関数環 ℝ(s) が平坦加群となる性質により、伝達関数の極・零点解析で完全系列の関係式が歪まず保存される保証。"
      }
    ]
  },
  "str_integral_domain": {
    "essence": "Forbidding zero-divisors guarantees valid cancellation laws and field-of-fractions embedding, preventing catastrophic annihilations in symbolic algebra and transfer-function ratios.",
    "essence_ja": "零因子を禁じる整域は、安全な両辺簡約律と商体（分数式）の構成を保証し、記号計算や伝達関数比における予期せぬゼロ消滅を防ぐ。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Constructing rational Laplace/Z-transform transfer functions H(s) = N(s)/D(s) as the field of fractions of the polynomial integral domain ℝ[s] in feedback control and digital filter design.",
        "detail_ja": "多項式環 ℝ[s] が整域であることから商体として構成される有理伝達関数 H(s) = N(s)/D(s) と、共通因子簡約による極・零点相殺の厳密な制御設計。"
      },
      {
        "domain": "cs_algo",
        "detail": "Fraction-free Bareiss Gaussian elimination over arbitrary integral domains (ℤ, ℤ[x_1,...,x_n]) computing exact determinants and linear solutions without rational denominator explosion.",
        "detail_ja": "整域の簡約律を活用した分数フリー・バレイス消去法（Bareiss法）による、中間分母の桁爆発を起こさない多変数多項式・多倍長整数行列の厳密消去計算。"
      }
    ]
  },
  "str_ufd": {
    "essence": "Unique prime/irreducible factorization over multivariable polynomials powers exact symbolic GCD simplification, minimal transfer-function realization, and irreducible curve factoring.",
    "essence_ja": "多変数多項式環を含む一意分解整域（UFD）は、数式処理における厳密な因数分解・最大公約式（GCD）簡約や既約伝達関数の最小実現を支える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Multivariate polynomial factorization and modular Hensel-lifting GCD algorithms inside computer algebra engines (Mathematica, Maple, SymPy, SageMath) enabled by K[x_1,...,x_n] being a UFD.",
        "detail_ja": "多変数多項式環 K[x_1,...,x_n] が一意分解整域であることに立脚した、数式処理システム（Mathematica, SymPy等）の高速モジュラーGCD簡約および多項式因数分解エンジン。"
      },
      {
        "domain": "eng_signal",
        "detail": "Coprime numerator-denominator factorization of 2D/multidimensional digital image filters guaranteeing absence of non-essential singularities of the second kind.",
        "detail_ja": "多次元デジタル画像フィルタ H(z_1, z_2) = A/B における一意既約分解を用いた互いに素な既約分数表現と安定性判別。"
      }
    ]
  },
  "str_pid": {
    "essence": "Collapsing every ideal to a single generator unlocks Bezout GCD identities—guaranteeing stabilizing controller synthesis, exact Diophantine pole placement, and cyclic module decomposition.",
    "essence_ja": "すべてのイデアルが単一の生成元で表せる単項イデアル整域（PID）は、ベズー恒等式による安定化制御器設計、厳密な極配置、巡回分解を可能にする。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Youla-Kučera parametrization of all stabilizing feedback controllers via the Bézout identity A(s)X(s) + B(s)Y(s) = 1 over the PID RH_∞ of stable proper rational transfer functions.",
        "detail_ja": "安定プロパーな有理伝達関数環 RH_∞ が単項イデアル整域（PID）であることを利用し、ベズー方程式 AX + BY = 1 からすべての安定化フィードバック制御器を一挙に書き下すユーラ＝クチェラ・パラメトリゼーション。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Extended Euclidean GCD over the PIDs ℤ and 𝔽_p[x] computing modular inverses for RSA key generation and Berlekamp-Massey/Sugiyama decoding of Reed-Solomon codes.",
        "detail_ja": "PID である整数環 ℤ と 1変数多項式環 𝔽_p[x] 上の拡張ユークリッド互除法による RSA 秘密鍵逆元計算およびリード・ソロモン誤り訂正の杉山復号アルゴリズム。"
      }
    ]
  },
  "str_field": {
    "essence": "Unrestricted four-operation arithmetic without zero-divisors provides the universal scalar foundation for exact linear equation solving, vector spaces, and coordinate geometry.",
    "essence_ja": "ゼロ除算を除く加減乗除が完全に閉じた「体」は、連立一次方程式の厳密求解、ベクトル空間、座標幾何学を成り立たせる普遍的なスカラー基盤である。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Gaussian elimination, LU decomposition, and simplex linear programming pivoting requiring exact nonzero scalar division inside a field K.",
        "detail_ja": "ピボット要素による割り算を必要とするガウス消去法・LU分解・線形計画シンプレックス法が破綻なく動作するためのスカラー体構造。"
      },
      {
        "domain": "eng_signal",
        "detail": "Random Linear Network Coding (RLNC) mixing data packets linearly over a field so any receiver collecting k independent linear combinations recovers the original file via matrix inversion.",
        "detail_ja": "通信ネットワークの中継ノードでパケットを体上のランダム線形結合として混合送信し、任意の k 個の独立パケットから逆行列計算で元データを完全復元するネットワーク符号化。"
      }
    ]
  },
  "str_finite_field": {
    "essence": "Exact division inside a finite set of p^n bit-patterns eliminates floating-point rounding drift entirely, powering QR codes, deep-space communications, AES, and zero-knowledge SNARKs.",
    "essence_ja": "有限個（p^n個）のビット列の中で丸め誤差ゼロの完全な四則演算を実現する有限体は、QRコード・宇宙通信・AES暗号・ゼロ知識証明の心臓部である。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Reed-Solomon codes over GF(2^8) enabling QR codes to scan cleanly even when 30% torn or smudged, and protecting data across RAID-6 arrays, CDs/Blu-rays, and Mars rovers.",
        "detail_ja": "有限体 GF(2^8) 上のリード・ソロモン誤り訂正符号により、面積の最大30%が汚損しても一瞬で読み取れるQRコードや、RAID-6ストレージ・火星探査機通信のデータ保護。"
      },
      {
        "domain": "cs_crypto",
        "detail": "zk-SNARK / zk-STARK zero-knowledge proof circuits, Shamir threshold secret sharing over GF(p), and elliptic-curve TLS cryptography operating natively over finite fields.",
        "detail_ja": "有限体上の多項式補間に基づくシャミアの秘密分散法、ブロックチェーンやプライバシー認証のゼロ知識証明（zk-SNARK/STARK）、および楕円曲線TLS暗号。"
      },
      {
        "domain": "cs_algo",
        "detail": "Maximum-length linear-feedback shift registers (LFSRs) over GF(2^n) generating GPS C/A satellite Gold spreading codes and hardware built-in self-test (BIST) patterns.",
        "detail_ja": "GF(2^n) の原始多項式に基づく最大周期線形帰還シフトレジスタ（LFSR）による、GPS衛星測位の拡散符号（Gold符号）および半導体自己診断パターンの生成。"
      }
    ]
  },
  "str_galois_ext": {
    "essence": "Normal, separable field extensions establish a lossless symmetry dictionary between intermediate algebraic subfields and finite permutation subgroups.",
    "essence_ja": "重根なく共役根がすべて揃ったガロア拡大は、中間体の代数構造と有限群の部分群構造を1対1に翻訳する完全な対称性の辞書を打ち立てる。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Frobenius endomorphism x ↦ x^p generating cyclic Galois extensions GF(p^n)/GF(p), accelerating elliptic-curve pairing cryptography (BN/BLS12-381 curves) by 10x via Frobenius trace maps.",
        "detail_ja": "有限体のガロア拡大 GF(p^n)/GF(p) を生成するフロベニウス自己同型 x ↦ x^p を活用した、ペアリング暗号（BLS12-381曲線等）の高速スカラー倍・トレース演算。"
      },
      {
        "domain": "math_bridge",
        "detail": "Compass-and-straightedge regular polygon constructibility (such as Gauss's regular 17-gon) decided precisely by whether the cyclotomic Galois extension ℚ(ζ_n)/ℚ has degree a power of 2.",
        "detail_ja": "円分ガロア拡大 ℚ(ζ_n)/ℚ の拡大次数が 2 のべき乗（フェルマー素数と対応）になるかどうかによって完全に決定される、定規とコンパスによる正 n 角形（ガウスの正17角形など）の作図可能性。"
      }
    ]
  },
  "str_krull_dim": {
    "essence": "Counting maximal chains of prime ideals measures the true intrinsic degrees of freedom of nonlinear constraint varieties, overriding misleading ambient coordinate counts.",
    "essence_ja": "素イデアル鎖の最大長として定義されるクルル次元は、見かけの変数の数に惑わされず、非線形拘束条件を満たす解空間の真の自由度を純代数的に測定する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Computing whether a robotic mechanism or CAD geometric constraint system is rigid (Krull dimension 0: finitely many solutions) versus under-constrained (positive Krull dimension: continuous motion).",
        "detail_ja": "ロボットリンク機構や3次元CADの幾何拘束式イデアルのクルル次元を計算し、構造が剛体として固定されるか（次元0：有限解）、連続的な可動自由度を持つか（次元≥1）を自動判定。"
      },
      {
        "domain": "cs_ai",
        "detail": "Singular learning theory (Watanabe) relating the asymptotic Bayesian generalization loss of deep neural networks to real log canonical thresholds refining Krull dimension at singular parameter sets.",
        "detail_ja": "パラメータ空間が特異点を持つ深層ニューラルネットワークにおいて、素朴なパラメータ次元（クルル次元）に代わる実対数閾値によってベイズ汎化誤差を導く特異学習理論。"
      }
    ]
  },
  "str_vector": {
    "essence": "Bundling multiple numerical attributes or spatial components into one directed entity enables coordinate geometry, force addition, and high-dimensional semantic embeddings.",
    "essence_ja": "複数の数値属性や空間成分を1つの向き付き対象に束ねるベクトルは、力の合成から高次元AI意味埋め込みまであらゆる多変量表現の基本単位となる。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "3D position, velocity, acceleration, force, and momentum vectors obeying parallelogram addition across Newtonian mechanics, structural statics, and orbital trajectory simulation.",
        "detail_ja": "ニュートン力学・建築構造静力学・軌道シミュレーションにおける位置・速度・加速度・力・運動量ベクトルの平行四辺形合成。"
      },
      {
        "domain": "cs_ai",
        "detail": "Dense 768- to 4096-dimensional semantic embedding vectors in Large Language Models and vector databases where conceptual analogies ('King - Man + Woman ≈ Queen') correspond to linear vector arithmetic.",
        "detail_ja": "大規模言語モデル（LLM）やベクトル検索データベースにおいて、言葉や画像の意味を数千次元のベクトルとして埋め込み「王 − 男 ＋ 女 ≈ 女王」を意味空間の加減算として実現する表現。"
      },
      {
        "domain": "eng_signal",
        "detail": "RGB/CMYK color vectors, discrete audio frame vectors, and phased-array antenna steering vectors in radar and 5G beamforming.",
        "detail_ja": "デジタル画像のRGB色ベクトル、音声フレーム信号ベクトル、レーダーおよび5Gビームフォーミングのフェーズドアレイ指向性ステアリングベクトル。"
      }
    ]
  },
  "str_vector_space": {
    "essence": "Axiomatizing linear superposition unifies geometric arrows, differential equation solutions, quantum wavefunctions, and linear error-correcting codes under one universal calculus.",
    "essence_ja": "「定数倍して足し合わせる重ね合わせ」を公理化したベクトル空間は、幾何ベクトル・波動方程式の解・量子状態・線形誤り訂正符号を単一の理論に統合する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Quantum state spaces (complex vector/Hilbert spaces) where linear superposition α|0⟩ + β|1⟩ creates interference phenomena powering quantum computing and interferometry.",
        "detail_ja": "量子状態 α|0⟩ + β|1⟩ の重ね合わせの原理そのものを公理的に体現し、量子干渉や量子計算を可能にする複素ベクトル空間（ヒルベルト空間）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Linear block error-correcting codes (Hamming, LDPC, and Polar codes in 5G) defined directly as k-dimensional vector subspaces C ⊆ (𝔽_2)^n of an n-bit finite-field vector space.",
        "detail_ja": "5G通信やストレージを支えるハミング符号・LDPC符号・ポーラ符号を、有限体 𝔽_2 上の n次元ベクトル空間 (𝔽_2)^n 内の k次元部分ベクトル空間として明快に構成。"
      },
      {
        "domain": "phys_em",
        "detail": "Linear superposition of electromagnetic waves, acoustic fields, and linear ODE/PDE homogeneous solution spaces forming vector spaces.",
        "detail_ja": "マクスウェル電磁波や音響波動場における波の重ね合わせの原理（線形斉次微分方程式の解集合がベクトル空間をなす性質）。"
      }
    ]
  },
  "str_basis": {
    "essence": "Choosing an optimal linearly independent spanning frame turns abstract functions, images, and physical fields into sparse, decoupled coordinate lists.",
    "essence_ja": "最適な基底（座標系）を選び直すことで、複雑な関数・画像・物理場を「ごく少数の非ゼロ成分だけからなる疎（スパース）な数値列」へと簡潔に表現する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Discrete Cosine Transform (DCT) and Daubechies wavelet bases concentrating 99% of photo/audio energy into a tiny fraction of basis coefficients in JPEG, MP3, and H.264/HEVC video.",
        "detail_ja": "画素基底から離散コサイン（DCT）基底やウェーブレット基底へ座標変換することで、画像・音声エネルギーの99%を少数の係数へ集中させる JPEG・MP3・動画圧縮。"
      },
      {
        "domain": "chem_mat",
        "detail": "Gaussian-type atomic orbital basis sets (STO-3G, cc-pVTZ) and plane-wave bases turning the intractable Schrödinger PDE of molecules into finite matrix equations in computational chemistry.",
        "detail_ja": "ガウス型原子軌道基底（cc-pVTZ等）や平面波基底を用いて多電子シュレーディンガー偏微分方程式を有限行列計算へと帰着させる量子化学・第一原理材料設計。"
      },
      {
        "domain": "cs_algo",
        "detail": "Finite-element piecewise-polynomial hat-function bases (FEM) with ultra-sparse local overlap simulating aircraft aerodynamics, car crash structures, and blood flow.",
        "detail_ja": "局所的にしか重ならない区分多項式（ハット関数）基底を用いることで超巨大な疎行列として航空機空力・衝突構造強度・血流を解く有限要素法（FEM）。"
      }
    ]
  },
  "str_dimension": {
    "essence": "Counting independent basis directions quantifies thermodynamic degrees of freedom, communication channel capacity multiplexing, and intrinsic data manifold complexity.",
    "essence_ja": "独立な基底の本数である「次元」は、熱力学の自由度、無線通信の空間多重数、高次元データに潜む本質的な自由度の数を決定する。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Equipartition of thermal energy allocating (1/2)k_B T per quadratic phase-space dimension (3 translational + 2 rotational = 5 dimensions yielding C_V = (5/2)R for diatomic air molecules).",
        "detail_ja": "気体分子の運動モード空間の次元（並進3＋回転2＝5次元）ごとに (1/2)k_B T の熱エネルギーが分配され比熱を決定するエネルギー等分配則。"
      },
      {
        "domain": "eng_signal",
        "detail": "Shannon-Nyquist time-bandwidth theorem: signals of duration T and bandwidth W live in an effective vector space of dimension 2WT, setting the fundamental limit of digital sampling and MIMO streams.",
        "detail_ja": "時間長 T・帯域幅 W のアナログ信号が実質的に「次元 2WT」のベクトル空間をなすことから導かれるシャノン＝ナイキスト標本化限界とMIMO空間多重ストリーム数。"
      },
      {
        "domain": "cs_ai",
        "detail": "Low-Rank Adaptation (LoRA) fine-tuning 70-billion-parameter LLMs inside low-dimensional intrinsic update subspaces of dimension r = 8 to 64 on a single GPU.",
        "detail_ja": "数百億パラメータを持つ大規模言語モデルの重み更新が実質的に低次元部分空間（次元 r = 8〜64）に収まる性質を活用した LoRA 高速ファインチューニング。"
      }
    ]
  },
  "str_kernel": {
    "essence": "The nullspace of an operator isolates conservation equilibriums, parity-check valid codewords, and unobservable sensor blind spots.",
    "essence_ja": "線形写像でゼロに潰れる「核（零空間）」は、定常つり合い解、パリティ検査を通過する正しい符号語、観測センサの死角を過不足なく取り出す。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Flux Balance Analysis (FBA) in systems biology modeling cellular metabolism at steady state via the stoichiometric nullspace ker(S) = {v | S v = 0} to engineer biofuel and drug-producing microbes.",
        "detail_ja": "細胞内代謝ネットワークの化学量論行列 S の核 ker(S)（S v = 0 を満たす定常代謝フラックス空間）を解析して有用物質生産菌を設計するフラックスバランス解析（FBA）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Parity-check decoding of 5G LDPC error-correcting codes where valid transmitted codewords are precisely the kernel ker(H) = {c | H c = 0} of the sparse parity-check matrix H.",
        "detail_ja": "疎なパリティ検査行列 H の核 ker(H) = {c | H c = 0} として正当な符号語全体が特徴づけられ、H y ≠ 0 のシンドロームから誤り位置を特定する5G LDPC符号。"
      },
      {
        "domain": "phys_classical",
        "detail": "Zero-energy kinematic floppy modes and self-stress states of mechanical trusses and origami metamaterials characterized by the kernel of the rigidity matrix.",
        "detail_ja": "トラス構造物や折り紙メタマテリアルの剛性行列の核 ker(R) として抽出される、変形エネルギーゼロの可動機構（フロッピーモード）。"
      }
    ]
  },
  "str_image_linear": {
    "essence": "The attainable output subspace (column space) and its rank govern least-squares projection, robotic workspace reachability, and collaborative-filtering matrix completion.",
    "essence_ja": "線形写像で到達可能な出力全体（像・列空間）とその次元（ランク）は、最小二乗射影、ロボットの可動到達範囲、推薦システムの行列補完を支配する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Low-rank user-item preference matrices in Netflix/Spotify recommendation systems where low image dimension (rank) enables reconstructing missing ratings from sparse samples.",
        "detail_ja": "少数の潜在嗜好因子によって評価行列の像の次元（ランク）が低く抑えられる性質を利用した、推薦システムの低ランク行列補完（協調フィルタリング）。"
      },
      {
        "domain": "eng_signal",
        "detail": "MUSIC and ESPRIT radar/sonar super-resolution direction-of-arrival estimators separating the low-dimensional signal image subspace from the orthogonal noise subspace.",
        "detail_ja": "受信共分散行列の「信号の像部分空間」と直交ノイズ空間を分離することでアンテナ分解能限界を超えた電波・音波到来方向を特定する MUSIC / ESPRIT 超解像法。"
      },
      {
        "domain": "phys_classical",
        "detail": "Instantaneous reachable velocity space im(J(θ)) of a robotic arm's Jacobian matrix J(θ), where drops in image rank pinpoint kinematic singularities.",
        "detail_ja": "ロボットアームのヤコビ行列 J(θ) の像 im(J) が手先の瞬時到達可能速度空間を与え、像の次元（ランク）が落ちる姿勢として特異姿勢を厳密に検出する運動学。"
      }
    ]
  },
  "str_eigenvector": {
    "essence": "Invariant axes that scale without rotating decouple tangled multi-variable networks into pure normal modes, principal data components, and centrality rankings.",
    "essence_ja": "変換で向きが変わらない固有ベクトルは、複雑に絡み合った多変数ネットワークを独立な基準振動モード・主成分軸・重要度ランキングへと一気に解きほぐす。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Google's PageRank algorithm computing the dominant eigenvector π = P π of the multi-billion-node web hyperlink transition matrix to rank global search authority.",
        "detail_ja": "数十億ウェブページのハイパーリンク遷移行列の最大固有値 1 に属する主固有ベクトル π = P π として各ページの重要度を算出する Google PageRank。"
      },
      {
        "domain": "cs_ai",
        "detail": "Principal Component Analysis (PCA) extracting top covariance eigenvectors ('eigenfaces', population-genetics principal axes, financial yield-curve factors) to visualize high-dimensional data.",
        "detail_ja": "共分散行列の上位固有ベクトル（固有顔、集団遺伝学の祖先軸、金利イールドカーブのレベル・スロープ・曲率因子）を取り出して高次元データの本質構造を可視化する主成分分析（PCA）。"
      },
      {
        "domain": "phys_classical",
        "detail": "Normal-mode eigenvectors of mass-stiffness matrices M^{-1}K isolating earthquake building sway shapes and bridge aeroelastic flutter modes, plus principal axes of inertia of spinning satellites.",
        "detail_ja": "超高層ビルの耐震設計における質量・剛性行列の基準振動固有ベクトル分解、および人工衛星の安定自転軸を与える慣性テンソルの慣性主軸（固有ベクトル）。"
      }
    ]
  },
  "str_char_poly": {
    "essence": "Encoding all eigenvalues as roots of one determinant polynomial provides closed-form stability tests for aircraft autopilots, chemical networks, and graph spectra.",
    "essence_ja": "すべての固有値を単一の多項式の根へと凝縮する固有多項式は、固有値を直接解かずとも係数だけから航空機制御や化学反応系の安定性を判定させる。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Routh-Hurwitz and Jury stability criteria checking purely from characteristic-polynomial coefficients det(sI - A) whether all closed-loop poles lie safely in the left half-plane for fly-by-wire aircraft.",
        "detail_ja": "状態行列の固有多項式 det(sI - A) の係数の符号条件だけから、根を数値計算することなく全固有値の実部が負（漸近安定）であるかを瞬時に判定するラウス＝フルビッツ安定判別法。"
      },
      {
        "domain": "chem_mat",
        "detail": "Hückel molecular orbital secular polynomials det(E·I - H) predicting π-electron aromatic stability (4n + 2 rule in benzene) and Sachs graph-theoretic chemical characteristic polynomials.",
        "detail_ja": "共役分子のヒュッケル分子軌道永年多項式 det(EI - H) による π電子エネルギー準位とベンゼン芳香族安定性（4n+2則）の予測。"
      }
    ]
  },
  "str_bilinear_form_def": {
    "essence": "Two-argument linear pairings unify variational weak formulations of PDEs, relativistic spacetime geometry, and game-theoretic payoff matrices.",
    "essence_ja": "2つのベクトルからスカラーを生む双線形形式は、偏微分方程式の弱形式（有限要素法）、相対論の時空計量、ゲーム理論の利得構造を統一的に記述する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Lax-Milgram coercive bilinear energy forms a(u, v) = l(v) forming the rigorous variational engine of every commercial Finite Element Method (FEM) structural and electromagnetic solver.",
        "detail_ja": "微分方程式を双線形形式の変分等式 a(u, v) = l(v)（弱形式）へと書き換え、ラックス＝ミルグラム理論によって解の一意存在と有限要素法（FEM）の収束を保証する数値解析基盤。"
      },
      {
        "domain": "phys_classical",
        "detail": "Skew-symmetric symplectic bilinear form ω(u, v) conserving phase-space area in Hamiltonian mechanics, particle-accelerator beam optics, and long-term planetary symplectic integrators.",
        "detail_ja": "ハミルトン力学の相空間面積保存を司る交代双線形形式（シンプレクティック形式）と、数億年の惑星軌道計算でもエネルギーがドリフトしないシンプレクティック数値積分器。"
      },
      {
        "domain": "econ_fin",
        "detail": "Zero-sum and bimatrix strategic games where expected utility x^⊤ A y is a bilinear form over mixed probability strategy vectors x and y.",
        "detail_ja": "2人のプレイヤーの混合戦略確率ベクトル x, y に対する期待利得 x^⊤ A y を双線形形式として定式化する戦略形ゲームとミニマックス均衡。"
      }
    ]
  },
  "str_spinor": {
    "essence": "Double-valued 720°-periodic representations of spatial and Lorentz rotations form the irreducible mathematical wavefunctions of all matter particles (electrons, quarks, neutrinos).",
    "essence_ja": "空間回転群の二重被覆を担い720度回転で元に戻るスピノルは、電子・クォーク・ニュートリノなど宇宙のすべての物質粒子（フェルミオン）を表す固有の数学言語である。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Pauli 2-component spinors governing electron spin-1/2 Stern-Gerlach quantization, NMR/MRI nuclear magnetic resonance imaging, and Bloch-sphere single-qubit quantum gates.",
        "detail_ja": "電子スピン1/2の量子化を記述するパウリ2成分スピノルと、それに基づく病院のMRI（磁気共鳴画像診断）スピン歳差制御および量子コンピュータの1量子ビット回転ゲート。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Dirac 4-component bispinors predicting antimatter (positrons, applied clinically in hospital PET scans) and Weyl/Majorana chiral spinors in Standard Model weak interactions and topological superconductors.",
        "detail_ja": "反物質（陽電子：医療のPET画像診断に応用）の存在を導いたディラック4成分スピノル、および素粒子標準模型やトポロジカル超伝導体におけるワイル／マヨラナ・スピノル。"
      },
      {
        "domain": "chem_mat",
        "detail": "Massless Dirac spinor quasiparticles moving at 1/300 light speed across honeycomb graphene sheets, suppressed from backscattering by their π Berry-phase spinor rotation.",
        "detail_ja": "ハニカム格子グラフェン中を相対論的質量ゼロ粒子のように走るディラック・スピノル準粒子（スピノルのベリー位相 π により後方散乱が抑制され超高移動度を生む）。"
      }
    ]
  },
  "str_inner_product": {
    "essence": "Measuring lengths, angles, and orthogonal projections turns abstract vector spaces into geometric Hilbert spaces powering cosine-similarity search, matched radar filters, and quantum probabilities.",
    "essence_ja": "長さと角度（直交性）を測る内積は、抽象ベクトル空間を幾何学的な計量空間へと変え、AI類似度検索、レーダー整合フィルタ、量子測定確率を生み出す。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Scaled dot-product attention Softmax(Q K^⊤ / √d) V in Transformers (GPT/Claude/Gemini), cosine-similarity semantic retrieval, and Reproducing Kernel Hilbert Space (RKHS) kernel machines.",
        "detail_ja": "現代LLMの心臓部であるTransformerのスケール付き内積アテンション Softmax(QK^⊤/√d)V、ベクトル検索のコサイン類似度、およびカーネル法（再生核ヒルベルト空間）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Born's probability rule P = |⟨φ|ψ⟩|^2 computing quantum measurement outcomes and transition probabilities directly as the squared modulus of a complex Hermitian inner product.",
        "detail_ja": "状態 |ψ⟩ が測定で |φ⟩ に観測される確率が複素エルミート内積の絶対値2乗 P = |⟨φ|ψ⟩|^2 で与えられる量子力学の基本法則（ボルンの確率規則）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Matched-filter inner products maximizing signal-to-noise ratio in GPS receivers, LIGO gravitational-wave chirp detection, and orthogonal OFDM subcarriers in Wi-Fi/5G.",
        "detail_ja": "ノイズに埋もれた微弱なGPS信号やLIGOのブラックホール合体重力波チャープ波形を検出する整合フィルタ（内積相関）、および互いに直交するWi-Fi/5GのOFDM副搬送波。"
      }
    ]
  },
  "str_exterior_alg": {
    "essence": "Antisymmetric wedge products unify oriented multi-dimensional flux integration, Maxwell's electromagnetic field unification, and fermionic many-body quantum chemistry.",
    "essence_ja": "反対称なウェッジ積を持つ外積代数は、向き付き面積・体積要素の微分形式積分、マクスウェル電磁場方程式の時空統一、多電子量子化学を一挙に記述する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Unifying electric E and magnetic B fields into one spacetime exterior 2-form F = E ∧ dt + B so all four Maxwell equations condense into dF = 0 and d(⋆F) = J.",
        "detail_ja": "電場 E と磁場 B を時空上の外積2次微分形式 F に統合することで、4本のマクスウェル方程式をわずか2行 dF = 0, d(⋆F) = J へと美しく凝縮する幾何学的電磁気学。"
      },
      {
        "domain": "chem_mat",
        "detail": "Fermionic Fock space ⋀ H where the wedge product ψ_1 ∧ ⋯ ∧ ψ_N automatically builds Slater determinants enforcing Pauli's exclusion principle across all of atomic physics and chemistry.",
        "detail_ja": "1粒子状態空間の外積代数 ⋀ H（フェルミオン・フォック空間）において、ウェッジ積 ψ_1 ∧ … ∧ ψ_N が自動的にスレーター行列式を作りパウリの排他律から元素周期表を導く仕組み。"
      },
      {
        "domain": "cs_algo",
        "detail": "Discrete Exterior Calculus (DEC) and Plücker Grassmannian line coordinates powering exact vortex-preserving fluid graphics simulations and 3D ray-triangle intersection visibility.",
        "detail_ja": "渦度や磁束の発散ゼロ保存則を離散メッシュ上で機械精度で厳密に保つ離散外積解析（DEC）と、3DCGレイトレーシングのプリュッカー直線外積座標。"
      }
    ]
  },
  "str_hopf_algebra": {
    "essence": "Combining multiplication, comultiplication splitting, and an antipode inversion organizes multi-particle tensor couplings, Feynman-diagram renormalization, and topological quantum computing.",
    "essence_ja": "積・余積（状態の分配）・対掌射（反転）を兼ね備えたホップ代数は、多粒子系の表現合成、ファインマン図形のくりこみ、トポロジカル量子計算を統括する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Connes-Kreimer Hopf algebra of rooted trees organizing overlapping UV divergences in perturbative Quantum Field Theory Feynman diagrams via the antipode Bogoliubov recursion.",
        "detail_ja": "場の量子論の摂動計算において複雑に重なり合うファインマン図形の紫外発散の差し引き（BPHZくりこみ手順）を、木グラフのホップ代数の対掌射 S として完全に代数化したコンヌ＝クライマー理論。"
      },
      {
        "domain": "chem_mat",
        "detail": "Kitaev quantum double models D(H) built from finite Hopf algebras realizing non-abelian anyonic excitations for fault-tolerant topological quantum memory.",
        "detail_ja": "有限ホップ代数の量子ダブル構成 D(H) から生まれるキタエフ格子模型と、非可換エニオン準粒子の組み紐操作を用いたトポロジカル量子メモリ。"
      },
      {
        "domain": "cs_ai",
        "detail": "Shuffle Hopf algebra of Rough Paths and Chen's iterated-integral path signatures extracting time-warping-invariant features from irregular financial, medical ECG, and handwriting streams.",
        "detail_ja": "ラフパス理論のシャッフル・ホップ代数に基づく反復積分「パス・シグネチャ」特徴量を用いた、不規則時系列（心電図・金融取引・手書き軌跡）の高精度機械学習。"
      }
    ]
  },
  "str_functor": {
    "essence": "Structure-preserving maps between entire categories enable composable functional programming containers, topological invariant pipelines, and schema-safe database migrations.",
    "essence_ja": "圏から圏へ構造と合成則を保って翻訳する関手は、バグのない関数型コンテナ処理、位相不変量抽出パイプライン、データベースの安全なスキーマ変換を支える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Functor typeclasses (`map` / `fmap` over `Option`, `Result`, `Future/Promise`, `Stream`, GPU arrays) lifting pure functions cleanly across asynchronous, fallible, or parallel contexts without boilerplate.",
        "detail_ja": "Rust, Haskell, Scala, TypeScript 等における `Option`・`Future`・並列ストリーム上の `map`（関手）による、エラー処理や非同期文脈を意識させない安全な関数合成アーキテクチャ。"
      },
      {
        "domain": "cs_ai",
        "detail": "Functorial Topological Data Analysis (persistent homology functor Top → Vect) guaranteeing that small perturbations of noisy point clouds produce provably small Wasserstein barcode shifts.",
        "detail_ja": "距離空間の包含射をベクトル空間の線形写像へと関手的に移すことで、ノイズに対する安定性保証を導く位相的データ解析（パーシステント・ホモロジー関手）。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Atiyah-Segal Topological Quantum Field Theory (TQFT) defined literally as a symmetric monoidal functor Z : Cob_d → Vect mapping spacetime cobordism manifolds to quantum evolution operators.",
        "detail_ja": "時空多様体のコボルディズム圏からヒルベルト空間の圏への対称モノイダル関手 Z : Cob_d → Vect そのものとして公理化される位相的場の量子論（TQFT）。"
      }
    ]
  },
  "str_nat_trans": {
    "essence": "Basis-free coherent transformations between functors guarantee polymorphic software refactoring laws (Wadler's free theorems) and coordinate-independent physical tensor equations.",
    "essence_ja": "人為的な選択に一切依存しない関手間の自然変換は、ジェネリックプログラムの自動成立法則（自由定理）や座標系不変な物理法則を保証する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Parametrically polymorphic functions (`head: List<A> → Option<A>`, `flatten`, iterator adapters) acting as natural transformations whose commuting squares enable safe compiler loop-fusion optimizations.",
        "detail_ja": "型パラメータ A に依存せず一様に動作するジェネリック関数（`List<A> → Option<A>` 等）が自然変換の可換図式（ワドラーの自由定理）を自動的に満たす性質を利用したコンパイラの安全なループ融合最適化。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Natural differential operators (such as the exterior derivative d : Ω^k ⇒ Ω^{k+1}) commuting automatically with all smooth spacetime coordinate pullbacks—embodying Einstein's general covariance.",
        "detail_ja": "あらゆる滑らかな座標変換（引き戻し）と自動的に可換な自然変換としての外微分作用素 d（アインシュタインの一般共変性原理の圏論的定式化）。"
      }
    ]
  },
  "str_adjoint_functors": {
    "essence": "Dual pairs of optimal cross-category translations capture compiler abstract interpretation, database query migration, logical quantification, and free-vs-forgetful universal constructions.",
    "essence_ja": "2つの世界を最良近似で行き来する随伴関手（F ⊣ G）は、プログラム静的検証、データベース統合、論理の ∀・∃ 量化子、普遍構成のすべてを支配する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Cousot & Cousot's Abstract Interpretation based on Galois connections (poset adjunctions α ⊣ γ) statically proving absence of division-by-zero and buffer overflows in Airbus flight-control software (Astrée).",
        "detail_ja": "順序圏の随伴関手（ガロア接続 α ⊣ γ）に基づく「抽象解釈」静的解析により、エアバス旅客機の飛行制御コードにゼロ除算や実行時エラーが1つもないことを数学的に完全証明（Astrée検証器）。"
      },
      {
        "domain": "cs_ai",
        "detail": "Reverse-mode automatic differentiation (backpropagation) formulated cleanly as a categorical adjunction / dual pairing lifting forward compositional graphs to exact backward gradient graphs.",
        "detail_ja": "深層学習の誤差逆伝播法（バックプロパゲーション）を前進計算関手に対する随伴構造として捉え、複雑な高階プログラムの自動微分を型安全に導出する圏論的機械学習。"
      },
      {
        "domain": "math_bridge",
        "detail": "Lawvere's categorical logic characterization showing that existential and universal quantifiers ∃_f ⊣ f^* ⊣ ∀_f arise as the left and right adjoints to variable substitution.",
        "detail_ja": "論理の「存在する（∃）」と「すべて（∀）」が、実は変数代入引き戻し関手 f^* の左随伴および右随伴（∃_f ⊣ f^* ⊣ ∀_f）に他ならないというローヴェアの発見。"
      }
    ]
  },
  "str_exact_seq": {
    "essence": "Zero-leakage chains where each step's output equals the next step's kernel stitch local circuit/sensor measurements seamlessly into global topological constraints and anomaly conditions.",
    "essence_ja": "「前の像＝次の核」で情報の漏れがない完全系列は、局所的な回路網・センサ計測データを大域的な保存則やトポロジカル欠陥条件へと厳密につなぎ合わせる。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "The de Rham exact sequence 0 → ℝ → Ω^0 →^{grad} Ω^1 →^{curl} Ω^2 →^{div} Ω^3 → 0 on contractible domains guaranteeing curl-free electrostatic fields admit scalar potentials V and divergence-free B fields admit vector potentials A.",
        "detail_ja": "単連結領域での完全系列（grad の像＝curl の核、curl の像＝div の核）により、渦なし静電場から電位 V、発散なし磁場からベクトルポテンシャル A の存在が自動保証される電磁気学の骨格。"
      },
      {
        "domain": "eng_signal",
        "detail": "Mayer-Vietoris exact sequences verifying whether distributed sensor networks contain coverage holes purely from local pairwise and triple sensor overlap graphs without GPS coordinates.",
        "detail_ja": "各センサがGPS座標を知らなくても「どのセンサ同士の通信圏が重なっているか」の局所データだけからマイヤー＝ヴィートリス完全系列で監視領域の死角（穴）の有無を検知する分散センサ網。"
      }
    ]
  },
  "str_chain_complex": {
    "essence": "Differential sequences obeying d^2 = 0 turn continuous calculus and discrete meshes into finite linear-algebraic matrices that detect topological holes, quantum error codes, and BRST gauge states.",
    "essence_ja": "「境界の境界はゼロ（d^2 = 0）」を満たす鎖複体は、連続空間や離散メッシュを行列計算へ翻訳し、トポロジーの穴・量子誤り訂正符号・ゲージ物理状態を抽出する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Homological CSS quantum LDPC and surface error-correcting codes built directly from length-3 chain complexes C_2 →^{∂_2} C_1 →^{∂_1} C_0 over 𝔽_2 where ∂_1 ∂_2 = 0 guarantees X and Z stabilizers commute and H_1(C) encodes logical qubits.",
        "detail_ja": "𝔽_2 上の鎖複体 C_2 → C_1 → C_0 における ∂_1∘∂_2 = 0 がX・Zパリティ検査演算子の可換性を保証し、1次ホモロジー群 H_1 が保護された論理量子ビット空間をなすホモロジー量子LDPC・表面符号。"
      },
      {
        "domain": "phys_relativity",
        "detail": "BRST cochain complex (Q_{BRST}^2 = 0) isolating physical ghost-free gauge states as the cohomology ker(Q)/im(Q) in Yang-Mills quantum field theory and critical bosonic/superstring quantization.",
        "detail_ja": "非可換ゲージ場理論および超弦理論の量子化において、Q^2 = 0 を満たすBRST鎖複体のコホモロジー ker(Q)/im(Q) として非物理的ゴースト状態を除去し真の物理状態空間を取り出すBRST量子化。"
      },
      {
        "domain": "cs_algo",
        "detail": "Simplicial/cubical chain complexes computing 3D porous-rock permeability tunnels, vascular loops in CT medical scans, and finite-element Whitney edge-element electromagnetic solvers.",
        "detail_ja": "3次元CT医用画像からの血管ループ抽出、多孔質岩石の浸透経路解析、およびスプリアス解を生まないホイットニー辺要素電磁界シミュレータを駆動する単体的鎖複体計算。"
      }
    ]
  }
};
