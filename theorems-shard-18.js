window.MATH_ATLAS_SHARD_18 = [
    {
        "id":  "thm_1426",
        "number":  1426,
        "ref_nums":  [
                         1426
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Bertrand\u0027s closed-orbit central potential theorem",
        "title_ja":  "ベルトランの閉軌道中心力ポテンシャル定理",
        "formula":  "V(r) = -\\frac{k}{r} \\;\\text{ or }\\; V(r) = \\frac{1}{2}kr^2 \\;(k \u003e 0)",
        "aha":  "Among all smooth attractive central-force potentials V(r), only two—the inverse-square Newtonian/Coulomb potential V(r) = −k/r and the isotropic harmonic oscillator potential V(r) = kr²/2—have the property that every bound non-circular orbit closes periodically without apsidal precession.",
        "aha_ja":  "滑らかな引力型中心力ポテンシャル V(r) の中で、十分小さな摂動を含むすべての有界非円軌道が歳差運動を起こさず閉曲線となるものは、逆二乗則ポテンシャル −k/r（万有引力・クーロン力）と調和振動子ポテンシャル kr²/2 の2種類に限られる。",
        "connections":  [
                            {
                                "concept_id":  "chg_hamiltonian",
                                "role":  "Central-force Hamiltonian dynamics",
                                "role_ja":  "中心力ハミルトン力学系"
                            },
                            {
                                "concept_id":  "chg_periodic_orbit",
                                "role":  "Universal closure of bound orbits",
                                "role_ja":  "有界軌道の普遍的閉周期性"
                            },
                            {
                                "concept_id":  "spc_conics",
                                "role":  "Closed Keplerian \u0026 Hookean ellipses",
                                "role_ja":  "閉軌道を描く楕円（円錐曲線）"
                            },
                            {
                                "concept_id":  "chg_ode",
                                "role":  "Nonlinear Binet orbit equation analysis",
                                "role_ja":  "非線形ビネ軌道微分方程式の摂動解析"
                            }
                        ]
    },
    {
        "id":  "thm_1427",
        "number":  1427,
        "ref_nums":  [
                         1427
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Clausius virial theorem",
        "title_ja":  "クラウジウスのビリアル定理",
        "formula":  "2\\langle T \\rangle_t = \\left\\langle \\sum_{i=1}^N \\mathbf{r}_i \\cdot \\nabla_i V \\right\\rangle_t = n\\langle V \\rangle_t",
        "aha":  "For any bounded N-body system evolving in phase space under a homogeneous interparticle potential of degree n, the long-time average of twice the total kinetic energy equals n times the average potential energy (for Newtonian gravity n = −1, giving 2⟨T⟩_t = −⟨V⟩_t), providing a dynamical mass estimator for stellar clusters and galaxies.",
        "aha_ja":  "相空間内で有界な運動を続ける N 体系において、相互作用ポテンシャルが座標に関して n 次斉次であれば、時間平均した運動エネルギーの2倍は平均ポテンシャルエネルギーの n 倍に等しい（重力系では n = −1 より 2⟨T⟩ = −⟨V⟩）。星団や銀河団の力学的質量推定にも用いられる基本関係式である。",
        "connections":  [
                            {
                                "concept_id":  "chg_hamiltonian",
                                "role":  "Bounded phase-space trajectory",
                                "role_ja":  "相空間内の有界ハミルトン軌道"
                            },
                            {
                                "concept_id":  "chg_gradient",
                                "role":  "Virial inner product with potential gradient",
                                "role_ja":  "ポテンシャル勾配とのビリアル内積"
                            },
                            {
                                "concept_id":  "chg_integral",
                                "role":  "Long-time ergodic time average",
                                "role_ja":  "長時間リーマン時間平均"
                            },
                            {
                                "concept_id":  "chg_dynamics",
                                "role":  "Global many-body dynamical balance",
                                "role_ja":  "多体力学系のエネルギー均衡"
                            }
                        ]
    },
    {
        "id":  "thm_1428",
        "number":  1428,
        "ref_nums":  [
                         1428
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Euler\u0027s rigid-body intermediate-axis instability theorem",
        "title_ja":  "剛体回転の中間軸不安定性定理（テニスラケットの定理）",
        "formula":  "I_1 \u003c I_2 \u003c I_3 \\implies \\ddot{\\omega}_1 = \\frac{(I_2-I_3)(I_1-I_2)}{I_1 I_3}\\Omega_2^2\\,\\omega_1 \u003e 0",
        "aha":  "For a torque-free rigid body with three distinct principal moments of inertia I₁ \u003c I₂ \u003c I₃, steady rotation around either the smallest or the largest inertia axis is Lyapunov stable because neighboring angular-momentum sphere and energy-ellipsoid intersections form small closed loops, whereas rotation around the intermediate axis I₂ is a hyperbolic saddle exhibiting periodic 180° flips (the Dzhanibekov effect).",
        "aha_ja":  "外力トルクを受けない剛体の3つの主慣性モーメントが I₁ \u003c I₂ \u003c I₃ とすべて異なるとき、最小主軸および最大主軸まわりの定常回転はエネルギー楕円体と角運動量球面の交線が閉曲線となって安定であるのに対し、中間主軸まわりの回転は双曲型鞍点となって不安定化し、周期的な 180° 反転（ジャニベコフ効果）を示す。",
        "connections":  [
                            {
                                "concept_id":  "chg_ode",
                                "role":  "Euler\u0027s torque-free rigid-body ODEs",
                                "role_ja":  "外力なしのオイラー剛体回転方程式"
                            },
                            {
                                "concept_id":  "chg_equilibrium_pt",
                                "role":  "Saddle instability of middle-axis spin",
                                "role_ja":  "中間主軸平衡点の双曲的不安定性"
                            },
                            {
                                "concept_id":  "str_eigenvector",
                                "role":  "Principal axes of the inertia tensor",
                                "role_ja":  "慣性テンソルの固有ベクトル（主軸）"
                            },
                            {
                                "concept_id":  "spc_sphere",
                                "role":  "Angular-momentum sphere intersection curves",
                                "role_ja":  "角運動量球面とエネルギー楕円体の交線"
                            }
                        ]
    },
    {
        "id":  "thm_1429",
        "number":  1429,
        "ref_nums":  [
                         1429
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Chasles\u0027 screw-displacement theorem",
        "title_ja":  "シャールの剛体らせん変位定理",
        "formula":  "\\mathbf{x} \\mapsto R\\mathbf{x} + \\mathbf{t} = R(\\mathbf{x}-\\mathbf{p}) + \\mathbf{p} + c\\,\\hat{\\mathbf{u}},\\quad R\\hat{\\mathbf{u}} = \\hat{\\mathbf{u}}",
        "aha":  "Every orientation-preserving rigid displacement of three-dimensional Euclidean space can be realized as a single screw motion: a rotation about a unique invariant line (the screw axis) combined with a translation parallel to that same line.",
        "aha_ja":  "3次元ユークリッド空間における向きを保つ任意の剛体変位は、空間内の1本の不変直線（らせん軸）まわりの回転と同じ軸方向に沿う並進を合成したらせん運動（ねじ運動）として表される。",
        "connections":  [
                            {
                                "concept_id":  "spc_euclidean_space",
                                "role":  "Orientation-preserving 3D rigid motion",
                                "role_ja":  "3次元ユークリッド空間の剛体変位"
                            },
                            {
                                "concept_id":  "str_symmetry",
                                "role":  "Euclidean isometry decomposition",
                                "role_ja":  "向きを保つ等長対称変換の標準分解"
                            },
                            {
                                "concept_id":  "spc_euclidean_line",
                                "role":  "Unique invariant screw axis in 3-space",
                                "role_ja":  "一意な不変らせん軸（直線）"
                            },
                            {
                                "concept_id":  "str_lie",
                                "role":  "One-parameter subgroup of SE(3)",
                                "role_ja":  "ユークリッド運動リー群 SE(3) の生成"
                            }
                        ]
    },
    {
        "id":  "thm_1430",
        "number":  1430,
        "ref_nums":  [
                         1430
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  1,
        "tier_label":  "Tier 1 · Elementary",
        "tier_label_ja":  "Tier 1 · 算数・初等",
        "status":  "proven",
        "featured":  false,
        "title":  "König\u0027s center-of-mass kinetic energy theorem",
        "title_ja":  "ケーニヒの重心運動エネルギー分解定理",
        "formula":  "T = \\frac{1}{2}M\\|\\mathbf{V}_{\\mathrm{cm}}\\|^2 + \\frac{1}{2}\\sum_{i=1}^N m_i\\|\\mathbf{v}_i - \\mathbf{V}_{\\mathrm{cm}}\\|^2",
        "aha":  "Because the mass-weighted relative velocities of a particle system sum identically to zero in the center-of-mass frame, all cross terms in the inner-product expansion vanish, decomposing total kinetic energy orthogonally into the translational kinetic energy of the total mass concentrated at the center of mass plus internal kinetic energy relative to it.",
        "aha_ja":  "重心に対する各質点の相対運動量の総和が恒等的に 0 となることから速度内積の交差項は消滅し、多粒子系の全運動エネルギーは全質量が重心に集中した並進運動エネルギーと重心に対する相対運動エネルギーの和に分解される。",
        "connections":  [
                            {
                                "concept_id":  "spc_euclidean_space",
                                "role":  "Barycentric center-of-mass frame",
                                "role_ja":  "ユークリッド空間の重心座標系"
                            },
                            {
                                "concept_id":  "str_inner_product",
                                "role":  "Orthogonal vanishing of cross terms",
                                "role_ja":  "内積の直交性による交差項の消滅"
                            },
                            {
                                "concept_id":  "str_vector",
                                "role":  "Relative velocity vector decomposition",
                                "role_ja":  "相対速度ベクトルの分解"
                            },
                            {
                                "concept_id":  "chg_derivative",
                                "role":  "Time-derivative velocity kinematics",
                                "role_ja":  "位置の時間微分としての速度"
                            }
                        ]
    },
    {
        "id":  "thm_1431",
        "number":  1431,
        "ref_nums":  [
                         1431
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Maupertuis–Jacobi geodesic metric theorem",
        "title_ja":  "モーペルテュイ＝ヤコビの測地線計量定理",
        "formula":  "\\delta \\int \\sqrt{2\\bigl(E - V(q)\\bigr)\\,g_{ij}(q)\\,\\dot{q}^i\\dot{q}^j}\\,dt = 0",
        "aha":  "Unparametrized trajectories of a conservative mechanical system moving at fixed total energy E in a smooth potential V(q) coincide on the allowed region {V(q) \u003c E} with the Riemannian geodesics of configuration space equipped with the conformally rescaled Jacobi metric g̃_{ij}(q) = 2(E − V(q)) g_{ij}(q).",
        "aha_ja":  "ポテンシャル V(q) のもとで一定の全エネルギー E をもって運動する古典力学系の軌道は、運動可能領域 {V(q) \u003c E} において配位空間の計量を 2(E − V(q)) g_{ij}(q) と共形変形したヤコビ計量に関するリーマン測地線と一致する。",
        "connections":  [
                            {
                                "concept_id":  "spc_geodesic",
                                "role":  "Trajectories become pure geodesics",
                                "role_ja":  "ヤコビ計量空間における測地線"
                            },
                            {
                                "concept_id":  "spc_riemannian",
                                "role":  "Conformally rescaled Jacobi metric",
                                "role_ja":  "共形変形されたリーマン計量多様体"
                            },
                            {
                                "concept_id":  "chg_hamiltonian",
                                "role":  "Constant-energy Hamiltonian hypersurface",
                                "role_ja":  "等エネルギー面上のハミルトン流"
                            },
                            {
                                "concept_id":  "chg_variations",
                                "role":  "Abbreviated action variational functional",
                                "role_ja":  "モーペルテュイ略作用の変分原理"
                            }
                        ]
    },
    {
        "id":  "thm_1432",
        "number":  1432,
        "ref_nums":  [
                         1432
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Darboux\u0027s symplectic canonical coordinates theorem",
        "title_ja":  "シンプレクティック幾何におけるダルブーの定理",
        "formula":  "d\\omega = 0,\\; \\omega^n \\neq 0 \\implies \\omega = \\sum_{i=1}^n dp_i \\wedge dq_i \\;\\text{ locally}",
        "aha":  "Unlike Riemannian manifolds, where sectional curvature provides local isometric invariants distinguishing curved spaces from flat Euclidean space, every 2n-dimensional symplectic manifold (M, ω) admits local canonical coordinates (q_i, p_i) around each point in which ω = ∑_{i=1}^n dp_i ∧ dq_i, showing that symplectic manifolds have no local invariants beyond dimension.",
        "aha_ja":  "曲率が局所不変量を与えるリーマン多様体とは対照的に、任意の 2n 次元シンプレクティック多様体 (M, ω) は各点の近傍で ω = ∑ dp_i ∧ dq_i となる正準座標を常にもつため、次元以外の局所シンプレクティック不変量は存在しない。",
        "connections":  [
                            {
                                "concept_id":  "spc_symplectic",
                                "role":  "Universal local model of symplectic manifolds",
                                "role_ja":  "シンプレクティック多様体の局所標準形"
                            },
                            {
                                "concept_id":  "spc_differential_form",
                                "role":  "Non-degenerate closed 2-form ω",
                                "role_ja":  "非退化な閉2次微分形式"
                            },
                            {
                                "concept_id":  "chg_exterior_deriv",
                                "role":  "Closedness condition dω = 0 via Moser trick",
                                "role_ja":  "外微分閉条件 dω=0 とモーザーの変形法"
                            },
                            {
                                "concept_id":  "spc_manifolds",
                                "role":  "Canonical phase-space coordinate chart",
                                "role_ja":  "滑らかな多様体上の正準座標近傍"
                            }
                        ]
    },
    {
        "id":  "thm_1433",
        "number":  1433,
        "ref_nums":  [
                         1433
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Poincaré–Cartan integral invariant theorem",
        "title_ja":  "ポアンカレ＝カルタンの積分不変量定理",
        "formula":  "\\oint_{\\gamma_1}(\\mathbf{p}\\cdot d\\mathbf{q} - H\\,dt) = \\oint_{\\gamma_2}(\\mathbf{p}\\cdot d\\mathbf{q} - H\\,dt)",
        "aha":  "In extended phase space (q, p, t), any two closed curves encircling the same tube of Hamiltonian trajectories yield the same line integral of the Poincaré–Cartan 1-form p · dq − H dt; conversely, preservation of this relative integral invariant across all trajectory tubes characterizes canonical Hamiltonian flows.",
        "aha_ja":  "拡大相空間 (q, p, t) において同一のハミルトン軌道管を一周する任意の2つの閉曲線に沿う 1 形式 p・dq − H dt の線積分は一致し、逆にこの積分不変量の保存が正準ハミルトン流を幾何学的に特徴づける。",
        "connections":  [
                            {
                                "concept_id":  "chg_hamiltonian",
                                "role":  "Characteristic vortex tube of Hamiltonian flow",
                                "role_ja":  "ハミルトン流の軌道管（特性曲線）"
                            },
                            {
                                "concept_id":  "spc_symplectic",
                                "role":  "Symplectic area preservation across sections",
                                "role_ja":  "シンプレクティック面積の保存"
                            },
                            {
                                "concept_id":  "chg_vector_calc",
                                "role":  "Poincaré–Cartan action covector 1-form",
                                "role_ja":  "ポアンカレ＝カルタン余ベクトル場"
                            },
                            {
                                "concept_id":  "spc_differential_form",
                                "role":  "Stokes invariance around null-characteristic tube",
                                "role_ja":  "微分形式のストークス積分不変性"
                            }
                        ]
    },
    {
        "id":  "thm_1434",
        "number":  1434,
        "ref_nums":  [
                         1434
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  true,
        "title":  "Arnold–Liouville symplectic action-angle theorem",
        "title_ja":  "アーノルド＝リウヴィルの可積分系・作用角変数定理",
        "formula":  "\\{F_i, F_j\\} = 0 \\implies M_c \\cong \\mathbb{T}^n,\\qquad I_k = \\frac{1}{2\\pi}\\oint_{\\gamma_k}\\mathbf{p}\\cdot d\\mathbf{q}",
        "aha":  "If a Hamiltonian system on a 2n-dimensional symplectic manifold possesses n functionally independent integrals of motion F₁, …, F_n in pairwise Poisson involution ({F_i, F_j} = 0), then every compact connected regular joint level set M_c is diffeomorphic to an n-dimensional torus 𝕋ⁿ, and canonical action-angle coordinates (I, θ) linearize the Hamiltonian flow into quasi-periodic motion θ(t) = θ₀ + ω(I)t.",
        "aha_ja":  "2n 次元シンプレクティック多様体上のハミルトン系が互いにポアソン可換（{F_i, F_j} = 0）で関数的に独立な n 個の第一積分をもつとき、コンパクトで連結な各正則等位多様体 M_c は n 次元トーラス 𝕋ⁿ に微分同相となり、近傍に構成される正準な作用角変数 (I, θ) のもとで運動はトーラス上の準周期直線流へと線形化される。",
        "connections":  [
                            {
                                "concept_id":  "spc_symplectic",
                                "role":  "Lagrangian fibration by Poisson-commuting integrals",
                                "role_ja":  "ポアソン可換保存量によるシンプレクティック葉層"
                            },
                            {
                                "concept_id":  "chg_hamiltonian",
                                "role":  "Complete integrability in canonical action-angle coordinates",
                                "role_ja":  "作用角変数による完全可積分ハミルトン系"
                            },
                            {
                                "concept_id":  "chg_kam",
                                "role":  "Unperturbed quasi-periodic invariant tori",
                                "role_ja":  "準周期運動を担う不変トーラス"
                            },
                            {
                                "concept_id":  "spc_compact_hausdorff",
                                "role":  "Compact connected level manifold diffeomorphic to T^n",
                                "role_ja":  "コンパクト連結な等位多様体 T^n"
                            }
                        ]
    },
    {
        "id":  "thm_1435",
        "number":  1435,
        "ref_nums":  [
                         1435
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Gromov\u0027s symplectic non-squeezing theorem",
        "title_ja":  "グロモフのシンプレクティック非圧縮定理（シンプレクティックなラクダ）",
        "formula":  "\\psi\\bigl(B^{2n}(r)\\bigr) \\subset B^2(R) \\times \\mathbb{R}^{2n-2},\\; \\psi^*\\omega_0 = \\omega_0 \\implies r \\le R",
        "aha":  "Although volume-preserving maps can deform a 2n-dimensional ball of large radius r into an arbitrarily thin cylinder, Gromov proved using J-holomorphic curves that a symplectic embedding ψ : B^{2n}(r) → B²(R) × ℝ^{2n−2} preserving ∑ dp_i ∧ dq_i over a conjugate (q₁, p₁) plane exists only if r ≤ R, establishing two-dimensional symplectic rigidity beyond Liouville volume conservation.",
        "aha_ja":  "単なる体積保存変換であれば半径 r の 2n 次元球をどれほど細い円柱へも変形できるが、シンプレクティック形式 ∑ dp_i ∧ dq_i を保つ正準埋め込みによって球 B^{2n}(r) を共役変数対 (q₁, p₁) 方向の円柱 B²(R) × ℝ^{2n-2} に収めるには r ≤ R が必要であることが擬正則曲線論により示され、相空間の2次元的剛性を確立した。",
        "connections":  [
                            {
                                "concept_id":  "spc_symplectic",
                                "role":  "Symplectic rigidity \u0026 Gromov width invariant",
                                "role_ja":  "シンプレクティック多様体の剛性とグロモフ幅"
                            },
                            {
                                "concept_id":  "chg_hamiltonian",
                                "role":  "Phase-space uncertainty-like area obstruction",
                                "role_ja":  "ハミルトン流に対する相空間断面積の下界"
                            },
                            {
                                "concept_id":  "chg_measure_preserving",
                                "role":  "Sharp contrast with mere Liouville volume preservation",
                                "role_ja":  "単なる体積保測変換を超える強い制約"
                            },
                            {
                                "concept_id":  "fn_complex",
                                "role":  "Proved via J-holomorphic curve compactness",
                                "role_ja":  "擬正則曲線論による幾何解析的証明"
                            }
                        ]
    },
    {
        "id":  "thm_1436",
        "number":  1436,
        "ref_nums":  [
                         1436
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Lagrange–Dirichlet \u0026 Chetaev potential stability theorems",
        "title_ja":  "ラグランジュ＝ディリクレの安定性定理とチェタエフの不安定性定理",
        "formula":  "V(q_0) \u003c V(q) \\;(\\forall q\\neq q_0) \\implies q_0 \\text{ stable};\\quad W\u003e0,\\,\\dot{W}\u003e0 \\text{ on } U \\;(\\mathbf{0}\\in\\partial U) \\implies \\text{unstable}",
        "aha":  "In a conservative mechanical system H(q, p) = T(q, p) + V(q) with positive-definite kinetic energy, an equilibrium q₀ where V attains a strict local minimum is Lyapunov stable because total energy level sets form nested compact neighborhoods around (q₀, 0) (Lagrange–Dirichlet), whereas existence of an adjacent open wedge where a Chetaev function satisfies W \u003e 0 and Ẇ \u003e 0 forces trajectories to escape and proves instability.",
        "aha_ja":  "運動エネルギーが正定値な保存力学系 H = T + V において、ポテンシャル V が狭義の極小をとる平衡点は全エネルギーの等位集合が入れ子の有界近傍をなすためリアプノフ安定となり（ラグランジュ＝ディリクレの定理）、逆に平衡点を境界に含む領域上で W \u003e 0 かつ Ẇ \u003e 0 を満たすチェタエフ関数が存在すれば平衡点は不安定となる。",
        "connections":  [
                            {
                                "concept_id":  "chg_equilibrium_pt",
                                "role":  "Mechanical equilibrium stability \u0026 instability",
                                "role_ja":  "力学系平衡点の安定・不安定判定"
                            },
                            {
                                "concept_id":  "chg_lyapunov_fn",
                                "role":  "Total energy \u0026 Chetaev wedge Lyapunov functions",
                                "role_ja":  "全エネルギーおよびチェタエフ型リアプノフ関数"
                            },
                            {
                                "concept_id":  "chg_hamiltonian",
                                "role":  "Natural mechanical Hamiltonian H = T + V",
                                "role_ja":  "自然力学系ハミルトニアン H = T + V"
                            },
                            {
                                "concept_id":  "chg_mvt_rolle",
                                "role":  "Strict critical-point minimum vs. saddle of V(q)",
                                "role_ja":  "ポテンシャル臨界点の極小性と鞍点構造"
                            }
                        ]
    },
    {
        "id":  "thm_1437",
        "number":  1437,
        "ref_nums":  [
                         1437
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Nekhoroshev\u0027s exponential-time Hamiltonian stability theorem",
        "title_ja":  "ネホロシェフの準可積分ハミルトン系指数時間安定性定理",
        "formula":  "\\|I(t) - I(0)\\| \\le C\\varepsilon^b \\quad \\text{for all } |t| \\le T_0 \\exp\\!\\bigl((\\varepsilon_0/\\varepsilon)^a\\bigr)",
        "aha":  "Even in Hamiltonian systems with n ≥ 3 degrees of freedom—where KAM invariant tori no longer divide energy surfaces and Arnold diffusion can occur—Nekhoroshev proved that for real-analytic perturbations H₀(I) + εH₁(I, θ) of a steep integrable Hamiltonian H₀, the action variables of all initial conditions satisfy ‖I(t) − I(0)‖ ≤ Cε^b over exponentially long time intervals |t| ≤ T₀ exp((ε₀/ε)^a).",
        "aha_ja":  "不変トーラスが等エネルギー面を分割できない 3 自由度以上の摂動ハミルトン系 H₀(I) + εH₁(I, θ) ではアーノルド拡散が生じうるが、系が実解析的で非摂動部 H₀ が急峻性条件（凸性など）を満たすならば、すべての初期軌道に対して作用変数の変動は指数関数的に長い時間区間 |t| ≤ T₀ exp((ε₀/ε)^a) にわたり O(ε^b) 以下に抑えられる。",
        "connections":  [
                            {
                                "concept_id":  "chg_hamiltonian",
                                "role":  "Nearly integrable real-analytic Hamiltonian H₀(I)+εH₁",
                                "role_ja":  "実解析的な準可積分ハミルトン摂動系"
                            },
                            {
                                "concept_id":  "chg_kam",
                                "role":  "Complements KAM measure-theoretic torus survival",
                                "role_ja":  "KAM不変トーラス理論を補完する全軌道評価"
                            },
                            {
                                "concept_id":  "chg_asymptotics",
                                "role":  "Optimal-order normal-form exponential remainder",
                                "role_ja":  "最適次数標準形による指数関数的漸近評価"
                            },
                            {
                                "concept_id":  "spc_symplectic",
                                "role":  "Resonance web geometry in symplectic action space",
                                "role_ja":  "シンプレクティック作用空間の共鳴網幾何"
                            }
                        ]
    },
    {
        "id":  "thm_1438",
        "number":  1438,
        "ref_nums":  [
                         1438
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Sundman\u0027s convergent series theorem for the three-body problem",
        "title_ja":  "三体問題の大域収束級数解に関するサンドマンの定理",
        "formula":  "\\mathbf{L}\\neq\\mathbf{0},\\; d\\tau = r_{\\min}^{-1}dt,\\; \\sigma = \\frac{e^{\\pi\\tau/(2\\Omega)}-1}{e^{\\pi\\tau/(2\\Omega)}+1} \\implies \\mathbf{r}_i(\\sigma) \\text{ converges } \\forall t\\in\\mathbb{R}",
        "aha":  "Although the Newtonian three-body problem lacks general algebraic integrals of motion and exhibits chaotic trajectories, Sundman proved in 1912 that whenever total angular momentum is nonzero (excluding triple collisions), regularizing binary-collision branch points via a local time transformation and conformally mapping a strip around the real axis onto the unit disk yields power-series representations of the coordinates convergent for all real time t ∈ ℝ.",
        "aha_ja":  "ニュートン重力下の三体問題は一般には初等可積分でなくカオス的挙動を示すが、全角運動量が非零であれば三重衝突は起こらず、二体衝突の分岐特異点を時間変数変換によって正則化し実軸近傍の帯状領域を単位円板へ等角写像することで、全時刻 t ∈ ℝ に対応するべき級数解が構成される。",
        "connections":  [
                            {
                                "concept_id":  "chg_power_series",
                                "role":  "Globally convergent power-series trajectory",
                                "role_ja":  "単位円板上で全時刻収束するべき級数"
                            },
                            {
                                "concept_id":  "fn_analytic_cont",
                                "role":  "Analytic continuation past binary collision branch points",
                                "role_ja":  "二体衝突特異点を越える解析接続"
                            },
                            {
                                "concept_id":  "chg_ode_existence",
                                "role":  "Globalized Newtonian 3-body initial-value solution",
                                "role_ja":  "重力三体初期値問題の大域解構成"
                            },
                            {
                                "concept_id":  "chg_hamiltonian",
                                "role":  "Newtonian gravitational 3-body Hamiltonian",
                                "role_ja":  "ニュートン万有引力三体ハミルトン系"
                            }
                        ]
    },
    {
        "id":  "thm_1439",
        "number":  1439,
        "ref_nums":  [
                         1439
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Moulton\u0027s collinear N-body central configuration theorem",
        "title_ja":  "モールトンの直線N体中心配置定理",
        "formula":  "\\ddot{\\mathbf{r}}_i = -\\lambda(\\mathbf{r}_i - \\mathbf{r}_{\\mathrm{cm}}) \\text{ on } \\mathbb{R}^1 \\implies \\#\\{\\text{collinear configurations}\\} = \\frac{N!}{2}",
        "aha":  "Generalizing Euler\u0027s three collinear three-body solutions (3!/2 = 3) to N arbitrary positive masses on a line, strict convexity of the homogeneous gravitational potential restricted to the normalized inertia sphere on each of the N! open ordering chambers guarantees a unique collinear central configuration per ordering—yielding N!/2 distinct configurations up to overall reversal.",
        "aha_ja":  "オイラーの直線三体解（3!/2 = 3 個）を一般の N 個の正質量質点へ拡張した定理であり、直線上での質点の各並び順に対応する開領域上で慣性モーメント一定条件のもと重力ポテンシャルが狭義凸となることから、全体の反転対称性を除いてちょうど N!/2 個の直線中心配置が一意に存在することを示す。",
        "connections":  [
                            {
                                "concept_id":  "cmp_permutation",
                                "role":  "N!/2 linear orderings of N distinct masses",
                                "role_ja":  "N質点の直線上の並び順（N!/2 通り）"
                            },
                            {
                                "concept_id":  "cmp_convex_fn",
                                "role":  "Strict convexity of potential on each Weyl chamber",
                                "role_ja":  "各順序領域における重力ポテンシャルの狭義凸性"
                            },
                            {
                                "concept_id":  "chg_equilibrium_pt",
                                "role":  "Relative equilibrium in co-rotating frame",
                                "role_ja":  "回転座標系における相対平衡点（中心配置）"
                            },
                            {
                                "concept_id":  "chg_hamiltonian",
                                "role":  "Homographic N-body gravitational dynamics",
                                "role_ja":  "相似拡大回転するN体ハミルトン軌道"
                            }
                        ]
    },
    {
        "id":  "thm_1440",
        "number":  1440,
        "ref_nums":  [
                         1440
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Helmholtz fundamental decomposition theorem of vector calculus",
        "title_ja":  "ベクトル解析の基本定理（ヘルムホルツ分解定理）",
        "formula":  "\\mathbf{F}(\\mathbf{r}) = -\\nabla\\Phi(\\mathbf{r}) + \\nabla\\times\\mathbf{A}(\\mathbf{r})",
        "aha":  "Every twice-continuously differentiable vector field on ℝ³ that decays faster than 1/r at infinity decomposes uniquely into the orthogonal sum of a curl-free irrotational gradient field −∇Φ (reconstructed from its divergence) and a divergence-free solenoidal curl field ∇ × A (reconstructed from its curl), forming the three-dimensional Euclidean foundation of electromagnetic potential theory and fluid kinematics.",
        "aha_ja":  "無限遠で 1/r より速く減衰する ℝ³ 上の滑らかなベクトル場は、発散（湧き出し）から定まる渦なし勾配場 −∇Φ と回転（渦度）から定まる発散ゼロの回転場 ∇ × A の直交和へ一意に分解され、電磁気学および流体運動学のポテンシャル表示の基礎を与える。",
        "connections":  [
                            {
                                "concept_id":  "chg_gradient",
                                "role":  "Irrotational scalar-potential component -∇Φ",
                                "role_ja":  "スカラーポテンシャルによる渦なし勾配場"
                            },
                            {
                                "concept_id":  "chg_curl",
                                "role":  "Solenoidal vector-potential component ∇×A",
                                "role_ja":  "ベクトルポテンシャルによる管状回転場"
                            },
                            {
                                "concept_id":  "chg_divergence",
                                "role":  "Divergence sources reconstruct scalar potential",
                                "role_ja":  "発散（湧き出し源）からのポテンシャル復元"
                            },
                            {
                                "concept_id":  "chg_vector_calc",
                                "role":  "3D specialization of Hodge covector decomposition",
                                "role_ja":  "余ベクトル場のホッジ直交分解の3次元版"
                            }
                        ]
    },
    {
        "id":  "thm_1441",
        "number":  1441,
        "ref_nums":  [
                         1441
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Earnshaw\u0027s electrostatic instability theorem",
        "title_ja":  "アーンショーの静電場不安定性定理",
        "formula":  "\\Delta\\Phi = 0 \\text{ on } U \\implies \\Phi \\text{ has no strict local minimum or maximum in } U",
        "aha":  "Because the electrostatic potential Φ in a charge-free region satisfies Laplace\u0027s equation ΔΦ = 0, the strong maximum principle for harmonic functions forbids Φ from attaining a strict local minimum or maximum at any interior point, proving that a point charge (or static isotropic dipole configuration) cannot be held in stable equilibrium by static electric or magnetostatic fields alone.",
        "aha_ja":  "電荷の存在しない自由空間における静電ポテンシャル Φ はラプラス方程式 ΔΦ = 0 を満たす調和関数であるため、最大値原理により領域内部で狭義の極小や極大をとることができず、静電場（や静磁場のみ）によって点電荷を安定平衡に保つことはできない。",
        "connections":  [
                            {
                                "concept_id":  "chg_harmonic_fn",
                                "role":  "Charge-free electrostatic potential is harmonic",
                                "role_ja":  "自由空間で調和関数となる静電ポテンシャル"
                            },
                            {
                                "concept_id":  "chg_max_principle_pde",
                                "role":  "Maximum principle forbids interior extrema",
                                "role_ja":  "最大値原理による内部極値（井戸）の禁止"
                            },
                            {
                                "concept_id":  "chg_equilibrium_pt",
                                "role":  "Saddle instability of every static equilibrium",
                                "role_ja":  "すべての静的平衡点が鞍点不安定となる帰結"
                            },
                            {
                                "concept_id":  "chg_divergence",
                                "role":  "Gauss\u0027s law ∇·E = 0 forbids inward restoring flux",
                                "role_ja":  "ガウスの法則 ∇·E=0 による全方位復元力の否定"
                            }
                        ]
    },
    {
        "id":  "thm_1442",
        "number":  1442,
        "ref_nums":  [
                         1442
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Electrostatic Poisson boundary-value uniqueness theorem",
        "title_ja":  "静電ポアソン境界値問題の一意性定理",
        "formula":  "-\\Delta\\Phi_1 = -\\Delta\\Phi_2 = \\frac{\\rho}{\\varepsilon_0},\\; \\Phi_1|_{\\partial\\Omega} = \\Phi_2|_{\\partial\\Omega} \\implies \\int_\\Omega \\|\\nabla(\\Phi_1-\\Phi_2)\\|^2\\,dV = 0",
        "aha":  "On a bounded domain with prescribed interior charge density ρ and boundary potential values on conducting surfaces, any two solutions Φ₁, Φ₂ of Poisson\u0027s equation satisfy ∫ ‖∇(Φ₁ − Φ₂)‖² dV = 0 by Green\u0027s first identity, uniquely determining the electric field—which mathematically justifies both complete electrostatic shielding inside a Faraday cage and the method of image charges.",
        "aha_ja":  "有界領域内の電荷密度分布と境界導体上の電位（または導体ごとの総電荷）を与えれば、グリーンの第一恒等式から差の勾配エネルギー ∫ ‖∇(Φ₁ − Φ₂)‖² dV = 0 が従い領域内の電場は一意に定まる。導体空洞内部の静電遮蔽や鏡像法による厳密解の正当性を保証する定理である。",
        "connections":  [
                            {
                                "concept_id":  "chg_elliptic_op",
                                "role":  "Poisson equation for the Laplacian operator -Δ",
                                "role_ja":  "ラプラシアン楕円型作用素のポアソン方程式"
                            },
                            {
                                "concept_id":  "chg_harmonic_fn",
                                "role":  "Difference Φ₁ - Φ₂ is harmonic with zero boundary data",
                                "role_ja":  "境界値ゼロの調和関数としての差 Φ₁−Φ₂"
                            },
                            {
                                "concept_id":  "chg_gradient",
                                "role":  "Vanishing Dirichlet field-energy integral ∫‖∇ψ‖²",
                                "role_ja":  "ディリクレ勾配エネルギー積分の消滅"
                            },
                            {
                                "concept_id":  "chg_divergence",
                                "role":  "Integration by parts via Green\u0027s first identity",
                                "role_ja":  "発散定理（グリーンの第一恒等式）による部分積分"
                            }
                        ]
    },
    {
        "id":  "thm_1443",
        "number":  1443,
        "ref_nums":  [
                         1443
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Poynting\u0027s electromagnetic energy conservation theorem",
        "title_ja":  "ポインティングの電磁エネルギー保存定理",
        "formula":  "\\frac{\\partial}{\\partial t}\\!\\left(\\frac{\\varepsilon_0\\|\\mathbf{E}\\|^2}{2} + \\frac{\\|\\mathbf{B}\\|^2}{2\\mu_0}\\right) + \\nabla\\cdot\\!\\left(\\frac{\\mathbf{E}\\times\\mathbf{B}}{\\mu_0}\\right) = -\\mathbf{J}\\cdot\\mathbf{E}",
        "aha":  "Applying vector-calculus divergence identities to Faraday\u0027s and Ampère–Maxwell\u0027s curl laws yields a local continuity equation relating the time rate of change of electromagnetic field energy density u = (ε₀E² + B²/μ₀)/2 and Ohmic work J · E to the divergence of the Poynting flux vector S = μ₀^{−1} E × B, establishing directed momentum and energy transport through the electromagnetic field.",
        "aha_ja":  "ファラデーおよびアンペール＝マクスウェルの回転方程式にベクトル解析の発散恒等式を適用することで、電磁場のエネルギー密度の時間変化と電流への仕事率 J・E がポインティング・ベクトル S = (E × B)/μ₀ の発散と釣り合う局所エネルギー保存則（連続の方程式）が導かれる。",
        "connections":  [
                            {
                                "concept_id":  "chg_divergence",
                                "role":  "Local continuity equation for Poynting flux ∇·S",
                                "role_ja":  "エネルギー流束の発散による局所連続方程式"
                            },
                            {
                                "concept_id":  "chg_curl",
                                "role":  "Faraday \u0026 Ampère–Maxwell curl laws",
                                "role_ja":  "ファラデーとアンペール＝マクスウェルの回転則"
                            },
                            {
                                "concept_id":  "chg_wave_eq",
                                "role":  "Energy transport by propagating electromagnetic waves",
                                "role_ja":  "電磁波動方程式における放射エネルギー伝播"
                            },
                            {
                                "concept_id":  "chg_pde",
                                "role":  "Hyperbolic conservation law of Maxwell\u0027s PDEs",
                                "role_ja":  "マクスウェル偏微分方程式系の保存則構造"
                            }
                        ]
    },
    {
        "id":  "thm_1444",
        "number":  1444,
        "ref_nums":  [
                         1444
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Lorentz electromagnetic reciprocity theorem",
        "title_ja":  "ローレンツの電磁相反定理",
        "formula":  "\\int_\\Omega (\\mathbf{J}_1\\cdot\\mathbf{E}_2 - \\mathbf{J}_2\\cdot\\mathbf{E}_1)\\,dV = \\oint_{\\partial\\Omega}(\\mathbf{E}_1\\times\\mathbf{H}_2 - \\mathbf{E}_2\\times\\mathbf{H}_1)\\cdot d\\mathbf{S}",
        "aha":  "In any linear, time-invariant, possibly inhomogeneous medium whose permittivity, permeability, and conductivity tensors are symmetric (excluding non-reciprocal gyrotropic Faraday media), complex-symmetry of the time-harmonic curl-curl Maxwell operator under integration by parts implies ∫ J₁ · E₂ dV = ∫ J₂ · E₁ dV, ensuring identical coupling when transmitting and receiving antennas are interchanged.",
        "aha_ja":  "誘電率・透磁率・導電率テンソルが対称である任意の線形不均質媒質中では、時間調和マクスウェル回転作用素の部分積分に関する対称性と無限遠放射条件から反応積分 ∫ J₁・E₂ dV = ∫ J₂・E₁ dV が成り立ち、送信源と受信観測点の役割を入れ替えても同一の伝達応答が得られる。",
        "connections":  [
                            {
                                "concept_id":  "chg_curl",
                                "role":  "Symmetry of the curl-curl Maxwell operator",
                                "role_ja":  "回転作用素 ∇× の部分積分対称性"
                            },
                            {
                                "concept_id":  "chg_divergence",
                                "role":  "Radiation boundary integral vanishes at infinity",
                                "role_ja":  "発散定理と無限遠放射条件による境界項消滅"
                            },
                            {
                                "concept_id":  "chg_wave_eq",
                                "role":  "Time-harmonic Helmholtz/Maxwell wave propagation",
                                "role_ja":  "時間調和な電磁波動伝播のグリーン対称性"
                            },
                            {
                                "concept_id":  "str_bilinear_form_def",
                                "role":  "Symmetric bilinear reaction pairing ⟨J₁, E₂⟩ = ⟨J₂, E₁⟩",
                                "role_ja":  "電流源と電場の対称双線形ペアリング"
                            }
                        ]
    },
    {
        "id":  "thm_1445",
        "number":  1445,
        "ref_nums":  [
                         1445
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Kramers–Kronig causal dispersion relations",
        "title_ja":  "クラマース＝クローニッヒの因果分散関係式",
        "formula":  "\\chi_1(\\omega) = \\frac{1}{\\pi}\\,\\mathrm{P.V.}\\!\\int_{-\\infty}^{\\infty}\\frac{\\chi_2(\\omega\u0027)}{\\omega\u0027-\\omega}\\,d\\omega\u0027,\\quad \\chi_2(\\omega) = -\\frac{1}{\\pi}\\,\\mathrm{P.V.}\\!\\int_{-\\infty}^{\\infty}\\frac{\\chi_1(\\omega\u0027)}{\\omega\u0027-\\omega}\\,d\\omega\u0027",
        "aha":  "Physical causality—requiring a linear response kernel G(t) to vanish for t \u003c 0 before an impulse arrives—implies via Paley–Wiener/Titchmarsh theory that the frequency-domain susceptibility χ(ω) extends holomorphically to the upper half-plane Im ω \u003e 0, coupling its dispersive real part χ₁(ω) and absorptive imaginary part χ₂(ω) as mutual principal-value Hilbert transforms.",
        "aha_ja":  "線形応答核 G(t) が t \u003c 0 で 0 となる物理的因果律から、周波数応答関数（感受率）χ(ω) は複素上半平面 Im ω \u003e 0 へ正則に拡張され、コーシーの積分公式の境界極限により物質の分散を表す実部と吸収を表す虚部が互いにコーシー主値ヒルベルト変換で結ばれる。",
        "connections":  [
                            {
                                "concept_id":  "fn_hilbert_transform",
                                "role":  "Real \u0026 imaginary parts form a Hilbert-transform pair",
                                "role_ja":  "実部（分散）と虚部（吸収）のヒルベルト変換対"
                            },
                            {
                                "concept_id":  "fn_complex",
                                "role":  "Upper-half-plane holomorphicity from causal support",
                                "role_ja":  "因果律が保証する複素上半平面での正則性"
                            },
                            {
                                "concept_id":  "fn_fourier",
                                "role":  "Frequency-domain Fourier transform of causal kernel",
                                "role_ja":  "因果的応答核のフーリエ変換"
                            },
                            {
                                "concept_id":  "fn_hardy_space",
                                "role":  "Boundary values of H²(ℂ₊) susceptibility functions",
                                "role_ja":  "上半平面ハーディ空間関数の実軸境界値"
                            }
                        ]
    },
    {
        "id":  "thm_1446",
        "number":  1446,
        "ref_nums":  [
                         1446
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Babinet\u0027s complementary diffraction theorem",
        "title_ja":  "バビネの相補回折定理",
        "formula":  "U_S(\\mathbf{r}) + U_{S^c}(\\mathbf{r}) = U_0(\\mathbf{r}) \\implies |U_S(\\mathbf{r})|^2 = |U_{S^c}(\\mathbf{r})|^2 \\;\\text{ outside } U_0",
        "aha":  "By linearity of scalar wave propagation, the diffracted field U₁ transmitted through an aperture in an opaque screen and the field U₂ diffracted around the complementary opaque obstacle sum everywhere behind the screen to the unobstructed incident wave U₀; consequently, at all angles outside the direct beam where U₀ = 0, we have U₁ = −U₂ and their Fraunhofer diffraction intensities |U₁|² = |U₂|² coincide.",
        "aha_ja":  "スカラー波動の線形重ね合わせにより、平面遮蔽板の開口部を通過した回折波 U₁ と開口部と同形の相補的障害物による回折波 U₂ の和は無障害入射波 U₀ に一致する。したがって直進ビームの外側（U₀ = 0 の領域）では複素振幅が逆符号 U₁ = −U₂ となり、フラウンホーファー回折強度分布 |U₁|² と |U₂|² は一致する。",
        "connections":  [
                            {
                                "concept_id":  "chg_wave_eq",
                                "role":  "Linear superposition of complementary scalar waves",
                                "role_ja":  "線形波動方程式における相補境界波の重ね合わせ"
                            },
                            {
                                "concept_id":  "fn_fourier",
                                "role":  "Fraunhofer far-field diffraction via Fourier transform",
                                "role_ja":  "フラウンホーファー遠方回折のフーリエ変換表現"
                            },
                            {
                                "concept_id":  "chg_laplace_green",
                                "role":  "Kirchhoff–Helmholtz Green\u0027s function integral",
                                "role_ja":  "キルヒホッフ回折積分のグリーン関数表現"
                            },
                            {
                                "concept_id":  "fn_complex_fn",
                                "role":  "Opposite-sign complex amplitudes with equal intensity",
                                "role_ja":  "逆位相（符号反転）複素振幅と同一強度"
                            }
                        ]
    },
    {
        "id":  "thm_1447",
        "number":  1447,
        "ref_nums":  [
                         1447
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Malus–Dupin optical ray congruence theorem",
        "title_ja":  "マリュス＝デュパンの光線法線合同定理",
        "formula":  "\\oint_{\\gamma_0} n\\,\\hat{\\mathbf{s}}\\cdot d\\mathbf{x} = 0 \\implies \\oint_{\\gamma_t} n\\,\\hat{\\mathbf{s}}\\cdot d\\mathbf{x} = 0 \\iff \\mathbf{p} = \\nabla S(\\mathbf{x})",
        "aha":  "In geometric optics, if a two-parameter family of rays originates orthogonal to a smooth wavefront surface (such as spherical waves from a point source), it remains orthogonal to a family of eikonal wavefront surfaces S(x) = const after any sequence of smooth reflections and refractions through inhomogeneous isotropic media, reflecting the preservation of Lagrangian submanifolds under Hamiltonian optical ray flow.",
        "aha_ja":  "ある滑らかな波面に直交して出発した幾何光学の光線束は、不均質等方媒質中での屈折や滑らかな鏡面での反射を何度経た後でも常にアイコナール等位相面 S(x) = const に直交する法線合同を保ち、シンプレクティック相空間におけるラグランジュ部分多様体のハミルトン流不変性を体現する。",
        "connections":  [
                            {
                                "concept_id":  "chg_vector_calc",
                                "role":  "Optical momentum covector field p = n ŝ",
                                "role_ja":  "光学運動量の余ベクトル場 p = n ŝ"
                            },
                            {
                                "concept_id":  "chg_gradient",
                                "role":  "Orthogonality to eikonal wavefront surfaces S(x) = c",
                                "role_ja":  "アイコナール波面勾配 ∇S との直交性"
                            },
                            {
                                "concept_id":  "spc_symplectic",
                                "role":  "Preservation of Lagrangian submanifolds under ray flow",
                                "role_ja":  "シンプレクティック光線流によるラグランジュ多様体保存"
                            },
                            {
                                "concept_id":  "chg_exterior_deriv",
                                "role":  "Exactness dp = 0 along optical ray congruences",
                                "role_ja":  "外微分 dp = 0（渦なし条件）の不変性"
                            }
                        ]
    },
    {
        "id":  "thm_1448",
        "number":  1448,
        "ref_nums":  [
                         1448
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Bloch–Floquet crystal wavefunction theorem",
        "title_ja":  "結晶周期ポテンシャルのブロッホ＝フロケ定理",
        "formula":  "V(\\mathbf{r}+\\mathbf{R}) = V(\\mathbf{r}) \\implies \\psi_{n\\mathbf{k}}(\\mathbf{r}) = e^{i\\mathbf{k}\\cdot\\mathbf{r}}u_{n\\mathbf{k}}(\\mathbf{r}),\\quad u_{n\\mathbf{k}}(\\mathbf{r}+\\mathbf{R}) = u_{n\\mathbf{k}}(\\mathbf{r})",
        "aha":  "Because discrete translations by a Bravais crystal lattice Λ form an abelian group commuting with a periodic Schrödinger Hamiltonian H = −(ℏ²/2m)Δ + V(r), simultaneous eigenfunctions take the Bloch form ψ_{n,k}(r) = e^{ik·r} u_{n,k}(r) with lattice-periodic envelope u_{n,k} and crystal momentum k in the Brillouin torus, partitioning the continuous spectrum into energy bands E_n(k) separated by band gaps.",
        "aha_ja":  "ブラヴェ結晶格子 Λ による離散並進作用素群は周期ポテンシャルをもつシュレーディンガー作用素と可換なアーベル群をなすため、同時固有状態は逆格子ブリルアン・トーラス上の結晶波数 k を指標とする平面波と格子周期関数 u_{n,k}(r) の積 ψ_{n,k}(r) = e^{ik・r} u_{n,k}(r) の形をとり、固体のエネルギーバンド構造を生む。",
        "connections":  [
                            {
                                "concept_id":  "spc_lattices",
                                "role":  "Bravais crystal lattice \u0026 reciprocal Brillouin zone",
                                "role_ja":  "ブラヴェ結晶格子と逆格子ブリルアンゾーン"
                            },
                            {
                                "concept_id":  "fn_periodic",
                                "role":  "Lattice-periodic potential V and envelope u_nk",
                                "role_ja":  "格子周期ポテンシャルと周期包絡関数"
                            },
                            {
                                "concept_id":  "str_characters",
                                "role":  "Unitary character e^{ik·R} of abelian translation group",
                                "role_ja":  "アーベル並進群の1次元ユニタリ指標 e^{ik·R}"
                            },
                            {
                                "concept_id":  "fn_diff_operator",
                                "role":  "Periodic-coefficient Schrödinger differential operator",
                                "role_ja":  "周期係数シュレーディンガー線形微分作用素"
                            }
                        ]
    },
    {
        "id":  "thm_1449",
        "number":  1449,
        "ref_nums":  [
                         1449
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Rayleigh fourth-power dipole scattering asymptotic theorem",
        "title_ja":  "レイリーの双極子散乱4乗則（空の青さの漸近定理）",
        "formula":  "ka \\ll 1 \\implies \\sigma_{\\mathrm{scat}}(\\omega) = \\frac{8\\pi}{3}\\!\\left(\\frac{\\omega}{c}\\right)^{\\!4}|\\alpha|^2 \\propto \\omega^4 \\propto \\lambda^{-4}",
        "aha":  "In the long-wavelength asymptotic regime ka ≪ 1 where electromagnetic waves scatter off dielectric particles much smaller than the wavelength, the leading electric-dipole term in the Mie/Helmholtz Green\u0027s-function expansion radiates a far-field amplitude proportional to ω², yielding a total scattering cross section proportional to ω⁴ (or λ^{−4}) that scatters short-wavelength blue sunlight far more strongly than red.",
        "aha_ja":  "電磁波の波長に比べて十分小さい誘電体微粒子による散乱（無次元粒径 ka ≪ 1 の長波長漸近極限）では、ミー展開の主要項である誘導電気双極子放射の遠方振幅が周波数 ω² に比例するため全散乱断面積は ω⁴（波長 λ の −4 乗）に比例し、大気による太陽光の青色散乱を説明する。",
        "connections":  [
                            {
                                "concept_id":  "chg_wave_eq",
                                "role":  "Helmholtz electromagnetic wave scattering",
                                "role_ja":  "電磁波動方程式の長波長散乱問題"
                            },
                            {
                                "concept_id":  "chg_asymptotic_expansion",
                                "role":  "Leading ka ≪ 1 dipole term of Mie series",
                                "role_ja":  "無次元粒径 ka ≪ 1 における主要漸近展開"
                            },
                            {
                                "concept_id":  "chg_laplace_green",
                                "role":  "Outgoing far-field Helmholtz Green\u0027s function",
                                "role_ja":  "外向き放射条件を満たすグリーン関数"
                            },
                            {
                                "concept_id":  "fn_fourier",
                                "role":  "Spectral ω² amplitude scaling in frequency space",
                                "role_ja":  "周波数空間における ω² 放射振幅スケーリング"
                            }
                        ]
    },
    {
        "id":  "thm_1450",
        "number":  1450,
        "ref_nums":  [
                         1450
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Larmor–Liénard relativistic accelerated-charge radiation formula",
        "title_ja":  "ラーモア＝リエナールの相対論的荷電粒子放射電力公式",
        "formula":  "P = \\frac{q^2}{6\\pi\\varepsilon_0 c^3}\\,\\eta_{\\mu\\nu}\\frac{du^\\mu}{d\\tau}\\frac{du^\\nu}{d\\tau} = \\frac{q^2\\gamma^6}{6\\pi\\varepsilon_0 c^3}\\!\\left(\\|\\mathbf{a}\\|^2 - \\frac{\\|\\mathbf{v}\\times\\mathbf{a}\\|^2}{c^2}\\right)",
        "aha":  "Evaluating the retarded Liénard–Wiechert solution of the four-dimensional inhomogeneous wave equation □A^μ = μ₀ J^μ along an accelerated point-charge worldline shows that the Lorentz-invariant total radiated power equals −(q² / 6πε₀c³) a_μ a^μ, scaling as γ⁶ for transverse circular synchrotron acceleration and demonstrating the radiative instability of classical orbiting electrons.",
        "aha_ja":  "4次元ダランベール波動方程式の遅延グリーン関数から導かれるリエナール＝ヴィーヘルト電磁場を遠方球面上で積分すると、加速運動する点電荷のローレンツ不変な放射電力は4元固有加速度のミンコフスキー・ノルム二乗に比例し（横方向円運動ではローレンツ因子 γ⁶ に比例）、シンクロトロン放射および古典軌道原子の放射減衰を定量化する。",
        "connections":  [
                            {
                                "concept_id":  "chg_wave_eq",
                                "role":  "4D d\u0027Alembertian wave equation □A^μ = μ₀ J^μ",
                                "role_ja":  "4次元ダランベール波動方程式の遅延解"
                            },
                            {
                                "concept_id":  "fn_dirac_delta",
                                "role":  "Light-cone Dirac delta retarded source kernel",
                                "role_ja":  "過去光円錐上のディラック・デルタ超関数源"
                            },
                            {
                                "concept_id":  "chg_laplace_green",
                                "role":  "Retarded Liénard–Wiechert Green\u0027s function",
                                "role_ja":  "因果的遅延グリーン関数"
                            },
                            {
                                "concept_id":  "str_bilinear_forms",
                                "role":  "Lorentz-invariant Minkowski norm of 4-acceleration",
                                "role_ja":  "ミンコフスキー二次形式による4元加速度ノルム"
                            }
                        ]
    },
    {
        "id":  "thm_1451",
        "number":  1451,
        "ref_nums":  [
                         1451
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Robertson–Schrödinger commutator uncertainty relation",
        "title_ja":  "ロバートソン＝シュレーディンガーの交換子不確定性関係",
        "formula":  "\\sigma_A^2\\sigma_B^2 \\ge \\frac{1}{4}|\\langle[A,B]\\rangle|^2 + \\frac{1}{4}\\left|\\left\\langle\\frac{\\{A,B\\}}{2}\\right\\rangle - \\langle A\\rangle\\langle B\\rangle\\right|^2",
        "aha":  "Applying the Cauchy–Schwarz inequality to shifted self-adjoint operators (A − ⟨A⟩I)ψ and (B − ⟨B⟩I)ψ on a common domain in Hilbert space yields σ_A² σ_B² ≥ |⟨{Ã, B̃}⟩/2|² + |⟨[A, B]⟩/(2i)|², showing that Heisenberg\u0027s position-momentum relation is a special case of a general inner-product lower bound for any pair of noncommuting quantum observables.",
        "aha_ja":  "ヒルベルト空間上の2つの自己随伴作用素 A, B に対し平均値を引いた作用素の組へコーシー＝シュワルツ不等式を適用することで、測定分散の積の下界 σ_A² σ_B² ≥ |⟨{Ã, B̃}⟩/2|² + |⟨[A, B]⟩/(2i)|² が得られ、位置と運動量に限らず一般の非可換物理量対に不確定性関係が成り立つことを示す。",
        "connections":  [
                            {
                                "concept_id":  "fn_spectral_ops",
                                "role":  "Pair of quantum self-adjoint observables A, B",
                                "role_ja":  "物理量を表す2つの自己随伴作用素"
                            },
                            {
                                "concept_id":  "fn_hilbert",
                                "role":  "Cauchy–Schwarz inequality in quantum Hilbert space",
                                "role_ja":  "ヒルベルト空間の内積幾何（シュワルツ不等式）"
                            },
                            {
                                "concept_id":  "fn_operators",
                                "role":  "Commutator [A,B] \u0026 anticommutator {A,B} decomposition",
                                "role_ja":  "線形作用素の交換子・反交換子分解"
                            },
                            {
                                "concept_id":  "chn_variance",
                                "role":  "Product of quantum measurement variances σ_A² σ_B²",
                                "role_ja":  "量子測定確率分布における分散の積"
                            }
                        ]
    },
    {
        "id":  "thm_1452",
        "number":  1452,
        "ref_nums":  [
                         1452
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Stone–von Neumann canonical commutation uniqueness theorem",
        "title_ja":  "ストーン＝フォン・ノイマンの正準交換関係一意性定理",
        "formula":  "U(a)V(b) = e^{-iab/\\hbar}V(b)U(a) \\implies (\\mathcal{H}, U, V) \\cong \\bigoplus L^2(\\mathbb{R}^n)",
        "aha":  "Exponentiating the canonical commutation relations [Q_j, P_k] = iℏ δ_{jk} I into bounded unitary Weyl translation and modulation groups U(a), V(b) on ℝⁿ, Stone and von Neumann proved that for any finite number of degrees of freedom n \u003c ∞, every strongly continuous irreducible unitary Weyl representation is unitarily equivalent to the Schrödinger representation on L²(ℝⁿ), establishing the mathematical equivalence of matrix and wave mechanics (while its breakdown for n = ∞ allows inequivalent phases in quantum field theory).",
        "aha_ja":  "正準交換関係を有界ユニタリ作用素群のワイル関係式として定式化すると、有限自由度 n \u003c ∞ における強連続な既約ユニタリ表現はすべて L²(ℝⁿ) 上のシュレーディンガー表現とユニタリ同値となる。これによりハイゼンベルクの行列力学とシュレーディンガーの波動力学の数学的同値性が確立される。",
        "connections":  [
                            {
                                "concept_id":  "fn_unitary_op",
                                "role":  "Exponentiated Weyl unitary operators U(a), V(b)",
                                "role_ja":  "ワイル型正準交換関係を満たすユニタリ作用素群"
                            },
                            {
                                "concept_id":  "fn_hilbert",
                                "role":  "Unitary equivalence of quantum state spaces",
                                "role_ja":  "ヒルベルト空間上の表現のユニタリ同値性"
                            },
                            {
                                "concept_id":  "str_rep_theory",
                                "role":  "Unique irreducible representation of Heisenberg group",
                                "role_ja":  "ハイゼンベルク群の既約表現の一意性"
                            },
                            {
                                "concept_id":  "fn_lp_spaces",
                                "role":  "Canonical Schrödinger realization on L²(ℝ^n)",
                                "role_ja":  "二乗可積分空間 L²(ℝ^n) 上の標準実現"
                            }
                        ]
    },
    {
        "id":  "thm_1453",
        "number":  1453,
        "ref_nums":  [
                         1453
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Ehrenfest\u0027s quantum expectation dynamics theorem",
        "title_ja":  "エーレンフェストの量子期待値運動定理",
        "formula":  "\\frac{d}{dt}\\langle Q\\rangle = \\frac{\\langle P\\rangle}{m},\\qquad \\frac{d}{dt}\\langle P\\rangle = -\\bigl\\langle\\nabla V(Q)\\bigr\\rangle",
        "aha":  "For a quantum state evolving under H = P²/(2m) + V(Q), Heisenberg commutator differentiation yields d⟨Q⟩/dt = ⟨P⟩/m and d⟨P⟩/dt = −⟨∇V(Q)⟩: expectation values satisfy Newton\u0027s equations with the average force −⟨∇V(Q)⟩ in place of the force at the average position −∇V(⟨Q⟩), coinciding exactly with classical trajectories whenever V is at most quadratic or while wavepackets remain spatially localized.",
        "aha_ja":  "シュレーディンガー方程式に従う状態の位置・運動量期待値はハイゼンベルク交換子関係から d⟨Q⟩/dt = ⟨P⟩/m および d⟨P⟩/dt = −⟨∇V(Q)⟩ を満たす。右辺は平均位置での力 −∇V(⟨Q⟩) ではなく力の期待値であるため、ポテンシャルが2次以下の場合や波束が局在している時間領域において古典運動方程式と一致する。",
        "connections":  [
                            {
                                "concept_id":  "fn_spectral_ops",
                                "role":  "Position, momentum \u0026 Hamiltonian self-adjoint operators",
                                "role_ja":  "位置・運動量・ハミルトニアンの自己随伴作用素"
                            },
                            {
                                "concept_id":  "fn_operators",
                                "role":  "Heisenberg commutator time-derivative (i/ℏ)[H, A]",
                                "role_ja":  "交換子 [H, A] による時間発展公式"
                            },
                            {
                                "concept_id":  "chg_hamiltonian",
                                "role":  "Classical Hamiltonian correspondence limit",
                                "role_ja":  "古典ハミルトン運動方程式との対応原理"
                            },
                            {
                                "concept_id":  "chn_rand_vars",
                                "role":  "Quantum expectation value trajectory ⟨A⟩_t",
                                "role_ja":  "波動関数確率分布における期待値の時間発展"
                            }
                        ]
    },
    {
        "id":  "thm_1454",
        "number":  1454,
        "ref_nums":  [
                         1454
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Wigner–Bargmann quantum ray-symmetry \u0026 projective lifting theorem",
        "title_ja":  "ウィグナー＝バーグマンの量子対称性表現・射影持ち上げ定理",
        "formula":  "|\\langle T\\psi, T\\phi\\rangle| = |\\langle\\psi,\\phi\\rangle| \\implies T \\text{ unitary/antiunitary};\\quad H^2(\\mathfrak{g},\\mathbb{R})\\implies \\text{central extension lift}",
        "aha":  "Any bijection on projective Hilbert ray space ℙ(H) preserving quantum transition probabilities |⟨ψ, φ⟩|² lifts to an operator on H that is either linear unitary or conjugate-linear antiunitary (Wigner\u0027s theorem); for a continuous symmetry Lie group G, lifting projective representations to genuine unitary representations is governed by the second Lie-algebra cohomology H²(g, ℝ) and topological universal covers (Bargmann\u0027s theorem), accounting for half-integer spin double covers SU(2) → SO(3) and the Galilean mass central extension.",
        "aha_ja":  "射影ヒルベルト空間 ℙ(ℋ) 上で遷移確率 |⟨ψ, φ⟩|² を保つ全単射は ℋ 上のユニタリ作用素または反ユニタリ作用素へと持ち上げられ（ウィグナーの定理）、連続対称性リー群 G の射影ユニタリ表現の真の表現への持ち上げ障害は普遍被覆と2次リー代数コホモロジー H²(𝔤, ℝ) で分類される（バーグマンの定理）。スピン二重被覆 SU(2) → SO(3) や非相対論的ガリレイ群の質量中心拡大の根拠を与える。",
        "connections":  [
                            {
                                "concept_id":  "fn_unitary_op",
                                "role":  "Unitary \u0026 antiunitary realizations on Hilbert space",
                                "role_ja":  "ヒルベルト空間上のユニタリ・反ユニタリ作用素"
                            },
                            {
                                "concept_id":  "spc_projective",
                                "role":  "Transition-probability isometry on projective ray space",
                                "role_ja":  "射影空間 P(H)（量子状態線）上の遷移確率保存"
                            },
                            {
                                "concept_id":  "str_group_extensions",
                                "role":  "Bargmann central \u0026 double-cover group extensions",
                                "role_ja":  "射影表現を持ち上げる中心拡大・群の拡大"
                            },
                            {
                                "concept_id":  "str_lie",
                                "role":  "Continuous Lie symmetry groups in quantum physics",
                                "role_ja":  "時空・内部対称性を担うリー群の表現"
                            }
                        ]
    },
    {
        "id":  "thm_1455",
        "number":  1455,
        "ref_nums":  [
                         1455
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Gleason\u0027s quantum probability frame measure theorem",
        "title_ja":  "グリーソンの量子確率測度定理",
        "formula":  "\\dim\\mathcal{H}\\ge 3,\\; \\mu\\!\\left(\\bigoplus_k P_k\\right) = \\sum_k \\mu(P_k) \\implies \\exists!\\,\\rho\\ge 0,\\,\\mathrm{Tr}\\,\\rho=1:\\; \\mu(P)=\\mathrm{Tr}(\\rho P)",
        "aha":  "On any separable real or complex Hilbert space H of dimension at least 3, every [0, 1]-valued measure μ on the lattice of closed subspaces (orthogonal projections) that assigns 1 to H and is countably additive across mutually orthogonal projections is uniquely represented by a positive trace-class density operator ρ with Tr(ρ) = 1 via μ(P) = Tr(ρP), deriving Born\u0027s probability rule from noncontextual subspace additivity.",
        "aha_ja":  "次元 3 以上の可分ヒルベルト空間 ℋ の直交射影束上で定義された非負関数 μ が、全空間で値 1 をとり互いに直交する射影列に対して可算加法的であるならば、トレース 1 の非負トレースクラス作用素（密度作用素）ρ が一意に存在して μ(P) = Tr(ρP) と表され、非文脈的加法性からボルンの確率規則が導かれる。",
        "connections":  [
                            {
                                "concept_id":  "fn_hilbert_proj",
                                "role":  "Countably additive frame function on orthogonal projections",
                                "role_ja":  "直交射影束上の非負フレーム確率関数"
                            },
                            {
                                "concept_id":  "fn_hilbert",
                                "role":  "Interlocking orthonormal triads in dim H ≥ 3",
                                "role_ja":  "3次元以上のヒルベルト空間の連続的基底交差"
                            },
                            {
                                "concept_id":  "chn_kolmogorov",
                                "role":  "Generalizes Kolmogorov probability to subspace lattices",
                                "role_ja":  "コルモゴロフ確率公理の非可換射影束への拡張"
                            },
                            {
                                "concept_id":  "fn_von_neumann_alg",
                                "role":  "Normal trace-class state ρ on B(H) / von Neumann algebras",
                                "role_ja":  "フォン・ノイマン環上の密度作用素状態 Tr(ρP)"
                            }
                        ]
    },
    {
        "id":  "thm_1456",
        "number":  1456,
        "ref_nums":  [
                         1456
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Kochen–Specker quantum contextuality theorem",
        "title_ja":  "コッヘン＝シュペッカーの非文脈依存性不可能性定理",
        "formula":  "\\dim\\mathcal{H}\\ge 3 \\implies \\nexists\\, v:\\mathcal{P}_1(\\mathcal{H})\\to\\{0,1\\} \\;\\text{ with }\\; \\sum_{i=1}^d v(|e_i\\rangle\\langle e_i|) = 1",
        "aha":  "In any Hilbert space of dimension d ≥ 3, there exists a finite set of rank-1 orthogonal projections admitting no {0, 1}-valued truth assignment that assigns value 1 to exactly one projection in every complete orthogonal triad/basis; consequently, quantum observables cannot possess pre-existing definite values independent of the commuting measurement context.",
        "aha_ja":  "次元 3 以上のヒルベルト空間では、有限個の1次元直交射影の集合であって「その中の任意の正規直交基底に属する射影のうちちょうど1つに値 1、残りに 0 を割り当てる」ような {0, 1} 値関数が存在しないものが構成でき、測定文脈（同時測定する可換物理量の組）に依存しない事前確定値をすべての物理量に割り当てる非文脈的隠れた変数理論は成立しない。",
        "connections":  [
                            {
                                "concept_id":  "fn_hilbert_proj",
                                "role":  "Rank-1 quantum projection lattice in dim H ≥ 3",
                                "role_ja":  "3次元以上の1階直交射影の非分配束"
                            },
                            {
                                "concept_id":  "logic_boolean_algebra",
                                "role":  "No global Boolean valuation across commuting subalgebras",
                                "role_ja":  "局所ブール部分代数群の大域的真理値割当の非存在"
                            },
                            {
                                "concept_id":  "cmp_proper_coloring",
                                "role":  "Finite orthogonality-graph {0,1}-coloring obstruction",
                                "role_ja":  "有限直交グラフの {0,1} 彩色不可能性"
                            },
                            {
                                "concept_id":  "fn_hilbert",
                                "role":  "Spin-1 state space geometry in ℂ³",
                                "role_ja":  "複素3次元ヒルベルト空間の幾何構造"
                            }
                        ]
    },
    {
        "id":  "thm_1457",
        "number":  1457,
        "ref_nums":  [
                         1457
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  true,
        "title":  "Bell–CHSH local-realism inequality \u0026 Tsirelson\u0027s quantum bound",
        "title_ja":  "ベル＝CHSHの局所実在不等式とチレルソンの量子限界定理",
        "formula":  "|S_{\\mathrm{CHSH}}|_{\\mathrm{local}} \\le 2 \u003c |S_{\\mathrm{CHSH}}|_{\\mathrm{quantum}} \\le 2\\sqrt{2}",
        "aha":  "Any correlation model explainable by shared classical probability variables with local measurement responses satisfies the Bell–CHSH bound |E(a, b) + E(a, b\u0027) + E(a\u0027, b) − E(a\u0027, b\u0027)| ≤ 2, whereas entangled two-qubit singlet states attain 2√2 (ruling out local hidden-variable models); conversely, Tsirelson\u0027s C*-algebraic identity B² = 4I − [A₀, A₁][B₀, B₁] proves that no quantum state and observables in commuting tensor-product or C* algebras can exceed 2√2.",
        "aha_ja":  "局所的な古典確率変数モデル（局所隠れた変数理論）から得られる2地点間の測定相関はベル＝CHSH 不等式 |S| ≤ 2 を満たすが、2量子ビットの最大エンタングル状態では |S| = 2√2 に達するため局所実在論は棄却される。一方、C* 環上の交換子恒等式 B² = 4I − [A₀, A₁][B₀, B₁] により、量子力学が許容する相関の上限も 2√2（チレルソン限界）で抑えられる。",
        "connections":  [
                            {
                                "concept_id":  "cmp_qubit",
                                "role":  "Maximally entangled Bell pair of two qubits",
                                "role_ja":  "2量子ビットの最大エンタングル（ベル）状態"
                            },
                            {
                                "concept_id":  "str_tensors",
                                "role":  "Non-factorizable tensor-product quantum correlations",
                                "role_ja":  "テンソル積空間に特有の非分離量子相関"
                            },
                            {
                                "concept_id":  "chn_kolmogorov",
                                "role":  "Classical joint hidden-variable probability bound ≤ 2",
                                "role_ja":  "古典同時確率空間が課す局所実在限界 2"
                            },
                            {
                                "concept_id":  "fn_cstar",
                                "role":  "Tsirelson\u0027s C*-algebraic norm bound ‖B_CHSH‖ ≤ 2√2",
                                "role_ja":  "C*環上の作用素ノルム評価による 2√2 上界"
                            }
                        ]
    },
    {
        "id":  "thm_1458",
        "number":  1458,
        "ref_nums":  [
                         1458
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Kato–Rellich atomic Coulomb self-adjointness theorem",
        "title_ja":  "加藤＝レリッヒの原子クーロン・ハミルトニアン自己随伴性定理",
        "formula":  "\\|V\\psi\\| \\le a\\|H_0\\psi\\| + b\\|\\psi\\| \\;(a \u003c 1) \\implies H = -\\Delta + V_{\\mathrm{Coulomb}} \\text{ is self-adjoint on } H^2(\\mathbb{R}^{3N})",
        "aha":  "Using three-dimensional Sobolev inequalities to show that singular 1/|x_i − x_j| Coulomb potentials are infinitesimally operator-bounded with respect to the kinetic Laplacian −Δ on H²(ℝ^{3N}), Kato proved via the Kato–Rellich perturbation criterion that nonrelativistic N-electron atomic and molecular Hamiltonians are strictly self-adjoint on H²(ℝ^{3N}) and therefore generate global unitary time evolution e^{−itH/ℏ} by Stone\u0027s theorem.",
        "aha_ja":  "3次元ソボレフ評価によりクーロン特異ポテンシャル 1/|x| が運動エネルギー作用素 −Δ に対して相対有界（相対界 0）となることを用いると、加藤＝レリッヒの摂動定理から任意の多電子原子・分子の非相対論的シュレーディンガー作用素はソボレフ空間 H²(ℝ^{3N}) を定義域として厳密に自己随伴となり、ストーンの定理により全時間のユニタリ時間発展を生成する。",
        "connections":  [
                            {
                                "concept_id":  "fn_closed_operator",
                                "role":  "Relatively bounded perturbation on closed domain D(H₀)",
                                "role_ja":  "閉線形作用素定義域上の相対有界摂動"
                            },
                            {
                                "concept_id":  "fn_spectral_ops",
                                "role":  "Strict self-adjointness of atomic Hamiltonians",
                                "role_ja":  "多電子原子ハミルトニアンの厳密な自己随伴性"
                            },
                            {
                                "concept_id":  "chg_sobolev",
                                "role":  "Sobolev H²(ℝ^{3N}) control of Coulomb 1/|x| singularities",
                                "role_ja":  "ソボレフ空間 H² 埋め込みによるクーロン特異点評価"
                            },
                            {
                                "concept_id":  "fn_adjoint_op",
                                "role":  "Equality H = H* ensuring Stone unitary dynamics",
                                "role_ja":  "随伴作用素との一致 H = H* の保証"
                            }
                        ]
    },
    {
        "id":  "thm_1459",
        "number":  1459,
        "ref_nums":  [
                         1459
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "HVZ (Hunziker–van Winter–Zhislin) multiparticle essential spectrum theorem",
        "title_ja":  "HVZ（フンツィカー＝ファン・ヴィンター＝ジスリン）多体系本質的スペクトル定理",
        "formula":  "\\sigma_{\\mathrm{ess}}(H_N) = [\\Sigma, \\infty),\\qquad \\Sigma = \\min_{\\mathcal{C},\\,|\\mathcal{C}|\\ge 2} E_0(\\mathcal{C})",
        "aha":  "For an N-body Schrödinger operator with center-of-mass motion removed and pair potentials decaying at infinity, the HVZ theorem locates the essential (continuous ionization) spectrum as the half-line [Σ, ∞), where the threshold Σ is the lowest ground-state energy among all decompositions of the N particles into two or more non-interacting separated clusters; all spectrum below Σ consists of isolated discrete eigenvalues of finite multiplicity.",
        "aha_ja":  "重心運動を分離し無限遠で減衰する2体ポテンシャルをもつ N 体シュレーディンガー作用素において、本質的スペクトル（連続電離スペクトル）は半直線 [Σ, ∞) に一致する。ここで閾値 Σ は N 粒子を2つ以上の独立なクラスターへ分割したときの基底エネルギー下限（最低イオン化エネルギー）であり、Σ 未満のスペクトルは有限多重度の孤立固有値のみからなる。",
        "connections":  [
                            {
                                "concept_id":  "fn_spectrum",
                                "role":  "Exact ionization threshold of essential spectrum [Σ, ∞)",
                                "role_ja":  "作用素の本質的スペクトル下端（電離閾値）の決定"
                            },
                            {
                                "concept_id":  "fn_closed_operator",
                                "role":  "Center-of-mass reduced N-body Schrödinger operator",
                                "role_ja":  "重心分離されたN体閉シュレーディンガー作用素"
                            },
                            {
                                "concept_id":  "fn_compact_fredholm",
                                "role":  "Geometric partition of unity \u0026 compact resolvent differences",
                                "role_ja":  "幾何学的1の分割とコンパクト作用素摂動"
                            },
                            {
                                "concept_id":  "fn_spectral_ops",
                                "role":  "Discrete isolated eigenvalues below threshold Σ",
                                "role_ja":  "閾値Σ未満における離散固有値の有限多重度"
                            }
                        ]
    },
    {
        "id":  "thm_1460",
        "number":  1460,
        "ref_nums":  [
                         1460
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Hellmann–Feynman eigenvalue derivative theorem",
        "title_ja":  "ヘルマン＝ファインマンの固有値パラメータ微分定理",
        "formula":  "H(\\lambda)|\\psi_n(\\lambda)\\rangle = E_n(\\lambda)|\\psi_n(\\lambda)\\rangle \\implies \\frac{dE_n}{d\\lambda} = \\left\\langle\\psi_n(\\lambda)\\middle|\\frac{\\partial H}{\\partial\\lambda}\\middle|\\psi_n(\\lambda)\\right\\rangle",
        "aha":  "For a smooth family of self-adjoint Hamiltonians H(λ) with a normalized isolated eigenstate ψ_n(λ) (⟨ψ_n, ψ_n⟩ = 1), orthogonality ⟨∂_λ ψ_n, (H − E_n)ψ_n⟩ = 0 eliminates wavefunction derivatives from first-order differentiation, giving dE_n/dλ = ⟨ψ_n(λ), (∂_λ H) ψ_n(λ)⟩—so adiabatic forces on nuclei in molecules reduce to the classical electrostatic force exerted by the ground-state electron charge density.",
        "aha_ja":  "パラメータ λ に滑らかに依存する自己随伴作用素族 H(λ) の規格化された孤立固有状態 ψ_n(λ) については、規格化条件から波動関数の微分項が消去され、固有値の導関数は dE_n/dλ = ⟨ψ_n(λ), (∂_λ H) ψ_n(λ)⟩ として作用素の微分の期待値のみで与えられる。特に分子内の原子核に働く断熱力は電子密度分布が及ぼす静電力に一致する。",
        "connections":  [
                            {
                                "concept_id":  "fn_spectral_ops",
                                "role":  "Parameter-dependent family of self-adjoint Hamiltonians",
                                "role_ja":  "パラメータλに依存する自己随伴ハミルトニアン族"
                            },
                            {
                                "concept_id":  "str_eigenvector",
                                "role":  "Normalized eigenvector cancellation ⟨∂ψ|H - E|ψ⟩ = 0",
                                "role_ja":  "規格化固有ベクトルによる波動関数微分項の消去"
                            },
                            {
                                "concept_id":  "chg_derivative",
                                "role":  "First derivative of energy curve E_n(λ)",
                                "role_ja":  "断熱ポテンシャルエネルギー曲線の導関数"
                            },
                            {
                                "concept_id":  "fn_inner_product_space",
                                "role":  "Hermitian inner-product symmetry",
                                "role_ja":  "内積空間のエルミート対称性"
                            }
                        ]
    },
    {
        "id":  "thm_1461",
        "number":  1461,
        "ref_nums":  [
                         1461
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Born–Fock–Kato quantum adiabatic theorem",
        "title_ja":  "ボルン＝フォック＝加藤の量子断熱定理",
        "formula":  "\\inf_{s\\in[0,1]}\\mathrm{dist}\\bigl(\\sigma_n(s),\\,\\sigma(H(s))\\setminus\\sigma_n(s)\\bigr) \\ge g \u003e 0 \\implies \\|U_T(s)P_n(0) - P_n(s)U_T(s)\\| = O(T^{-1})",
        "aha":  "When a time-dependent self-adjoint Hamiltonian H(s) (s = t/T ∈ [0, 1]) is varied over a long duration T → ∞ while an isolated spectral band projection P_n(s) remains separated from the rest of the spectrum by a uniform spectral gap g \u003e 0, unitary evolution U_T(s) transports states prepared in P_n(0) into the instantaneous spectral subspace P_n(s) up to O(1/T) transition error—underpinning the Born–Oppenheimer approximation and adiabatic quantum algorithms.",
        "aha_ja":  "無次元時刻 s = t/T ∈ [0, 1] に依存する自己随伴ハミルトニアン H(s) を時間スケール T → ∞ で緩やかに変化させるとき、スペクトル射影 P_n(s) が残りのスペクトルから一様な正のギャップ g \u003e 0 で分離されていれば、P_n(0) から出発した時間発展状態は誤差 O(1/T) で瞬間の固有部分空間 P_n(s) 内に留まり続ける。",
        "connections":  [
                            {
                                "concept_id":  "fn_hilbert_proj",
                                "role":  "Kato\u0027s adiabatic transport of spectral projections P_n(s)",
                                "role_ja":  "スペクトル直交射影 P_n(s) の加藤断熱平行移動"
                            },
                            {
                                "concept_id":  "fn_unitary_op",
                                "role":  "Slowly driven time-evolution unitary U_T(s)",
                                "role_ja":  "時間発展ユニタリ作用素 U_T(s)"
                            },
                            {
                                "concept_id":  "fn_spectrum",
                                "role":  "Non-vanishing spectral gap g \u003e 0 preventing transitions",
                                "role_ja":  "準位交差を防ぐ非ゼロのスペクトルギャップ"
                            },
                            {
                                "concept_id":  "chg_asymptotics",
                                "role":  "O(1/T) asymptotic fidelity in the slow-driving limit",
                                "role_ja":  "断熱極限 T→∞ における O(1/T) 漸近収束"
                            }
                        ]
    },
    {
        "id":  "thm_1462",
        "number":  1462,
        "ref_nums":  [
                         1462
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Berry\u0027s geometric phase holonomy theorem",
        "title_ja":  "ベリーの幾何学的位相（ホロノミー曲率）定理",
        "formula":  "\\gamma_n(\\mathcal{C}) = i\\oint_{\\mathcal{C}}\\langle n(\\mathbf{R})|\\nabla_{\\mathbf{R}}n(\\mathbf{R})\\rangle\\cdot d\\mathbf{R} = -\\iint_S \\Omega_n",
        "aha":  "Under cyclic adiabatic evolution around a closed loop C in Hamiltonian parameter space M over which a nondegenerate eigenvalue E_n(R) remains gapped, the returning eigenstate acquires—in addition to the dynamical phase exp(−(i/ℏ) ∫ E_n dt)—a gauge-invariant geometric phase exp(iγ_n) equal to the U(1) holonomy of the Berry connection A_n = i⟨ψ_n | d_R ψ_n⟩, equivalently the surface integral of the Berry curvature 2-form dA_n.",
        "aha_ja":  "縮退のない孤立固有値 E_n(R) がギャップを保つパラメータ空間内の閉曲線 C に沿ってハミルトニアンを断熱的に一周させると、状態ベクトルには時間積分で決まる力学的位相に加えて、固有直線束上の U(1) 主接続（ベリー接続 A_n = i⟨ψ_n | dψ_n⟩）のホロノミー（ベリー曲率 2 形式の面積分）として定まるゲージ不変な幾何学的位相因子が生じる。",
        "connections":  [
                            {
                                "concept_id":  "spc_bundle_connection",
                                "role":  "Berry–Simon U(1) connection \u0026 holonomy on eigenbundle",
                                "role_ja":  "固有状態束上のU(1)主接続（ベリー接続）のホロノミー"
                            },
                            {
                                "concept_id":  "spc_chern_class",
                                "role":  "Berry curvature 2-form integrates to first Chern number",
                                "role_ja":  "閉曲面上のベリー曲率積分としての第1チャーン類"
                            },
                            {
                                "concept_id":  "spc_differential_form",
                                "role":  "Stokes\u0027 theorem on Berry connection 1-form \u0026 curvature",
                                "role_ja":  "接続1形式と曲率2形式のストークス積分"
                            },
                            {
                                "concept_id":  "fn_hilbert",
                                "role":  "Adiabatic parallel transport in Hilbert line bundle",
                                "role_ja":  "ヒルベルト空間内の固有直線束の平行移動"
                            }
                        ]
    },
    {
        "id":  "thm_1463",
        "number":  1463,
        "ref_nums":  [
                         1463
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Wigner–Eckart spherical tensor factorization theorem",
        "title_ja":  "ウィグナー＝エッカルトの球面テンソル行列要素定理",
        "formula":  "\\langle\\alpha\u0027,j\u0027,m\u0027|T_q^{(k)}|\\alpha,j,m\\rangle = \\langle j,m;k,q\\mid j\u0027,m\u0027\\rangle\\,\\frac{\\langle\\alpha\u0027,j\u0027\\|T^{(k)}\\|\\alpha,j\\rangle}{\\sqrt{2j\u0027+1}}",
        "aha":  "By Schur\u0027s lemma applied to irreducible representations of SU(2), every matrix element ⟨α\u0027, j\u0027, m\u0027 | T_q^{(k)} | α, j, m⟩ of a rank-k spherical tensor operator factors into a universal SU(2) Clebsch–Gordan coefficient—which enforces angular-momentum selection rules m\u0027 = m + q and |j − k| ≤ j\u0027 ≤ j + k purely from rotational symmetry—multiplied by a reduced matrix element independent of the magnetic quantum numbers m, m\u0027, q.",
        "aha_ja":  "回転被覆群 SU(2) の既約表現に対するシューアの補題により、階数 k の球面テンソル演算子 T_q^{(k)} の角運動量固有状態間の行列要素は、磁気量子数への依存性と光学遷移の選択則（m\u0027 = m + q, |j − k| ≤ j\u0027 ≤ j + k）をすべて担う普遍的なクレブシュ＝ゴルダン係数と、向きによらない換算行列要素の積へと分解される。",
        "connections":  [
                            {
                                "concept_id":  "str_rep_theory",
                                "role":  "Schur\u0027s lemma decomposition of SU(2) representations",
                                "role_ja":  "表現論のシューアの補題による行列要素分解"
                            },
                            {
                                "concept_id":  "str_compact_lie",
                                "role":  "Irreducible representations of compact Lie group SU(2)",
                                "role_ja":  "コンパクト・リー群 SU(2) の既約スピン表現"
                            },
                            {
                                "concept_id":  "str_tensors",
                                "role":  "Clebsch–Gordan coupling of tensor-product spaces",
                                "role_ja":  "角運動量テンソル積表現の既約分解"
                            },
                            {
                                "concept_id":  "fn_operators",
                                "role":  "Spherical tensor operator family T_q^{(k)}",
                                "role_ja":  "回転共変な球面テンソル線形作用素族"
                            }
                        ]
    },
    {
        "id":  "thm_1464",
        "number":  1464,
        "ref_nums":  [
                         1464
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Hohenberg–Kohn density functional ground-state theorem",
        "title_ja":  "ホーエンベルグ＝コーンの密度汎関数理論（DFT）基底状態一意対応定理",
        "formula":  "n_0(\\mathbf{r}) \\longleftrightarrow V_{\\mathrm{ext}}(\\mathbf{r}) + \\mathrm{const},\\qquad E_0 = \\min_n\\!\\left(F_{\\mathrm{HK}}[n] + \\int_{\\mathbb{R}^3} V_{\\mathrm{ext}}(\\mathbf{r})n(\\mathbf{r})\\,d^3r\\right)",
        "aha":  "For an interacting N-electron system with fixed Coulomb repulsion, the three-dimensional ground-state particle density n₀(r) ∈ ℝ³ → ℝ₊ of a nondegenerate ground state uniquely determines the external potential V_ext(r) up to an additive constant (and hence the full 3N-dimensional Hamiltonian and all excited properties), reducing the ground-state problem to minimizing a universal convex-conjugate energy functional F[n] + ∫ V_ext n d³r over 3D densities.",
        "aha_ja":  "クーロン相互作用する N 電子系において、3次元空間上の非縮退基底状態電子密度 n₀(r) は外部ポテンシャル V_ext(r) を定数差を除いて一意に決定し（したがって 3N 次元ハミルトニアン全体を定める）、基底エネルギー計算を3次元密度関数上の普遍エネルギー汎関数 F[n] + ∫ V_ext(r) n(r) d³r の変分最小化問題へ帰着させる。",
        "connections":  [
                            {
                                "concept_id":  "chg_variations",
                                "role":  "Rayleigh–Ritz variational functional over 3D densities",
                                "role_ja":  "3次元電子密度上の変分最小化原理"
                            },
                            {
                                "concept_id":  "fn_bijection",
                                "role":  "Injective map from ground-state density n₀ to V_ext",
                                "role_ja":  "基底電子密度と外部ポテンシャルの一対一対応"
                            },
                            {
                                "concept_id":  "cmp_convex_fn",
                                "role":  "Lieb Legendre–Fenchel convex-conjugate universal functional",
                                "role_ja":  "リープによる凸共役（ルジャンドル変換）普遍汎関数"
                            },
                            {
                                "concept_id":  "fn_spectral_ops",
                                "role":  "Ground-state infimum of N-electron Hamiltonian",
                                "role_ja":  "多電子自己随伴ハミルトニアンの基底スペクトル"
                            }
                        ]
    },
    {
        "id":  "thm_1465",
        "number":  1465,
        "ref_nums":  [
                         1465
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Lieb–Thirring fermionic kinetic-energy \u0026 stability-of-matter theorem",
        "title_ja":  "リープ＝サーリングのフェルミオン運動エネルギー不等式と物質の安定性定理",
        "formula":  "\\langle\\Psi,\\,\\sum_{i=1}^N(-\\Delta_i)\\Psi\\rangle \\ge K_{\\mathrm{LT}}\\int_{\\mathbb{R}^3}\\rho_\\Psi(\\mathbf{x})^{5/3}\\,d^3x \\implies E_0(N,M) \\ge -C(N+M)",
        "aha":  "Whereas N charged nonrelativistic bosons interacting with static or dynamic nuclei have ground-state energy diverging super-linearly as −C N^{7/5}, Pauli antisymmetry on ∧^N L²(ℝ³; ℂ^q) enforces the Lieb–Thirring kinetic-energy lower bound ⟨Ψ, (−Δ_N)Ψ⟩ ≥ K_LT ∫ ρ_Ψ(x)^{5/3} d³x, proving that the ground-state energy of N electrons and M arbitrary nuclei is bounded below linearly by −C(N + M) and ensuring thermodynamic extensivity of bulk matter.",
        "aha_ja":  "クーロン相互作用するボース粒子系の基底エネルギーが粒子数に対して超線形（−C N^{7/5}）に発散するのに対し、反対称波動関数（パウリ排他律）に従う N 個のフェルミオンではリープ＝サーリング不等式により運動エネルギーが 1 粒子密度の ∫ ρ(x)^{5/3} d³x で下から評価され、N 個の電子と M 個の原子核からなる物質の全基底エネルギーが粒子数に関して線形な下界 −C(N + M) をもつ（熱力学的安定性が成り立つ）ことが証明される。",
        "connections":  [
                            {
                                "concept_id":  "fn_lp_spaces",
                                "role":  "Thomas–Fermi L^{5/3}(ℝ³) density lower bound",
                                "role_ja":  "L^{5/3}(ℝ³) ノルムによる運動エネルギー下界"
                            },
                            {
                                "concept_id":  "chg_sobolev",
                                "role":  "Many-fermion Sobolev kinetic inequality",
                                "role_ja":  "多粒子ソボレフ空間におけるフェルミオン不等式"
                            },
                            {
                                "concept_id":  "str_exterior_alg",
                                "role":  "Pauli antisymmetric exterior-power state space ∧^N H",
                                "role_ja":  "パウリ排他律を表す外積空間（反対称テンソル）"
                            },
                            {
                                "concept_id":  "fn_spectral_ops",
                                "role":  "Spectral moment sum of Schrödinger negative eigenvalues",
                                "role_ja":  "1粒子シュレーディンガー作用素の負固有値モーメント和"
                            }
                        ]
    },
    {
        "id":  "thm_1466",
        "number":  1466,
        "ref_nums":  [
                         1466
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Kramers\u0027 time-reversal half-integer spin degeneracy theorem",
        "title_ja":  "クラマースの時間反転半整数スピン縮退定理",
        "formula":  "\\Theta^2 = (-1)^{2S}I = -I,\\; [H,\\Theta]=0 \\implies \\langle\\psi|\\Theta\\psi\\rangle = -\\langle\\psi|\\Theta\\psi\\rangle = 0",
        "aha":  "In any quantum system with half-integer total spin (an odd number of fermions), the antiunitary time-reversal operator Θ satisfies Θ² = −I; consequently, whenever the Hamiltonian commutes with Θ (in the absence of magnetic fields, even under arbitrary inhomogeneous electric or spin-orbit potentials), ⟨ψ, Θψ⟩ = −⟨ψ, Θψ⟩ = 0 forces every energy eigenstate ψ and its time-reversed partner Θψ to be orthogonal with equal energy, guaranteeing at least twofold degeneracy.",
        "aha_ja":  "奇数個のフェルミオンからなる半整数全スピン系では反ユニタリ時間反転作用素 Θ が Θ² = −I を満たすため、任意の状態 ψ と Θψ は常に直交する。したがって外部磁場がなくハミルトニアンが時間反転不変（[H, Θ] = 0）である限り、いかなる不均一電場やスピン軌道相互作用のもとでもすべてのエネルギー固有値は少なくとも偶数重に縮退する。",
        "connections":  [
                            {
                                "concept_id":  "str_spinor",
                                "role":  "2π spinor sign flip giving Θ² = -I for half-integer spin",
                                "role_ja":  "半整数スピノルの2π回転符号反転による Θ² = −I"
                            },
                            {
                                "concept_id":  "num_quaternions",
                                "role":  "Quaternionic structure on Kramers-doublet eigenspaces",
                                "role_ja":  "固有空間に入る四元数構造（偶数複素次元性）"
                            },
                            {
                                "concept_id":  "str_symmetry",
                                "role":  "Time-reversal invariance [H, Θ] = 0 without B-fields",
                                "role_ja":  "磁場不在下での時間反転対称性 [H, Θ] = 0"
                            },
                            {
                                "concept_id":  "str_eigenvector",
                                "role":  "Orthogonal Kramers pair (|ψ⟩, Θ|ψ⟩) of eigenvectors",
                                "role_ja":  "同一固有値に属する直交クラマース固有ベクトル対"
                            }
                        ]
    },
    {
        "id":  "thm_1467",
        "number":  1467,
        "ref_nums":  [
                         1467
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Wightman–Pauli–Lüders spin-statistics theorem",
        "title_ja":  "スピンと統計の定理（ワイトマン＝パウリ＝リューダースの定理）",
        "formula":  "[\\phi(x),\\phi^\\dagger(y)]_{\\mp} = 0 \\;\\;((x-y)^2 \u003c 0) \\implies 2s \\equiv 0 \\pmod 2 \\text{ (Bose)},\\; 2s \\equiv 1 \\pmod 2 \\text{ (Fermi)}",
        "aha":  "In any relativistic quantum field theory satisfying the Wightman axioms—Lorentz covariance, spectral positivity of four-momentum in the forward light cone, existence of a unique invariant vacuum, and microscopic causality at spacelike separation—analytic continuation of vacuum correlation functions through the complex Lorentz group SL(2, ℂ) × SL(2, ℂ) to real Jost points proves that integer-spin fields commute (Bose–Einstein statistics) and half-integer-spin fields anticommute (Fermi–Dirac statistics) at spacelike separation.",
        "aha_ja":  "ローレンツ共変性、前方光円錐内のエネルギースペクトル正定値性、一意な不変真空、および空間的分離での局所因果律を満たす公理的場の量子論では、真空相関関数（ワイトマン関数）の複素ローレンツ群 SL(2, ℂ) × SL(2, ℂ) におけるヨスト点への解析接続により、整数スピン場はボース統計（可換）、半整数スピン場はフェルミ統計（反可換）に従うことが定理として導かれる。",
        "connections":  [
                            {
                                "concept_id":  "str_spinor",
                                "role":  "SL(2,ℂ) spinor representation (j₁, j₂) with spin j₁+j₂",
                                "role_ja":  "ローレンツ普遍被覆群 SL(2,ℂ) のスピノル表現"
                            },
                            {
                                "concept_id":  "str_clifford",
                                "role":  "Dirac Clifford spinor fields \u0026 anticommutation algebra",
                                "role_ja":  "クリフォード代数とディラック場の反交換構造"
                            },
                            {
                                "concept_id":  "fn_analytic_cont",
                                "role":  "Analytic continuation of Wightman functions to Jost points",
                                "role_ja":  "複素管状領域・ヨスト点へのワイトマン関数の解析接続"
                            },
                            {
                                "concept_id":  "str_symmetric_group",
                                "role":  "Bose symmetric vs. Fermi alternating permutation statistics",
                                "role_ja":  "対称群の恒等表現（ボース）と符号表現（フェルミ）"
                            }
                        ]
    },
    {
        "id":  "thm_1468",
        "number":  1468,
        "ref_nums":  [
                         1468
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Jost–Lüders–Pauli CPT invariance theorem",
        "title_ja":  "ワイトマン公理的場の量子論におけるCPT定理",
        "formula":  "\\text{Lorentz invariance + microcausality + spectrum condition} \\implies \\Theta_{\\mathrm{CPT}}\\,\\phi(x)\\,\\Theta_{\\mathrm{CPT}}^{-1} = \\eta\\,\\phi^\\dagger(-x)",
        "aha":  "Although weak interactions violate spatial parity P and combined CP symmetry separately, every local Lorentz-covariant quantum field theory satisfying the Wightman axioms is invariant under the antiunitary product CPT of charge conjugation, parity, and time reversal—because spacetime reflection −I₄ lies in the identity component of the complex proper Lorentz group SO(1, 3; ℂ), allowing analytic continuation of Wightman functions from the identity to −I₄ and implying exact equality of particle and antiparticle masses and lifetimes.",
        "aha_ja":  "自然界の弱い相互作用では空間反転 P や CP 対称性が個別に破れるが、複素ローレンツ群 SO(1, 3; ℂ) において時空反転 −I₄ が単位元と同じ連結成分に属するため、ワイトマン公理を満たす任意の局所ローレンツ不変な場の量子論ではワイトマン関数の解析接続により荷電共役 C・空間反転 P・時間反転 T の合成変換 CPT が厳密な反ユニタリ対称性となり、粒子と反粒子の質量および寿命の一致を保証する。",
        "connections":  [
                            {
                                "concept_id":  "fn_analytic_cont",
                                "role":  "Bargmann–Hall–Wightman complex Lorentz continuation to -I₄",
                                "role_ja":  "複素ローレンツ群の単位連結成分による −I₄ への解析接続"
                            },
                            {
                                "concept_id":  "str_spinor",
                                "role":  "Dotted/undotted spinor transformation under complexified SL(2,ℂ)",
                                "role_ja":  "複素化スピノル表現における −I₄ 位相変換"
                            },
                            {
                                "concept_id":  "fn_tempered_dist",
                                "role":  "Operator-valued tempered distribution Wightman fields",
                                "role_ja":  "緩増加超関数としてのワイトマン量子場相関関数"
                            },
                            {
                                "concept_id":  "str_symmetry",
                                "role":  "Exact antiunitary CPT symmetry guaranteeing m = m̄",
                                "role_ja":  "粒子・反粒子の質量一致を保証する反ユニタリCPT対称性"
                            }
                        ]
    },
    {
        "id":  "thm_1469",
        "number":  1469,
        "ref_nums":  [
                         1469
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Reeh–Schlieder vacuum entanglement cyclicity theorem",
        "title_ja":  "代数的場の量子論におけるリー＝シュリーダーの真空巡回・分離定理",
        "formula":  "\\overline{\\mathcal{A}(\\mathcal{O})|\\Omega\\rangle} = \\mathcal{H},\\qquad A|\\Omega\\rangle = 0 \\;\\bigl(A\\in\\mathcal{A}(\\mathcal{O})\\bigr) \\implies A = 0",
        "aha":  "In any relativistic quantum field theory satisfying the forward light-cone spectrum condition and weak additivity, applying polynomials in local field operators supported solely within an arbitrarily small bounded open spacetime region O to the vacuum vector |Ω⟩ generates a dense linear subspace of the entire global Hilbert space (and |Ω⟩ is separating for A(O) whenever O has nonempty spacelike complement), demonstrating the pervasive spacelike entanglement of the relativistic vacuum.",
        "aha_ja":  "前方光円錐スペクトル条件を満たす相対論的場の量子論において、任意の非空な有界開時空領域 O に台をもつ局所場作用素環 𝒜(O) を真空状態 |Ω⟩ に作用させて得られる部分空間は、大域ヒルベルト空間の中で稠密となり（さらに O の空間的補集合が非空なら |Ω⟩ は 𝒜(O) に対する分離ベクトルとなり）、相対論的真空が空間的に離れた領域間で普遍的に量子もつれをもつことを示す。",
        "connections":  [
                            {
                                "concept_id":  "fn_von_neumann_alg",
                                "role":  "Cyclic \u0026 separating vacuum for local von Neumann algebra A(O)",
                                "role_ja":  "局所フォン・ノイマン環に対する真空の巡回・分離性"
                            },
                            {
                                "concept_id":  "fn_analytic_cont",
                                "role":  "Edge-of-the-wedge analyticity from forward light-cone spectrum",
                                "role_ja":  "前方光円錐スペクトル条件からの解析接続（楔の刃の定理）"
                            },
                            {
                                "concept_id":  "spc_open_set",
                                "role":  "Arbitrarily small bounded open spacetime region O",
                                "role_ja":  "任意の非空な有界開時空領域 O"
                            },
                            {
                                "concept_id":  "fn_hilbert",
                                "role":  "Dense subspace generated inside global Fock/QFT Hilbert space",
                                "role_ja":  "大域ヒルベルト空間内で稠密となる局所生成部分空間"
                            }
                        ]
    },
    {
        "id":  "thm_1470",
        "number":  1470,
        "ref_nums":  [
                         1470
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Haag\u0027s interaction-picture nonexistence theorem",
        "title_ja":  "ハーグの相互作用描像非存在定理",
        "formula":  "\\phi_{\\mathrm{int}}(t,\\mathbf{x}) = V(t)\\,\\phi_{\\mathrm{free}}(t,\\mathbf{x})\\,V(t)^*,\\;\\; V(t)\\text{ unitary + Euclidean invariant} \\implies S = I \\text{ (free theory)}",
        "aha":  "Because the Stone–von Neumann uniqueness theorem does not extend to infinitely many degrees of freedom over ℝ³, an Euclidean/Poincaré-invariant interacting quantum field theory with a unique translation-invariant vacuum realizes the equal-time canonical commutation relations in a Hilbert space representation unitarily inequivalent to the free-field Fock representation—proving that a global unitary interaction-picture operator intertwining free and interacting fields cannot exist without volume and ultraviolet regularizations.",
        "aha_ja":  "無限自由度の場ではストーン＝フォン・ノイマンの一意性定理が成り立たないため、一意な並進不変真空をもつ相対論的場の量子論が自由場と等時刻正準交換関係を共有しユニタリ作用素で結ばれる（相互作用描像が大域的に存在する）ならば、その場は必然的に相互作用のない自由場に帰着する。すなわち、非自明な相互作用場の状態空間は体積・紫外切断を取り去った極限で自由場フォック空間とユニタリ非同値な表現となる。",
        "connections":  [
                            {
                                "concept_id":  "fn_von_neumann_alg",
                                "role":  "Inequivalent representations of infinite-DOF CCR algebras",
                                "role_ja":  "無限自由度作用素環におけるユニタリ非同値表現"
                            },
                            {
                                "concept_id":  "fn_unitary_op",
                                "role":  "No unitary intertwiner V(t) between free \u0026 interacting fields",
                                "role_ja":  "自由場と相互作用場を結ぶユニタリ作用素の非存在"
                            },
                            {
                                "concept_id":  "str_rep_theory",
                                "role":  "Orthogonal Euclidean-invariant vacuum representations",
                                "role_ja":  "並進・回転群の不変真空表現の一意性と直交性"
                            },
                            {
                                "concept_id":  "fn_hilbert",
                                "role":  "Fock Hilbert space orthogonality in infinite volume",
                                "role_ja":  "無限体積フォック・ヒルベルト空間からの逸脱"
                            }
                        ]
    },
    {
        "id":  "thm_1471",
        "number":  1471,
        "ref_nums":  [
                         1471
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Goldstone\u0027s spontaneous continuous symmetry-breaking theorem",
        "title_ja":  "南部＝ゴールドストーンの自発的連続対称性の破れと質量ゼロ粒子定理",
        "formula":  "\\partial_\\mu j^\\mu = 0,\\; \\langle 0|[Q_a,\\phi(0)]|0\\rangle \\neq 0 \\implies \\#\\{\\text{massless bosons}\\} = \\dim(G/H)",
        "aha":  "Whenever a relativistic local field theory (or short-range many-body Hamiltonian) is invariant under a continuous global Lie symmetry group G whose vacuum state spontaneously breaks invariance down to a stabilizer subgroup H ⊂ G, conserved Noether currents couple the vacuum to long-wavelength excitations along the coset manifold G/H with vanishing energy gap as k → 0, producing dim(G/H) massless Nambu–Goldstone bosonic modes.",
        "aha_ja":  "局所相互作用または相対論的因果律を満たす力学系が連続な大域対称性リー群 G をもち、その基底状態（真空）の対称性が安定化部分群 H ⊂ G へと自発的に破れるとき、保存ネーターカレントのスペクトル表現から真空多様体 G/H に沿う長波長励起のエネルギーギャップが波数 k → 0 で消失し、破れた生成子の個数 dim(G/H) に等しい質量ゼロの南部＝ゴールドストーン・モードが出現する。",
        "connections":  [
                            {
                                "concept_id":  "str_lie",
                                "role":  "Continuous global symmetry Lie group G of dynamics",
                                "role_ja":  "力学法則が持つ連続大域対称性リー群 G"
                            },
                            {
                                "concept_id":  "str_stabilizer",
                                "role":  "Unbroken vacuum stabilizer H \u0026 coset manifold G/H",
                                "role_ja":  "真空の安定化部分群 H と真空多様体 G/H"
                            },
                            {
                                "concept_id":  "fn_tempered_dist",
                                "role":  "Källén–Lehmann spectral δ(p²) pole of conserved current",
                                "role_ja":  "保存カレント相関超関数における δ(p²) 特異点"
                            },
                            {
                                "concept_id":  "fn_spectrum",
                                "role":  "Gapless dispersion ω(k) → 0 as k → 0",
                                "role_ja":  "エネルギー・スペクトルにおけるギャップの消失"
                            }
                        ]
    },
    {
        "id":  "thm_1472",
        "number":  1472,
        "ref_nums":  [
                         1472
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Elitzur\u0027s local gauge symmetry non-breaking theorem",
        "title_ja":  "エリツァーの局所ゲージ対称性非自発的破れの定理",
        "formula":  "\\lim_{h\\to 0^+}\\langle\\mathcal{O}(U)\\rangle_{\\beta,h} \\neq 0 \\implies \\mathcal{O}(U^g) = \\mathcal{O}(U) \\text{ (gauge-noninvariant order parameters vanish)}",
        "aha":  "Unlike global symmetries—where rotating all spins simultaneously incurs an energy boundary penalty diverging with system size—a local lattice gauge transformation acts on finitely many links surrounding a finite site set with uniformly bounded action change independent of total volume; integrating over the compact finite-dimensional local gauge group therefore forces the expectation value of every non-gauge-invariant local observable to vanish identically even in the thermodynamic limit.",
        "aha_ja":  "系全体に一斉に作用する大域対称性とは異なり、格子ゲージ理論における局所ゲージ変換は有限個の格子辺のみに作用し系の体積に依らず作用変化が有界に留まるため、微小な対称性破り外場を導入して無限体積極限をとった後外場を 0 に戻しても、コンパクトな局所ゲージ群上のハール積分によって非ゲージ不変な局所秩序変数の期待値は恒等的に 0 となる。",
        "connections":  [
                            {
                                "concept_id":  "chn_gibbs_measure",
                                "role":  "Lattice gauge Gibbs measure invariant on finite orbits",
                                "role_ja":  "格子ゲージ理論のギブス測度における局所平均"
                            },
                            {
                                "concept_id":  "spc_principal_bundle",
                                "role":  "Local gauge transformations on discrete principal bundle",
                                "role_ja":  "主束の局所ゲージ変換（冗長自由度）"
                            },
                            {
                                "concept_id":  "str_compact_lie",
                                "role":  "Haar integration over compact gauge Lie group G",
                                "role_ja":  "コンパクト・リー群上のハール測度積分による消滅"
                            },
                            {
                                "concept_id":  "str_group_actions",
                                "role":  "Bounded-action local gauge group action on links",
                                "role_ja":  "有限領域に台を持つ局所群作用"
                            }
                        ]
    },
    {
        "id":  "thm_1473",
        "number":  1473,
        "ref_nums":  [
                         1473
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Coleman–Mandula \u0026 Haag–Łopuszański–Sohnius S-matrix supersymmetry theorem",
        "title_ja":  "コールマン＝マンデュラの定理とHLS超対称性拡大の一意性定理",
        "formula":  "\\mathfrak{g}_{\\mathrm{Lie}} \\cong \\mathfrak{iso}(1,3)\\oplus\\mathfrak{g}_{\\mathrm{int}};\\qquad \\{Q_\\alpha^I,\\bar{Q}_{\\dot{\\beta}J}\\} = 2\\sigma^\\mu_{\\alpha\\dot{\\beta}}P_\\mu\\delta^I_J",
        "aha":  "In any four-dimensional relativistic quantum field theory with a mass gap, analytic elastic S-matrix amplitudes, and nontrivial two-body scattering, the Coleman–Mandula theorem proves that every Lie-algebra symmetry of the S-matrix factors as a direct sum of the spacetime Poincaré algebra and a compact-type internal symmetry algebra; relaxing commutators to ℤ₂-graded anticommutators, Haag, Łopuszański, and Sohnius proved that spin-1/2 Weyl supercharges generating the super-Poincaré algebra provide the unique nontrivial graded extension.",
        "aha_ja":  "質量ギャップと非自明な弾性散乱をもつ4次元相対論的場の量子論において、散乱 S 行列の通常のリー代数対称性はすべて時空ポアンカレ代数と内部対称性リー代数の直和に分解する（コールマン＝マンデュラの定理）。一方、ℤ₂ 次数付き超リー代数まで枠組みを広げると、スピン 1/2 のワイル・スピノル超電荷の反交換関係が並進運動量を生成する超対称ポアンカレ代数のみが唯一の非自明な拡張となる（ハーグ＝ウォプシャンスキ＝ゾーニウスの定理）。",
        "connections":  [
                            {
                                "concept_id":  "str_lie_algebra",
                                "role":  "Direct-sum factorization vs. Z₂-graded Lie superalgebra",
                                "role_ja":  "リー代数の直和分離と Z₂ 次数付き超リー代数拡張"
                            },
                            {
                                "concept_id":  "str_spinor",
                                "role":  "Spin-1/2 Weyl supercharges Q_α squaring to momentum P_μ",
                                "role_ja":  "反交換子で並進運動量を生むワイル・スピノル超電荷"
                            },
                            {
                                "concept_id":  "str_clifford",
                                "role":  "Pauli–Clifford σ^μ intertwining spinors \u0026 vectors",
                                "role_ja":  "スピノルと4元ベクトルを結ぶクリフォード行列 σ^μ"
                            },
                            {
                                "concept_id":  "fn_analytic_cont",
                                "role":  "Analyticity of 2→2 elastic S-matrix amplitudes",
                                "role_ja":  "散乱S行列振幅の運動量解析性による剛性"
                            }
                        ]
    },
    {
        "id":  "thm_1474",
        "number":  1474,
        "ref_nums":  [
                         1474
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Adler–Bell–Jackiw chiral anomaly topological index theorem",
        "title_ja":  "アドラー＝ベル＝ジャキウのカイラル量子異常と位相的指数定理",
        "formula":  "\\partial_\\mu J_5^\\mu = \\frac{g^2}{16\\pi^2}\\mathrm{Tr}(F_{\\mu\\nu}\\tilde{F}^{\\mu\\nu}),\\qquad \\Delta Q_5 = 2\\,\\mathrm{ind}(\\mathcal{D}) = 2\\int_{M^4} c_2(F)",
        "aha":  "Although massless Dirac fermions conserve the axial chiral current ∂_μ J_5^μ = 0 at the classical Lagrangian level, ultraviolet regularization of one-loop fermion triangles—equivalently, the non-invariance of the fermionic path-integral measure Jacobian analyzed by Fujikawa—yields ∂_μ J_5^μ = (g² / 16π²) ε^{μνρσ} Tr(F_{μν} F_{ρσ}), whose spacetime integral over a compact Euclidean 4-manifold equals twice the topological second Chern class and the Atiyah–Singer Fredholm index n_+ − n_− of the Dirac operator.",
        "aha_ja":  "古典ラグランジアンにおいて保存する質量ゼロ・ディラック場の軸性（カイラル）カレント ∂_μ J_5^μ = 0 は、1 ループ三角ダイアグラムの紫外正則化（または藤川の方法におけるフェルミオン経路積分測度のヤコビアン）によって量子論的に破れ、その発散はゲージ場曲率の位相密度 Tr(F ∧ F)/(8π²) に一致する。コンパクト4次元多様体上の積分はアティヤ＝シンガーの指数定理を通じてディラック作用素のカイラル零モード差（フレドホルム指数）を与える。",
        "connections":  [
                            {
                                "concept_id":  "spc_chern_class",
                                "role":  "Instanton second Chern density Tr(F ∧ F)/(8π²)",
                                "role_ja":  "ゲージ束の第2チャーン類（インスタントン数）"
                            },
                            {
                                "concept_id":  "str_clifford",
                                "role":  "Chiral γ₅ grading of the Clifford Dirac operator",
                                "role_ja":  "クリフォード代数上のカイラル作用素 γ₅ とディラック作用素"
                            },
                            {
                                "concept_id":  "fn_fredholm_op",
                                "role":  "Atiyah–Singer Fredholm index ind(D) = n_+ - n_-",
                                "role_ja":  "カイラル零モード差を与えるフレドホルム指数"
                            },
                            {
                                "concept_id":  "spc_bundle_connection",
                                "role":  "Curvature 2-form F_μν of Yang–Mills principal connection",
                                "role_ja":  "ヤン＝ミルズ主接続の曲率2形式 F_μν"
                            }
                        ]
    },
    {
        "id":  "thm_1475",
        "number":  1475,
        "ref_nums":  [
                         1475
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Knizhnik–Zamolodchikov braid monodromy \u0026 Drinfeld–Kohno quantum-group theorem",
        "title_ja":  "KZ方程式の組紐モノドロミーとドリンフェルト＝河野の量子群表現定理",
        "formula":  "\\frac{\\partial\\Psi}{\\partial z_i} = \\frac{1}{\\kappa}\\sum_{j\\neq i}\\frac{\\Omega_{ij}}{z_i-z_j}\\Psi \\implies \\rho_{\\mathrm{KZ}}(B_n) \\cong \\rho_{U_q(\\mathfrak{g})}(B_n),\\quad q = e^{i\\pi/\\kappa}",
        "aha":  "In two-dimensional Wess–Zumino–Witten conformal field theory associated with a semisimple Lie algebra g at level k, multipoint primary correlation functions on configuration space satisfy the flat holomorphic Knizhnik–Zamolodchikov differential connection; Drinfeld and Kohno proved that the analytic braid-group monodromy representation of this connection is isomorphic to the algebraic R-matrix representation of the quantized universal enveloping algebra U_q(g) at q = exp(πi / m(k + h^∨)).",
        "aha_ja":  "半単純リー代数 𝔤 に付随する2次元ウェス＝ズミノ＝ウィッテン共形場理論の多点相関関数は、配置空間上の平坦なクニズニク＝ザモロドチコフ（KZ）正則接続方程式を満たす。ドリンフェルト＝河野の定理は、この平坦接続の解析的モノドロミーとして得られる組み紐群 B_n の表現が、量子展開環（量子群）U_q(𝔤) の普遍 R 行列から定まる代数的組み紐表現と同型であることを示す。",
        "connections":  [
                            {
                                "concept_id":  "str_quantum_groups",
                                "role":  "Universal R-matrix braiding of quantum group U_q(g)",
                                "role_ja":  "量子群 U_q(g) の普遍R行列による組紐表現"
                            },
                            {
                                "concept_id":  "spc_braid_group",
                                "role":  "Monodromy representation of Artin braid group B_n",
                                "role_ja":  "配置空間の基本群（組み紐群 B_n）のモノドロミー"
                            },
                            {
                                "concept_id":  "spc_bundle_connection",
                                "role":  "Flat Knizhnik–Zamolodchikov holomorphic connection",
                                "role_ja":  "平坦なKZ正則接続による平行移動"
                            },
                            {
                                "concept_id":  "str_lie_algebra",
                                "role":  "Casimir tensor Ω_ij of semisimple Lie algebra g",
                                "role_ja":  "半単純リー代数のカシミール不変テンソル"
                            }
                        ]
    },
    {
        "id":  "thm_1476",
        "number":  1476,
        "ref_nums":  [
                         1476
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Derrick\u0027s scaling no-go \u0026 BPS topological soliton bound",
        "title_ja":  "デリックの静的スカラー・ソリトン非存在定理とBPS位相的ソリトン下界",
        "formula":  "D\\ge 3 \\implies (2-D)E_{\\mathrm{grad}} - D E_{\\mathrm{pot}} = 0 \\;(\\text{no scalar soliton});\\quad E_{\\mathrm{YM-Higgs}} \\ge v|Q_{\\mathrm{top}}|",
        "aha":  "Evaluating the stationary variation dE[φ(λx)]/dλ|_{λ=1} = 0 under spatial dilation shows directly that pure canonical scalar field theories with nonnegative potentials in D ≥ 3 spatial dimensions admit no nontrivial finite-energy static soliton solutions (Derrick\u0027s theorem); coupling scalar fields to Yang–Mills gauge potentials balances gradient and curvature scaling dimensions, allowing Bogomolny completion of the square E ≥ v |Q_top| saturated by first-order BPS magnetic monopoles and vortices.",
        "aha_ja":  "空間座標のスケール変換 φ(x) ↦ φ(λx) に対する静的エネルギー汎関数の停留条件から、空間次元 D ≥ 3 の非負ポテンシャルをもつ標準的スカラー場のみでは非自明な有限エネルギー静的ソリトン解が存在しないことが従う（デリックの定理）。これに対しヤン＝ミルズ・ゲージ場を結合すると曲率項がスケール不安定性を相殺し、高次ホモトピー群の位相電荷によるボゴモルニー（BPS）下界 E ≥ v |Q_top| を達成する磁気モノポールや渦糸解が安定に存在する。",
        "connections":  [
                            {
                                "concept_id":  "chg_soliton",
                                "role":  "Existence vs. collapse of multidimensional field solitons",
                                "role_ja":  "多次元場における静的位相ソリトンの存在と安定性"
                            },
                            {
                                "concept_id":  "chg_variations",
                                "role":  "Spatial dilation variational identity dE(ϕ_λ)/dλ|_{λ=1}=0",
                                "role_ja":  "空間スケール変分と平方完成によるBPSエネルギー下界"
                            },
                            {
                                "concept_id":  "spc_higher_homotopy",
                                "role":  "Topological monopole charge in π₂(S²) ≅ ℤ",
                                "role_ja":  "無限遠球面の高次ホモトピー群 π₂ による位相電荷"
                            },
                            {
                                "concept_id":  "spc_bundle_connection",
                                "role":  "Yang–Mills–Higgs gauge connection stabilizing Derrick scaling",
                                "role_ja":  "デリック崩壊を打ち消すヤン＝ミルズ主接続の曲率エネルギー"
                            }
                        ]
    },
    {
        "id":  "thm_1477",
        "number":  1477,
        "ref_nums":  [
                         1477
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Zeeman\u0027s causal automorphism theorem on Minkowski spacetime",
        "title_ja":  "ミンコフスキー時空の因果自己同型に関するジーマンの定理",
        "formula":  "n\\ge 3,\\;\\; f(x)\\prec f(y) \\iff x\\prec y \\implies f \\in \\mathbb{R}_{\u003e0}\\ltimes\\bigl(\\mathrm{SO}^+(1,n-1)\\ltimes\\mathbb{R}^n\\bigr)",
        "aha":  "Without assuming continuity, differentiability, linearity, or preservation of metric distances, Zeeman proved that in Minkowski spacetime ℝ^{1,n} of spatial dimension n ≥ 2 (unlike 1 + 1 dimensions), any set-theoretic bijection f : ℝ^{1,n} → ℝ^{1,n} preserving the strict timelike causal partial order x ≺ y in both directions is automatically an affine orthochronous Lorentz transformation composed with a positive scalar dilation.",
        "aha_ja":  "空間次元 n ≥ 2 のミンコフスキー時空 ℝ^{1,n}（1+1 次元を除く）において、連続性・微分可能性・線形性・計量保存を仮定しない集合としての全単射 f が「事象 x から事象 y へ光速未満で因果信号を送れる」という時間的因果半順序 x ≺ y とその逆を保つならば、f は必然的に未来向きのローレンツ変換、正の定数倍拡大、および時空並進の合成に限られる。",
        "connections":  [
                            {
                                "concept_id":  "logic_partial_order",
                                "role":  "Bare chronological/causal partial order x ≺ y",
                                "role_ja":  "時空事象間の純粋な因果半順序構造 x ≺ y"
                            },
                            {
                                "concept_id":  "fn_bijection",
                                "role":  "Arbitrary set-theoretic bijection with no continuity assumed",
                                "role_ja":  "連続性を仮定しない集合論的全単射"
                            },
                            {
                                "concept_id":  "str_semidirect_prod",
                                "role":  "Orthochronous Poincaré–Weyl semidirect group structure",
                                "role_ja":  "ローレンツ群・並進群・拡大群の半直積構造"
                            },
                            {
                                "concept_id":  "str_bilinear_forms",
                                "role":  "Emergence of Minkowski quadratic light-cone metric",
                                "role_ja":  "因果順序だけから創発するミンコフスキー二次形式"
                            }
                        ]
    },
    {
        "id":  "thm_1478",
        "number":  1478,
        "ref_nums":  [
                         1478
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Birkhoff\u0027s spherical vacuum Schwarzschild uniqueness theorem",
        "title_ja":  "球対称真空時空に関するバーコフの定理",
        "formula":  "R_{\\mu\\nu} = 0,\\;\\; \\mathrm{SO}(3)\\text{-symmetric} \\implies ds^2 = -\\!\\left(1-\\frac{2GM}{c^2 r}\\right)c^2dt^2 + \\left(1-\\frac{2GM}{c^2 r}\\right)^{-1}dr^2 + r^2d\\Omega^2",
        "aha":  "Any C² solution of Einstein\u0027s four-dimensional vacuum field equations R_{μν} = 0 that is spherically symmetric on an open spacetime region—even without assuming time-independence a priori—is locally isometric to the static one-parameter Schwarzschild spacetime family; consequently, radially symmetric pulsations or gravitational collapse of a spherical body emit no monopole gravitational waves into the exterior vacuum.",
        "aha_ja":  "4次元真空アインシュタイン方程式 R_{μν} = 0 の球対称な解は、あらかじめ定常性を仮定しなくても外部真空領域において必ず時間不変な1パラメータ族であるシュヴァルツシルト計量に局所等長となる。帰結として、中心天体が球対称性を保って脈動または重力崩壊しても外部には単極子重力波が放射されない。",
        "connections":  [
                            {
                                "concept_id":  "spc_ricci_curvature",
                                "role":  "Vacuum Einstein Ricci-flat equation R_μν = 0",
                                "role_ja":  "真空アインシュタイン方程式（リッチ平坦条件 R_μν=0）"
                            },
                            {
                                "concept_id":  "str_compact_lie",
                                "role":  "Foliation by SO(3)-invariant 2-sphere orbits",
                                "role_ja":  "コンパクト回転群 SO(3) の対称軌道による葉層化"
                            },
                            {
                                "concept_id":  "chg_pde",
                                "role":  "Elimination of dynamic degrees of freedom via PDE constraints",
                                "role_ja":  "偏微分拘束条件による時間依存自由度の完全消去"
                            },
                            {
                                "concept_id":  "spc_manifolds",
                                "role":  "4D Lorentzian Schwarzschild spacetime manifold",
                                "role_ja":  "シュヴァルツシルト4次元時空多様体"
                            }
                        ]
    },
    {
        "id":  "thm_1479",
        "number":  1479,
        "ref_nums":  [
                         1479
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Choquet-Bruhat–Geroch Einstein Cauchy problem \u0026 maximal development theorem",
        "title_ja":  "ショケ＝ブリュア＝ゲロックのアインシュタイン初期値問題と極大大域双曲発展定理",
        "formula":  "R_h - |K|^2 + (\\mathrm{tr}\\,K)^2 = 0,\\; \\nabla^j(K_{ij} - (\\mathrm{tr}\\,K)h_{ij}) = 0 \\implies \\exists!\\text{ maximal globally hyperbolic }(M^4,g)",
        "aha":  "Although general four-dimensional coordinate invariance renders the Einstein tensor R_{μν} − (1/2)R g_{μν} degenerate as an evolution operator, Choquet-Bruhat showed in 1952 that imposing harmonic wave-coordinate conditions reduces R_{μν} = 0 to a well-posed quasilinear hyperbolic wave system evolving from Riemannian 3-manifolds satisfying the Gauss–Codazzi constraint equations, and Choquet-Bruhat and Geroch proved via Zorn\u0027s lemma that every valid initial-data set admits a unique (up to isometry) maximal globally hyperbolic Cauchy development.",
        "aha_ja":  "4次元一般座標変換不変性のため退化して見える真空アインシュタイン方程式 R_{μν} = 0 は、調和（波動）座標条件を課すことでガウス＝コダッチ初期値拘束条件を満たす3次元リーマン空間からの適切（well-posed）な準線形双曲型波動方程式系へと帰着する（ショケ＝ブリュアの定理）。さらにツォルンの補題を用いることで、任意の許容初期値から決定論的に発展する極大大域双曲時空が等長同型を除いて一意に存在することが示される（ショケ＝ブリュア＝ゲロックの定理）。",
        "connections":  [
                            {
                                "concept_id":  "chg_wave_eq",
                                "role":  "Quasilinear hyperbolic wave reduction in harmonic gauge",
                                "role_ja":  "調和（波動）座標ゲージによる準線形波動方程式化"
                            },
                            {
                                "concept_id":  "spc_ricci_curvature",
                                "role":  "4D Ricci-flat evolution from Gauss–Codazzi constraints",
                                "role_ja":  "初期値拘束条件からのリッチ平坦時空の発展"
                            },
                            {
                                "concept_id":  "chg_sobolev",
                                "role":  "Local hyperbolic well-posedness in Sobolev spaces",
                                "role_ja":  "ソボレフ空間における双曲型初期値問題の適切性"
                            },
                            {
                                "concept_id":  "logic_zorn_wellorder",
                                "role":  "Zorn\u0027s lemma construction of maximal Cauchy development",
                                "role_ja":  "ツォルンの補題（帰納的半順序）による極大発展の構成"
                            }
                        ]
    },
    {
        "id":  "thm_1480",
        "number":  1480,
        "ref_nums":  [
                         1480
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Raychaudhuri geodesic focusing theorem",
        "title_ja":  "レイチャウダリの測地線収束方程式と共役点定理",
        "formula":  "\\frac{d\\theta}{d\\tau} = -\\frac{1}{3}\\theta^2 - \\sigma_{\\mu\\nu}\\sigma^{\\mu\\nu} + \\omega_{\\mu\\nu}\\omega^{\\mu\\nu} - R_{\\mu\\nu}u^\\mu u^\\nu",
        "aha":  "Along a twist-free (hypersurface-orthogonal, ω_{μν} = 0) congruence of timelike or null geodesics in a Lorentzian spacetime satisfying the Ricci focusing condition R_{μν} u^μ u^ν ≥ 0, the volume/area expansion scalar θ obeys the Riccati differential inequality dθ/dτ ≤ −θ²/m (m = 3 timelike, m = 2 null), proving that any initially converging geodesic bundle (θ₀ \u003c 0) develops a focal conjugate point where θ → −∞ within finite affine parameter m/|θ₀|.",
        "aha_ja":  "ローレンツ多様体内の渦なし（超曲面直交 ω_{μν} = 0）の時間的またはヌル測地線合同において、リッチ曲率のエネルギー条件 R_{μν} u^μ u^ν ≥ 0 が成り立つならば、非負の剪断項も収束方向に寄与するため体積・面積膨張率 θ はリッカチ微分不等式 dθ/dτ ≤ −θ²/m（時間的は m = 3、ヌルは m = 2）を満たす。したがって一度収束を始めた測地線束（θ₀ \u003c 0）は有限アフィン長 m/|θ₀| 以内に必ず共役焦点（θ → −∞）を形成し、一般相対論における特異点定理と面積定理の解析的基礎となる。",
        "connections":  [
                            {
                                "concept_id":  "spc_ricci_curvature",
                                "role":  "Attractive tidal focusing via Ricci curvature R_μν u^μ u^ν ≥ 0",
                                "role_ja":  "リッチ曲率（強・ヌルエネルギー条件）による重力収束"
                            },
                            {
                                "concept_id":  "spc_geodesic",
                                "role":  "Expansion, shear \u0026 vorticity of geodesic congruences",
                                "role_ja":  "測地線合同（光線・自由落下軌道束）の共役点形成"
                            },
                            {
                                "concept_id":  "chg_ode",
                                "role":  "Riccati differential inequality dθ/dτ ≤ -θ²/3 blowup",
                                "role_ja":  "リッカチ常微分不等式による有限時間発散"
                            },
                            {
                                "concept_id":  "spc_levi_civita",
                                "role":  "Covariant derivative kinematics ∇_μ u_ν of spacetime metric",
                                "role_ja":  "レヴィ＝チヴィタ共変微分による運動学分解"
                            }
                        ]
    },
    {
        "id":  "thm_1481",
        "number":  1481,
        "ref_nums":  [
                         1481
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  true,
        "title":  "Penrose\u0027s trapped-surface black-hole singularity theorem",
        "title_ja":  "ペンローズの捕捉面・ブラックホール特異点定理",
        "formula":  "R_{\\mu\\nu}k^\\mu k^\\nu \\ge 0 + \\text{non-compact Cauchy }\\Sigma^3 + \\text{closed trapped }\\mathcal{T}^2 \\implies \\text{null geodesic incompleteness}",
        "aha":  "Without assuming spherical or axial symmetry, Penrose proved that in any globally hyperbolic spacetime with a noncompact Cauchy hypersurface Σ³ satisfying the null energy condition R_{μν} k^μ k^ν ≥ 0, the formation of a closed spacelike trapped 2-surface T² (on which both outgoing and ingoing orthogonal null expansions are negative) implies null geodesic incompleteness—because completeness together with Raychaudhuri focusing would make the achronal future boundary ∂I⁺(T²) compact, contradicting its homeomorphic projection onto noncompact Σ³.",
        "aha_ja":  "球対称性などの対称性を仮定せずとも、非コンパクトなコーシー超曲面 Σ³ をもつ大域双曲時空がヌル・エネルギー条件 R_{μν} k^μ k^ν ≥ 0 を満たすとき、外向き・内向き双方の直交光線束がともに収束する閉じた空間的捕捉面 T² が形成されると、すべての未来向きヌル測地線が完備であり続けることはできない。もし完備であればレイチャウダリ収束により未来境界 ∂I⁺(T²) がコンパクトとなり、非コンパクトな Σ³ への単射連続射影と位相的に矛盾するためである。",
        "connections":  [
                            {
                                "concept_id":  "spc_ricci_curvature",
                                "role":  "Null energy condition R_μν k^μ k^ν ≥ 0 focusing lightcones",
                                "role_ja":  "光円錐を収束させるリッチ曲率のヌル・エネルギー条件"
                            },
                            {
                                "concept_id":  "spc_comparison_geom",
                                "role":  "Failure of null geodesic completeness inside black holes",
                                "role_ja":  "測地的完備性の破綻としての時空特異点定義"
                            },
                            {
                                "concept_id":  "spc_geodesic",
                                "role":  "Achronal boundary generators from orthogonal null geodesics",
                                "role_ja":  "捕捉面から直交発射されるヌル測地線群の焦点形成"
                            },
                            {
                                "concept_id":  "spc_compact_hausdorff",
                                "role":  "Topological clash: compact ∂I⁺(T²) vs. non-compact Σ³",
                                "role_ja":  "コンパクト未来境界と非コンパクト初期多様体の位相的矛盾"
                            }
                        ]
    },
    {
        "id":  "thm_1482",
        "number":  1482,
        "ref_nums":  [
                         1482
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Hawking\u0027s cosmological Big-Bang singularity theorem",
        "title_ja":  "ホーキングの宇宙論的ビッグバン特異点定理",
        "formula":  "R_{\\mu\\nu}u^\\mu u^\\nu \\ge 0,\\;\\; \\mathrm{tr}\\,K|_{\\Sigma^3} \\ge C \u003e 0 \\implies \\text{every past timelike geodesic ends within } \\tau \\le \\frac{3}{C}",
        "aha":  "Time-reversing geodesic focusing to a cosmological setting, Hawking proved that if a globally hyperbolic spacetime satisfies the strong energy condition R_{μν} u^μ u^ν ≥ 0 for timelike vectors and admits a Cauchy hypersurface Σ³ on which the trace of extrinsic curvature (Hubble expansion rate) is bounded uniformly below by tr K ≥ C \u003e 0, then no past-directed timelike geodesic orthogonal to Σ³ can extend beyond proper time 3/C, proving past timelike geodesic incompleteness.",
        "aha_ja":  "強エネルギー条件 R_{μν} u^μ u^ν ≥ 0 を満たす大域双曲時空において、あるコーシー空間超曲面 Σ³ 上で第二基本形式の跡（局所膨張率）が一様な正の下界 tr K ≥ C \u003e 0 をもつならば、過去へ遡るレイチャウダリ収束と極大固有時間曲線の共役点解析により、すべての過去向き時間的測地線は Σ³ から固有時間 3/C 以内に途絶する（過去時間的測地線不完備となる）ことが示される。",
        "connections":  [
                            {
                                "concept_id":  "spc_ricci_curvature",
                                "role":  "Strong energy condition R_μν u^μ u^ν ≥ 0 on timelike vectors",
                                "role_ja":  "時間的ベクトルに対するリッチ曲率の強エネルギー条件"
                            },
                            {
                                "concept_id":  "spc_comparison_geom",
                                "role":  "Past timelike geodesic incompleteness (Big Bang)",
                                "role_ja":  "過去方向の時間的測地的完備性の破綻"
                            },
                            {
                                "concept_id":  "spc_geodesic",
                                "role":  "Maximal-proper-time curves develop focal conjugate points",
                                "role_ja":  "固有時間を最大化する時間的測地線の過去焦点形成"
                            },
                            {
                                "concept_id":  "spc_surface_extrinsic",
                                "role":  "Positive mean extrinsic curvature tr K ≥ C \u003e 0 of Cauchy slice",
                                "role_ja":  "空間超曲面の外在的第二基本形式の正膨張条件"
                            }
                        ]
    },
    {
        "id":  "thm_1483",
        "number":  1483,
        "ref_nums":  [
                         1483
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Hawking\u0027s black-hole event-horizon area theorem",
        "title_ja":  "ホーキングのブラックホール事象の地平面面積増大定理",
        "formula":  "R_{\\mu\\nu}k^\\mu k^\\nu \\ge 0 + \\text{weak cosmic censorship} \\implies \\frac{d A_{\\mathcal{H}}}{dt} \\ge 0",
        "aha":  "In an asymptotically flat, cosmic-censored (strongly asymptotically predictable) classical spacetime satisfying the null energy condition R_{μν} k^μ k^ν ≥ 0, the total cross-sectional surface area A(Σ_t ∩ H⁺) of future black-hole event horizons is nondecreasing with time—including across black-hole mergers emitting gravitational waves—because negative expansion θ \u003c 0 anywhere on H⁺ = ∂J⁻(I⁺) would focus null generators to a conjugate point within finite affine parameter, contradicting their permanent confinement on the boundary of J⁻(I⁺).",
        "aha_ja":  "漸近的に予測可能（裸の特異点をもたない）な漸近的平坦時空においてヌル・エネルギー条件 R_{μν} k^μ k^ν ≥ 0 が成り立つならば、ブラックホール事象の地平面 H⁺ = ∂J⁻(I⁺) を生成するヌル測地線上で膨張率 θ が負になると有限アフィン長で焦点が生じて地平面から離脱せざるを得なくなる背理法により、ブラックホールの合体過程を含め事象の地平面の総面積は時間とともに単調非減少となる。ブラックホール熱力学およびベッケンシュタイン＝ホーキング・エントロピーの幾何学的基礎を与える。",
        "connections":  [
                            {
                                "concept_id":  "spc_ricci_curvature",
                                "role":  "Null energy condition forbids negative horizon expansion",
                                "role_ja":  "リッチ曲率のヌル・エネルギー条件による収束背理法"
                            },
                            {
                                "concept_id":  "spc_geodesic",
                                "role":  "Null geodesic generators of the event horizon ∂J⁻(I⁺)",
                                "role_ja":  "事象の地平面を生成する未来不完結なヌル測地線群"
                            },
                            {
                                "concept_id":  "chg_monotone_fn",
                                "role":  "Monotone non-decreasing area law A(t₂) ≥ A(t₁)",
                                "role_ja":  "時刻切断に対する地平面面積の単調非減少性"
                            },
                            {
                                "concept_id":  "chn_entropy",
                                "role":  "Geometric blueprint of Bekenstein–Hawking entropy law",
                                "role_ja":  "熱力学第2法則（エントロピー増大則）との幾何学的対応"
                            }
                        ]
    },
    {
        "id":  "thm_1484",
        "number":  1484,
        "ref_nums":  [
                         1484
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Israel–Carter–Robinson Kerr–Newman black-hole no-hair uniqueness theorem",
        "title_ja":  "イスラエル＝カーター＝ロビンソンのブラックホール無毛（Kerr–Newman一意性）定理",
        "formula":  "\\text{Stationary analytic electrovacuum black hole } (M^4, g, F) \\;\\text{ is uniquely fixed by }\\; (M,\\; J,\\; Q)",
        "aha":  "Every stationary, asymptotically flat, real-analytic four-dimensional electrovacuum black-hole spacetime whose domain of outer communications is regular with connected nondegenerate event horizon is isometric to a member of the three-parameter Kerr–Newman family (or the two-parameter Kerr family in pure vacuum), showing that equilibrium classical black holes in Einstein–Maxwell theory are uniquely parameterized by total mass M, angular momentum J, and electric charge Q.",
        "aha_ja":  "定常かつ漸近的平坦な4次元アインシュタイン＝マクスウェル電磁真空時空において、非退化な連結事象の地平面の外部領域が正則であれば、定常軸対称方程式をエルンスト調和写像の楕円型境界値問題へ帰着させる一意性評価により、外部計量は全質量 M・角運動量 J・電荷 Q の3パラメータのみで定まるカー＝ニューマン解（純真空では2パラメータのカー解）に等長となる。",
        "connections":  [
                            {
                                "concept_id":  "spc_ricci_curvature",
                                "role":  "Stationary axisymmetric Einstein–Maxwell field equations",
                                "role_ja":  "定常軸対称アインシュタイン＝マクスウェル曲率方程式"
                            },
                            {
                                "concept_id":  "chg_elliptic_op",
                                "role":  "Ernst harmonic-map elliptic PDE boundary-value uniqueness",
                                "role_ja":  "エルンスト楕円型調和写像境界値問題への帰着と一意性"
                            },
                            {
                                "concept_id":  "chg_harmonic_fn",
                                "role":  "Divergence identity showing two Ernst solutions coincide",
                                "role_ja":  "ロビンソン＝マズールの発散恒等式と劣調和最大値評価"
                            },
                            {
                                "concept_id":  "spc_manifolds",
                                "role":  "Domain of outer communications with S² horizon topology",
                                "role_ja":  "球面地平面 S² を持つ外部通信可能時空多様体"
                            }
                        ]
    },
    {
        "id":  "thm_1485",
        "number":  1485,
        "ref_nums":  [
                         1485
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Schoen–Yau \u0026 Witten spinor positive mass theorem",
        "title_ja":  "シェーン＝ヤウおよびウィッテンの正質量定理",
        "formula":  "R_g \\ge 0 \\text{ on asymptotically flat } (M^3,g) \\implies m_{\\mathrm{ADM}} \\ge 0,\\quad \\bigl(m_{\\mathrm{ADM}}=0 \\iff (M^3,g)\\cong(\\mathbb{R}^3,\\delta)\\bigr)",
        "aha":  "Although Newtonian gravitational binding energy is negative, Schoen and Yau (using stable minimal hypersurfaces) and Witten (using the Lichnerowicz–Bochner identity D² = ∇*∇ + R_g/4 applied to asymptotically constant harmonic Dirac spinors Dψ = 0) proved that any complete asymptotically flat Riemannian 3-manifold with nonnegative scalar curvature R_g ≥ 0 (nonnegative local energy density in time-symmetric initial data, and more generally under the dominant energy condition) satisfies m_ADM ≥ 0, with m_ADM = 0 if and only if the spacetime is isometric to flat Minkowski space.",
        "aha_ja":  "重力の結合エネルギー自体は負になりうるが、時間対称初期値における非負局所エネルギー密度に対応するスカラー曲率非負条件 R_g ≥ 0（一般には優勢エネルギー条件）を満たす完備な漸近的平坦リーマン多様体では、シェーン＝ヤウの極小超曲面法およびウィッテンの調和ディラック・スピノルに対するリヒネロヴィッツ公式により無限遠での ADM 総質量は常に m_ADM ≥ 0 を満たし、等号 m_ADM = 0 は平坦なユークリッド空間（ミンコフスキー時空の断面）の場合に限られる。",
        "connections":  [
                            {
                                "concept_id":  "spc_scalar_bochner",
                                "role":  "Non-negative scalar curvature R_g ≥ 0 \u0026 Lichnerowicz formula",
                                "role_ja":  "非負スカラー曲率 R_g ≥ 0 とリヒネロヴィッツ＝ボホナー公式"
                            },
                            {
                                "concept_id":  "str_spinor",
                                "role":  "Witten\u0027s asymptotically constant harmonic Dirac spinor",
                                "role_ja":  "ウィッテンによる無限遠定数境界条件の調和スピノル場"
                            },
                            {
                                "concept_id":  "str_clifford",
                                "role":  "Clifford Dirac operator square D² = ∇*∇ + R_g/4",
                                "role_ja":  "クリフォード・ディラック作用素の二乗分解 D² = ∇*∇ + R/4"
                            },
                            {
                                "concept_id":  "spc_riemannian",
                                "role":  "Asymptotically flat Riemannian 3-manifold \u0026 ADM flux",
                                "role_ja":  "漸近的平坦なリーマン多様体と無限遠ADM質量フラックス"
                            }
                        ]
    },
    {
        "id":  "thm_1486",
        "number":  1486,
        "ref_nums":  [
                         1486
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Huisken–Ilmanen \u0026 Bray Riemannian Penrose inequality",
        "title_ja":  "ホイスケン＝イルマネンおよびブレイのリーマン版ペンローズ不等式",
        "formula":  "R_g \\ge 0 \\text{ on asymptotically flat } (M^3,g) \\implies m_{\\mathrm{ADM}} \\ge \\sqrt{\\frac{A_{\\min}}{16\\pi}}",
        "aha":  "Refining the Positive Mass Theorem when black-hole horizons are present in time-symmetric initial data, Huisken and Ilmanen (for a single horizon via weak level-set inverse mean curvature flow and Hawking-mass monotonicity) and Bray (for multiple horizons via conformal metric flow) proved that on any complete asymptotically flat Riemannian 3-manifold with nonnegative scalar curvature R_g ≥ 0, total ADM mass satisfies m_ADM ≥ √(A / 16π) where A is the area of the outermost area-minimizing minimal horizon, with equality if and only if the exterior is isometric to the spatial Schwarzschild manifold.",
        "aha_ja":  "スカラー曲率が非負（R_g ≥ 0）である完備な漸近的平坦3次元リーマン多様体が極小曲面（時間対称な見かけの地平面）を含むとき、ホイスケン＝イルマネンの弱逆平均曲率流（単一成分）およびブレイの共形計量流（一般の複数成分）による証明から、無限遠の ADM 総質量は最外面積最小地平面の面積 A に対して m_ADM ≥ √(A / 16π) を満たし、等号成立は外部領域が空間シュヴァルツシルト多様体に等長である場合に限られる。",
        "connections":  [
                            {
                                "concept_id":  "spc_scalar_bochner",
                                "role":  "Local nonnegative energy density R_g ≥ 0",
                                "role_ja":  "非負スカラー曲率 R_g ≥ 0（時間対称初期値エネルギー条件）"
                            },
                            {
                                "concept_id":  "spc_riemannian",
                                "role":  "Rigidity of spatial Schwarzschild Riemannian 3-manifold",
                                "role_ja":  "等号成立が空間シュヴァルツシルト多様体を特徴づける剛性"
                            },
                            {
                                "concept_id":  "spc_surface_extrinsic",
                                "role":  "Outermost minimal surface H = 0 \u0026 Hawking mass monotonicity",
                                "role_ja":  "平均曲率 H=0 の極小地平面とホーキング質量の単調性"
                            },
                            {
                                "concept_id":  "chg_pde",
                                "role":  "Weak level-set inverse mean curvature flow PDE",
                                "role_ja":  "弱レベルセット逆平均曲率流（放物・退化楕円型PDE）"
                            }
                        ]
    },
    {
        "id":  "thm_1487",
        "number":  1487,
        "ref_nums":  [
                         1487
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Christodoulou–Klainerman nonlinear stability of Minkowski spacetime",
        "title_ja":  "クリストドゥールー＝クライナーマンのミンコフスキー時空非線形安定性定理",
        "formula":  "\\|(h_{ij}-\\delta_{ij},\\,K_{ij})\\|_{\\mathrm{CK}} \u003c \\varepsilon \\implies (M^4,g_{\\mu\\nu}) \\text{ is geodesically complete \\\u0026 disperses to } \\eta_{\\mu\\nu}",
        "aha":  "Christodoulou and Klainerman proved that any sufficiently small, smooth, asymptotically flat solution of the three-dimensional vacuum Einstein constraint equations evolves under R_{μν} = 0 into a globally smooth, future and past causally geodesically complete four-dimensional Lorentzian spacetime whose curvature disperses along outgoing and incoming light cones toward null infinity without forming black holes or singularities, rigorously deriving the nonlinear gravitational-wave memory asymptotics at null infinity.",
        "aha_ja":  "平坦な初期データの十分近くにある漸近的平坦な真空アインシュタイン拘束条件の初期値に対し、ベル＝ロビンソン・テンソルとローレンツ共変ベクトル場による重み付きエネルギー評価を構築することで、真空方程式 R_{μν} = 0 の時間発展解が特異点やブラックホールを形成することなく無限遠へ分散し、過去・未来のすべての因果的測地線に関して完備で大域的に滑らかな時空を与えることを証明した定理である。",
        "connections":  [
                            {
                                "concept_id":  "spc_ricci_curvature",
                                "role":  "Global 3+1 vacuum Einstein equations R_μν = 0",
                                "role_ja":  "真空アインシュタイン曲率方程式 R_μν = 0 の大域解"
                            },
                            {
                                "concept_id":  "spc_comparison_geom",
                                "role":  "Full future \u0026 past causal geodesic completeness",
                                "role_ja":  "時間的・ヌル・空間的すべての測地的完備性の確立"
                            },
                            {
                                "concept_id":  "chg_wave_eq",
                                "role":  "Bel–Robinson tensor \u0026 null-condition wave dispersion",
                                "role_ja":  "ベル＝ロビンソンエネルギーと非線形波動分散評価"
                            },
                            {
                                "concept_id":  "chg_sobolev",
                                "role":  "Weighted vector-field Sobolev energy bootstrap",
                                "role_ja":  "ローレンツ生成ベクトル場を用いた重み付きソボレフ評価"
                            }
                        ]
    },
    {
        "id":  "thm_1488",
        "number":  1488,
        "ref_nums":  [
                         1488
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Bisognano–Wichmann–Unruh modular wedge thermal-bath theorem",
        "title_ja":  "ビソニャーノ＝ヴィヒマン＝ウンルーの加速観測者モジュラー熱浴定理",
        "formula":  "\\Delta_{\\mathcal{M}(W_{\\mathrm{R}})}^{is} = U\\bigl(\\Lambda(-2\\pi s)\\bigr),\\qquad T_{\\mathrm{Unruh}} = \\frac{\\hbar a}{2\\pi k_{\\mathrm{B}} c}",
        "aha":  "Applying Tomita–Takesaki modular theory to the local von Neumann algebra M(W_R) of observables supported in the right Rindler spacetime wedge {|t| \u003c x¹} in a Wightman quantum field theory, Bisognano and Wichmann proved that the modular automorphism group Δ^{is} of the Minkowski vacuum |Ω⟩ coincides geometrically with Lorentz boosts exp(−2πis K₁) while modular conjugation J implements CRT reflection; consequently, for an observer accelerating uniformly with proper acceleration a along a Rindler hyperbola, the vacuum restriction satisfies the exact KMS thermal equilibrium condition at the Unruh temperature T = ℏa / (2π k_B c).",
        "aha_ja":  "ワイトマン場の量子論において右リンドラー楔領域 {|t| \u003c x¹} に付随する局所フォン・ノイマン環とミンコフスキー真空 |Ω⟩ に富田・竹崎のモジュラー理論を適用すると、モジュラー自己同型群 Δ^{is} は幾何学的なローレンツ・ブースト群に一致し（ビソニャーノ＝ヴィヒマンの定理）、固有加速度 a で等加速度運動するリンドラー観測者の固有時間発展に関してミンコフスキー真空はウンルー温度 T = ℏa / (2π k_B c) の厳密な KMS 熱平衡状態となる。",
        "connections":  [
                            {
                                "concept_id":  "fn_von_neumann_alg",
                                "role":  "Tomita–Takesaki modular group Δ^{is} of wedge algebra",
                                "role_ja":  "楔領域フォン・ノイマン環の冨田＝竹崎モジュラー自己同型群"
                            },
                            {
                                "concept_id":  "chn_gibbs_measure",
                                "role":  "Exact KMS thermal equilibrium state at β = 2πc/(ℏa)",
                                "role_ja":  "逆温度 2π に厳密一致するKMS熱平衡（ギブス）状態"
                            },
                            {
                                "concept_id":  "fn_analytic_cont",
                                "role":  "Analytic continuation of Lorentz boost parameter to iπ",
                                "role_ja":  "ローレンツ・ブースト群の虚ラピディティ iπ（CPT）への解析接続"
                            },
                            {
                                "concept_id":  "str_lie",
                                "role":  "One-parameter Lorentz boost subgroup in SO⁺(1,3)",
                                "role_ja":  "ローレンツ・リー群のブースト1パラメータ部分群"
                            }
                        ]
    },
    {
        "id":  "thm_1489",
        "number":  1489,
        "ref_nums":  [
                         1489
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Open Conjecture",
        "tier_label_ja":  "未解決予想",
        "status":  "conjecture",
        "featured":  false,
        "title":  "Penrose\u0027s Weak \u0026 Strong Cosmic Censorship Conjectures",
        "title_ja":  "ペンローズの弱い宇宙検閲官予想・強い宇宙検閲官予想",
        "formula":  "\\text{Generic asymptotically flat data } (\\Sigma^3,h,K) \\implies \\mathcal{I}^+ \\text{ complete (Weak) \\\u0026 } D^+(\\Sigma^3) \\text{ inextendible (Strong)}",
        "aha":  "Weak Cosmic Censorship conjectures that for generic asymptotically flat initial data of Einstein\u0027s equations coupled to physically reasonable matter, future null infinity I⁺ is complete so any gravitational-collapse singularities remain hidden behind black-hole event horizons; Strong Cosmic Censorship conjectures that the maximal Cauchy development of generic compact or asymptotically flat initial data is locally inextendible as a suitably regular Lorentzian manifold across any Cauchy horizon, preserving global determinism in general relativity.",
        "aha_ja":  "物理的に妥当な物質場を含むアインシュタイン方程式のジェネリックな漸近的平坦初期値に対し、弱い宇宙検閲官予想は未来ヌル無限遠 I⁺ が完備となって重力崩壊で生じる特異点がすべて事象の地平面の内部に隠される（外部から裸の特異点が観測されない）ことを主張し、強い宇宙検閲官予想は極大大域双曲発展がコーシー地平面を越えて適切な正則性クラスで延長不可能となり一般相対論の大域的決定論が保たれることを主張する。",
        "connections":  [
                            {
                                "concept_id":  "spc_ricci_curvature",
                                "role":  "Generic nonlinear 3+1 Einstein gravitational collapse",
                                "role_ja":  "ジェネリックな初期値からのアインシュタイン重力崩壊"
                            },
                            {
                                "concept_id":  "chg_wave_eq",
                                "role":  "Blue-shift instability of Kerr Cauchy horizons",
                                "role_ja":  "カー内部コーシー地平面における波動の青方偏移不安定性"
                            },
                            {
                                "concept_id":  "spc_geodesic",
                                "role":  "Completeness of future null infinity I⁺",
                                "role_ja":  "未来ヌル無限遠の完備性と事象の地平面による隠蔽"
                            },
                            {
                                "concept_id":  "chg_sobolev",
                                "role":  "Inextendibility of metric in H¹_loc / C⁰ regularity",
                                "role_ja":  "ソボレフ空間 H¹_loc クラスでの計量延長不可能性"
                            }
                        ]
    },
    {
        "id":  "thm_1490",
        "number":  1490,
        "ref_nums":  [
                         1490
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Boltzmann\u0027s H-theorem \u0026 Lanford\u0027s Boltzmann–Grad kinetic limit theorem",
        "title_ja":  "ボルツマンのH定理とランフォードのボルツマン＝グラード運動論的極限定理",
        "formula":  "N d^2 = \\mathrm{const},\\; N\\to\\infty \\implies f_N^{(1)}(t)\\to f(t,x,v),\\qquad \\frac{d}{dt}\\iint f\\ln f\\,dx\\,dv \\le 0",
        "aha":  "For the nonlinear Boltzmann kinetic transport equation, symmetry of binary elastic-collision cross sections implies that Boltzmann\u0027s functional H(t) = ∬ f(x, v, t) ln f(x, v, t) dv dx decreases monotonically (−dH/dt ≥ 0), vanishing solely at local Maxwellian Gaussian velocity distributions; bridging microscopic reversibility to kinetic irreversibility, Lanford proved that in the Boltzmann–Grad low-density scaling limit N → ∞, Nd² = const of N deterministic Newtonian hard spheres, one-particle marginals factorize (propagation of molecular chaos) and converge to the irreversible Boltzmann equation on a positive macroscopic mean-free-time interval.",
        "aha_ja":  "希薄気体の非線形ボルツマン運動論方程式では、2体弾性衝突断面積の対称性から H 汎関数 H(t) = ∬ f ln f dv dx が時間に関して単調減少し（−dH/dt ≥ 0）、等号成立がマクスウェル正規速度分布に限られる（ボルツマンの H 定理）。さらにランフォードの定理は、時間反転対称な N 個のニュートン剛体球力学系においてボルツマン＝グラード希薄極限（N → ∞, Nd² = 一定）をとると、正の巨視的自由飛行時間にわたり分子的カオスの伝播が成り立ち1粒子周辺分布が不可逆なボルツマン方程式の解へ収束することを厳密に証明した。",
        "connections":  [
                            {
                                "concept_id":  "chn_entropy",
                                "role":  "Monotone entropy production -dH/dt ≥ 0 to Maxwellian",
                                "role_ja":  "H関数単調減少による気体エントロピー増大則"
                            },
                            {
                                "concept_id":  "chn_kl_mutual_info",
                                "role":  "Relative entropy dissipation vanishing only at Gaussian",
                                "role_ja":  "マクスウェル均衡分布に対するKL情報量散逸"
                            },
                            {
                                "concept_id":  "chg_pde",
                                "role":  "Integro-differential Boltzmann kinetic transport PDE",
                                "role_ja":  "非線形ボルツマン運動論的輸送方程式"
                            },
                            {
                                "concept_id":  "chn_weak_conv_prob",
                                "role":  "Propagation of molecular chaos as N → ∞",
                                "role_ja":  "ボルツマン＝グラード極限での1粒子周辺分布の収束"
                            }
                        ]
    },
    {
        "id":  "thm_1491",
        "number":  1491,
        "ref_nums":  [
                         1491
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  true,
        "title":  "Onsager\u0027s exact 2D Ising free-energy \u0026 critical-temperature theorem",
        "title_ja":  "オンサーガーの2次元イジング模型厳密解と臨界温度定理",
        "formula":  "\\sinh\\!\\left(\\frac{2J_1}{k_{\\mathrm{B}}T_c}\\right)\\sinh\\!\\left(\\frac{2J_2}{k_{\\mathrm{B}}T_c}\\right) = 1,\\qquad C_V(T) \\sim -A\\ln|T-T_c|",
        "aha":  "By diagonalizing the 2^N × 2^N row-to-row transfer matrix of the zero-field two-dimensional ferromagnetic Ising model on ℤ² via Clifford-algebra (free-fermion) representations in 1944, Onsager computed the exact infinite-volume free energy per spin, proving that a sharp phase transition occurs at sinh(2β_c J₁) sinh(2β_c J₂) = 1 with a logarithmic divergence c_V ~ −C ln|T − T_c| of specific heat distinct from classical mean-field jump predictions.",
        "aha_ja":  "オンサーガーは2次元正方格子上のゼロ磁場強磁性イジング模型の 2^N × 2^N 行転送行列をクリフォード代数（自由フェルミオン表現）によって厳密に対角化し、熱力学極限における1スピンあたりの自由エネルギーの閉じた積分公式を導出した。これにより厳密な臨界温度条件 sinh(2β_c J₁) sinh(2β_c J₂) = 1 と平均場近似の不連続ジャンプとは異なる比熱の対数発散を証明し、統計力学の分配関数が真の相転移特異性を生むことを確立した。",
        "connections":  [
                            {
                                "concept_id":  "chn_gibbs_measure",
                                "role":  "Exact thermodynamic free energy of 2D Ising Gibbs measure",
                                "role_ja":  "2次元イジング模型ギブス測度の厳密自由エネルギー"
                            },
                            {
                                "concept_id":  "str_clifford",
                                "role":  "Kaufmann–Onsager Clifford spinor diagonalization of transfer matrix",
                                "role_ja":  "転送行列を自由フェルミオン化するクリフォード代数表現"
                            },
                            {
                                "concept_id":  "spc_lattices",
                                "role":  "Kramers–Wannier self-duality on 2D square lattice ℤ²",
                                "role_ja":  "2次元正方格子と双対格子のクラマース＝ワニア双対性"
                            },
                            {
                                "concept_id":  "fn_logarithm",
                                "role":  "Non-mean-field logarithmic divergence of specific heat",
                                "role_ja":  "平均場近似を覆した比熱の対数関数発散"
                            }
                        ]
    },
    {
        "id":  "thm_1492",
        "number":  1492,
        "ref_nums":  [
                         1492
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Lee–Yang unit-circle partition-function zero theorem",
        "title_ja":  "リー＝ヤンの分配関数零点・単位円定理",
        "formula":  "J_{ij}\\ge 0,\\;\\; Z_\\Lambda(z) = \\sum_{\\sigma\\in\\{\\pm 1\\}^\\Lambda} z^{\\sum_i(\\sigma_i+1)/2} e^{\\beta\\sum_{i\u003cj}J_{ij}\\sigma_i\\sigma_j} = 0 \\implies |z| = 1",
        "aha":  "For any ferromagnetic Ising spin system (J_{ij} ≥ 0) on an arbitrary finite graph, every complex root of the partition polynomial Z_Λ(z) in the complex magnetic fugacity variable z = e^{−2βh} lies on the unit circle |z| = 1; because zero-free regions permit uniform holomorphic limits of (1/|Λ|) ln Z_Λ(z), the infinite-volume free energy is real-analytic at every nonzero magnetic field Re h ≠ 0, restricting thermodynamic singularities to points where unit-circle zeros accumulate onto z = 1 (h = 0).",
        "aha_ja":  "任意の有限グラフ上の強磁性イジング模型（J_{ij} ≥ 0）において、複素磁場変数 z = e^{-2βh} に関する分配関数多項式 Z_Λ(z) の複素零点はすべて複素平面の単位円 |z| = 1 上に位置する。零点を含まない単位円外の領域では体積あたりの自由エネルギー極限が正則関数となるため、非ゼロ磁場 Re h ≠ 0 では相転移が起こりえず、熱力学的特異点は無限体積極限で複素零点が正実軸上の点 z = 1（h = 0）へ集積する現象として特徴づけられる。",
        "connections":  [
                            {
                                "concept_id":  "chn_gibbs_measure",
                                "role":  "Grand-canonical / magnetic Ising partition function Z_Λ(z)",
                                "role_ja":  "強磁性ギブス測度の複素磁場分配関数"
                            },
                            {
                                "concept_id":  "fn_poly",
                                "role":  "Multi-affine Hurwitz/Grace-type polynomial zero localization",
                                "role_ja":  "分配関数多項式の複素零点配置制約"
                            },
                            {
                                "concept_id":  "fn_complex",
                                "role":  "Vitali/Hurwitz analyticity of free energy off |z| = 1",
                                "role_ja":  "単位円外での自由エネルギー極限の複素正則性"
                            },
                            {
                                "concept_id":  "spc_circles",
                                "role":  "Exact alignment of all zeros on the unit circle S¹",
                                "role_ja":  "複素平面の単位円 |z| = 1 上への全零点の整列"
                            }
                        ]
    },
    {
        "id":  "thm_1493",
        "number":  1493,
        "ref_nums":  [
                         1493
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Mermin–Wagner–Hohenberg 2D continuous-symmetry non-ordering theorem",
        "title_ja":  "マーミン＝ワグナー＝ホーエンベルグの低次元連続対称性秩序不在定理",
        "formula":  "d \\le 2,\\; T \u003e 0,\\; \\int_{\\mathbb{T}^d}\\frac{d^d k}{\\|\\mathbf{k}\\|^2} = \\infty \\implies \\lim_{h\\to 0^+}\\langle\\mathbf{S}_0\\rangle_{T,h} = \\mathbf{0}",
        "aha":  "In one- and two-dimensional lattice spin systems or continuous fluids/crystals with short-range interactions (∑ r² |J(r)| \u003c ∞) invariant under a continuous symmetry group such as U(1) or SO(3), applying Bogoliubov\u0027s Cauchy–Schwarz commutator inequality in Fourier k-space yields an infrared spin-wave integral ∫ d^d k / k² that diverges for d ≤ 2 at every positive temperature T \u003e 0—ruling out nonzero spontaneous magnetization or conventional crystalline long-range order (while permitting algebraic correlation decay and Berezinskii–Kosterlitz–Thouless vortex transitions in d = 2).",
        "aha_ja":  "1次元および2次元格子（d ≤ 2）上で有限二次モーメント ∑ r² |J(r)| \u003c ∞ をもつ短距離相互作用スピン系が U(1) や SO(3) などの連続対称性をもつとき、フーリエ波数空間におけるボゴリューボフの交換子不等式評価から長波長スピン波ゆらぎの赤外積分 ∫ d^d k / k² が発散するため、任意の正温度 T \u003e 0 において自発磁化を伴う連続対称性の自発的破れは生じない。",
        "connections":  [
                            {
                                "concept_id":  "chn_gibbs_measure",
                                "role":  "Translation-invariant Gibbs state of 1D/2D spin systems",
                                "role_ja":  "1・2次元格子スピン系の有限温度ギブス測度"
                            },
                            {
                                "concept_id":  "str_compact_lie",
                                "role":  "Unbroken continuous symmetry group U(1) or SU(2)",
                                "role_ja":  "破れることのできない連続コンパクト・リー群対称性"
                            },
                            {
                                "concept_id":  "spc_lattices",
                                "role":  "Infrared ∫ d^dk/k² divergence on 1D/2D Brillouin torus",
                                "role_ja":  "低次元ユークリッド格子のブリルアン領域における赤外発散"
                            },
                            {
                                "concept_id":  "fn_fourier_series",
                                "role":  "Fourier k-space Bogoliubov commutator inequality",
                                "role_ja":  "フーリエ波数空間でのボゴリューボフ不等式評価"
                            }
                        ]
    },
    {
        "id":  "thm_1494",
        "number":  1494,
        "ref_nums":  [
                         1494
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Peierls contour low-temperature ferromagnetic phase-transition theorem",
        "title_ja":  "パイエルスの閉路（等高線）論法による低温強磁性相転移定理",
        "formula":  "d\\ge 2,\\;\\; \\beta \u003e \\beta_0 \\implies \\mathbb{P}_\\beta^+(\\sigma_0 = -1) \\le \\sum_{\\ell\\ge 4} N(\\ell)\\,e^{-2\\beta J\\ell} \\le \\sum_{\\ell\\ge 4}\\ell\\,3^\\ell e^{-2\\beta J\\ell} \u003c \\frac{1}{2}",
        "aha":  "On the d-dimensional hypercubic Ising lattice ℤ^d for every dimension d ≥ 2 (including dimensions d ≥ 3 lacking exact transfer-matrix solutions), flipping the origin spin σ₀ = −1 inside an all-(+) boundary configuration requires at least one surrounding closed domain-wall contour γ of surface size ℓ ≥ 2d costing Boltzmann weight e^{−2βJℓ}; because the combinatorial number of self-avoiding contours of size ℓ enclosing 0 grows at most exponentially as C^ℓ, choosing inverse temperature β sufficiently large makes ∑_{ℓ≥2d} (C e^{−2βJ})^ℓ \u003c 1/2, proving ⟨σ₀⟩_+ \u003e 0 and phase coexistence at low temperatures.",
        "aha_ja":  "次元 d ≥ 2 の正方・超立方格子 ℤ^d 上の強磁性イジング模型では、境界スピンをすべて +1 に固定したとき原点スピンが −1 に反転するには原点を囲む面積（2次元では周長）ℓ ≥ 2d の閉じた磁壁境界が少なくとも1つ必要となり、ボルツマン因子 e^{-2βJℓ} のエネルギー抑制を受ける。原点を囲む大きさ ℓ の閉磁壁の組合せ個数は高々指数関数的 C^ℓ にしか増大しないため、十分低温（大 β）では反転確率が 1/2 未満に抑えられ、厳密解のない3次元以上を含め自発磁化 ⟨σ₀⟩_+ \u003e 0 と複数の無限体積ギブス状態の共存が証明される。",
        "connections":  [
                            {
                                "concept_id":  "chn_gibbs_measure",
                                "role":  "Coexistence of distinct (+) and (-) infinite-volume Gibbs states",
                                "role_ja":  "低温で複数共存する無限体積ギブス測度（自発磁化）"
                            },
                            {
                                "concept_id":  "cmp_graph_cycle",
                                "role":  "Combinatorial bound ≤ 3^ℓ on dual-lattice closed cycles",
                                "role_ja":  "双対格子上の自己回避閉路（等高線）の個数評価"
                            },
                            {
                                "concept_id":  "spc_lattices",
                                "role":  "Isoperimetric surface-area energy penalty in d ≥ 2 lattices",
                                "role_ja":  "2次元以上のユークリッド格子における磁壁周長コスト"
                            },
                            {
                                "concept_id":  "chn_percolation",
                                "role":  "Suppression of droplet percolation clusters at low T",
                                "role_ja":  "反転スピン液滴クラスターの浸透抑制"
                            }
                        ]
    },
    {
        "id":  "thm_1495",
        "number":  1495,
        "ref_nums":  [
                         1495
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Yang–Baxter integrable vertex-model commuting transfer-matrix theorem",
        "title_ja":  "ヤン＝バクスター方程式と可解格子模型の転送行列可換定理",
        "formula":  "R_{12}(u-v)R_{13}(u)R_{23}(v) = R_{23}(v)R_{13}(u)R_{12}(u-v) \\implies \\bigl[T(u),\\,T(v)\\bigr] = 0",
        "aha":  "In two-dimensional statistical-mechanics vertex models and one-dimensional quantum spin chains, whenever the local Boltzmann R-matrix satisfies the cubic Yang–Baxter braiding identity R_{12}(u − v) R_{13}(u) R_{23}(v) = R_{23}(v) R_{13}(u) R_{12}(u − v) on V ⊗ V ⊗ V, intertwining across an entire periodic lattice row proves that the row-to-row transfer matrices commute ([T(u), T(v)] = 0) for all spectral parameters u, v—generating an infinite family of commuting conserved operators diagonalizable by the algebraic Bethe ansatz.",
        "aha_ja":  "2次元統計力学の頂点模型および対応する1次元量子スピン鎖において、局所ボルツマン重みを与える R 行列が三重テンソル積空間 V ⊗ V ⊗ V 上でヤン＝バクスター方程式を満たすとき、周期境界をもつ1行全体の転送行列族 T(u) は任意のスペクトル変数 u, v に対して可換（[T(u), T(v)] = 0）となる。これにより同時対角化可能な可算無限個の保存量群が生成され、2次元6頂点氷模型や1次元 XXZ スピン鎖の代数的ベーテ仮設による厳密解法を支える。",
        "connections":  [
                            {
                                "concept_id":  "str_quantum_groups",
                                "role":  "Trigonometric/rational R-matrices from quantum groups",
                                "role_ja":  "アフィン量子群の普遍R行列から得られる解"
                            },
                            {
                                "concept_id":  "chn_gibbs_measure",
                                "role":  "2D six-vertex / eight-vertex statistical-mechanics partition sum",
                                "role_ja":  "2次元頂点模型のギブス分配関数と転送行列"
                            },
                            {
                                "concept_id":  "str_tensors",
                                "role":  "Triple tensor-product braiding identity on V ⊗ V ⊗ V",
                                "role_ja":  "三重テンソル積空間 V⊗V⊗V 上の組み替え恒等式"
                            },
                            {
                                "concept_id":  "fn_operators",
                                "role":  "Mutually commuting one-parameter family [T(u), T(v)] = 0",
                                "role_ja":  "同時対角化可能な可換線形作用素族 T(u)"
                            }
                        ]
    },
    {
        "id":  "thm_1496",
        "number":  1496,
        "ref_nums":  [
                         1496
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Lieb–Robinson emergent light-cone bound for quantum spin lattices",
        "title_ja":  "リープ＝ロビンソンの量子スピン格子有効光円錐限界定理",
        "formula":  "\\bigl\\|[\\tau_t(A_X),\\,B_Y]\\bigr\\| \\le C\\,\\|A_X\\|\\,\\|B_Y\\|\\,|X|\\,\\exp\\!\\bigl(-\\mu(\\mathrm{dist}(X,Y) - v_{\\mathrm{LR}}|t|)\\bigr)",
        "aha":  "Although nonrelativistic quantum lattice Hamiltonians do not postulate Lorentz invariance or a fundamental speed of light, Lieb and Robinson proved that for any quantum spin system on a metric graph with finite-range (or exponentially decaying) bounded local interactions, the operator norm of the unequal-time Heisenberg commutator ‖[A(t), B]‖ between observables separated by lattice distance d(X, Y) decays exponentially as C exp(−μ(d(X, Y) − v_LR |t|)) outside a linear spacetime cone, establishing an emergent maximum velocity v_LR for correlation and information propagation.",
        "aha_ja":  "非相対論的な量子スピン格子系にはローレンツ不変性や光速上限が公理として課されていないが、有限到達距離（または指数減衰）の有界な局所相互作用からなるハミルトニアンのもとでは、距離 d(X, Y) だけ離れた領域に台をもつ作用素 A, B の異時刻ハイゼンベルク交換子の作用素ノルム ‖[A(t), B]‖ は線形円錐 d(X, Y) ≤ v_LR |t| の外側で指数関数的に減衰し、物質内部における相関と量子情報伝播の有効上限速度（リープ＝ロビンソン速度 v_LR）を定める。",
        "connections":  [
                            {
                                "concept_id":  "fn_cstar",
                                "role":  "Quasi-local C*-algebra dynamics τ_t on infinite spin lattice",
                                "role_ja":  "無限量子格子C*環上のハイゼンベルク時間発展自己同型"
                            },
                            {
                                "concept_id":  "cmp_qubit",
                                "role":  "Finite-velocity quantum information \u0026 correlation propagation",
                                "role_ja":  "多量子ビット系における量子情報伝播速度の上限"
                            },
                            {
                                "concept_id":  "spc_lattices",
                                "role":  "Graph/Euclidean lattice distance dist(X, Y)",
                                "role_ja":  "空間格子上の領域間距離と有効光円錐"
                            },
                            {
                                "concept_id":  "fn_operators",
                                "role":  "Operator-norm bound on unequal-time commutator [A(t), B]",
                                "role_ja":  "異時刻交換子の作用素ノルム指数減衰評価"
                            }
                        ]
    },
    {
        "id":  "thm_1497",
        "number":  1497,
        "ref_nums":  [
                         1497
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Hastings\u0027 1D gapped area-law entanglement theorem",
        "title_ja":  "ヘイスティングスの1次元ギャップ系エンタングルメント面積則定理",
        "formula":  "E_1 - E_0 \\ge \\gamma \u003e 0 \\text{ on 1D spin chain} \\implies S(\\rho_{[1,\\ell]}) = -\\mathrm{Tr}(\\rho_{[1,\\ell]}\\ln\\rho_{[1,\\ell]}) \\le C(\\gamma, d, J)",
        "aha":  "Whereas typical states in an N-qudit tensor-product Hilbert space exhibit volume-law entanglement entropy scaling linearly with subsystem length, Hastings proved by combining Lieb–Robinson propagation bounds with smooth spectral-gap filtering that the unique ground state of any one-dimensional finite-range bounded Hamiltonian with a uniform spectral gap γ = E₁ − E₀ \u003e 0 satisfies an area law: the von Neumann entanglement entropy across any cut is bounded by a constant C(γ) independent of total chain length, justifying efficient approximation by polynomial-bond-dimension Matrix Product States.",
        "aha_ja":  "N 個の局所スピンからなる多体ヒルベルト空間の一般の状態では部分系のエンタングルメント・エントロピーが部分系の体積（長さ）に比例して増大するが、基底状態と第一励起状態の間に一様なスペクトルギャップ γ \u003e 0 をもつ任意の1次元短距離局所ハミルトニアンの基底状態では、リープ＝ロビンソン限界とチェビシェフ型スペクトル射影近似を組み合わせることで任意の切断をまたぐフォン・ノイマン・エントロピーが鎖の全長に依らない定数 C(γ) 以下（面積則）に抑えられることが示され、行列積状態（MPS）による効率的近似の根拠を与える。",
        "connections":  [
                            {
                                "concept_id":  "chn_entropy",
                                "role":  "O(1) boundary bound on von Neumann entanglement entropy",
                                "role_ja":  "部分系フォン・ノイマン・エントロピーの定数上界（面積則）"
                            },
                            {
                                "concept_id":  "cmp_qubit",
                                "role":  "1D chain of local qubits / qudits",
                                "role_ja":  "局所相互作用する1次元量子ビット鎖"
                            },
                            {
                                "concept_id":  "fn_spectrum",
                                "role":  "Uniform spectral gap γ = E₁ - E₀ \u003e 0 above ground state",
                                "role_ja":  "基底状態と第一励起状態の非ゼロ・スペクトルギャップ"
                            },
                            {
                                "concept_id":  "str_tensors",
                                "role":  "Low Schmidt-rank Matrix Product State (MPS) approximability",
                                "role_ja":  "低ランク・テンソル積（行列積状態MPS）による効率近似"
                            }
                        ]
    },
    {
        "id":  "thm_1498",
        "number":  1498,
        "ref_nums":  [
                         1498
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "TKNN topological Chern Hall conductance theorem",
        "title_ja":  "TKNN量子ホール伝導度と第1チャーン数の位相的量子化定理",
        "formula":  "\\sigma_{xy} = \\frac{e^2}{h}\\sum_{n\\text{ occ.}}\\frac{i}{2\\pi}\\iint_{\\mathbb{T}^2_{\\mathrm{BZ}}}\\mathcal{F}_n(\\mathbf{k})\\,d^2k = \\frac{e^2}{h}\\,c_1 \\in \\frac{e^2}{h}\\mathbb{Z}",
        "aha":  "For non-interacting two-dimensional Bloch electrons in a periodic potential and rational magnetic flux with Fermi energy inside a spectral gap, Thouless, Kohmoto, Nightingale, and den Nijs proved that Kubo\u0027s linear-response formula expresses the transverse Hall conductivity σ_{xy} as (e²/h) times (2π)^{−1} times the integral of the occupied-band Berry curvature over the compact magnetic Brillouin 2-torus 𝕋²—an integer topological invariant equal to the first Chern number c₁ of the occupied Bloch vector bundle, remaining invariant under smooth perturbations that do not close the mobility/spectral gap.",
        "aha_ja":  "周期ポテンシャルと磁場中の2次元電子系においてフェルミ準位がバンドギャップ内に位置するとき、線形応答理論の久保公式から導かれる横ホール伝導度 σ_{xy} は、磁気ブリルアン2次元トーラス 𝕋² 上での占有ブロッホ状態束のベリー曲率積分に比例し、(e²/h) の整数倍に一致する（TKNN 公式）。この整数は複素ベクトル束の位相不変量である第1チャーン数そのものであるため、ギャップを閉じない連続的な摂動に対して不変に量子化される。",
        "connections":  [
                            {
                                "concept_id":  "spc_chern_class",
                                "role":  "Integer first Chern class c₁ of occupied Bloch bundle",
                                "role_ja":  "ブリルアン・トーラス上の占有バンド束の第1チャーン類"
                            },
                            {
                                "concept_id":  "spc_bundle_connection",
                                "role":  "Berry U(1) connection \u0026 curvature F_n(k) in momentum space",
                                "role_ja":  "運動量空間のベリー主接続と曲率2形式"
                            },
                            {
                                "concept_id":  "spc_lattices",
                                "role":  "2D Brillouin torus T² dual to periodic magnetic lattice",
                                "role_ja":  "磁気結晶格子の逆空間トーラス T²_BZ"
                            },
                            {
                                "concept_id":  "num_integers",
                                "role":  "Exact topological integer quantization immune to perturbations",
                                "role_ja":  "連続変形や摂動の下で不変に保たれる整数値量子化"
                            }
                        ]
    },
    {
        "id":  "thm_1499",
        "number":  1499,
        "ref_nums":  [
                         1499
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Callen–Welton quantum fluctuation-dissipation \u0026 Onsager reciprocal relations",
        "title_ja":  "カレン＝ウェルトンの量子揺動散逸定理とオンサーガーの相反定理",
        "formula":  "S_{AA}(\\omega) = 2\\hbar\\,\\coth\\!\\left(\\frac{\\hbar\\omega}{2k_{\\mathrm{B}}T}\\right)\\chi\u0027\u0027_{AA}(\\omega),\\qquad L_{ik}(\\mathbf{B}) = L_{ki}(-\\mathbf{B})",
        "aha":  "Spectral decomposition in the canonical Gibbs state ρ = Z^{−1} e^{−βH} proves that the equilibrium power spectral density S_{AA}(ω) of spontaneous thermal and zero-point quantum fluctuations (such as Johnson–Nyquist resistor noise or Brownian motion) is locked to the imaginary dissipative part χ\u0027\u0027_{AA}(ω) of linear response via S_{AA}(ω) = ℏ coth(βℏω/2) χ\u0027\u0027_{AA}(ω) (reducing to 2 k_B T χ\u0027\u0027/ω classically), while microscopic time-reversal symmetry enforces Onsager reciprocity L_{ik}(B) = ε_i ε_k L_{ki}(−B) across coupled irreversible transport coefficients.",
        "aha_ja":  "カノニカル熱平衡ギブス状態 ρ = Z⁻¹ e^{-βH} におけるエネルギー固有状態展開により、平衡系で自発的に生じる熱・量子ゆらぎのパワースペクトル密度（ブラウン運動や抵抗のジョンソン＝ナイキスト雑音）と微弱外場に対する線形応答感受率の散逸虚部 χ\u0027\u0027(ω) は、量子から古典極限までを結ぶ因子 ℏ coth(ℏω / 2k_B T) を介して恒等的に比例する（カレン＝ウェルトンの揺動散逸定理）。さらに微視的な時間反転対称性から、熱電効果など異種不可逆流を結ぶ線形輸送係数行列の対称性 L_{ik}(B) = ε_i ε_k L_{ki}(−B)（オンサーガーの相反定理）が導かれる。",
        "connections":  [
                            {
                                "concept_id":  "fn_hilbert_transform",
                                "role":  "Causal Kramers–Kronig pairing of reactive \u0026 dissipative χ\u0027\u0027",
                                "role_ja":  "因果応答関数の実部と散逸虚部 χ\u0027\u0027 のヒルベルト変換構造"
                            },
                            {
                                "concept_id":  "fn_fourier",
                                "role":  "Wiener–Khinchin power spectral density via Fourier transform",
                                "role_ja":  "時間相関関数のフーリエ変換による雑音パワースペクトル"
                            },
                            {
                                "concept_id":  "chn_gibbs_measure",
                                "role":  "Quantum canonical Gibbs state ρ = Z⁻¹ e^{-βH}",
                                "role_ja":  "カノニカル熱平衡ギブス分布のスペクトル分解"
                            },
                            {
                                "concept_id":  "fn_hyperbolic",
                                "role":  "Quantum-to-classical coth(ℏω/2k_BT) Bose/zero-point factor",
                                "role_ja":  "零点振動から古典 k_BT 極限までを繋ぐ双曲線余接因子 coth"
                            }
                        ]
    },
    {
        "id":  "thm_1500",
        "number":  1500,
        "ref_nums":  [
                         1500
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Jarzynski nonequilibrium work equality \u0026 Crooks fluctuation theorem",
        "title_ja":  "ジャルジンスキーの非平衡仕事等式とクルックスの揺らぎの定理",
        "formula":  "\\frac{P_{\\mathrm{F}}(W)}{P_{\\mathrm{R}}(-W)} = e^{\\beta(W - \\Delta F)} \\implies \\bigl\\langle e^{-\\beta W}\\bigr\\rangle = e^{-\\beta\\Delta F} \\implies \\langle W\\rangle \\ge \\Delta F",
        "aha":  "For a classical or quantum system initialized in canonical Gibbs equilibrium at inverse temperature β and driven arbitrarily fast out of equilibrium by a time-dependent protocol λ(t), Crooks\u0027 trajectory-reversal ratio P_F(W)/P_R(−W) = e^{β(W − ΔF)} implies Jarzynski\u0027s exact equality ⟨e^{−βW}⟩ = e^{−βΔF} relating the exponential average of nonequilibrium work W to the equilibrium Helmholtz free-energy difference ΔF—from which Jensen\u0027s convexity inequality immediately recovers the Second-Law bound ⟨W⟩ ≥ ΔF while enabling equilibrium free-energy reconstruction from irreversible single-molecule pulling experiments.",
        "aha_ja":  "逆温度 β のカノニカル熱平衡状態から出発し時間依存パラメータ λ(t) によって任意の速さで非平衡操作を受ける系において、順方向過程と時間反転過程の仕事分布比を与えるクルックスの揺らぎの定理 P_F(W)/P_R(−W) = e^{β(W − ΔF)} を積分することで、非平衡仕事 W の指数期待値が平衡ヘルムホルツ自由エネルギー差 ΔF に一致するジャルジンスキー等式 ⟨e^{-βW}⟩ = e^{-βΔF} が成り立つ。指数関数の凸性（イェンセンの不等式）から直ちに熱力学第2法則 ⟨W⟩ ≥ ΔF が従うとともに、単一生体分子の非平衡延伸実験からの平衡自由エネルギー測定の基礎を与える。",
        "connections":  [
                            {
                                "concept_id":  "chn_gibbs_measure",
                                "role":  "Initial canonical Gibbs ensemble \u0026 equilibrium ΔF",
                                "role_ja":  "初期ギブス平衡分布と平衡自由エネルギー差 ΔF"
                            },
                            {
                                "concept_id":  "chn_rand_vars",
                                "role":  "Exponential expectation ⟨e^{-βW}⟩ over fluctuating trajectories",
                                "role_ja":  "ゆらぐ非平衡軌道上の仕事確率変数の指数期待値"
                            },
                            {
                                "concept_id":  "cmp_convex_fn",
                                "role":  "Jensen\u0027s convexity inequality recovers Second Law ⟨W⟩ ≥ ΔF",
                                "role_ja":  "指数関数の凸性（イェンセン不等式）による熱力学第2法則の導出"
                            },
                            {
                                "concept_id":  "chn_kl_mutual_info",
                                "role":  "Crooks forward/reverse path-measure KL entropy production",
                                "role_ja":  "順過程と時間反転過程の経路確率比（KLエントロピー生成）"
                            }
                        ]
    },
    {
        "id":  "thm_1501",
        "number":  1501,
        "ref_nums":  [
                         1501
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Aizenman–Duminil-Copin 4D Ising \u0026 phi-fourth triviality theorem",
        "title_ja":  "アイゼンマン＝デュミニル＝コパンの4次元イジング・φ⁴臨界場のガウス自明性定理",
        "formula":  "d = 4,\\;\\; a \\to 0 \\;(\\text{continuum scaling limit}) \\implies U_4(x_1,x_2,x_3,x_4) \\to 0 \\;(\\text{Wick Gaussian free field})",
        "aha":  "Completing the dimensional classification of Euclidean scalar lattice field theories—where critical ferromagnetic Ising and φ⁴ models admit non-Gaussian interacting continuum limits for d \u003c 4 and were shown trivial for d ≥ 5 by Aizenman and Fröhlich—Aizenman and Duminil-Copin proved via logarithmic decay bounds on four-dimensional random-current percolation cluster intersections that every continuum scaling limit at the marginal upper-critical dimension d = 4 has vanishing connected four-point Ursell cumulants and satisfies Wick\u0027s theorem as a generalized free Gaussian field.",
        "aha_ja":  "ユークリッド格子上の強磁性イジング模型および単成分 φ⁴ スカラー場理論は d \u003c 4 で非ガウス的な相互作用連続極限をもち d ≥ 5 ではガウス自由場へ帰着することが知られていたが、上部臨界次元である d = 4 についても、アイゼンマンとデュミニル＝コパンはランダム電流パーコレーションにおけるクラスター交差確率の対数減衰評価を確立することで、任意の連続スケーリング極限において4点連結ウルセル相関関数が恒等的に 0 となり相互作用をもたないガウス自由場（ウィックの定理を満たす場）となることを証明した。",
        "connections":  [
                            {
                                "concept_id":  "chn_gibbs_measure",
                                "role":  "Continuum scaling limit of 4D ferromagnetic Ising/φ⁴ Gibbs measures",
                                "role_ja":  "4次元格子 φ⁴・イジング・ギブス測度の臨界連続極限"
                            },
                            {
                                "concept_id":  "chn_gaussian_process",
                                "role":  "Wick\u0027s theorem \u0026 convergence to a pure Gaussian random field",
                                "role_ja":  "高次キュムラントが消えガウス過程（自由場）へ収束する自明性"
                            },
                            {
                                "concept_id":  "chn_percolation",
                                "role":  "Random-current cluster intersection logarithmic decay in ℤ⁴",
                                "role_ja":  "4次元ランダム電流パーコレーションの交差確率対数減衰"
                            },
                            {
                                "concept_id":  "spc_lattices",
                                "role":  "Marginal upper-critical dimension d = 4 on ℤ⁴",
                                "role_ja":  "上部臨界次元となる4次元ユークリッド格子 ℤ⁴"
                            }
                        ]
    },
    {
        "id":  "thm_1502",
        "number":  1502,
        "ref_nums":  [
                         1502
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Helmholtz\u0027s vortex-tube conservation theorems",
        "title_ja":  "ヘルムホルツの渦管・渦度凍結保存定理",
        "formula":  "\\frac{D\\boldsymbol{\\omega}}{Dt} = (\\boldsymbol{\\omega}\\cdot\\nabla)\\mathbf{u},\\qquad \\nabla\\cdot\\boldsymbol{\\omega} = 0 \\implies \\Gamma_{\\mathrm{tube}} = \\iint_{S(t)}\\boldsymbol{\\omega}\\cdot d\\mathbf{S} = \\mathrm{const}",
        "aha":  "In an inviscid barotropic fluid under conservative body forces, taking the curl of Euler\u0027s momentum equation shows that the vorticity 2-form d(u^♭) is Lie-transported by the fluid flow: vortex lines move materially with fluid particles, the circulation Γ = ∮ u · dl = ∬ ω · dS is constant along every cross section of a vortex tube and invariant in time (Kelvin\u0027s theorem), and ∇ · ω = ∇ · (∇ × u) = 0 prevents any vortex tube from terminating inside the fluid, requiring it to form a closed torus or meet the boundary.",
        "aha_ja":  "保存外力を受ける非粘性バロトロピック流体では、オイラー方程式の回転をとることで渦度 2 形式が流体速度場に沿ってリー輸送されることが従う。これにより渦線は流体粒子とともに運動し、任意の渦管に沿う循環（渦度フラックス Γ）は管の断面の選び方および時間によらず一定に保たれ、さらに発散恒等式 ∇・ω = ∇・(∇ × u) = 0 から渦管は流体内部で途切れることができず閉じた輪をなすか領域境界に達する。",
        "connections":  [
                            {
                                "concept_id":  "chg_curl",
                                "role":  "Vorticity field ω = ∇ × u frozen into fluid flow",
                                "role_ja":  "流体速度の回転としての渦度ベクトル場 ω = ∇×u"
                            },
                            {
                                "concept_id":  "chg_divergence",
                                "role":  "Solenoidal identity ∇·(∇×u) = 0 forbids open vortex ends",
                                "role_ja":  "発散ゼロ恒等式 ∇·ω=0 による流体内部での渦管終端の禁止"
                            },
                            {
                                "concept_id":  "chg_navier",
                                "role":  "Zero-viscosity Euler limit of Navier–Stokes vorticity transport",
                                "role_ja":  "ナビエ＝ストークス方程式の非粘性極限（渦度輸送方程式）"
                            },
                            {
                                "concept_id":  "chg_vector_calc",
                                "role":  "Lie-dragged vorticity 2-form d(u^♭) along material flow",
                                "role_ja":  "流体変形に沿う速度余ベクトル場外微分のリー微分保存"
                            }
                        ]
    },
    {
        "id":  "thm_1503",
        "number":  1503,
        "ref_nums":  [
                         1503
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  2,
        "tier_label":  "Tier 2 · Classical",
        "tier_label_ja":  "Tier 2 · 古典数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Bernoulli\u0027s fluid streamline energy theorem",
        "title_ja":  "ベルヌーイの流線エネルギー保存の定理",
        "formula":  "(\\mathbf{u}\\cdot\\nabla)\\!\\left(\\frac{1}{2}\\|\\mathbf{u}\\|^2 + \\int\\frac{dp}{\\rho(p)} + \\Phi(\\mathbf{x})\\right) = 0",
        "aha":  "Rewriting convective acceleration via Lamb\u0027s vector identity (u · ∇)u = ∇(‖u‖²/2) − u × (∇ × u) and taking the inner product of the steady inviscid Euler momentum equation with velocity u eliminates the vortex Lamb force u × ω by orthogonality, proving that the total mechanical head ‖u‖²/2 + h(p) + Φ (kinetic energy plus pressure enthalpy plus gravitational potential) is conserved along every streamline—and is constant throughout the entire fluid domain whenever the flow is irrotational (ω = 0).",
        "aha_ja":  "流体の移流加速度項をベクトル恒等式 (u・∇)u = ∇(‖u‖²/2) − u × ω によって運動エネルギー勾配と渦力項に分解し、定常非粘性バロトロピック流の運動方程式と流速 u の内積をとると渦力項 u × ω が直交性により消去される。その結果、各流線に沿って運動エネルギー、圧力エンタルピー、および外力ポテンシャルの和 ‖u‖²/2 + h(p) + Φ が一定に保存され、さらに渦なし流（ω = 0）では流体領域全体で同一の定数となる。",
        "connections":  [
                            {
                                "concept_id":  "chg_gradient",
                                "role":  "Bernoulli head gradient orthogonal to vortex force u × ω",
                                "role_ja":  "全ベルヌーイ水頭の勾配と流線方向微分の消滅"
                            },
                            {
                                "concept_id":  "chg_curl",
                                "role":  "Irrotationality ∇×u = 0 upgrades streamline constant to global",
                                "role_ja":  "渦なし条件 ∇×u=0 による流線定数の全空間定数化"
                            },
                            {
                                "concept_id":  "chg_navier",
                                "role":  "Steady inviscid limit of fluid momentum equations",
                                "role_ja":  "流体運動方程式の定常非粘性エネルギー積分"
                            },
                            {
                                "concept_id":  "chg_ode",
                                "role":  "First integral along streamline ODE trajectories dx/ds = u",
                                "role_ja":  "流線常微分方程式に沿う第一積分（保存量）"
                            }
                        ]
    },
    {
        "id":  "thm_1504",
        "number":  1504,
        "ref_nums":  [
                         1504
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Kutta–Joukowski airfoil circulation lift \u0026 D\u0027Alembert zero-drag theorem",
        "title_ja":  "クッタ＝ジューコフスキーの翼型循環揚力定理とダランベールの無抵抗パラドックス",
        "formula":  "D\u0027 - iL\u0027 = \\frac{i\\rho_\\infty}{2}\\oint_C \\bigl(w\u0027(z)\\bigr)^2\\,dz = -i\\rho_\\infty U_\\infty\\Gamma \\implies D\u0027 = 0,\\;\\; L\u0027 = \\rho_\\infty U_\\infty\\Gamma",
        "aha":  "For steady, two-dimensional, incompressible, irrotational inviscid flow with uniform far-field velocity U_∞ around an arbitrary bounded airfoil profile, expanding the holomorphic complex velocity w\u0027(z) = U_∞ − iΓ/(2πz) + O(z^{−2}) near infinity and evaluating Blasius\u0027s contour pressure integral ∮ (w\u0027(z))² dz by Cauchy\u0027s residue theorem eliminates all higher-order profile moments—proving zero streamwise drag (D\u0027Alembert\u0027s paradox) and transverse lift per unit span L\u0027 = −ρ_∞ U_∞ Γ determined solely by free-stream density, speed, and circulation Γ.",
        "aha_ja":  "一様流 U_∞ 中に置かれた任意の有界断面翼まわりの2次元定常・非圧縮・渦なし非粘性流では、正則な複素速度 w\u0027(z) = U_∞ − iΓ/(2πz) + O(z^{-2}) をブラジウスの複素圧力積分公式に代入し無限遠方の閉曲線上で留数定理を適用すると O(z^{-2}) 以下の形状依存項がすべて消え、主流方向の抗力は 0（ダランベールのパラドックス）となり、単位翼幅あたりの揚力は翼まわりの循環 Γ のみによって L\u0027 = −ρ_∞ U_∞ Γ と定まる。",
        "connections":  [
                            {
                                "concept_id":  "fn_conformal",
                                "role":  "Joukowski conformal map from circle to cambered airfoil",
                                "role_ja":  "円柱まわり流れを翼型へ写すジューコフスキー等角写像"
                            },
                            {
                                "concept_id":  "fn_residue",
                                "role":  "Blasius contour integral evaluated via 1/z Cauchy residue",
                                "role_ja":  "ブラジウス複素線積分の 1/z 留数計算による揚力導出"
                            },
                            {
                                "concept_id":  "spc_winding",
                                "role":  "Topological circulation Γ around multiply connected wing exterior",
                                "role_ja":  "翼の外部多重連結領域を一周する循環位相量 Γ"
                            },
                            {
                                "concept_id":  "chg_harmonic_fn",
                                "role":  "Harmonic velocity potential \u0026 conjugate streamfunction",
                                "role_ja":  "調和速度ポテンシャルと共役調和流れ関数"
                            }
                        ]
    },
    {
        "id":  "thm_1505",
        "number":  1505,
        "ref_nums":  [
                         1505
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Taylor–Proudman geostrophic rotating column theorem",
        "title_ja":  "テイラー＝プラウドマンの回転流体地衡流円柱定理",
        "formula":  "\\mathrm{Ro} \\ll 1,\\; \\mathrm{Ek} \\ll 1 \\implies 2\\boldsymbol{\\Omega}\\times\\mathbf{u} = -\\frac{1}{\\rho}\\nabla p \\implies (\\boldsymbol{\\Omega}\\cdot\\nabla)\\mathbf{u} = \\mathbf{0}",
        "aha":  "In a rapidly rotating, steady, homogeneous incompressible fluid at negligible Rossby and Ekman numbers (Ro, Ek ≪ 1), linear momentum balance reduces to geostrophic equilibrium 2Ω × u = −∇p/ρ between the Coriolis force and pressure gradient; taking the curl and using incompressibility ∇ · u = 0 yields (Ω · ∇)u = 0, forcing all three velocity components to be invariant along the rotation axis and organizing flow around submerged obstacles into vertical Taylor columns.",
        "aha_ja":  "高速回転する一様非圧縮流体の定常流において移流項と粘性項が無視できる領域（低ロスビー数・低エクマン数極限）ではコリオリ力と圧力勾配が釣り合う地衡流平衡 2Ω × u = −∇p/ρ が成り立ち、両辺の回転をとって非圧縮条件 ∇・u = 0 を用いると (Ω・∇)u = 0 が導かれる。その結果、速度場は回転軸方向に変化できなくなり、水底の障害物の上方の流体までもが回転軸に平行な柱（テイラー円柱）として2次元的に一体運動する。",
        "connections":  [
                            {
                                "concept_id":  "chg_curl",
                                "role":  "Taking curl of 2Ω × u = -∇p/ρ eliminates pressure",
                                "role_ja":  "地衡流バランス式の回転をとることによる圧力項の消去"
                            },
                            {
                                "concept_id":  "chg_gradient",
                                "role":  "Coriolis force balanced against pressure gradient ∇p",
                                "role_ja":  "コリオリ力と釣り合う静水圧・水平圧力勾配"
                            },
                            {
                                "concept_id":  "chg_pde",
                                "role":  "Dimensional reduction of 3D fluid PDEs to 2D columnar flow",
                                "role_ja":  "3次元回転流体PDEから2次元柱状流れへの次元縮約"
                            },
                            {
                                "concept_id":  "str_symmetry",
                                "role":  "Emergent translational invariance along planetary spin axis Ω",
                                "role_ja":  "回転軸方向に創発する並進対称性 ∂_z u = 0"
                            }
                        ]
    },
    {
        "id":  "thm_1506",
        "number":  1506,
        "ref_nums":  [
                         1506
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  3,
        "tier_label":  "Tier 3 · Core University",
        "tier_label_ja":  "Tier 3 · 大学数学",
        "status":  "proven",
        "featured":  false,
        "title":  "Rayleigh\u0027s inflection-point \u0026 Fjørtoft\u0027s inviscid shear-flow stability theorem",
        "title_ja":  "レイリーの変曲点定理およびフィヨルトフトの非粘性せん断流安定性判定定理",
        "formula":  "\\mathrm{Im}(c) \u003e 0 \\implies \\int_{y_1}^{y_2}\\frac{U\u0027\u0027(y)}{|U(y)-c|^2}|\\phi(y)|^2\\,dy = 0 \\implies \\exists\\,y_s:\\; U\u0027\u0027(y_s)=0",
        "aha":  "In the linearized inviscid stability analysis of a parallel shear flow U(y) on [y₁, y₂] governed by Rayleigh\u0027s normal-mode equation (U − c)(φ\u0027\u0027 − k²φ) − U\u0027\u0027φ = 0, multiplying by φ̄/(U − c), integrating by parts, and taking the imaginary part yields Im(c) ∫ U\u0027\u0027(y) |φ|² / |U − c|² dy = 0, proving that an exponentially growing mode (Im c \u003e 0) requires U(y) to possess at least one inflection point U\u0027\u0027(y_s) = 0 inside the channel (Rayleigh\u0027s criterion)—and moreover requires U\u0027\u0027(y)(U(y) − U(y_s)) \u003c 0 somewhere, corresponding to a local vorticity extremum (Fjørtoft\u0027s criterion).",
        "aha_ja":  "平行せん断流 U(y) の非粘性線形安定性を記述するレイリー方程式 (U − c)(φ\u0027\u0027 − k²φ) − U\u0027\u0027φ = 0 の両辺に φ̄/(U − c) を掛けて部分積分し虚部をとると Im(c) ∫ U\u0027\u0027(y) |φ|² / |U − c|² dy = 0 が得られる。したがって指数増大する不安定固有モード（Im c \u003e 0）が存在するためには流速分布 U(y) が流路内部に変曲点 U\u0027\u0027(y_s) = 0 をもつことが必要であり（レイリーの変曲点定理）、さらに実部との結合から U\u0027\u0027(y)(U(y) − U(y_s)) \u003c 0 となる点（渦度の極大に対応）の存在が必要となる（フィヨルトフトの定理）。",
        "connections":  [
                            {
                                "concept_id":  "chg_sturm_liouville",
                                "role":  "Non-self-adjoint Rayleigh Sturm–Liouville boundary-value ODE",
                                "role_ja":  "境界値問題としてのレイリー型シュツルム＝リウヴィル方程式"
                            },
                            {
                                "concept_id":  "fn_spectrum",
                                "role":  "Absence of unstable eigenvalues Im(c) \u003e 0 without inflection",
                                "role_ja":  "変曲点不在による複素不安定固有スペクトルの排除"
                            },
                            {
                                "concept_id":  "chg_ode",
                                "role":  "Normal-mode streamfunction ODE (U-c)(ϕ\u0027\u0027-k²ϕ) - U\u0027\u0027ϕ = 0",
                                "role_ja":  "線形化擾乱流れ関数の常微分方程式"
                            },
                            {
                                "concept_id":  "chg_equilibrium_pt",
                                "role":  "Spectral stability of steady laminar shear equilibrium",
                                "role_ja":  "平行層流定常解の線形安定性判定"
                            }
                        ]
    },
    {
        "id":  "thm_1507",
        "number":  1507,
        "ref_nums":  [
                         1507
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  4,
        "tier_label":  "Tier 4 · Foundations \u0026 Duality",
        "tier_label_ja":  "Tier 4 · 基礎と双対性",
        "status":  "proven",
        "featured":  false,
        "title":  "Yudovich\u0027s 2D incompressible Euler bounded-vorticity global uniqueness theorem",
        "title_ja":  "ユドヴィッチの2次元非圧縮オイラー方程式（有界渦度）大域一意存在定理",
        "formula":  "\\omega_0 = \\partial_1 u_0^2 - \\partial_2 u_0^1 \\in L^1(\\mathbb{R}^2)\\cap L^\\infty(\\mathbb{R}^2) \\implies \\exists!\\,\\omega\\in L^\\infty\\bigl([0,\\infty);\\,L^1\\cap L^\\infty\\bigr)",
        "aha":  "In two spatial dimensions, absence of the 3D vortex-stretching term reduces the incompressible Euler equations to pure scalar vorticity transport ∂_t ω + u · ∇ω = 0, preserving every Lp norm and ‖ω(t)‖_{L^∞} = ‖ω₀‖_{L^∞}; although the Biot–Savart singular integral fails to bound ∇u in L^∞, Yudovich used the linear growth ‖∇u‖_{Lp} ≤ C p ‖ω‖_{L^∞} as p → ∞ to establish log-Lipschitz velocity regularity |u(x) − u(y)| ≤ C |x − y| ln(e/|x − y|) and applied Osgood\u0027s differential inequality to prove global-in-time existence and uniqueness of weak solutions for any bounded initial vorticity ω₀ ∈ L¹ ∩ L^∞, including discontinuous vortex patches.",
        "aha_ja":  "2次元非圧縮オイラー方程式では3次元特有の渦引き伸ばし項が存在しないためスカラー渦度は ∂_t ω + u・∇ω = 0 と移流保存され ‖ω(t)‖_{L^∞} = ‖ω₀‖_{L^∞} が保たれる。ビオ＝サバール特異積分は L^∞ 上で ∇u を有界にしないが、ユドヴィッチはカルデロン＝ジグムント評価における定数の p 線形増大 ‖∇u‖_{Lp} ≤ C p ‖ω‖_{L^∞} から流速の対数リプシッツ連続性を導きオスグッドの微分不等式を適用することで、不連続な渦パッチを含む任意の有界渦度 ω₀ ∈ L¹ ∩ L^∞ に対する弱解の大域存在と一意性を証明した。",
        "connections":  [
                            {
                                "concept_id":  "chg_pde",
                                "role":  "Global 2D Euler vorticity transport PDE ∂_t ω + u·∇ω = 0",
                                "role_ja":  "2次元非圧縮オイラー渦度輸送偏微分方程式の大域適切性"
                            },
                            {
                                "concept_id":  "fn_lp_spaces",
                                "role":  "Linear-in-p Calderón–Zygmund bound ‖∇u‖_{L^p} ≤ C p ‖ω‖_{L^∞}",
                                "role_ja":  "L^p空間における特異積分ノルム定数の p 線形評価"
                            },
                            {
                                "concept_id":  "chg_weak_deriv",
                                "role":  "Weak solutions for discontinuous bounded vortex patches",
                                "role_ja":  "不連続な渦パッチに対する弱導関数・弱解の一意性"
                            },
                            {
                                "concept_id":  "chg_curl",
                                "role":  "2D scalar vorticity curl \u0026 Biot–Savart velocity recovery",
                                "role_ja":  "2次元スカラー回転（渦度）からのビオ＝サバール速度復元"
                            }
                        ]
    },
    {
        "tier_label_ja":  "Tier 3 · 大学数学",
        "id":  "thm_1508",
        "aha":  "In an ideal perfectly conducting magnetohydrodynamic fluid (zero electrical resistivity η = 0), Ohm\u0027s law E + u × B = 0 reduces Faraday\u0027s induction equation to ∂_t B = ∇ × (u × B), showing that the closed magnetic flux 2-form is Lie-transported identically with the fluid velocity field: the magnetic flux ∬_{S(t)} B · dS across every materially advected surface S(t) is conserved in time, moving magnetic field lines with fluid elements and preserving the knot topology and magnetic helicity of linked flux tubes.",
        "ref_nums":  [
                         1508
                     ],
        "tier":  3,
        "title":  "Alfvén\u0027s frozen-in magnetic flux theorem in ideal magnetohydrodynamics",
        "featured":  false,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "status":  "proven",
        "sec_num":  35,
        "formula":  "\\partial_t \\mathbf{B} = \\nabla \\times (\\mathbf{u} \\times \\mathbf{B}) \\implies \\frac{d}{dt}\\iint_{S(t)} \\mathbf{B}\\cdot d\\mathbf{S} = 0",
        "number":  1508,
        "title_ja":  "アルヴェーンの磁束凍結定理（理想磁気流体力学のトポロジー保存）",
        "aha_ja":  "電気抵抗が 0 の完全導体理想磁気流体（理想 MHD）ではオームの法則 E + u × B = 0 から誘導方程式 ∂_t B = ∇ × (u × B) が導かれ、閉 2 形式としての磁束密度が流体速度場に沿ってリー微分不変に輸送される。その結果、流体要素とともに運動する任意の曲面 S(t) を貫く磁束 ∬_{S(t)} B・dS は時間不変に保存され、磁力線の結び目・絡み目位相と磁気ヘリシティが保たれる。",
        "tier_label":  "Tier 3 · Core University",
        "connections":  [
                            {
                                "concept_id":  "chg_curl",
                                "role_ja":  "理想MHD誘導方程式における回転作用素",
                                "role":  "Induction equation ∂_t B = curl(u × B)"
                            },
                            {
                                "concept_id":  "spc_differential_form",
                                "role_ja":  "閉2次微分形式としての磁束のリー微分輸送",
                                "role":  "Lie-derivative advection of closed magnetic 2-form"
                            },
                            {
                                "concept_id":  "spc_knot",
                                "role_ja":  "絡み合った磁束管の結び目トポロジー保存と磁気ヘリシティ",
                                "role":  "Topological invariance of linked magnetic flux tubes"
                            },
                            {
                                "concept_id":  "chg_soliton",
                                "role_ja":  "磁力線の張力を復元力とするアルヴェーン非線形孤立波",
                                "role":  "Nonlinear Alfvén \u0026 magnetosonic plasma wave propagation"
                            }
                        ]
    },
    {
        "id":  "thm_1509",
        "number":  1509,
        "ref_nums":  [
                         1509
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Tier 5 · Contemporary",
        "tier_label_ja":  "Tier 5 · 現代数学",
        "status":  "proven",
        "featured":  true,
        "title":  "Isett\u0027s proof of Onsager\u0027s 1/3-Hölder turbulent Euler dissipation theorem",
        "title_ja":  "オンサーガーの1/3ヘルダー乱流異常散逸予想に関するアイセットの定理",
        "formula":  "\\alpha \u003e \\frac{1}{3} \\implies E(t)\\equiv E(0);\\qquad \\forall\\alpha \u003c \\frac{1}{3},\\; \\exists\\,\\mathbf{u}\\in C^\\alpha_{t,x}(\\mathbb{T}^3) \\text{ weak Euler flow with } E(T) \u003c E(0)",
        "aha":  "Confirming Onsager\u0027s 1949 criterion for inviscid anomalous energy dissipation in three-dimensional Kolmogorov turbulence, weak solutions u ∈ L^∞_t C^α_x(𝕋³) of the zero-viscosity incompressible Euler equations strictly conserve kinetic energy whenever α \u003e 1/3 (Constantin–E–Titi), whereas for every Hölder exponent α \u003c 1/3 Isett proved—via De Lellis–Székelyhidi convex integration adapted from Nash–Kuiper isometric embeddings—that nontrivial compactly supported weak C^α Euler solutions exist whose kinetic energy fails to be conserved.",
        "aha_ja":  "粘性ゼロの3次元非圧縮オイラー方程式（𝕋³ 上）の弱解において、コルモゴロフ乱流スケーリングに対応するヘルダー連続指数 α = 1/3 がエネルギー保存の臨界閾値となる（オンサーガー予想）。すなわち α \u003e 1/3 の C^α 弱解では常に運動エネルギーが保存される（コンスタンティン＝E＝ティティ）一方、任意の α \u003c 1/3 に対してアイセットはナッシュ＝カイパー等長埋め込みに由来するデ・レリス＝セーケイヒディの凸積分法を発展させ、粘性項なしでも高波数カスケードによって運動エネルギーが散逸する C^α 弱解を構成した。",
        "connections":  [
                            {
                                "concept_id":  "chg_holder_fn",
                                "role":  "Sharp critical 1/3-Hölder regularity threshold C^{1/3}",
                                "role_ja":  "コルモゴロフ41年乱流則に対応する臨界 1/3 ヘルダー連続性"
                            },
                            {
                                "concept_id":  "chg_elliptic_reg",
                                "role":  "Dissipative distributional weak solutions via convex integration",
                                "role_ja":  "凸積分法（ナッシュ＝カイパー振動）で構成される散逸弱解"
                            },
                            {
                                "concept_id":  "chg_pde",
                                "role":  "3D incompressible inviscid Euler equations on T³",
                                "role_ja":  "3次元トーラス上の非圧縮オイラー偏微分方程式"
                            },
                            {
                                "concept_id":  "fn_fourier_series",
                                "role":  "Littlewood–Paley dyadic energy cascade to infinite wavenumber",
                                "role_ja":  "フーリエ高波数側へのエネルギーカスケード異常散逸"
                            }
                        ]
    },
    {
        "id":  "thm_1510",
        "number":  1510,
        "ref_nums":  [
                         1510
                     ],
        "sec_num":  35,
        "section_ja":  "数理物理・量子力学・相対論・統計物理の定理",
        "tier":  5,
        "tier_label":  "Open Conjecture",
        "tier_label_ja":  "未解決予想",
        "status":  "conjecture",
        "featured":  false,
        "title":  "3D Incompressible Euler Finite-Time Singularity Conjecture",
        "title_ja":  "3次元非圧縮オイラー方程式の滑らかな初期値からの有限時間爆発予想",
        "formula":  "\\exists\\,\\mathbf{u}_0\\in C_c^\\infty(\\mathbb{R}^3),\\; \\nabla\\cdot\\mathbf{u}_0 = 0 \\;\\text{ such that }\\; \\int_0^{T^*}\\!\\|\\nabla\\times\\mathbf{u}(t)\\|_{L^\\infty}\\,dt = \\infty \\;\\;(T^* \u003c \\infty)",
        "aha":  "For the three-dimensional incompressible inviscid Euler equations ∂_t u + (u · ∇)u + ∇p = 0, ∇ · u = 0 on all of ℝ³ without solid boundaries, it remains an open question whether smooth, finite-energy initial velocity fields u₀ ∈ C_c^∞(ℝ³) can amplify vorticity through three-dimensional vortex stretching (ω · ∇)u strongly enough to satisfy the Beale–Kato–Majda blowup criterion ∫₀^{T*} ‖ω(t)‖_{L^∞} dt = ∞ and develop a finite-time singularity (whereas finite-time blowup has been established for C^{1,α} initial data on ℝ³ by Elgindi and for smooth data in domains with boundary).",
        "aha_ja":  "境界をもたない全空間 ℝ³ 上の3次元非圧縮オイラー方程式において、コンパクト台をもつ滑らかな有限エネルギー初期速度場 u₀ ∈ C_c^∞(ℝ³) から出発した解が、3次元特有の渦引き伸ばし項 (ω・∇)u によってビール＝加藤＝マユダの爆発判定条件 ∫₀^{T*} ‖ω(t)‖_{L^∞} dt = ∞ を引き起こし有限時間で滑らかさを失う（特異点を形成する）解が存在するか否かを問う未解決予想である（ℝ³ 上の C^{1,α} 初期データに対するエルギンディの構成や境界付き領域での有限時間爆発が知られているが、全空間 ℝ³ の C^∞ 初期値問題は未解決である）。",
        "connections":  [
                            {
                                "concept_id":  "chg_sobolev",
                                "role":  "Blowup of H^s(ℝ³) Sobolev norms (s \u003e 5/2) in finite time",
                                "role_ja":  "高階ソボレフ空間 H^s(ℝ³) ノルムの有限時間爆発問題"
                            },
                            {
                                "concept_id":  "chg_curl",
                                "role":  "3D vortex stretching (ω·∇)u \u0026 Beale–Kato–Majda L^∞ curl integral",
                                "role_ja":  "3次元特有の渦度引き伸ばしと最大渦度積分の発散"
                            },
                            {
                                "concept_id":  "chg_pde",
                                "role":  "3D incompressible Euler evolution PDE on ℝ³",
                                "role_ja":  "全空間 ℝ³ 上の3次元非圧縮オイラー偏微分方程式"
                            },
                            {
                                "concept_id":  "chg_smooth_fn",
                                "role":  "Smooth compactly supported initial velocity u₀ ∈ C_c^∞(ℝ³)",
                                "role_ja":  "コンパクト台を持つ無限回滑らかな初期速度場 C_c^∞"
                            }
                        ]
    }
];