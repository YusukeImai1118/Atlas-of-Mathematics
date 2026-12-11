window.MATH_ATLAS_APPS_EXT_02 = {
  "num_parity": {
    "essence": "Reducing counts modulo 2 creates the simplest possible discrete invariant—detecting single-step sign flips, forbidding mismatched tilings, and separating bosonic/even from fermionic/odd symmetries.",
    "essence_ja": "個数を mod 2 の二値へと射影する偶奇性（パリティ）は、1ステップごとの反転を逃さず捉える最小の離散不変量であり、誤り検出・空間反転対称性・組合せ的不可能性を支配する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Even/odd parity bits in ECC DRAM memory, RAID-5 XOR parity stripes, and UART serial frames detecting odd-weight bit corruptions in hardware.",
        "detail_ja": "ECCメモリ・RAIDストレージのXORパリティストライプ・シリアル通信フレームにおいて奇数個のビット反転を即座に検知するパリティ検査機構。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Spatial inversion parity P (±1) and fermion-number parity (-1)^{N_F} protected in Majorana superconducting qubits, plus Lee–Yang parity violation in weak nuclear interactions.",
        "detail_ja": "波動関数の空間反転パリティ固有値 (±1)、超伝導量子ビットを守るフェルミ粒子数パリティ保存、および弱い相互作用におけるパリティ対称性の破れ。"
      },
      {
        "domain": "cs_algo",
        "detail": "Permutation parity (even vs. odd inversions) determining solvability of the 15-puzzle and Rubik's Cube states, and bipartite graph two-coloring / odd-cycle obstruction tests.",
        "detail_ja": "置換の偶奇性による15パズルやルービックキューブの可解性判定、およびグラフ理論における奇数長閉路の有無による二部グラフ彩色判定。"
      }
    ]
  },
  "num_figurate": {
    "essence": "Arranging discrete units into regular polygons, tetrahedra, and icosahedra quantifies pairwise interaction counts and minimum-energy shell packings of identical spheres or atoms.",
    "essence_ja": "離散粒子を正多角形や正多面体状に配列する図形数は、総当たり相互作用の組合せ総数や、球・原子クラスターのエネルギー最小シェル充填数を直接与える。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Mackay icosahedral and tetrahedral closed-shell atomic clusters (13, 55, 147, 309, 561 atoms) explaining stability peaks of gold, platinum, and noble-gas nanoclusters.",
        "detail_ja": "金・白金ナノ粒子や希ガスクラスターの安定ピークを説明するマッケイ正二十面体・四面体シェル図形数（13, 55, 147, 309原子の閉殻クラスター数）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Triangular numbers n(n-1)/2 governing exact memory allocation for symmetric distance/covariance matrices, complete network handshakes, and quadratic sorting bounds.",
        "detail_ja": "対称距離行列や共分散行列の圧縮メモリ配置、完全グラフ通信リンク数、および2重ループ比較回数を厳密に与える三角数 n(n-1)/2。"
      },
      {
        "domain": "phys_classical",
        "detail": "Kepler–Hales face-centered cubic (FCC) cannonball pyramidal stacking (tetrahedral numbers n(n+1)(n+2)/6) achieving the maximum 74.05% 3D sphere-packing density.",
        "detail_ja": "四面体数 n(n+1)(n+2)/6 で積み上がる砲弾ピラミッド構造（面心立方格子）が3次元空間の球最密充填率 π/(3√2) ≈ 74.05% を達成するケプラー・ヘイルズ構造。"
      }
    ]
  },
  "num_arith_prog": {
    "essence": "Uniform additive spacing a + kd models constant-rate discrete sampling, harmonic frequency combs, and linear memory strides.",
    "essence_ja": "一定公差 d で等間隔に並ぶ等差数列 a + kd は、一様サンプリング・周波数コム・計算機メモリの線形ストライド走査の数学的骨格をなす。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Nobel-Prize optical frequency combs f_n = f_0 + n f_rep forming millions of ultra-precise evenly spaced laser lines for optical atomic clocks and exoplanet Doppler spectroscopy.",
        "detail_ja": "f_n = f_0 + n f_rep の等差周波数列からなる光周波数コム（ノーベル物理学賞）：光格子時計の超高精度計時や系外惑星ドップラー探査の周波数物差し。"
      },
      {
        "domain": "cs_algo",
        "detail": "Strided array indexing (base + k·stride) enabling SIMD vectorization, CPU cache prefetching, and tensor view slicing in NumPy/PyTorch without copying memory.",
        "detail_ja": "配列の先頭アドレスと公差ストライド（base + k·stride）のみで多次元テンソルのスライスをメモリコピーなしに表現しSIMD並列化する計算機アーキテクチャ。"
      },
      {
        "domain": "math_bridge",
        "detail": "Van der Waerden, Szemerédi, and Green–Tao theorems proving that any positive-density set of integers—and the primes themselves—must contain arbitrarily long arithmetic progressions.",
        "detail_ja": "正の密度を持つ任意の整数集合や素数全体の中に必ず任意の長さの等差数列が出現することを示すセメレディの定理およびグリーン・タオの定理。"
      }
    ]
  },
  "num_divisor": {
    "essence": "Exact integer divisibility d | n governs commensurate sub-periods, symmetric rectangular tilings, and resonance subharmonics without fractional remainder drift.",
    "essence_ja": "余りを一切残さない整除関係 d | n は、端数の出ない完全な等分・空間グリッド分割・周期系の分周同期の必要十分条件を与える。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Integer frequency-divider chains (PLL prescalers dividing gigahertz RF oscillators by exact divisors d) in digital CPU clocks, synthesizers, and quartz timekeeping.",
        "detail_ja": "位相同期回路（PLL）の整数分周器においてGHz帯基準発振から正確な約数比でCPUクロックや通信搬送波を生成するデジタルタイミング設計。"
      },
      {
        "domain": "cs_algo",
        "detail": "GPU thread-block tile sizes, SIMD lane widths, and memory-page alignments chosen as exact divisors of matrix dimensions to eliminate boundary-divergence overhead.",
        "detail_ja": "行列サイズやキャッシュライン幅の約数にタイル寸法を揃えることで端数処理分岐をゼロにするGPUカーネル・並列計算最適化。"
      },
      {
        "domain": "art_music",
        "detail": "Subharmonic string nodal divisions (1/d of string length) producing pure natural harmonics on bowed strings, harps, and brass instruments.",
        "detail_ja": "弦長を自然数の約数比 1/d に分割する節点を軽く触れて澄んだ倍音（フラジオレット）を鳴らす弦楽器・音響共鳴の原理。"
      }
    ]
  },
  "num_zero": {
    "essence": "As both the positional empty-column placeholder and the unique additive neutral/multiplicative absorbing element, zero makes place-value computation scalable and anchors equilibrium states, roots, and coordinate origins.",
    "essence_ja": "位取り記数法の空位記号と加法の単位元（かつ乗法の吸収元）を一身に兼ねるゼロは、筆算アルゴリズムを可能にし、物理的平衡点と方程式の根の基準点を定義する。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Equilibrium characterization ∑ F = 0 and ∂V/∂x = 0 across statics and Lagrangian mechanics, conservation-law divergence ∂_μ J^μ = 0, and absolute thermodynamic zero.",
        "detail_ja": "力の釣り合い ∑ F = 0 やポテンシャル極値 ∂V/∂x = 0 による力学的平衡点の特徴づけ、および保存則の連続の方程式 ∂_μ J^μ = 0。"
      },
      {
        "domain": "cs_algo",
        "detail": "Zero-based memory offset addressing (`ptr + 0`), null-terminated strings, IEEE 754 signed zeros (±0.0 preserving branch-cut signs), and sparse-matrix zero compression (CSR/CSC) in large-scale scientific computing.",
        "detail_ja": "メモリアドレス計算を単純化する0始まりインデックス、IEEE 754浮動小数点の符号付きゼロ、および大規模疎行列で非ゼロ要素のみを格納するCSR圧縮形式。"
      },
      {
        "domain": "econ_fin",
        "detail": "Double-entry bookkeeping balance invariant (Assets - Liabilities - Equity = 0) and zero-sum game payoffs where total gains and losses cancel identically.",
        "detail_ja": "複式簿記における貸借一致の恒等式（借方 - 貸方 = 0）による会計監査、およびゲーム理論におけるゼロサムゲームの利得保存。"
      }
    ]
  },
  "num_padic_valuation": {
    "essence": "Extracting the exact power v_p(x) of a single prime p converts multiplicative divisibility depth into an additive integer staircase, preventing overflow in combinatorial factorials and tracking local prime ramification.",
    "essence_ja": "特定の素数 p で割り切れる回数 v_p(x) だけを抜き出す p進付値は、乗法的な整除の深さを加法的な整数階段へと変換し、巨大階乗や二項係数の素因数構造を精密に追跡する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Legendre's formula v_p(n!) = ∑ ⌊n/p^k⌋ and Kummer's carry-counting theorem v_p(C(n,k)) computing exact prime factors of million-term binomial coefficients without big-integer overflow; 2-adic valuation (`ctz` count-trailing-zeros CPU instruction) driving Fenwick trees and binary GCD.",
        "detail_ja": "ルジャンドル公式とクンマーの繰り上がり定理による巨大二項係数の厳密素因数計算、および2進付値（末尾ゼロビット数 `ctz` CPU命令）を利用した高速バイナリGCD・Fenwick木データ構造。"
      },
      {
        "domain": "math_bridge",
        "detail": "Newton polygons constructed from p-adic valuations of polynomial coefficients, reading off exact p-adic root valuations and local polynomial factorizations visually from convex hulls.",
        "detail_ja": "多項式係数の p進付値をプロットした下凸包（ニュートン多角形）の傾きから、方程式の p進解の付値と因数分解次数を幾何学的に一目で読み取る手法。"
      }
    ]
  },
  "num_radix_expansion": {
    "essence": "Expanding real magnitudes in powers of a base b maps the continuous line onto discrete symbol streams—unifying decimal measurement, binary computer hardware, and symbolic shift dynamics.",
    "essence_ja": "連続的な実数を基数 b のべき乗級数として離散記号列へ展開する構造は、十進計測・コンピュータの二進浮動小数点表現・記号力学系のシフト写像を一つに統合する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "IEEE 754 binary (base-2) and decimal (base-10) floating-point representations (±m · b^e), explaining why 0.1 + 0.2 ≠ 0.3 in base 2 (since 1/10 = 0.000110011...₂ is non-terminating when 5 ∤ 2) and motivating decimal64 banking hardware.",
        "detail_ja": "IEEE 754 二進浮動小数点規格（1/10 が二進法では無限循環小数 0.000110011...₂ となる丸め誤差の数学的解明）と金融計算向け十進浮動小数点演算。"
      },
      {
        "domain": "eng_signal",
        "detail": "Successive-approximation (SAR) and pipeline Analog-to-Digital Converters (ADCs) physically extracting the binary radix digits d_1, d_2, ..., d_N of a continuous voltage via iterated halving comparisons.",
        "detail_ja": "連続アナログ電圧を基準電圧との二分比較の反復によって上位ビットから二進基数展開 d_1, d_2, ..., d_N へ物理変換する逐次比較型A/Dコンバータ。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Bernoulli shift dynamics x ↦ bx mod 1 on base-b digit streams modeling deterministic chaos with positive Lyapunov exponent ln b and maximal Kolmogorov–Sinai entropy.",
        "detail_ja": "基数展開の桁を1つ左へずらすベルヌーイ・シフト写像 x ↦ bx mod 1 による決定論的カオス（リアプノフ指数 ln b）と情報エントロピー生成の厳密モデル。"
      }
    ]
  },
  "num_imaginary_unit": {
    "essence": "satisfying i² = -1, the imaginary unit acts as an algebraic 90-degree phase-shift operator that unifies oscillatory sines and cosines with exponential evolution and makes quantum time evolution unitary.",
    "essence_ja": "i² = -1 を満たす虚数単位 i は代数的な90°位相シフト演算子として働き、振動と指数関数を統合するとともに、量子力学の時間発展を確率保存（ユニタリ）にする。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Explicit appearance of i in the Schrödinger equation iℏ ∂ψ/∂t = Hψ and canonical commutation relation [x, p] = iℏ—replacing diffusive real heat decay with probability-conserving quantum wave interference.",
        "detail_ja": "シュレーディンガー方程式 iℏ ∂ψ/∂t = Hψ と正準交換関係 [x, p] = iℏ に不可欠な定数 i（実拡散方程式と異なり確率総和を厳密に保存する波動的ユニタリ時間発展を生む）。"
      },
      {
        "domain": "phys_em",
        "detail": "90° quadrature phase lead/lag in AC reactive impedance (inductor Z_L = iωL, capacitor Z_C = 1/(iωC), denoted j in electrical engineering) turning differential circuit equations into algebraic Ohm's law.",
        "detail_ja": "コイル Z_L = iωL とコンデンサ Z_C = 1/(iωC) の90°位相差（直交リアクタンス）を代数化し、交流微分方程式をオームの法則の割り算へ帰着させる記号法。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Imaginary time Wick rotation τ = it converting Minkowski spacetime (-,+,+,+) into 4D Euclidean space (+,+,+,+) for lattice QCD simulations and Hawking Euclidean black-hole thermodynamics.",
        "detail_ja": "時間を虚数方向 τ = it へ回転（ウィック回転）させることでミンコフスキー時空をユークリッド空間へ写し、格子量子色力学（QCD）計算やブラックホール熱力学を導く手法。"
      }
    ]
  },
  "num_polar_form": {
    "essence": "Separating amplitude r from phase angle θ in z = re^{iθ} decouples energy magnitude from wave timing, turning multiplicative filtering and high powers into additive phase shifts.",
    "essence_ja": "複素数を振幅 r と位相角 θ に分離する極形式 z = re^{iθ} は、エネルギー強度と波のタイミングを直交分離し、乗法的なシステム応答を対数ゲインと位相シフトの加法へ変換する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Bode magnitude (20 log₁₀ r) and phase (θ) plots in feedback control engineering, optical holography / phase-retrieval imaging, and PSK/APSK satellite modulation constellations.",
        "detail_ja": "制御工学のボード線図（振幅ゲイン 20 log₁₀ r と位相遅れ θ の分離設計）、ホログラフィー位相イメージング、および衛星通信の位相偏移変調（PSK）。"
      },
      {
        "domain": "phys_em",
        "detail": "Phasor representation V(t) = Re(V₀ e^{i(ωt + θ)}) of electromagnetic waves, optical interferometry fringes, and S-parameter reflection/transmission coefficients on RF Smith charts.",
        "detail_ja": "高周波マイクロ波回路のスミスチャート反射係数 S₁₁ = re^{iθ} や光学干渉計における光路差位相の精密計測。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Aharonov–Bohm topological phase factor exp(i q/ℏ ∮ A·dx) and Berry geometric phase where pure phase angles θ (with r = 1) produce measurable quantum interference shifts.",
        "detail_ja": "振幅 r = 1 のまま純粋な位相角 θ の回転だけで観測可能な干渉縞シフトを引き起こすアハラノフ・ボーム効果およびベリー幾何学的位相。"
      }
    ]
  },
  "num_lcm": {
    "essence": "As the join in the divisibility lattice, the least common multiple pinpoints the exact synchronization period (hyperperiod) where multiple periodic processes realign simultaneously.",
    "essence_ja": "整除束の上限である最小公倍数 lcm(a, b) は、異なる周期を持つ複数の独立プロセスが同時に初期位相へ再整列する最短同期周期（ハイパー周期）を決定する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Hyperperiod H = lcm(T₁, ..., T_m) in automotive AUTOSAR and aerospace DO-178C real-time OS schedulers: verifying zero deadline misses over one LCM window guarantees eternal safety.",
        "detail_ja": "航空宇宙・車載リアルタイムOSにおいて、全周期タスクの最小公倍数区間 H = lcm(T₁, ..., T_m) を1周期検査するだけで永久にデッドライン違反が起きないことを保証する設計。"
      },
      {
        "domain": "eng_signal",
        "detail": "Rational sample-rate conversion (e.g., 44.1 kHz CD audio ↔ 48 kHz studio video audio synchronized at their common multiple 7.056 MHz = lcm(44100, 48000) Hz via upsample-filter-downsample).",
        "detail_ja": "CD音源（44.1 kHz）と映像音声（48 kHz）の異種サンプリング周波数変換において、最小公倍数クロック 7.056 MHz を介して歪みなくレート変換するDSP処理。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Carmichael's universal exponent function λ(pq) = lcm(p - 1, q - 1) adopted in FIPS 186-4 / PKCS#1 RSA key generation standards to produce minimal-size valid private decryption exponents.",
        "detail_ja": "米国政府標準 FIPS 186-4 のRSA鍵生成規格において、オイラー関数 φ(pq) より小さい最小周期 λ(pq) = lcm(p - 1, q - 1) を用いて最適な秘密鍵を算出する方式。"
      }
    ]
  },
  "num_composite": {
    "essence": "Possessing nontrivial factorizations n = ab allows composite sizes to be folded into multi-dimensional grids for divide-and-conquer speedups, while hiding secret prime factors inside cryptographic moduli.",
    "essence_ja": "非自明な因数分解 n = ab を持つ合成数は、1次元データを多次元配列へ折り畳む分割統治高速化を可能にする一方、巨大な素因数の積として公開鍵暗号の金庫を形成する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Cooley–Tukey Fast Fourier Transform folding a 1D transform of highly composite length N = N₁N₂ (such as 2^k or 2^a 3^b 5^c) into smaller 2D sub-transforms, cutting O(N²) work down to O(N log N).",
        "detail_ja": "データ長 N が高度合成数（2^k や 2^a 3^b 5^c）であることを利用して1次元DFTを小さな2次元部分変換へ再帰分割し、計算量を大幅に削減するクーリー・テューキーFFT。"
      },
      {
        "domain": "cs_crypto",
        "detail": "RSA and Paillier homomorphic encryption moduli N = pq (semiprime composites) whose security rests on the computational hardness of distinguishing or splitting large balanced composites.",
        "detail_ja": "2つの巨大素数の積である半素数（合成数）N = pq を公開法とし、その分解困難性を安全性の根拠とするRSA暗号およびパイエ加法準同型暗号。"
      },
      {
        "domain": "earth_astro",
        "detail": "Ancient Babylonian choice of highly composite numbers 60 (12 divisors) and 360 (24 divisors) for time and angular degrees so halves, thirds, quarters, fifths, and sixths are all exact integers.",
        "detail_ja": "12個の約数を持つ60（分・秒）や24個の約数を持つ360（角度）など、2・3・4・5・6等分がすべて整数で割り切れる高度合成数を用いた角度・時間単位系。"
      }
    ]
  },
  "num_residue_class": {
    "essence": "Collapsing infinitely many congruent integers into m finite equivalence classes ℤ/mℤ creates exact finite-state rings immune to rounding error or unbounded memory growth.",
    "essence_ja": "合同な無限個の整数を m 個の同値類（剰余類）へ折り畳んだ商環 ℤ/mℤ は、丸め誤差も桁あふれも一切起きない完結した有限状態代数系を提供する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Unsigned k-bit hardware integer types (`uint32_t`, `uint64_t`) implementing exact ring arithmetic in ℤ/2^kℤ; consistent-hashing shard buckets in distributed cloud storage (DynamoDB/Cassandra).",
        "detail_ja": "CPUの固定長符号なし整数（`uint64_t`）が厳密に実現する剰余環 ℤ/2^64ℤ の演算、および分散ストレージでデータを均等割当する剰余ハッシュバケット。"
      },
      {
        "domain": "chem_mat",
        "detail": "Topological Z_n classification of crystalline symmetry-protected topological (SPT) phases and discrete crystal translation momenta living in quotient Brillouin-zone tori.",
        "detail_ja": "トポロジカル絶縁体・超伝導体の ℤ/2ℤ や ℤ/nℤ トポロジカル指数（剰余類不変量）による物質相の分類。"
      },
      {
        "domain": "art_music",
        "detail": "Allen Forte's musical pitch-class theory identifying octave-equivalent notes as the 12 residue classes of ℤ/12ℤ, turning chord transpositions and inversions into affine maps on ℤ/12ℤ.",
        "detail_ja": "オクターブ違いの同名を同一視して全音高を ℤ/12ℤ の12個の剰余類に還元し、移調（+k）や反行（-x）を剰余環上のアフィン変換として扱う現代音楽理論。"
      }
    ]
  },
  "num_convergent": {
    "essence": "Truncating a continued fraction produces rational convergents p_k/q_k that minimize |α - p/q| among all fractions with denominator ≤ q_k, achieving quadratic accuracy |α - p_k/q_k| < 1/q_k².",
    "essence_ja": "連分数の打ち切りである近似分数 p_k/q_k は、分母 q_k 以下のいかなる分数よりも真の値に近い「最良有理近似」を自動的に与え、分母の2乗の逆数を超える高精度を達成する。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Precision mechanical gear-ratio synthesis in astronomical clocks, machine-tool screw-cutting lathes, and planetary transmissions matching irrational speed ratios within strict tooth-count limits.",
        "detail_ja": "歯数上限のある機械式時計・工作機械の歯車列・プラネタリウム機構において、目標の無理数減速比を最小誤差で実現する最適歯数比 p_k/q_k の決定。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Wiener's low-private-exponent RSA attack and Boneh–Durfee lattice extensions recovering private keys directly among the continued-fraction convergents of e/N.",
        "detail_ja": "公開鍵比 e/N の近似分数列 p_k/q_k を計算するだけで小さすぎるRSA秘密鍵 d を多項式時間で特定するウィーナーの暗号解読アルゴリズム。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Final classical phase-readout recovery in Shor's quantum period-finding algorithm extracting the exact hidden denominator r from a noisy n-qubit register measurement via convergents.",
        "detail_ja": "ショアの量子素因数分解アルゴリズムにおいて、量子フーリエ変換後の有限精度観測値から近似分数展開によって真の周期分母 r を厳密復元する工程。"
      }
    ]
  },
  "num_padic_abs": {
    "essence": "Replacing the archimedean ruler with the ultrametric norm |x|_p = p^{-v_p(x)} enforces |x + y|_p ≤ max(|x|_p, |y|_p), eliminating error accumulation in sums and encoding nested hierarchical tree distances.",
    "essence_ja": "強三角不等式 |x + y|_p ≤ max(|x|_p, |y|_p) を満たす p進絶対値は、足し算による誤差の蓄積を完全に消滅させるとともに、階層的な木構造上の距離を自然に表現する。",
    "items": [
      {
        "domain": "cs_ai",
        "detail": "Ultrametric hierarchical clustering (UPGMA / single-linkage dendrograms) and tree-structured hyperbolic/p-adic representation spaces embedding taxonomies without metric distortion.",
        "detail_ja": "機械学習の階層的クラスタリング（デンドログラム）や知識グラフのツリー構造を歪みなく埋め込む超距離（強三角不等式）空間モデル。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Ultrametric state-space organization in Parisi's Nobel-Prize solution of the Sherrington–Kirkpatrick spin glass, where pure metastable states obey the strong triangle inequality.",
        "detail_ja": "パリジのスピングラス理論（ノーベル物理学賞）において無数の準安定状態間の重なり距離が満たす超距離構造。"
      },
      {
        "domain": "math_bridge",
        "detail": "Product formula |x|_∞ · ∏_p |x|_p = 1 across all primes and infinity, uniting archimedean size with every non-archimedean p-adic absolute value into global height conservation.",
        "detail_ja": "任意の非零有理数 x に対して通常の絶対値と全素数の p進絶対値の積が恒等的に |x|_∞ ∏_p |x|_p = 1 となる大域積公式。"
      }
    ]
  },
  "num_algebraic_int": {
    "essence": "Roots of monic integer polynomials generalize whole numbers into higher dimensions without introducing fractional denominators—providing discrete eigenvalues for graphs and exact gate rings for quantum circuits.",
    "essence_ja": "モニック整数係数多項式の根である代数的整数は、高次の代数拡大においても分母の特異性を一切含まない離散格子を形成し、グラフ固有値や量子ゲート環を厳密に統御する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Adjacency-matrix eigenvalues of every finite graph and Markov transition matrix with integer counts are algebraic integers—constraining expander spectral gaps and graph isomorphism invariants.",
        "detail_ja": "任意の有限グラフの隣接行列（0-1整数行列）の固有値がすべて代数的整数になる性質を用いたスペクトル・グラフ理論およびネットワーク同型判定。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Quantum dimensions d_a of topological anyons (such as Fibonacci anyon d = (1+√5)/2 and Ising anyon d = √2, norms of integer fusion matrices) are always algebraic integers.",
        "detail_ja": "トポロジカル量子計算を担うエニオン準粒子の量子次元（フィボナッチ・エニオンの黄金比 φ やイジング・エニオンの √2）が融合整数行列の固有値として必ず代数的整数になる法則。"
      },
      {
        "domain": "math_bridge",
        "detail": "Values of normalized finite-group characters χ(g) (sums of roots of unity) are algebraic integers, directly powering Burnside's p^a q^b solvability theorem and orthogonality divisibility laws.",
        "detail_ja": "有限群の表現の指標値 χ(g) が1のべき根の和として代数的整数になることを決定的に用いた「既約表現の次数は群の位数を割り切る」定理とバーンサイドの p^a q^b 定理。"
      }
    ]
  },
  "num_quadratic_irrational": {
    "essence": "As fixed points of hyperbolic Möbius transformations with integer matrices in GL₂(ℤ), quadratic irrationals have strictly periodic continued fractions and drive self-similar 2D aperiodic tilings.",
    "essence_ja": "整数行列の一次分数変換の不動点である二次無理数は、周期連分数展開と自己相似スケーリング性を併せ持ち、準結晶格子や建築比例の要となる。",
    "items": [
      {
        "domain": "chem_mat",
        "detail": "Octagonal Ammann–Beenker quasicrystals governed by the silver ratio 1 + √2 = [2; 2, 2, ...] and dodecagonal quasicrystals governed by 2 + √3 = [3; 1, 2, 1, 2, ...] in metallic alloys and photonic crystals.",
        "detail_ja": "白銀比 1 + √2 に支配される八角対称アンマン・ビーンカー準結晶や 2 + √3 に支配される十二角対称フォトニック準結晶の自己相似格子設計。"
      },
      {
        "domain": "art_music",
        "detail": "Silver-mean proportions (√2 and 1 + √2) in traditional Japanese carpentry (tatami/pillar aspect ratios, Hōryū-ji temple geometry) and ISO A-series / B-series paper standards.",
        "detail_ja": "法隆寺金堂や日本の伝統木造建築の白銀比（√2 : 1）設計、および半分に折っても相似形を保つISO国際標準A判・B判用紙規格。"
      },
      {
        "domain": "math_bridge",
        "detail": "Correspondence between closed geodesics on the modular surface SL₂(ℤ)\\ℍ and periodic continued fractions of real quadratic irrationals.",
        "detail_ja": "双曲モジュラー曲面 SL₂(ℤ)\\ℍ 上の閉測地線の周期軌道と実二次無理数の循環連分数が1対1に対応する力学系・数論の架け橋。"
      }
    ]
  },
  "num_octonion": {
    "essence": "As the largest and final normed division algebra (dim 8, non-associative), the octonions generate the densest sphere packings in 8 and 24 dimensions and all five exceptional Lie symmetries.",
    "essence_ja": "結合法則を手放して成立する最大かつ最終の8次元ノルム多元体である八元数 𝕆 は、8次元・24次元の最密球充填格子と5つの例外型リー群すべてを生成する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Integral octonions (Cayley integers) forming the 8-dimensional E₈ root lattice—proven by Viazovska (2022 Fields Medal) to achieve the optimal 8D sphere packing and optimal error-correcting lattice quantization.",
        "detail_ja": "整八元数（ケイリー整数）が形成する8次元 E₈ 格子：ヴィアゾフスカ（2022年フィールズ賞）が8次元空間の厳密最密球充填であることを証明した高次元ベクトル量子化・通信符号の頂点。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Automorphism group Aut(𝕆) = G₂ defining 7-dimensional G₂-holonomy Joyce manifolds for M-theory compactifications to 4D N=1 supersymmetric particle physics, plus 10D superstring Lorentz spinors.",
        "detail_ja": "八元数の自己同型群 G₂ = Aut(𝕆) をホロノミー群に持つ7次元多様体への11次元M理論コンパクト化、および10次元超弦理論のカイラル・スピノル構成。"
      },
      {
        "domain": "math_bridge",
        "detail": "Freudenthal–Tits 4×4 division-algebra construction building the exceptional Lie algebras F₄, E₆, E₇, E₈ uniformly from tensor products of ℝ, ℂ, ℍ, and 𝕆, alongside the non-Desarguesian Cayley projective plane 𝕆ℙ².",
        "detail_ja": "実・複素・四元・八元数の対称積から例外リー環 F₄, E₆, E₇, E₈ を一挙に構成するフロイデンタール・ティッツの魔方陣と八元数射影平面 𝕆ℙ²。"
      }
    ]
  },
  "num_coprime": {
    "essence": "Sharing no common prime factor (gcd(a,b) = 1) guarantees Bézout invertibility ax + by = 1 and maximal combined period ab without sub-cycle aliasing.",
    "essence_ja": "共通素因数を一切持たない互いに素な関係 gcd(a, b) = 1 は、ベズー恒等式による乗法逆元の存在を保証するとともに、周期合成において縮退のない最大周期 ab を生み出す。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Coprime sensor arrays and coprime sub-Nyquist samplers pairing two sparse uniform arrays of spacings Mλ/2 and Nλ/2 (gcd(M,N)=1) to resolve O(MN) directional radar/sonar sources with only M + N antennas.",
        "detail_ja": "互いに素な間隔 M, N を持つ2組の疎なアンテナ列を組み合わせて M + N 個の素子だけで O(MN) 個の到来電波方向を高分解能推定するコプライム・アレイ信号処理。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Mandatory coprimality condition gcd(e, φ(N)) = 1 in RSA ensuring a unique modular decryption inverse d = e⁻¹ mod φ(N) exists via the Extended Euclidean Algorithm.",
        "detail_ja": "RSA公開指数 e が φ(N) と互いに素であることにより、拡張ユークリッド互除法で復号秘密鍵 d = e⁻¹ mod φ(N) が一意に定まる暗号成立条件。"
      },
      {
        "domain": "phys_classical",
        "detail": "Lissajous curves and toroidal magnetic coil windings in stellarators/tokamaks using coprime poloidal-to-toroidal winding numbers (p, q) to avoid low-order magnetic island instabilities.",
        "detail_ja": "核融合プラズマ閉じ込め磁場や機械巻線において互いに素な巻き数比を選んで低次の磁気島共鳴を防ぐ設計。"
      }
    ]
  },
  "num_prime_counting": {
    "essence": "Asymptotic prime density π(x) ~ Li(x) ~ x / ln x quantifies exactly how common primes remain at arbitrary bit-lengths, governing cryptographic key-generation budgets and random-prime algorithms.",
    "essence_ja": "x 以下の素数の個数 π(x) が x / ln x（対数積分 Li(x)）に漸近する法則は、任意の巨大ビット長における素数の存在確率を定量化し、暗号アルゴリズムの計算量評価を支える。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Guaranteeing that roughly 1 in ln(2^1024)/2 ≈ 355 odd 1024-bit random integers is prime—making random cryptographic prime generation fast and practical on smartphones and smartcards.",
        "detail_ja": "1024ビットのランダムな奇数のうち約355個に1個という高い確率で素数が含まれることを保証し、スマートフォン等での高速なRSA・DH素数鍵生成を可能にする理論基盤。"
      },
      {
        "domain": "cs_algo",
        "detail": "Fingerprinting communication protocols (Rabin–Karp / Karp–Rabin distributed equality check) bounding false-positive collision rates over k distinct prime moduli via π(x) lower bounds.",
        "detail_ja": "分散ファイル比較プロトコルにおいてランダム素数 mod p での一致判定が衝突する誤判定確率を素数計数関数 π(x) の下界から厳密に抑える乱択アルゴリズム解析。"
      },
      {
        "domain": "math_bridge",
        "detail": "Riemann's explicit formula expressing π(x) - Li(x) as an oscillatory sum over the non-trivial zeros ρ of ζ(s), making the Prime Number Theorem and Riemann Hypothesis spectral statements about π(x).",
        "detail_ja": "素数階段 π(x) と滑らかな対数積分 Li(x) の誤差をリーマン・ゼータ関数の非自明零点 ρ の周波数振動和として書き下すリーマンの明示公式（リーマン予想の本丸）。"
      }
    ]
  },
  "num_unit_group_mod": {
    "essence": "Restricting ℤ/nℤ to its invertible elements (ℤ/nℤ)^× yields a finite abelian group where exponentiation is easy to compute forward via square-and-multiply yet computationally intractable to invert.",
    "essence_ja": "剰余環の可逆元からなる既約剰余類群 (ℤ/nℤ)^× は、反復二乗法で順方向のべき乗は瞬時に計算できる一方、逆方向の離散対数やべき根抽出が困難な一方向性有限群をなす。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Algebraic setting of Diffie–Hellman key exchange, ElGamal encryption, DSA signatures, and SRP password-authenticated key exchange operating inside subgroups of (ℤ/pℤ)^×.",
        "detail_ja": "ディフィー・ヘルマン鍵共有・ElGamal暗号・DSA署名・SRPパスワード認証プロトコルのすべてが動作舞台とする乗法群 (ℤ/pℤ)^×。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Hidden Subgroup / Period-Finding structure on f(x) = a^x mod N ∈ (ℤ/Nℤ)^× exploited by Shor's quantum algorithm via Quantum Fourier Transform interference.",
        "detail_ja": "既約剰余類群 (ℤ/Nℤ)^× 上の周期関数 f(x) = a^x mod N の隠れ周期を量子フーリエ変換の干渉で一気に抽出するショアの量子アルゴリズムの代数構造。"
      },
      {
        "domain": "math_bridge",
        "detail": "Canonical isomorphism Gal(ℚ(ζ_n)/ℚ) ≅ (ℤ/nℤ)^× identifying modular unit arithmetic directly with Galois symmetries of the n-th roots of unity.",
        "detail_ja": "1のn乗根のガロア群 Gal(ℚ(ζ_n)/ℚ) が既約剰余類群 (ℤ/nℤ)^× と標準同型になる、初等合同算術とガロア理論の直結点。"
      }
    ]
  },
  "num_ring_of_integers": {
    "essence": "As a rank-n lattice of algebraic integers closed under both addition and multiplication, 𝒪_K provides high-diversity multidimensional signal constellations and structured ideal lattices.",
    "essence_ja": "加法と乗法の双方で閉じた n次元格子をなす代数体の整数環 𝒪_K は、高い空間ダイバーシティを持つ無線通信コンスタレーションと高速演算可能な耐量子イデアル格子を実現する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Algebraic Space-Time Codes and rotated multidimensional QAM constellations built from rings of integers 𝒪_K of totally real number fields, maximizing minimum product distance against Rayleigh wireless fading.",
        "detail_ja": "総実代数体の整数環 𝒪_K のミンコフスキー埋め込みから構成され、マルチパスフェージング環境下で最小積距離を最大化するMIMO無線通信の代数的時空符号。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Ring-Learning With Errors (Ring-LWE) and Module-LWE replacing unstructured O(n²) matrix keys with compact O(n) elements of 𝒪_K/q𝒪_K in NIST post-quantum encryption standards.",
        "detail_ja": "巨大行列鍵を代数体の整数環 𝒪_K 上の多項式元へ圧縮し、鍵サイズを1/nに削減しつつ高速化したNIST標準耐量子暗号（Ring-LWE / Module-LWE）の基盤環。"
      },
      {
        "domain": "chem_mat",
        "detail": "Cut-and-project quasicrystal modules built directly on rings of integers ℤ[φ], ℤ[√2], and ℤ[ζ₁₂] closing diffraction wavevectors under inflation scaling.",
        "detail_ja": "準結晶のX線回折スポット群が加法と自己相似拡大（乗法）の双方で閉じることを数学的に記述する整数環 ℤ[φ], ℤ[√2], ℤ[ζ₁₂] 加群。"
      }
    ]
  },
  "num_quadratic_field": {
    "essence": "Degree-2 number fields ℚ(√d) split starkly into real quadratic fields (infinite unit groups, periodic continued fractions) and imaginary quadratic fields (finite unit groups, rich class groups and elliptic complex multiplication).",
    "essence_ja": "2次拡大体 ℚ(√d) は、無限単数群を持つ実二次体（d > 0）と有限単数・豊かなイデアル類群および楕円曲線の虚数乗法を持つ虚二次体（d < 0）という鮮やかな双対世界を展開する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Imaginary quadratic fields ℚ(√-D) powering Atkin–Morain Elliptic Curve Primality Proving (ECPP), pairing-friendly Barreto–Naehrig curve generation via Complex Multiplication, and class-group VDFs.",
        "detail_ja": "虚二次体 ℚ(√-D) の虚数乗法（CM法）を用いた数千桁素数の高速証明（Atkin–Morain ECPP法）およびゼロ知識証明向けペアリング楕円曲線の設計。"
      },
      {
        "domain": "phys_quantum",
        "detail": "SIC-POVM symmetric quantum state tomography measurements in d-dimensional Hilbert spaces conjectured and verified to lie inside ray class fields over real quadratic fields ℚ(√((d-3)(d+1))) (Zauner's conjecture / Stark units).",
        "detail_ja": "量子情報計測の最適対称観測（SIC-POVM：ザウナー予想）の構成ベクトルが実二次体 ℚ(√((d-3)(d+1))) 上の類体とスターク単数から生成される数理物理的対応。"
      },
      {
        "domain": "math_bridge",
        "detail": "Gauss's genus theory and Heegner points on modular curves X₀(N) constructed via imaginary quadratic embeddings (Gross–Zagier theorem toward BSD).",
        "detail_ja": "虚二次体からモジュラー曲線上の有理点を構成してBSD予想に突破口を開いたヘグナー点とグロス・ザギエの定理。"
      }
    ]
  },
  "num_golden_ratio": {
    "essence": "Because φ = [1; 1, 1, ...] has the smallest possible partial quotients, its multiples distribute around a circle with minimum clumping and maximally resist rational harmonic resonances.",
    "essence_ja": "連分数のすべての項が最小の 1 である黄金比 φ = (1+√5)/2 は、無理数の中で最も有理共鳴を起こしにくく、円周や球面上に点を最も隙間なく均一に配置する性質を持つ。",
    "items": [
      {
        "domain": "bio_med",
        "detail": "Botanical phyllotaxis (137.508° = 360°/φ² golden angle in sunflower florets, pinecones, and succulent leaves) maximizing light capture; Golden-Angle Radial MRI k-space sampling allowing real-time motion-robust cardiac imaging at arbitrary temporal windows.",
        "detail_ja": "ひまわりの種や葉の重なりを最小化する植物葉序の黄金角（137.5°）、および任意の時間窓で常にk空間を均一カバーして拍動する心臓のリアルタイム撮像を可能にする黄金角ラジアルMRI。"
      },
      {
        "domain": "cs_algo",
        "detail": "Golden-section derivative-free 1D optimization search, Fibonacci heap amortized O(1) decrease-key priority queues (powering Dijkstra shortest-path bounds), and Fibonacci spherical point lattices in 3D computer graphics.",
        "detail_ja": "微分不要の1次元最適化である黄金分割探索、ダイクストラ最短経路を高速化するフィボナッチ・ヒープの計算量評価（底 φ）、および3DCGの球面フィボナッチ均一サンプリング。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Emergent E₈ golden-ratio mass ratio m₂/m₁ = φ observed experimentally by Coldea et al. in cobalt niobate (CoNb₂O₆) quantum critical Ising spin chains, plus Fibonacci quasicrystal wave localization.",
        "detail_ja": "量子臨界状態にある一次元磁性体 CoNb₂O₆ の中性子散乱実験で実際に観測された励起準粒子質量比 m₂/m₁ = φ = 1.618...（Zamolodchikov の E₈ 可積分場の理論）。"
      }
    ]
  },
  "num_liouville_num": {
    "essence": "Admitting rational approximations sharper than every polynomial power q^{-n} marks the extreme boundary where Diophantine repulsion collapses—creating pathological small-divisor divergences in dynamics alongside explicit transcendental examples.",
    "essence_ja": "任意のべき乗 q^{-n} を超えて有理数に異常接近されるリウヴィル数は、超越数の最初の構成例であるとともに、力学系や微分作用素において小分母級数が発散する臨界境界を特徴づける。",
    "items": [
      {
        "domain": "phys_classical",
        "detail": "Breakdown of KAM invariant tori and smooth linearization (Cremer–Siegel centers) when rotation frequencies are Liouville numbers whose ultra-small denominators k·ω → 0 faster than any polynomial cause perturbation series to diverge.",
        "detail_ja": "回転数がリウヴィル数になるとき、摂動展開の分母が急速に0へ近づいて級数が発散し、滑らかな線形化や不変トーラスが崩壊する力学系の臨界現象。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Singular-continuous energy spectra in the almost-Mathieu / Harper tight-binding Schrödinger operator when the magnetic flux per plaquette is a Liouville irrational (Avila–Jitomirskaya Ten Martini solution).",
        "detail_ja": "磁場中結晶電子（ほとんどマシュー作用素・ホフスタッター問題）において、磁束がリウヴィル無理数のときエネルギースペクトルが特異連続スペクトルへ相転移するアヴィラ（フィールズ賞）・ジトミルスカヤ理論。"
      },
      {
        "domain": "math_bridge",
        "detail": "Topological vs. measure-theoretic dichotomy on ℝ: Liouville numbers have Lebesgue measure 0 and Hausdorff dimension 0, yet form a dense G_δ (comeager) residual set in the sense of Baire category.",
        "detail_ja": "ルベーグ測度もハウスドルフ次元も 0（確率的には絶対に出会わない）でありながら、位相的なベール・カテゴリーの意味では実数の稠密 G_δ（ほとんどすべて）をなすという測度と位相の明確な対比。"
      }
    ]
  },
  "num_pi": {
    "essence": "As the half-period of unit-circle rotation e^{it} and Jacobian factor of polar/spherical coordinates, π inevitably appears wherever isotropic symmetry, harmonic oscillation, or Gaussian integration occurs.",
    "essence_ja": "単位円回転 e^{it} の半周期であり極座標ヤコビアンの角度積分値である円周率 π は、等方的な空間対称性・調和振動・ガウス積分が存在するすべての自然法則に必然的に出現する。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "8πG/c⁴ coupling in Einstein's General Relativity field equations, Schwarzschild horizon area 4πr_s² in Bekenstein–Hawking black-hole entropy S = k_B A / (4ℓ_P²), and precise cosmic geometry tests.",
        "detail_ja": "アインシュタイン重力場方程式の結合定数 8πG/c⁴ およびブラックホールの事象の地平面積 4πr_s² に比例するベッケンシュタイン・ホーキング・エントロピー。"
      },
      {
        "domain": "eng_signal",
        "detail": "Nyquist–Shannon sinc reconstruction filter sin(πt/T)/(πt/T), Blackman/Hamming spectral windows, and Gaussian probability normalization 1/√(2πσ²) across telecommunications and radar.",
        "detail_ja": "標本化定理の完全復元関数 sinc(x) = sin(πx)/(πx) および通信雑音のガウス分布正規化定数 1/√(2πσ²)。"
      },
      {
        "domain": "cs_algo",
        "detail": "Chudnovsky Ramanujan-type hypergeometric series and Brent–Salamin Arithmetic-Geometric Mean (AGM) algorithms computing 100+ trillion digits of π to stress-test supercomputer RAM, storage I/O, and FFT hardware.",
        "detail_ja": "チュドノフスキー公式やガウス・ルジャンドル算術幾何平均（AGM）法による100兆桁超の π 計算（最新スーパーコンピュータのFFT演算器・メモリ信頼性ストレステスト標準）。"
      }
    ]
  },
  "num_cyclotomic_poly": {
    "essence": "Irreducible integer polynomials Φ_n(X) factor X^n - 1 into minimal prime-like cyclic blocks, defining optimal quotient rings for error-correcting cyclic codes and Ring-LWE lattice cryptography.",
    "essence_ja": "X^n - 1 を有理数上で既約な最小回転ブロックへ完全分解する円分多項式 Φ_n(X) は、巡回誤り訂正符号や耐量子多項式環暗号の理想的な商環構造を定義する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Quotient rings ℤ_q[X]/(Φ_m(X))—especially Φ_{2N}(X) = X^N + 1 for N = 256, 512, 1024—preventing algebraic subfield factorization attacks while enabling fast NTT multiplication in Kyber, Dilithium, and HElib homomorphic encryption.",
        "detail_ja": "Φ_{2N}(X) = X^N + 1 などの円分多項式で割った商環 ℤ_q[X]/(Φ_m(X)) を用いることで代数的な部分環分解攻撃を防ぎつつ超高速NTT乗算を実現する Kyber・Dilithium・完全準同型暗号（HElib）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Factorization of X^n - 1 over finite fields via cyclotomic cosets designing BCH and Cyclic Redundancy Check (CRC) generator polynomials in Ethernet, PCIe, and storage controllers.",
        "detail_ja": "X^n - 1 の円分因数分解に基づいてイーサネットやストレージの巡回冗長検査（CRC）およびBCH誤り訂正符号の生成多項式を設計する符号理論。"
      },
      {
        "domain": "math_bridge",
        "detail": "Elementary proof of infinitely many primes p ≡ 1 (mod n) via prime divisors of Φ_n(a) and Wedderburn's theorem that every finite division ring is a commutative field.",
        "detail_ja": "円分多項式 Φ_n(q) の整除評価を鮮やかに使って「すべての有限斜体は可換体である」ことをわずか1ページで示すウェダーバーンの小定理の証明。"
      }
    ]
  },
  "num_eisenstein_int": {
    "essence": "Generated by the 120° cube root of unity ω = e^{2πi/3}, Eisenstein integers ℤ[ω] form the densest 2D hexagonal lattice—optimal for sampling isotropic 2D waves, wireless cellular reuse, and honeycomb crystal physics.",
    "essence_ja": "1の3乗根 ω = e^{2πi/3} が張るアイゼンシュタイン整数環 ℤ[ω] は2次元空間で最密な正六角形（ハニカム）格子を形成し、2次元波の最適標本化・移動通信セル配置・グラフェン物性を支配する。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Hexagonal cellular base-station frequency-reuse geometry (cluster sizes N = a² - ab + b² = 1, 3, 4, 7, 12, 13 given by norms of Eisenstein integers) and compute-optimal hexagonal 2D spatial sampling requiring 13.4% fewer sensors than square grids.",
        "detail_ja": "移動通信（携帯電話基地局）の六角形セル周波数再利用クラスタ数 N = a² - ab + b² = 1, 3, 4, 7, 12... がアイゼンシュタイン整数のノルムそのもので決定される設計、および正方格子より13.4%少ない標本点で等方帯域信号を完全復元する六角サンプリング。"
      },
      {
        "domain": "chem_mat",
        "detail": "Graphene honeycomb carbon lattices, twisted bilayer graphene commensurate Moiré superlattices (indexed by coprime Eisenstein integer ratios), and Abrikosov triangular vortex lattices in Type-II superconductors.",
        "detail_ja": "グラフェンのハニカム結晶格子・ひねり二層グラフェンの整合モアレ角度（アイゼンシュタイン整数の商で分類）、および第II種超伝導体のアブリコソフ三角磁束格子。"
      },
      {
        "domain": "cs_crypto",
        "detail": "GLV endomorphism acceleration on j-invariant-0 elliptic curves y² = x³ + b (including secp256k1 used in Bitcoin and BLS12-381 used in Ethereum/zk-SNARKs) exploiting the Eisenstein ring End(E) ≅ ℤ[ω].",
        "detail_ja": "ビットコイン（secp256k1）やイーサリアム・ゼロ知識証明（BLS12-381）の楕円曲線 y² = x³ + b が自己準同型環としてアイゼンシュタイン整数環 ℤ[ω] を持つことを利用したGLV高速スカラー倍算。"
      }
    ]
  },
  "num_twin_prime": {
    "essence": "Minimal-gap prime pairs (p, p + 2) test the ultimate independence of multiplicative primality under tiny additive shifts +2, driving high-precision floating-point benchmarks and dual-modulus hashing.",
    "essence_ja": "最小間隔 2 で隣り合う双子素数 (p, p + 2) は、「+2 という加法シフトに対する乗法的素数性の極限の独立性」を問う試金石であり、高精度演算検証や二重ハッシュ設計にも応用される。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Open-addressing double-hashing tables choosing table capacity M and secondary step M - 2 as a twin prime pair (p - 2, p) so every probe stride 1 + (k mod (p-2)) is automatically coprime to p with minimal clustering; Thomas Nicely's 1994 twin-prime Brun-constant computation famously exposing the Intel Pentium FDIV silicon bug.",
        "detail_ja": "ハッシュ表サイズ p と第2ハッシュ幅 p - 2 に双子素数を選んで全探索ストライドの巡回性を保証する二重ハッシュ法、および1994年にインテルPentiumプロセッサの除算回路バグ（FDIVバグ）を発見した双子素数ブルン定数計算。"
      },
      {
        "domain": "math_bridge",
        "detail": "Hardy–Littlewood twin-prime constant C₂ = ∏_{p≥3}(1 - 1/(p-1)²) governing prime-constellation heuristics and Zhang–Maynard–Tao's GPY/Selberg multidimensional sieve breakthroughs.",
        "detail_ja": "素数の局所的な相関密度を予測するハーディ・リトルウッドの双子素数定数 C₂ と、張益唐・メイナード・タオによる有界素数間隔定理を生んだ多次元篩法。"
      }
    ]
  },
  "num_smooth_number": {
    "essence": "Integers factoring solely into primes ≤ B bridge sparse primes and dense integers—powering every sub-exponential factoring/discrete-log sieve, super-fast mixed-radix FFTs, and pure musical tuning grids.",
    "essence_ja": "小さな素因数 ≤ B のみの積からなる平滑数は、最速の暗号解読アルゴリズム（篩法）の収集対象であると同時に、高速FFTデータ長や純正律音階の周波数空間を形成する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Dickman–de Bruijn ρ(u) probability law u^{-u} balancing factor-base size B against sieving effort in RSA Quadratic/Number Field Sieves, Index Calculus discrete-log attacks, and SIDH/SQIsign smooth-degree isogeny cryptography (selecting primes p = 2^a 3^b - 1 so p + 1 is 3-smooth).",
        "detail_ja": "数体篩法（GNFS）の計算量を決定する平滑数の出現確率（ディックマン関数 u^{-u}）、および p + 1 が 2^a 3^b の超平滑数となる素数を選んで高速同種写像を計算する同種写像暗号。"
      },
      {
        "domain": "eng_signal",
        "detail": "FFTW / cuFFT performance optimization padding signal buffers to the nearest 5-smooth or 7-smooth integer (2^a 3^b 5^c 7^d) so multidimensional Cooley–Tukey butterflies run at peak GPU/SIMD throughput.",
        "detail_ja": "高速フーリエ変換ライブラリ（FFTW / cuFFT）において、配列長を直近の 5-平滑数または 7-平滑数（2^a 3^b 5^c 7^d）へパディングすることで数倍の高速化を得る実装技法。"
      },
      {
        "domain": "art_music",
        "detail": "5-limit (5-smooth ratios 2^a 3^b 5^c) and 7-limit just-intonation harmonic lattices underlying Renaissance vocal polyphony and Harry Partch's 43-tone microtonal instruments.",
        "detail_ja": "素因数 2, 3, 5 のみからなる 5-平滑数（5-limit 純正律）および 7-平滑数（7-limit）の周波数比で構成される澄み切った純正和音体系。"
      }
    ]
  },
  "num_primitive_root": {
    "essence": "As a single cyclic generator g of (ℤ/pℤ)^×, a primitive root sweeps every nonzero residue modulo p in a pseudorandom-looking permutation and converts modular multiplication into additive discrete logarithms.",
    "essence_ja": "既約剰余類群 (ℤ/pℤ)^× を単一元で巡回生成する原始根 g は、法 p の乗法を加法的な離散対数へと同型変換し、最大周期かつ一様な巡回置換系列を生成する。",
    "items": [
      {
        "domain": "cs_crypto",
        "detail": "Public base generator g in Diffie–Hellman key exchange, ElGamal encryption, and Schnorr zero-knowledge proofs where g^x mod p is a bijection whose inverse is the hard Discrete Logarithm Problem.",
        "detail_ja": "ディフィー・ヘルマン鍵共有やシュノア署名において、指数写像 x ↦ g^x mod p を全単射にして離散対数問題の安全性を成立させる公開生成元（原始根または大素数位数部分群の生成元）。"
      },
      {
        "domain": "eng_signal",
        "detail": "Costas sonar/radar frequency-hopping arrays (Welch construction placing pulses at (k, g^k mod p) for a primitive root g) achieving ideal thumbtack ambiguity functions with at most one coincidence under any time-frequency Doppler shift.",
        "detail_ja": "原始根のべき乗座標 (k, g^k mod p) にパルスを配置するウェルチ構成コスタス配列：いかなる時間・ドップラー周波数シフトに対しても副ローブ重なりが高々1点に抑えられる理想的なソナー・レーダ波形。"
      },
      {
        "domain": "cs_algo",
        "detail": "Rader's FFT algorithm turning a prime-length N = p Discrete Fourier Transform into a cyclic convolution of length p - 1 by permuting indices along powers g^k mod p of a primitive root.",
        "detail_ja": "素数長 p の離散フーリエ変換において、配列添字を原始根のべき乗 g^k mod p の順に並べ替えることで長さ p - 1 の巡回畳み込みへ変換し O(p log p) で高速計算するレイダーのFFT法。"
      }
    ]
  },
  "num_legendre_symbol": {
    "essence": "Mapping nonzero mod-p residues onto {+1, -1} according to quadratic residuosity creates a multiplicative binary sequence with flat Fourier magnitude √p and fast O(log p) evaluation.",
    "essence_ja": "法 p の剰余を平方剰余・非剰余に応じて {+1, -1} へ写すルジャンドル記号 (a/p) は、完全に平坦なフーリエ振幅 √p を持つ二値乗法系列を生み、対数時間で高速判定できる。",
    "items": [
      {
        "domain": "eng_signal",
        "detail": "Legendre binary phase-coded radar sequences and optical/X-ray Modified Uniformly Redundant Array (MURA) coded-aperture masks built from (i/p)(j/p) achieving artifact-free lensless astronomical gamma-ray imaging.",
        "detail_ja": "レンズで集光できないX線・ガンマ線宇宙望遠鏡において、2次元ルジャンドル記号配列 (i/p)(j/p) のピンホールマスクで雑音ゼロのシャープな像を再構成するMURA符号化開口イメージング。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Legendre pseudorandom function (PRF) f_K(x) = ((x + K)/p) used in ultra-low-depth Multi-Party Computation (MPC) and Ethereum verifiable randomness research due to its algebraic simplicity and flat correlation spectrum.",
        "detail_ja": "乗法性と平坦な相関スペクトルを活かし、秘密計算（MPC）やゼロ知識証明内で最小乗算段数で評価できる暗号学的擬似乱数関数「ルジャンドルPRF」。"
      },
      {
        "domain": "cs_algo",
        "detail": "Euler's criterion a^{(p-1)/2} ≡ (a/p) (mod p) driving Tonelli–Shanks / Cipolla modular square-root algorithms and filtering smooth quadratic residues in factoring sieves.",
        "detail_ja": "オイラー規準に基づくトネリ・シャンクスの法平方根抽出アルゴリズム、および楕円曲線点の圧縮表現からの高速座標復元。"
      }
    ]
  },
  "num_padic_int": {
    "essence": "As the profinite inverse limit lim← ℤ/p^nℤ, p-adic integers ℤ_p unify arbitrarily wide n-bit two's-complement hardware words and turn modular recurrence indices into continuous p-adic analytic variables.",
    "essence_ja": "射影極限 lim← ℤ/p^nℤ である p進整数環 ℤ_p は、任意ビット幅の2の補数コンピュータ演算の自然な極限モデルであり、離散数列の添字を連続的な p進解析変数へと拡張する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "2-adic integers ℤ_2 providing the exact algebraic model of arbitrary-width 2's-complement bitwise arithmetic (where -1 = ...11111₂ ∈ ℤ_2 and Newton–Raphson division divides by any odd integer in O(log w) steps without carry overflow).",
        "detail_ja": "2進整数環 ℤ_2 による2の補数表現（-1 = ...11111₂）の厳密代数モデルと、奇数による厳密除算を乗算のみで高速実行するコンパイラの2進ニュートン逆元最適化（Montgomery/Barrett乗算の基礎）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Mahler's theorem expanding every continuous function f: ℤ_p → ℚ_p uniquely in binomial polynomials C(x, n) and Skolem–Mahler–Lech proving zero sets of linear recurrences are eventually periodic via p-adic analyticity on ℤ_p.",
        "detail_ja": "離散的な線形漸化数列を ℤ_p 上の p進解析関数へ補間することで、「漸化数列の零点集合は有限個を除き周期的である」ことを一気に証明するスコーレム・マーラー・レフの定理。"
      },
      {
        "domain": "phys_quantum",
        "detail": "2-adic integer ring ℤ_2 parametrizing continuous boundary endpoints of infinite binary trees in tensor-network renormalization (MERA) and p-adic CFT.",
        "detail_ja": "無限二分木テンソルネットワークの境界空間としての p進整数カントール空間 ℤ_p 上の共形場・繰り込み群モデル。"
      }
    ]
  },
  "num_ramification_index": {
    "essence": "Measuring the multiplicity e(𝔓 | 𝔭) > 1 where prime ideals coalesce detects discriminant singularities, obstructs naive reduction modulo p, and dictates wild vs. tame local Galois structure.",
    "essence_ja": "上の素イデアルが重なり合う重複度 e(𝔓 | 𝔭)（分岐指数）は、代数曲線やスキームの特異点・分岐点を算術的に検出し、ガロア表現の局所構造を決定する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Minkowski's theorem that every nontrivial extension K/ℚ has discriminant |Δ_K| > 1—meaning at least one prime must ramify (e > 1), so Spec(ℤ) is arithmetically simply connected with no unramified coverings.",
        "detail_ja": "有理数体 ℚ のいかなる非自明拡大でも必ず少なくとも1つの素数が分岐する（e > 1）というミンコフスキーの定理（幾何学的には整数環 Spec(ℤ) が不分岐被覆を持たない「単連結」空間であることに対応する）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Avoiding ramified primes (primes dividing the polynomial or curve discriminant Δ) when selecting reduction primes for elliptic-curve cryptography and Number Field Sieve algebraic factor bases.",
        "detail_ja": "楕円曲線暗号の定義素数選択や一般数体篩法において、特異還元・障害を引き起こす分岐素数（判別式 Δ の素因数）を判別・処理するアルゴリズム設計。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Arithmetic Puiseux/ramification indices matching monodromy orders around singular fibers (Kodaira classification) of elliptic K3 fibrations in F-theory gauge symmetry enhancement.",
        "detail_ja": "F理論の楕円ファイブレーションにおいて特異ファイバーの分岐・モノドロミー指数（小平分類）が非可換ゲージ対称性の増大を決定する機構。"
      }
    ]
  },
  "num_zp_extension": {
    "essence": "Ascending an infinite Galois tower with profinite group ℤ_p interpolates arithmetic invariants smoothly across p-power layers, mirroring infinite cyclic coverings of topological knots.",
    "essence_ja": "ガロア群が p進整数群 ℤ_p と同型な無限拡大塔 K_∞/K は、pべき階層にわたって算術不変量を滑らかに補間し、3次元結び目の無限巡回被覆空間と精密な双対をなす。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Iwasawa's asymptotic class-number formula e_n = μ p^n + λ n + ν holding for all sufficiently large levels n along any ℤ_p-extension K_∞/K, and Leopoldt's conjecture bounding the number of independent ℤ_p-extensions.",
        "detail_ja": "任意の ℤ_p拡大の第 n 階層の類数の p進付値が十分大きな n ですべて e_n = μ p^n + λ n + ν という厳密な漸近式に従う岩澤の類数成長定理とレオポルト予想。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Arithmetic-topology correspondence mapping the cyclotomic ℤ_p-extension of a number field to the infinite cyclic covering of a 3-manifold complement of a link in Chern–Simons topological field analogies.",
        "detail_ja": "代数体の円分 ℤ_p拡大を3次元球面内の絡み目補空間の無限巡回被覆空間と対応させる数論トポロジー（森下昌紀・メイザー辞書）。"
      }
    ]
  },
  "num_height_func": {
    "essence": "Logarithmic height h(P) acts as an arithmetic potential energy measuring the bit-complexity of rational coordinates—satisfying Northcott's finiteness property and turning geometric doubling into quadratic energy growth 4^n h(P).",
    "essence_ja": "有理点の分子・分母のビット複雑度を全素点にわたって測る対数高さ関数 h(P) は、「算術的なポテンシャル・エネルギー」として働き、有界高さ点の有限性（ノースコット性）から無限降下法を駆動する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Bounding worst-case bit-length growth (expression swell) of rational intermediate numbers during symbolic Gaussian elimination, Gröbner basis computation, and automated rational-point searches on curves.",
        "detail_ja": "数式処理における有理数演算の「中間桁爆発（分子・分母のビット長増大）」の厳密計算量解析、および楕円曲線上の有理点探索アルゴリズムの探索打ち切り境界設定。"
      },
      {
        "domain": "math_bridge",
        "detail": "Néron–Tate canonical height pairing ⟨P, Q⟩ endowing E(K) ⊗ ℝ with a positive-definite Euclidean lattice structure whose determinant enters the exact leading coefficient of the Birch and Swinnerton-Dyer Conjecture, plus Vojta's inequalities and Faltings's height of abelian varieties.",
        "detail_ja": "モーデル・ヴェイユ群にユークリッド内積空間構造を入れその行列式（楕円レギュレータ）がBSD予想の主要係数に現れるネロン・テイト高さペアリング、およびファルティングス高さ。"
      }
    ]
  },
  "num_mobius_func": {
    "essence": "As the Dirichlet inverse of summation over divisors, μ(n) strips away all multiple/harmonic echoes to isolate primitive signals, while its sign sequence behaves like coin-flip randomness tied to the Riemann Hypothesis.",
    "essence_ja": "約数和の逆演算子であるメビウス関数 μ(n) は、高調波や重複倍数のエコーを一括相殺して原始成分だけを抽出する一方、その ±1 の符号ゆらぎはリーマン予想と同値な擬似乱数性を秘める。",
    "items": [
      {
        "domain": "phys_thermo",
        "detail": "Chen's Möbius lattice inversion in materials physics reconstructing exact interatomic pair potentials Φ(r) from ab-initio DFT cohesive energy curves E(a) = ∑ Φ(n_i a) across crystal lattice shells.",
        "detail_ja": "第一原理計算（DFT）で得られる結晶凝集エネルギー曲線からメビウス反転を適用して厳密な原子間対ポテンシャルを逆算するマテリアルズ・インフォマティクス手法。"
      },
      {
        "domain": "cs_algo",
        "detail": "Fast Möbius Transform (subset-sum zeta/Möbius inversion on the Boolean lattice 2^N in O(N 2^N) steps) accelerating dynamic programming for graph coloring, Steiner trees, and combinatorial counting.",
        "detail_ja": "約数束および部分集合束上の高速メビウス変換（ゼータ変換の逆演算 O(N 2^N)）によるグラフ彩色問題や部分集合畳み込みアルゴリズムの大幅な高速化。"
      },
      {
        "domain": "math_bridge",
        "detail": "Equivalence of the Riemann Hypothesis to square-root random-walk cancellation ∑_{n≤x} μ(n) = O(x^{1/2 + ε}) of the Mertens sum, and Sarnak's Möbius disjointness conjecture linking μ(n) to zero-entropy dynamical systems.",
        "detail_ja": "メビウス関数の累積和（メルテンス関数）がランダムウォークと同じ平方根誤差 O(x^{1/2 + ε}) に収まることがリーマン予想と完全に同値である事実、およびエルゴード力学系と結ぶサルナック予想。"
      }
    ]
  },
  "num_dirichlet_l": {
    "essence": "Combining multiplicative character orthogonality with Euler products, Dirichlet L-functions L(s, χ) separate prime distributions by residue class and link special values at negative integers to generalized Bernoulli numbers and class numbers.",
    "essence_ja": "指標の直交性とオイラー積を融合したディリクレL関数 L(s, χ) は、剰余類ごとの素数分布を複素解析で分離制御するとともに、s = 1 や負整数での特殊値に二次体・円分体の類数を刻み込む。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Exact evaluation of Madelung electrostatic crystal lattice sums and 2D quantum Hall / Epstein lattice sums by factoring them into products of ζ(s) and Dirichlet L-functions L(s, χ_{-4}) = 1 - 1/3^s + 1/5^s - ⋯ (whose s = 2 value defines Catalan's constant G in dimer statistical mechanics).",
        "detail_ja": "イオン結晶のマーデルング静電格子和の厳密評価や、2次元統計力学のダイマー模型エントロピーを決めるカタラン定数 G = L(2, χ_{-4}) の導出。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Low-lying zero statistics of families of quadratic Dirichlet L-functions L(1/2 + it, χ_d) governed by symplectic Random Matrix Theory ensembles (Katz–Sarnak USp(2N) symmetry).",
        "detail_ja": "二次ディリクレL関数族の中心点 s = 1/2 近傍の零点相関統計がシンプレクティック・ランダム行列アンサンブルの固有値分布と一致する量子統計対応。"
      },
      {
        "domain": "math_bridge",
        "detail": "Dirichlet's class number formula expressing the class number h(ℚ(√d)) directly via L(1, χ_d), explaining why real vs. imaginary quadratic class numbers behave utterly differently.",
        "detail_ja": "L(1, χ_d) の値たった1つから二次体 ℚ(√d) のイデアル類数 h を直接算出するディリクレの類数公式。"
      }
    ]
  },
  "num_perfectoid_field": {
    "essence": "Adjoining infinitely many p-power roots makes the Frobenius map surjective modulo p and equips K with a pure characteristic-p 'tilt' field K^♭ = lim←_{x↦x^p} K sharing an isomorphic absolute Galois group Gal(K̄/K) ≅ Gal(K̄^♭/K^♭).",
    "essence_ja": "無数の pべき乗根を含みフロベニウス写像が mod p で全射となるパーフェクトイド体 K は、標数 p の傾き体 K^♭ とのあいだで絶対ガロア群の標準的な同型 Gal(K̄/K) ≅ Gal(K̄^♭/K^♭) を誘導する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Fontaine–Wintenberger / Scholze tilting theorem Gal(K̄/K) ≅ Gal(K̄^♭/K^♭) extending classical ramification-filtration isomorphisms of ℚ_p(ζ_{p^∞}) to arbitrary p-adic perfectoid completions and p-adic Hodge period rings (A_inf).",
        "detail_ja": "標数0のパーフェクトイド体 K と標数 p の傾き体 K^♭ の絶対ガロア群が自然同型 Gal(K̄/K) ≅ Gal(K̄^♭/K^♭) となるショルツェの傾き定理、および p進ホッジ理論の周期環 A_inf の構成。"
      },
      {
        "domain": "cs_algo",
        "detail": "Formalized axiomatic kernel of the Lean `lean-perfectoid-spaces` library, demonstrating machine verification of non-Noetherian topological ring completions and valuation theory.",
        "detail_ja": "非ネーター位相環や非離散付値の極限操作を証明支援系 Lean 上で厳密に機械検証するためのベンチマークとなった形式化数学の中核対象。"
      }
    ]
  },
  "num_regulator": {
    "essence": "Measuring the fundamental cell volume of logarithmic units R_K quantifies how densely or sparsely multiplicative symmetries populate a number field—appearing as the geometric partner of the discrete class number.",
    "essence_ja": "対数単数格子の基本領域体積である単数基準 R_K は、代数体内の乗法単数がどれほど密に詰まっているかを測る連続幾何不変量であり、離散的な類数 h_K の双対パートナーをなす。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Hallgren's polynomial-time quantum algorithm computing the irrational regulator R_K = ln ε₀ of a real quadratic field via continuous-variable Quantum Fourier Transforms over ℝ/R_Kℤ—breaking cryptosystems based on Pell's equation and principal ideal testing.",
        "detail_ja": "実二次体の無理数周期である単数基準 R_K = ln ε₀ を連続実数上の量子フーリエ変換で多項式時間に計算するハルグレンの量子アルゴリズム（ペル方程式暗号や単項イデアル判定問題の量子解読）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Brauer–Siegel asymptotic law log(h_K R_K) ~ log √|Δ_K| tying the product of class number and regulator tightly to the discriminant, plus Beilinson's higher algebraic K-theory regulators governing special values of motivic L-functions.",
        "detail_ja": "類数と単数基準の積 h_K R_K が判別式の平方根 √|Δ_K| と漸近的に連動するブラウアー・ジーゲルの定理、および高次代数的K群とL関数特殊値を結ぶベイリンソン・レギュレータへの発展。"
      }
    ]
  },
  "num_fractional_ideal": {
    "essence": "Extending integral ideals by common denominators turns ideal multiplication into a free abelian group on prime ideals—providing the exact arithmetic analogue of divisors and line bundles on geometric curves.",
    "essence_ja": "整イデアルに分母を許した分数イデアルは、素イデアルを自由生成元とする可換乗法群をなし、幾何学における「曲線上の因子（Divisor）および直線束」の完全な算術対応物を与える。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Arakelov geometry unifying fractional ideals of 𝒪_K with Hermitian metrics at archimedean places to form arithmetic line bundles on Spec(𝒪_K)—key to Faltings's proof of the Mordell Conjecture.",
        "detail_ja": "分数イデアルに無限素点でのエルミート計量を組み合わせることで整数環 Spec(𝒪_K) 上の「算術的直線束」を構成し、モーデル予想解決の原動力となったアラケロフ幾何学。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Invertible fractional ideal lattices embedded into ℝ^n via canonical Minkowski embeddings forming structured lattice challenges with worst-case to average-case Ring-LWE security reductions.",
        "detail_ja": "ミンコフスキー埋め込みを通じてユークリッド格子となる可逆分数イデアルを用い、最悪時困難性から平均時安全性への帰着証明を与えるRing-LWE暗号理論。"
      }
    ]
  },
  "num_selmer_group": {
    "essence": "Intersecting local solvability conditions inside finite Galois cohomology H¹(K, E[m]) produces an explicitly computable finite group Sel^{(m)}(E/K) sitting in the exact sequence 0 → E(K)/mE(K) → Sel^{(m)} → Ш[m] → 0.",
    "essence_ja": "有限ガロア・コホモロジー内で全素点の局所可解条件を切り出すセルマー群は、短完全列 0 → E(K)/mE(K) → Sel^{(m)} → Ш[m] → 0 を通じて有理点ランクを計算可能な有限群の中に閉じ込める。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "2-descent, 3-descent, and 4-descent algorithms in Magma and SageMath (`mwrank` by John Cremona) computing 2-Selmer groups of elliptic curves explicitly via quartic binary forms to determine rational-point ranks across millions of curves in the LMFDB database.",
        "detail_ja": "クレモナの `mwrank`（SageMath / Magma）やLMFDB数論データベースにおいて、2-セルマー群を4次二元形式の局所可解検査で具体的に計算し何百万もの楕円曲線のランクを決定する降下アルゴリズム。"
      },
      {
        "domain": "math_bridge",
        "detail": "Bhargava–Shankar geometry-of-numbers bound on the average size of 2-, 3-, 4-, and 5-Selmer groups across all elliptic curves over ℚ (proving the average Mordell–Weil rank of all elliptic curves is strictly less than 0.885).",
        "detail_ja": "全楕円曲線にわたるセルマー群の平均位数を数の幾何学で決定し、「有理数体上のすべての楕円曲線の平均ランクは 0.885 未満である」ことを証明したバルガヴァ＝シャンカールの平均評価定理。"
      }
    ]
  },
  "num_dedekind_zeta": {
    "essence": "Encoding every prime ideal's norm (N𝔭)^{-s} into one Euler product generalizes Riemann's zeta spectrum to arbitrary number fields, uniting discrete class numbers, unit regulators, and discriminants in its residue at s = 1.",
    "essence_ja": "代数体の全素イデアルのノルムを単一のオイラー積に束ねるデデキント・ゼータ関数 ζ_K(s) は、s = 1 の極の留数公式ひとつに類数・単数基準・判別式・1のべき根数をすべて統合する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Spectral heat-kernel and Epstein/Dedekind zeta regularization of quantum vacuum Casimir energies on 2D hexagonal (ℚ(√-3)) and square (ℚ(i)) toroidal lattices and arithmetic hyperbolic 3-manifolds ( Bianchi orbifolds SL₂(𝒪_K)\\ℍ³ ).",
        "detail_ja": "正方形・六角形トーラス結晶格子上のカシミール真空エネルギー正則化、およびビアンキ算術双曲3次元多様体 SL₂(𝒪_K)\\ℍ³ の体積・量子スペクトルを決定するデデキント・ゼータ特殊値。"
      },
      {
        "domain": "math_bridge",
        "detail": "Arithmetically equivalent number fields: Gassmann triples of non-isomorphic number fields sharing the exact same Dedekind zeta function ζ_K(s) = ζ_{K'}(s), directly inspiring Sunada's method for constructing isospectral non-isometric manifolds.",
        "detail_ja": "互いに同型でないにもかかわらず同一のデデキント・ゼータ関数を持つ代数体の組（ガスマンの三つ組）から着想を得て、「固有値スペクトルが一致しながら等長でない多様体（同じ音が鳴る異なる形の太鼓）」を構成した砂田利一の等スペクトル多様体構成法。"
      }
    ]
  },
  "num_idele_group": {
    "essence": "Endowing invertible adeles 𝔸_K^× with the restricted unit-group topology makes local multiplicative groups and prime-ideal valuations talk directly to abelian Galois groups via Artin's global reciprocity map 𝔸_K^× / K^× → Gal(K^{ab}/K).",
    "essence_ja": "可逆アデールに制限直積位相を入れたイデール群 𝔸_K^× は、商群（イデール類群）𝔸_K^× / K^× からのアルティン相互写像によって大域体の全アーベル拡大とヘッケ指標を例外なく統括する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Global Langlands Program archetype: GL₁ automorphic representations (unitary characters of the idele class group 𝔸_K^× / K^×, i.e., Hecke Grössencharaktere) correspond 1-to-1 with 1-dimensional Galois representations via global class field theory.",
        "detail_ja": "イデール類群 𝔸_K^× / K^× の連続指標（GL₁ の保型表現＝ヘッケ量指標）と1次元ガロア表現が1対1に対応する類体論が、現代数学最大の統一構想「GL_n ラングランズ・プログラム」の完全な原型（n = 1）をなす構造。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Symmetry group action 𝔸_ℚ^× / ℚ_{>0}^× on KMS equilibrium states of the Bost–Connes C*-dynamical quantum statistical system exhibiting spontaneous arithmetic phase transition at inverse temperature β = 1.",
        "detail_ja": "逆温度 β = 1 で相転移を起こすボスト・コンヌ量子統計C*力学系において、低温平衡KMS状態にガロア対称性として直接作用するイデール類群。"
      }
    ]
  },
  "num_padic_l_func": {
    "essence": "Interpolating algebraic special values of complex L-functions in the p-adic topology bridges complex analysis and p-adic Galois cohomology—providing the analytic half of the Iwasawa Main Conjecture and p-adic BSD formulas.",
    "essence_ja": "複素L関数の代数的特殊値を p進位相で解析補間する p進L関数は、全く異なる位相を持つ複素解析と p進ガロア・コホモロジーを結びつけ、岩澤主予想の解析側主役を担う。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Kubota–Leopoldt p-adic zeta function encoding Kummer's congruences on Bernoulli numbers (explaining irregular primes in Fermat's Last Theorem) and Perrin-Riou / Kato / Mazur–Tate–Teitelbaum p-adic Birch–Swinnerton-Dyer Theory.",
        "detail_ja": "ベルヌーイ数のクンマー合同式と非正則素数を統括する久保田・レオポルトの p進ゼータ関数、および加藤和也のオイラー系によって楕円曲線のBSD予想へ最大の進展をもたらした p進L関数。"
      },
      {
        "domain": "cs_algo",
        "detail": "Overconvergent modular symbols algorithms (Pollack–Stevens) implemented in SageMath computing p-adic L-series derivatives to high p-adic precision for numerically testing BSD ranks and Stark–Heegner p-adic points.",
        "detail_ja": "過収束モジュラー記号（ポラック・スティーブンス法）を用いて計算機上で p進L関数の展開係数を高精度算出し、楕円曲線の p進BSD予想やスターク・ヘグナー点を検証する計算数論技術。"
      }
    ]
  },
  "num_tate_shafarevich": {
    "essence": "Measuring torsors that admit points over ℝ and every ℚ_p yet possess no global ℚ-rational point, Ш(E/K) isolates the exact invisible arithmetic obstruction separating computable Selmer bounds from true Mordell–Weil ranks.",
    "essence_ja": "実数でも全素数の p進体でも解を持ちながら有理数解を持たない主等質空間を分類するテイト・シャファレビッチ群 Ш(E/K) は、局所・大域原理の破綻量を正確に測り、セルマー群と真の有理点ランクの差を支配する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Crucial factor |Ш(E/ℚ)| (always a perfect square when finite due to the Cassels–Tate alternating pairing; proven finite in analytic rank ≤ 1 by Kolyvagin's Euler systems) sitting at the center of the Birch and Swinnerton-Dyer Conjecture formula.",
        "detail_ja": "ミレニアム懸賞問題「BSD予想」の留数公式の中心に鎮座し、キャッセルズ・テイト交代ペアリングにより有限なら必ず平方数の位数を持ち、ランク1以下ではコリヴァギンのオイラー系によって実際に有限性が証明された現代数論最大の鍵。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Discrete Tate–Shafarevich groups Ш(J) of genus-one F-theory fibrations without a global section classifying inequivalent string M-theory / F-theory vacua and discrete multi-section gauge fluxes.",
        "detail_ja": "大域切断を持たない種数1のF理論コンパクト化において、局所的には同一に見えながら大域的に非同値な超弦理論・M理論真空の離散多重度を分類するテイト・シャファレビッチ群。"
      }
    ]
  }
};
