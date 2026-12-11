window.MATH_ATLAS_APPS_EXT_01 = {
  "logic_connective": {
    "essence": "Truth-functional connectives (and, or, not, xor, implies) form a functionally complete basis capable of synthesizing arbitrary discrete decision rules from elementary binary operations.",
    "essence_ja": "真理関数的な論理結合子（AND・OR・NOT・XOR・含意）は関数的に完全な基底をなし、最小限の二値演算の組み合わせから任意の複雑な離散的意思決定ルールを合成する。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Universal NAND and NOR CMOS transistor gate synthesis, XOR parity-check and adder circuits, and programmable lookup-table (LUT) routing in FPGAs.",
        "detail_ja": "NAND・NORゲートによる任意のCMOS論理回路の万能合成、XORによるパリティ検査・加算器回路、FPGAのルックアップテーブル論理配線。"
      },
      {
        "domain": "cs_algo",
        "detail": "Short-circuit boolean expression evaluation in compilers, bitwise vector SIMD masking, and conjunctive/disjunctive normal form (CNF/DNF) query rewriting.",
        "detail_ja": "コンパイラにおける短絡評価最適化、SIMDビット演算マスク処理、連言標準形（CNF）・選言標準形（DNF）へのクエリ変換。"
      },
      {
        "domain": "bio_med",
        "detail": "Synthetic genetic AND/NOR transcriptional logic gates engineered in living cells using CRISPRi and promoter-repressor cascades.",
        "detail_ja": "CRISPRiやプロモーター・リプレッサー制御を組み合わせて生細胞内に人工実装される遺伝子転写AND/NOR論理ゲート。"
      }
    ]
  },
  "logic_tautology": {
    "essence": "Tautologies capture universal logical invariances that remain valid across every conceivable valuation of unknowns, serving as the target of automated validity checking and equivalence optimization.",
    "essence_ja": "恒真式は未知変数がどのような真理値をとろうとも常に成立する普遍的論理不変量であり、自動検証における妥当性判定と論理式等価最適化の基準となる。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Co-NP tautology checking via refutation SAT solvers (verifying ¬φ is unsatisfiable) to prove hardware equivalence between specification and gate-level netlists.",
        "detail_ja": "否定 ¬φ の充足不能性をSATソルバーで示す反駁法を用いた仕様回路とゲートレベル設計の論理等価性検証。"
      },
      {
        "domain": "phys_em",
        "detail": "Hazard-free combinational circuit refactoring using De Morgan and consensus tautologies to eliminate transient voltage glitches without altering truth tables.",
        "detail_ja": "ド・モルガン則やコンセンサス恒真式を用いた組み合わせ回路のハザード除去・グリッチ防止リファクタリング。"
      },
      {
        "domain": "cs_ai",
        "detail": "Canonical Binary Decision Diagrams (ROBDDs) collapsing tautological expressions to the constant-1 terminal node in symbolic model checking.",
        "detail_ja": "二分決定グラフ（ROBDD）においてあらゆる恒真式を単一の定数1終端ノードへ一意簡約する記号モデル検査。"
      }
    ]
  },
  "logic_formal_proof": {
    "essence": "Representing reasoning as explicit syntactic derivation trees turns mathematical certainty into a finitely checkable certificate auditable by minimal mechanical kernels.",
    "essence_ja": "推論を明示的な構文的導出木として表現することで、数学的確実性を極小のプログラムカーネルで有限ステップ検証可能な「証明証書」へと変換する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Proof-carrying code (PCC), DRAT/LRAT unsatisfiability proof certificates emitted by industrial SAT solvers, and certified compilers such as CompCert.",
        "detail_ja": "証明付きコード（Proof-Carrying Code）、産業用SATソルバーが出力するDRAT/LRAT証明証書の第三者検算、形式的検証済みCコンパイラCompCert。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Machine-checked cryptographic protocol security proofs (EasyCrypt, ProVerif) guaranteeing absence of replay or man-in-the-middle derivations in TLS 1.3.",
        "detail_ja": "EasyCryptやProVerifによるTLS 1.3等の暗号プロトコル機械検証と、中間者攻撃やリプレイ攻撃の導出不可能性証明。"
      },
      {
        "domain": "cs_ai",
        "detail": "Neuro-symbolic theorem proving systems (AlphaProof) coupling neural tree search with formal natural-deduction and sequent-calculus verification kernels.",
        "detail_ja": "ニューラル木探索と自然演繹・シークエント計算の形式検証カーネルを結合した自動定理証明AI（AlphaProofなど）。"
      }
    ]
  },
  "logic_heyting_algebra": {
    "essence": "Heyting algebras model truth values as open regions of knowledge or resources where double negation need not collapse to identity, uniting intuitionistic reasoning with point-set topology.",
    "essence_ja": "ハイティング代数は二重否定が元に戻らない「開いた知識領域」として真理値を代数化し、直観主義的な構成的推論と位相空間の開集合構造を直結させる。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Locale and pointless topology theory where frames (complete Heyting algebras) generalize topological spaces without assuming points or the Axiom of Choice.",
        "detail_ja": "点集合を仮定せず完備ハイティング代数（フレーム／ロケール）によって位相空間を構成的に一般化するポイントレス位相空間論。"
      },
      {
        "domain": "cs_algo",
        "detail": "Denotational semantics of observable program properties (Smyth/Abramsky domain logic) where semi-decidable predicates correspond directly to open sets.",
        "detail_ja": "停止性のような半決定可能なプログラム性質が開集合（ハイティング代数の元）に正確に対応する領域理論・プログラム表示的意味論。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Topos approaches to quantum foundations (Isham–Döring) replacing non-distributive Birkhoff–von Neumann lattices with intuitionistic Heyting algebras of spectral presheaves.",
        "detail_ja": "量子力学の基礎づけにおけるイシャム＝デーリングのトポス量子論（非分配束の代わりにスペクトル前層のハイティング代数で物理命題を記述）。"
      }
    ]
  },
  "logic_consistency": {
    "essence": "Syntactic consistency guarantees that a system of rules, constraints, or specifications contains no hidden contradiction that could explode into arbitrary false conclusions.",
    "essence_ja": "構文的無矛盾性は、規則・制約・仕様の体系が内部に隠れた衝突を含まず、爆発律によって任意の誤った結論が導き出される破綻から守られていることを保証する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Consistency checking of avionics and railway formal specifications (B-Method, Event-B, TLA+) prior to safety-critical deployment.",
        "detail_ja": "航空管制や鉄道信号システム（パリ地下鉄自動運転等）におけるBメソッド・TLA+形式仕様の事前無矛盾性検証。"
      },
      {
        "domain": "cs_ai",
        "detail": "OWL Description Logic ontology consistency reasoning (Pellet, HermiT) detecting contradictory medical or enterprise knowledge-graph axioms.",
        "detail_ja": "医療用語体系（SNOMED CT）や大規模知識グラフにおける記述論理（OWL）オントロジーの矛盾公理自動検出。"
      },
      {
        "domain": "math_bridge",
        "detail": "Gentzen cut-elimination and ordinal analysis establishing relative consistency hierarchies among arithmetic, analysis, and set-theoretic subsystems.",
        "detail_ja": "ゲンツェンのカット除去と順序数解析による、算術・解析・集合論の部分体系間の相対的無矛盾性階層の確立。"
      }
    ]
  },
  "logic_syntactic_completeness": {
    "essence": "Syntactic completeness characterizes theories devoid of undecidable blind spots—every well-formed statement in their vocabulary is deterministically settled by the axioms.",
    "essence_ja": "構文的完全性は未決定の死角を一切持たない体系を特徴づけ、その語彙で記述されたあらゆる命題が公理から肯定または否定に確定することを意味する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Complete axiomatizations of decidable SMT background theories (linear arithmetic, bit-vectors, arrays) enabling push-button automated program verification.",
        "detail_ja": "SMTソルバーの背景理論（線形算術・ビットベクトル等）における完全公理化と完全自動プログラム検証への応用。"
      },
      {
        "domain": "math_bridge",
        "detail": "Transfer principle (Lefschetz principle) across algebraically closed fields of a fixed characteristic p via syntactic completeness of ACF_p.",
        "detail_ja": "固定標数 p の代数閉体理論 ACF_p の完全性に基づくレフシェッツの移行原理（標数0の複素幾何命題と代数体命題の移行）。"
      },
      {
        "domain": "econ_fin",
        "detail": "Complete epistemic and preference axiom systems in decision theory characterizing rational choice representations without ambiguous incomparable pairs.",
        "detail_ja": "意思決定理論における選好・認識公理系の完全性と、曖昧な判定不能対を残さない合理的効用表現の特徴づけ。"
      }
    ]
  },
  "logic_provability_pred": {
    "essence": "Internalizing 'provability' as a formal Σ₁ predicate inside arithmetic itself turns meta-mathematical reflection, modal provability logic (GL), and self-referential limits into exact algebra.",
    "essence_ja": "「証明可能であること」自体を算術内部の Σ₁ 述語として内在化することで、自己言及の限界や証明可能性様相論理（GL）を厳密な代数計算へと昇華させる。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Solovay's arithmetical completeness of Gödel–Löb modal logic GL (□(□φ → φ) → □φ), capturing every universal law of formal provability.",
        "detail_ja": "ゲーデル＝レープ様相論理 GL（□(□φ → φ) → □φ）による算術的証明可能性述語の普遍的法則の完全特徴づけ。"
      },
      {
        "domain": "cs_algo",
        "detail": "Typed metaprogramming, staged compilation, and reflective tactic engines (Lean 4 metaprogramming) where syntax quotes and checks proofs internally.",
        "detail_ja": "型付きメタプログラミングやLean 4の反射的タクティクエンジンにおける、構文引用と証明可能性の内部検証。"
      },
      {
        "domain": "econ_fin",
        "detail": "Program equilibrium in algorithmic game theory (Tennenholtz / Löb's theorem agents) where mutually inspecting source codes sustain cooperative equilibria.",
        "detail_ja": "アルゴリズム的ゲーム理論の「プログラム均衡」（互いのソースコードの証明可能性を検査し合うエージェント間のレープ協調均衡）。"
      }
    ]
  },
  "logic_subset": {
    "essence": "Subset inclusion encodes logical implication extensionally: refining a specification shrinks the subset of admissible states, turning constraint strengthening into geometric containment.",
    "essence_ja": "部分集合の包含関係は論理的含意を外延的に表現する。条件を強めるほど許容状態の集合は部分集合へと絞り込まれ、仕様詳細化が幾何学的な包含へと翻訳される。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "SQL WHERE-clause predicate filtering, behavioral subtyping (Liskov Substitution Principle where subtype value sets refine supertype contracts), and access-control scope hierarchies.",
        "detail_ja": "SQLのWHERE句によるレコード絞り込み、リスコフの置換原則に基づく部分型（サブタイプ）階層、アクセス権限スコープの包含制御。"
      },
      {
        "domain": "bio_med",
        "detail": "Nested clinical trial inclusion/exclusion patient cohorts and phylogenetic clade nesting in evolutionary taxonomy.",
        "detail_ja": "臨床試験の組み入れ・除外基準による階層的コホート抽出と、進化系統分類学における単系統群（クレード）の入れ子構造。"
      },
      {
        "domain": "econ_fin",
        "detail": "Budget sets within consumption spaces shrinking under regulatory or liquidity constraints, and event containment implying monotonic probability bounds P(A) ≤ P(B).",
        "detail_ja": "予算制約・流動性制約による実行可能ポートフォリオ領域の包含縮小と、事象包含 A ⊆ B に伴う確率の単調性評価。"
      }
    ]
  },
  "logic_set_algebra": {
    "essence": "Fields of sets provide the minimal finite-operation event algebra on which finitely additive probabilities, database range queries, and Constructive Solid Geometry operate cleanly.",
    "essence_ja": "集合体は有限回の和・積・補演算で閉じた事象代数の基本単位を与え、有限加法的確率、データベース範囲検索、立体形状演算の正確な土台となる。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Carathéodory extension starting from pre-measures on elementary fields of interval/cylinder sets to construct full Lebesgue and Wiener measures.",
        "detail_ja": "区間や筒集合がなす初等的な集合体上の前測度から出発し、カラテオドリの拡張によってルベーグ測度やウィーナー測度を構成する基盤。"
      },
      {
        "domain": "eng_signal",
        "detail": "Constructive Solid Geometry (CSG) in 3D CAD/ray-tracing engines representing mechanical parts as closed set-algebra trees of half-spaces and cylinders.",
        "detail_ja": "3D CADやレイトレーシングにおいて機械部品を半空間や円柱の和・積・差の集合体演算木として厳密表現するCSGモデリング。"
      },
      {
        "domain": "cs_algo",
        "detail": "Roaring Bitmaps and compressed inverted-index set algebras executing billion-element union/intersection/difference analytics in memory.",
        "detail_ja": "Roaring Bitmap等の圧縮ビットマップ索引を用い、数億要素の和・積・差の集合体演算をメモリ上で高速実行する検索・分析エンジン。"
      }
    ]
  },
  "logic_borel_set": {
    "essence": "Borel sets form the universal measurable arena of continuous science—vast enough to include every limit of continuous observations while remaining completely immune to pathological non-measurable paradoxes.",
    "essence_ja": "ボレル集合は連続的な観測と極限操作で作られるあらゆる事象を包含しつつ、非可測集合の病的な破綻を完全に免れる、現代科学の標準的な可測事象空間である。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Standard Borel spaces serving as the canonical foundation of Kolmogorov probability theory, conditional expectations, and ergodic decomposition on Polish spaces.",
        "detail_ja": "標準ボレル空間としてコルモゴロフ確率論、正則条件付き確率分布の存在、およびエルゴード分解を支える解析的基盤。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Projection-valued measures (PVMs) and positive operator-valued measures (POVMs) assigning self-adjoint quantum measurement operators to Borel subsets of the real energy/position spectrum.",
        "detail_ja": "量子力学のスペクトル分解においてエネルギーや位置の実数ボレル部分集合に射影作用素を対応させる射影値測度（PVM）・POVM。"
      },
      {
        "domain": "eng_signal",
        "detail": "Stochastic filtering (Kalman–Bucy and particle filters) tracking state distributions over Borel σ-algebras of continuous state and trajectory spaces.",
        "detail_ja": "連続状態空間および軌道空間のボレル σ-加法族上で事後確率分布の時間発展を追跡するカルマンフィルタ・粒子フィルタ。"
      }
    ]
  },
  "logic_analytic_set": {
    "essence": "Analytic sets capture existential projections of Borel constraints ('there exists a witness trajectory y'), remaining universally measurable despite escaping the Borel sets.",
    "essence_ja": "解析集合はボレル条件の存在射影（「ある証人軌道 y が存在して〜」）を正確に捉え、ボレル集合の枠を超えながらもなお普遍可測性を保つ絶妙な階層をなす。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Measurable selection theorems (Yankov–von Neumann–Aumann) on analytic graphs enabling dynamic programming and optimal stochastic control policies.",
        "detail_ja": "解析集合グラフ上の可測選択（ヤンコフ＝フォン・ノイマン＝オーマン選択）による確率動的計画法と最適制御政策の可測な構成。"
      },
      {
        "domain": "math_bridge",
        "detail": "Classification of isomorphism problems in functional analysis and operator algebras where orbit equivalence relations form analytic subsets of Polish spaces.",
        "detail_ja": "関数解析や作用素環の分類問題において、同型関係や軌道同値関係がポーランド空間の直積内の解析集合として現れる複雑度解析。"
      }
    ]
  },
  "logic_projective_set": {
    "essence": "Projective sets correspond to multi-round alternating game and optimization quantifiers (∃y ∀z …) over continuous spaces, linking topological game determinacy to higher set-theoretic axioms.",
    "essence_ja": "射影集合は連続空間上の多段階の交互量化（∃y ∀z …、すなわち無限ゲームの必勝戦略の存在）に対応し、ゲームの決定性と巨大基数公理を結びつける。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Infinite two-player ω-automata synthesis games (Church's synthesis problem for reactive controllers) governed by Borel and projective determinacy.",
        "detail_ja": "リアクティブ制御器の自動合成（チャーチの合成問題・ωオートマトン無限ゲーム）における必勝戦略の存在保証と決定性。"
      },
      {
        "domain": "math_bridge",
        "detail": "Martin–Steel Projective Determinacy under Woodin cardinals guaranteeing Lebesgue measurability and the Baire property for all projective subsets of ℝ.",
        "detail_ja": "ウディン基数の存在から導かれる射影決定性（マルティン＝スティール）により、実数のすべての射影集合がルベーグ可測性とベールの性質を持つことの保証。"
      }
    ]
  },
  "logic_filter": {
    "essence": "Filters unify topological convergence of arbitrary spaces, 'almost everywhere' asymptotic neighborhoods, and coherent logical belief sets under one simple intersection-closed structure.",
    "essence_ja": "フィルターは一般位相空間における極限収束、漸近的な「十分先の近傍」、および整合的な知識集合を、有限共通部分で閉じた単一の明快な構造で統一する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Henri Cartan's filter convergence replacing sequential limits in non-first-countable infinite-dimensional functional analysis and topological vector spaces.",
        "detail_ja": "点列では極限を捉えきれない無限次元関数空間・位相ベクトル空間において、アンリ・カルタンのフィルター収束が与える普遍的な極限理論。"
      },
      {
        "domain": "cs_algo",
        "detail": "Eventual consistency and quorum intersection filters in distributed systems ensuring any two read/write quorums overlap in at least one live replica.",
        "detail_ja": "分散合意システムにおけるクォーラム集合族（任意の2つのクォーラムが空でない共通部分を持つフィルター的構造）によるデータ整合性保証。"
      }
    ]
  },
  "logic_ultrafilter": {
    "essence": "Ultrafilters act as decisive two-valued voting measures over arbitrary index sets, powering compactness proofs, social-choice impossibility theorems, and Ramsey colorings.",
    "essence_ja": "超フィルターは任意の添字集合上の白黒決着をつける0-1多数決測度として働き、コンパクト性証明、社会選択理論の不可能性解析、ラムゼー彩色を駆動する。",
    "items": [
      {
        "domain": "econ_fin",
        "detail": "Kirman–Sondermann ultrafilter characterization of Arrow's Impossibility Theorem: every Pareto-consistent IIA social welfare aggregator corresponds to an ultrafilter (reducing to a single dictator when the voter set is finite).",
        "detail_ja": "アローの不可能性定理の超フィルター特徴づけ（有限有権者では単項超フィルター＝独裁者に帰着し、無限世代モデルでは自由超フィルターが非独裁的集計を可能にする）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Stone–Čech compactification βℕ (the space of ultrafilters on ℕ) where idempotent ultrafilters yield Hindman's finite-sums theorem in additive combinatorics.",
        "detail_ja": "自然数上の超フィルター空間としてのストーン＝チェフ・コンパクト化 βℕ と、冪等超フィルターによるハインドマンの有限和定理の簡潔な証明。"
      },
      {
        "domain": "phys_thermo",
        "detail": "Thermodynamic infinite-volume limits and Banach limits constructed along free ultrafilters on ℕ.",
        "detail_ja": "自然数上の自由超フィルターに沿った極限操作によるバナッハ極限および統計力学の無限体積熱力学極限の構成。"
      }
    ]
  },
  "logic_cartesian_prod": {
    "essence": "Cartesian products assemble independent degrees of freedom into joint multi-dimensional state spaces, relational tables, and tensor index grids.",
    "essence_ja": "直積集合は独立な自由度を組み合わせて多次元の結合状態空間、関係データベースの直積表、およびテンソル添字格子を構成する基本演算である。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Codd's relational database algebra (CROSS JOIN product of attribute domains), product automata in concurrent system verification, and multi-axis array indexing.",
        "detail_ja": "コッドの関係データベースモデル（属性ドメインの直積とCROSS JOIN）、並行システムの直積オートマトン検証、多次元配列の添字空間。"
      },
      {
        "domain": "phys_classical",
        "detail": "Configuration spaces Q₁ × Q₂ and phase spaces Q × P combining position and momentum degrees of freedom of multi-body mechanical systems.",
        "detail_ja": "多体力学系の各自由度を束ねる配位空間 Q₁ × Q₂ や、位置と運動量を組にする相空間 Q × P の直積構成。"
      },
      {
        "domain": "econ_fin",
        "detail": "Joint strategy profile spaces S₁ × S₂ × ⋯ × Sₙ in multi-agent strategic games where payoffs map the Cartesian product of individual actions to utilities.",
        "detail_ja": "n人ゲームの戦略プロファイル空間 S₁ × ⋯ × Sₙ（各プレイヤーの個別行動集合の直積上で利得関数が定義される舞台）。"
      }
    ]
  },
  "logic_binary_relation": {
    "essence": "Binary relations provide the bare-metal mathematical representation of directed graphs, state transitions, database tables, and nondeterministic mappings.",
    "essence_ja": "二項関係は有向グラフ、状態遷移系、関係データベース、非決定性写像のすべてを最も純粋な形で記述する離散構造の共通言語である。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Kripke transition structures in temporal-logic model checking (CTL/LTL), graph adjacency matrices, and Tarski relational algebra in program verification.",
        "detail_ja": "時相論理モデル検査（CTL/LTL）におけるクリプキ状態遷移関係、有向グラフの隣接表現、タルスキ関係代数によるプログラム検証。"
      },
      {
        "domain": "cs_ai",
        "detail": "Knowledge-graph triples (subject, relation, object) encoding billion-edge relational facts for entity linking and graph neural networks.",
        "detail_ja": "知識グラフの三つ組 (主語, 二項関係, 目的語) による大規模事実表現とグラフニューラルネットワーク推論。"
      },
      {
        "domain": "econ_fin",
        "detail": "Weak preference relations x ≽ y in microeconomic consumer theory and social choice prior to imposing completeness or transitivity assumptions.",
        "detail_ja": "ミクロ経済学や社会選択理論において効用関数を導入する以前の最も基礎的な選好二項関係 x ≽ y。"
      }
    ]
  },
  "logic_quotient_set": {
    "essence": "Taking a quotient set collapses redundant representations and gauge symmetries into single canonical states, constructing new mathematical and physical spaces by gluing.",
    "essence_ja": "商集合をとる操作は冗長な表現やゲージ対称性を単一の標準状態へと畳み込み、「貼り合わせ」によって新しい数学的・物理的空間を生み出す。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Gauge-orbit quotient configuration spaces A / G in electromagnetism and Yang–Mills theory identifying vector potentials that yield identical physical fields.",
        "detail_ja": "電磁気学やヤン＝ミルズ理論において、同じ物理場を与えるゲージ変換で移り合うポテンシャルを同一視したゲージ軌道商空間 A / G。"
      },
      {
        "domain": "cs_algo",
        "detail": "DFA state minimization (Myhill–Nerode quotient by observational indistinguishability), Union-Find connected components, and SQL GROUP BY aggregation.",
        "detail_ja": "マイヒル＝ネロード同値関係による有限オートマトン最小化（商状態空間）、Union-Findデータ構造、SQLのGROUP BY集計。"
      },
      {
        "domain": "math_bridge",
        "detail": "Construction of integers ℤ from ℕ×ℕ, rationals ℚ from ℤ×ℤ*, modular rings ℤ/nℤ, L^p spaces modulo null sets, and topological orbifolds/manifolds.",
        "detail_ja": "自然数からの整数 ℤ・有理数 ℚ の構成、剰余環 ℤ/nℤ、零集合で割った L^p 関数空間、および位相多様体の貼り合わせ構成。"
      }
    ]
  },
  "logic_partial_order": {
    "essence": "Partial orders formalize concurrency, causality, and dependency whenever independent events need not occur in a single global clock sequence.",
    "essence_ja": "半順序は独立な出来事が単一の全順序時計に縛られない状況における「因果関係」「前後依存」「並行性」を正確に定式化する。",
    "items": [
      {
        "domain": "phys_relativity",
        "detail": "Causal structure (M, ≪, ≤) of Lorentzian spacetime: events inside the future light cone are causally ordered while spacelike-separated events are incomparable (causal set quantum gravity).",
        "detail_ja": "ローレンツ時空の光円錐因果構造（時間的・光的未来は順序づけられ、空間的に離れた事象は比較不能となる半順序、および因果集合量子重力）。"
      },
      {
        "domain": "cs_algo",
        "detail": "Lamport's 'happened-before' causal partial order and vector clocks in distributed systems, Git DAG commit histories, and Makefile/build-system dependency scheduling.",
        "detail_ja": "分散システムにおけるランポートの「happened-before」因果半順序とベクタクロック、Gitコミット履歴DAG、ビルドシステムの依存解決。"
      },
      {
        "domain": "econ_fin",
        "detail": "Pareto dominance partial order over multi-objective engineering designs and economic allocations where trade-off frontiers form maximal elements.",
        "detail_ja": "多目的最適化および厚生経済学におけるパレート優越半順序と、トレードオフ境界としてのパレートフロント。"
      }
    ]
  },
  "logic_antichain": {
    "essence": "Antichains measure the intrinsic width of mutual independence or conflict inside a partial order—determining maximum parallelism in scheduling and cardinal preservation in forcing.",
    "essence_ja": "反鎖は半順序内部における相互独立性または相互排他性の「横幅」を測り、スケジューリングの最大並列度や強制法の基数保存性を決定する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Maximum parallel task width in DAG multiprocessor scheduling (Dilworth's theorem equating maximum antichain size to minimum sequential chain partition) and antichain algorithms for automata universality.",
        "detail_ja": "マルチプロセッサDAGスケジューリングにおける最大並列実行幅（ディルワース双対性）と、非決定性オートマトン包含判定の高速反鎖アルゴリズム。"
      },
      {
        "domain": "phys_relativity",
        "detail": "Maximal acausal slices (Cauchy-like spacelike hypersurface analogs) in discrete causal-set spacetime models represented as maximal antichains.",
        "detail_ja": "離散的な因果集合（Causal Set）時空モデルにおいて「同時刻の空間スライス」を表す極大反鎖（空間的分離事象群）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Sperner antichain families of subsets (where no codeword subset contains another) in optical orthogonal codes and conflict-free access policies.",
        "detail_ja": "どの部分集合も他の部分集合を含まないシュペルナー反鎖族を用いた無衝突符号設計とアクセス制御ポリシー。"
      }
    ]
  },
  "logic_lattice": {
    "essence": "Lattices guarantee canonical least-upper-bound mergers and greatest-lower-bound intersections, powering fixed-point static code analysis, distributed CRDTs, and concept mining.",
    "essence_ja": "束は任意の2状態の最小上界（合流）と最大下界（共通情報）の一意存在を保証し、静的プログラム解析の不動点反復や分散データ同期を支える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Cousot–Cousot Abstract Interpretation (compiler static analysis computing Tarski fixed points on abstract value lattices) and Conflict-free Replicated Data Types (join-semilattice CRDTs in geo-distributed databases).",
        "detail_ja": "抽象解釈によるコンパイラ静的解析（束上のタルスキ不動点計算）と、結果整合性を無衝突で保証する分散データベースのCRDT（結び半束）。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Denning's lattice model of information-flow security labels (Top Secret ≥ Secret ≥ Public) enforcing non-interference in secure operating systems.",
        "detail_ja": "機密レベルと部門カテゴリの束構造を用いて不正な情報漏洩フローを型レベルで阻止するデニングの情報流セキュリティモデル。"
      },
      {
        "domain": "cs_ai",
        "detail": "Formal Concept Analysis (Galois connection concept lattices) discovering hierarchical object-attribute clusters in explainable data mining.",
        "detail_ja": "形式概念分析（ガロア接続による概念束）を用いた対象・属性データの階層的知識クラスタ発見。"
      }
    ]
  },
  "logic_boolean_algebra": {
    "essence": "Boolean algebras provide the exact algebraic calculus of classical bivalent events, switching networks, and bit-level computation.",
    "essence_ja": "ブール代数は古典的な二値事象、スイッチング論理回路、およびビットレベル計算を支配する完全対称な代数計算体系を与える。",
    "items": [
      {
        "domain": "phys_em",
        "detail": "Claude Shannon's switching-circuit synthesis, EDA logic minimization (Espresso heuristic minimizer), and synchronous VLSI microprocessor datapaths.",
        "detail_ja": "シャノンのスイッチング回路理論から現代のEDA論理合成（Espresso最小化）・VLSIマイクロプロセッサ設計に至るデジタル工学の根幹。"
      },
      {
        "domain": "cs_algo",
        "detail": "64-bit / AVX-512 bitboard representations in chess/shogi engines, Boolean SAT solving, and masked SIMD predicate execution on GPUs.",
        "detail_ja": "チェスや将棋AIにおける64ビット盤面（ビットボード）高速演算、SATソルバー、GPUのマスク付きSIMD並列実行。"
      },
      {
        "domain": "math_bridge",
        "detail": "Measure algebras (Borel sets modulo null sets) forming complete Boolean algebras at the interface of probability theory, ergodic theory, and random forcing.",
        "detail_ja": "ボレル集合族を零集合で割った「測度代数」が完備ブール代数をなし、確率論・エルゴード理論・ランダム実数強制法を結ぶ架け橋。"
      }
    ]
  },
  "logic_suslin_tree_def": {
    "essence": "Suslin trees test the exact boundary of whether countably narrow chain/antichain constraints uniquely pin down the real continuum ℝ or admit exotic uncountable counterexamples.",
    "essence_ja": "ススリン木は、可算鎖条件などの順序的条件だけで実数直線 ℝ が一意に特徴づけられるか、それとも異質な非可算反例が生じるかの境界を照射する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Suslin's Problem on characterizing (ℝ, <) without separability: a Suslin line exists if and only if a Suslin tree exists (provable under V = L/◊, refuted under MA(ℵ₁)).",
        "detail_ja": "可分性の仮定なしに実数直線 (ℝ, <) を順序特徴づけできるかというススリンの問題（ススリン直線とススリン木の同値性、◊原理とMA(ℵ₁)による独立性）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Counterexamples to productive countable chain conditions in general topology: the square X × X of a ccc Suslin space can fail to be ccc.",
        "detail_ja": "一般位相空間論における可算鎖条件（ccc）の直積非保存性：ススリン直線 X は ccc を満たすにもかかわらず直積 X × X で ccc が崩れる現象。"
      }
    ]
  },
  "logic_well_order": {
    "essence": "Well-orderings guarantee a canonical 'next minimal step' across arbitrary infinite domains, powering termination proofs of complex algorithms, Gröbner bases, and transfinite recursion.",
    "essence_ja": "整列順序は任意の無限領域において「最小の元」と「次の段階」の存在を保証し、複雑なアルゴリズムの停止性証明、グレブナー基底計算、超限再帰を支える。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Lexicographic and multiset well-orderings (Dershowitz–Manna, Knuth–Bendix term rewriting orders) proving guaranteed termination of nested loops and symbolic rewrite systems.",
        "detail_ja": "辞書式整列順序や多重集合順序（クヌース＝ベンディックス項書き換え順序）を用いた複雑な入れ子ループや記号書き換え系の停止性自動証明。"
      },
      {
        "domain": "math_bridge",
        "detail": "Monomial well-orderings (lex, grevlex) in Buchberger's Gröbner basis algorithm enabling algorithmic elimination in computational algebraic geometry and robotics kinematics.",
        "detail_ja": "計算代数幾何とロボット逆運動学を解くグレブナー基底（ブッフベルガー法）における単項式整列順序（辞書式・次数逆辞書式順序）。"
      }
    ]
  },
  "logic_limit_ordinal": {
    "essence": "Limit ordinals mark qualitative phase transitions where finitely iterated processes stabilize only at infinite horizons, separating successor steps from continuity stages in transfinite recursion.",
    "essence_ja": "極限順序数は有限回の反復では到達できない無限の集積節目を印づけ、超限再帰における「1歩進める後続段階」と「これまでの極限を束ねる連続段階」を切り分ける。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Fixpoint convergence of non-ω-continuous static analyses and transfinite game value iterations stabilizing at countable limit ordinals ω·k or ε₀.",
        "detail_ja": "ω回では収束せず ω+1 段目以降の極限順序数で初めて不動点に達する非連続抽象解釈・無限ゲーム値反復アルゴリズム。"
      },
      {
        "domain": "math_bridge",
        "detail": "Cantor–Bendixson derivative ranks of closed topological spaces and Gentzen's limit ordinal ε₀ measuring the exact proof-theoretic strength of Peano Arithmetic.",
        "detail_ja": "閉集合の孤立点を削り続けるカントール＝ベンディクソン導来列の極限段階と、ペアノ算術の無矛盾性を測るゲンツェンの極限順序数 ε₀。"
      }
    ]
  },
  "logic_forcing_poset": {
    "essence": "Forcing posets turn incomplete, incrementally refined partial knowledge into an algebraic order—linking Cohen's independence proofs directly to intuitionistic Kripke/Beth semantics.",
    "essence_ja": "強制半順序は段階的に精密化される「未完成の部分情報」を順序代数化し、コーエンの独立性証明と直観主義のクリプキ時間発展モデルを統一する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Cohen, Random, Sacks, and Mathias forcing posets tailoring cardinal invariants of the continuum in set-theoretic analysis and measure theory.",
        "detail_ja": "コーエン半順序・ランダム実数半順序・サックス半順序などを用いた連続体濃度周辺の基数不変量（チホノフ空間・ルベーグ測度特性）の精密制御。"
      },
      {
        "domain": "cs_algo",
        "detail": "Step-indexed Kripke logical relations and guarded recursion in programming-language semantics modeling mutable heap state as a poset of future world extensions.",
        "detail_ja": "プログラミング言語意味論におけるステップ添字付きクリプキ論理関係（ヒープメモリの将来的拡張を強制半順序的な世界遷移としてモデル化）。"
      }
    ]
  },
  "logic_generic_filter": {
    "essence": "A generic filter meets every definable dense obligation without satisfying any accidental extra equations—acting as an unbiased forcing witness across ground-model properties.",
    "essence_ja": "ジェネリックフィルターは基底モデル内で定義可能なあらゆる稠密条件を満たしつつ偶発的な特殊関係を一切持たない、偏りのない汎用的な拡張対象として振る舞う。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Baire Category Theorem as countable forcing (Rasiowa–Sikorski lemma): intersecting countably many dense open sets produces comeager generic trajectories inside Polish spaces.",
        "detail_ja": "ベールのカテゴリー定理（ラシオワ＝シコルスキ構成）による可算個の稠密集合すべてと交わるジェネリック点の構成と典型軌道解析。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Conceptual parallel in Generic Group and Random Oracle security models where adversaries see only black-box generic properties devoid of accidental algebraic shortcuts.",
        "detail_ja": "暗号理論のジェネリック群モデル・ランダムオラクルモデルとの構造的対応（偶発的な代数ショートカットを一切持たない汎用オラクル環境での安全性証明）。"
      }
    ]
  },
  "logic_ccc_poset": {
    "essence": "The countable chain condition bounds mutually incompatible alternatives to at most countably many, bridging measure algebras, separable-like product topologies, and cardinal-preserving forcing.",
    "essence_ja": "可算鎖条件（ccc）は互いに衝突する選択肢を可算個以下に抑え込み、有限測度代数、直積位相空間の分離性、および基数を潰さない穏やかな強制拡大を結びつける。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Every finite measure algebra (such as Lebesgue measurable subsets of [0,1] modulo null sets) satisfies ccc because at most countably many disjoint sets can have positive measure.",
        "detail_ja": "確率測度代数における可算鎖条件（互いに素で正の確率を持つ事象は高々可算個しか存在できないという測度論の基本制約）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Iterated finite-support ccc forcing (Solovay–Tennenbaum) constructing models of Martin's Axiom + ¬CH without collapsing ℵ₁.",
        "detail_ja": "有限台反復 ccc 強制法（ソロヴェイ＝テネンバウム）による、ℵ₁ 以上の基数を一切崩壊させないマーティンの公理モデルの構成。"
      }
    ]
  },
  "logic_cardinal": {
    "essence": "Cardinals classify pure structural size across finite and transfinite domains, determining dimension invariants of Hilbert/vector spaces and the expressive capacity of languages.",
    "essence_ja": "基数は有限から超限にわたる純粋な「規模の不変量」を与え、無限次元ベクトル空間・ヒルベルト空間の基底次元や言語の表現容量を一意に分類する。",
    "items": [
      {
        "domain": "phys_quantum",
        "detail": "Separable Hilbert spaces (orthonormal basis cardinality ℵ₀) vs. non-separable Hilbert spaces in continuous quantum field representations and polymer loop quantum gravity.",
        "detail_ja": "標準量子力学の可分ヒルベルト空間（正規直交基底の基数 ℵ₀）と、ループ量子重力や連続無限自由度系に現れる非可分ヒルベルト空間の分類。"
      },
      {
        "domain": "math_bridge",
        "detail": "Hamel dimension and orthonormal Hilbert dimension classifying vector spaces and Hilbert spaces completely up to isomorphism by a single cardinal number.",
        "detail_ja": "ハメル基底およびヒルベルト正規直交基底の濃度（単一の基数）による任意のベクトル空間・ヒルベルト空間の完全な同型分類。"
      }
    ]
  },
  "logic_uncountable_set": {
    "essence": "Uncountability marks the chasm where discrete finite-string naming runs out: most real numbers, functions, and infinite bitstreams are algorithmically unnameable and uncomputable.",
    "essence_ja": "非可算性は有限記号列による名前付けが枯渇する境界を示す。実数や無限ビット列の大半は有限のプログラムで記述不可能な計算不能対象であることが濃度の差から即座に従う。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Existence of uncomputable functions and undecidable languages proven instantly because programs form a countable set (ℵ₀) while languages P(Σ*) form an uncountable set (2^{ℵ₀}).",
        "detail_ja": "すべてのプログラムの集合は可算（ℵ₀）である一方、判定問題（言語）の集合は非可算（2^{ℵ₀}）であることから直ちに従う計算不能問題の存在証明。"
      },
      {
        "domain": "eng_signal",
        "detail": "Quantization and Nyquist–Shannon sampling theory bridging uncountable continuous-time analog amplitude spaces to countable discrete digital representations.",
        "detail_ja": "非可算な連続値・連続時間のアナログ信号空間から可算・離散なデジタル表現へ橋を架ける標本化（サンプリング）と量子化理論。"
      }
    ]
  },
  "logic_continuum_card": {
    "essence": "Continuum cardinality 2^{ℵ₀} reveals that 1D lines, n-D Euclidean spaces ℝⁿ, and infinite binary tree paths 2^ω all carry the exact same raw information capacity—driving space-filling curves and real coding.",
    "essence_ja": "連続体濃度 2^{ℵ₀} は1次元直線・n次元空間 ℝⁿ・無限二進列空間 2^ω が集合として全く同じ情報容量を持つことを暴き、空間充填曲線や連続体符号化を可能にする。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Hilbert and Morton (Z-order) space-filling curves exploiting |ℝ| = |ℝ²| = |ℝ³| to linearize multi-dimensional spatial GIS databases and GPU texture caches.",
        "detail_ja": "|ℝ| = |ℝ²| = |ℝ³| = 2^{ℵ₀} に根ざすヒルベルト曲線・Z階数（モートン）空間充填曲線を用いたGIS空間データベース索引とGPUキャッシュ局所化。"
      },
      {
        "domain": "math_bridge",
        "detail": "Borel isomorphism theorem guaranteeing that all uncountable Polish spaces (ℝⁿ, C([0,1]), Hilbert cube [0,1]^ω) are Borel-isomorphic with cardinality 𝔠 = 2^{ℵ₀}.",
        "detail_ja": "ボレル同型定理により ℝⁿ・連続関数空間 C([0,1])・ヒルベルト立方体などすべての非可算ポーランド空間が同じ濃度 2^{ℵ₀} と同一のボレル構造を共有する普遍性。"
      }
    ]
  },
  "logic_regular_cardinal": {
    "essence": "Regular cardinals provide self-contained closure horizons that cannot be breached by fewer small operations—underpinning locally presentable categories and transfinite small-object arguments.",
    "essence_ja": "正則基数は「κ未満個の小さな操作では決して外へはみ出さない」強固な閉包境界を与え、局所表示可能圏やホモトピー論の小対象議論の土台となる。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Gabriel–Ulmer locally κ-presentable categories and Quillen's small-object argument in algebraic topology / model categories requiring κ-filtered colimits over a regular cardinal κ.",
        "detail_ja": "代数トポロジー（モデル圏の小対象議論）や局所 κ-表示可能圏において、正則基数 κ に沿った κ-フィルター余極限が保証する関手の構成と閉包性。"
      },
      {
        "domain": "cs_algo",
        "detail": "Scott continuity (ω-accessible functors for the first regular cardinal ℵ₀) governing recursive domain equations in programming language semantics.",
        "detail_ja": "最小の無限正則基数 ℵ₀ に対応する ω-フィルター余極限保存性（スコット連続性）による再帰的データ型の領域方程式求解。"
      }
    ]
  },
  "logic_club_set": {
    "essence": "Club sets capture 'eventual closure' of transfinite approximations—the exact locus of ordinals α where an expanding hierarchy catches its own tail and becomes an elementary submodel.",
    "essence_ja": "閉非有界集合（Club）は超限近似列が「自分自身のしっぽに追いついて閉じる」不動点の軌跡を捉え、反射原理と初等部分構造の生成を司る。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Reflection Theorems in ZFC: for any finite list of formulas, the ordinals α < κ where V_α (or H_κ-filtrations) reflects truth form a club set, enabling ZFC proofs without global models.",
        "detail_ja": "ZFCの反映原理：有限個の論理式の真理をそのまま反映する階層添字 α の集合がClub集合をなすことから、全体のモデルを仮定せずに部分モデルを構成する手法。"
      },
      {
        "domain": "math_bridge",
        "detail": "Diagonal intersection of club sets yielding normal measures and diamond (◊) guessing sequences in infinite combinatorics and Whitehead's abelian group problem.",
        "detail_ja": "Club集合の対角線共通部分とダイヤモンド列（◊）を用いた無限アーベル群論（シェラーによるホワイトヘッド問題の独立性解決）への応用。"
      }
    ]
  },
  "logic_inaccessible_cardinal": {
    "essence": "Inaccessible cardinals supply Grothendieck universes U = V_κ closed under power sets and arbitrary U-indexed limits/colimits—allowing category theory and algebraic geometry to manipulate 'the category of all small sets' safely.",
    "essence_ja": "到達不能基数はべき集合と小さな極限・余極限で完全に閉じたグロタンディーク宇宙 V_κ を与え、「すべての小さい集合の圏」を矛盾なく扱う現代代数幾何の基盤となる。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Grothendieck Universes in SGA 4 / Stacks Project and Lean 4's cumulative universe hierarchy Type u (modeled set-theoretically by countably many inaccessible cardinals).",
        "detail_ja": "グロタンディーク代数幾何（SGA 4）のエタール・トポス構成および証明支援系 Lean 4 の型宇宙階層 Type u の集合論的無矛盾性モデル。"
      },
      {
        "domain": "math_bridge",
        "detail": "Solovay's model built by Lévy-collapsing an inaccessible cardinal to ω₁, proving it is consistent with ZF + DC that every subset of ℝ is Lebesgue measurable.",
        "detail_ja": "到達不能基数のレヴィ崩壊によって構成されるソロヴェイのモデル（「実数のすべての部分集合がルベーグ可測である」世界とZF+従属選択公理の無矛盾性）。"
      }
    ]
  },
  "logic_measurable_cardinal": {
    "essence": "Measurable cardinals cross a profound phase transition in set theory: admitting non-trivial elementary embeddings j : V → M forces V ≠ L and guarantees regularity for analytic sets.",
    "essence_ja": "可測基数は宇宙全体の非自明な自己初等埋め込み j : V → M を生み出す大きな転換点であり、構成可能宇宙 L を超えて解析的実数集合の秩序を保証する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Scott's theorem (∃ measurable cardinal ⇒ V ≠ L and 0# exists) and Martin's proof of Analytic (Σ¹₁) Game Determinacy from a measurable cardinal.",
        "detail_ja": "可測基数の存在から導かれる 0#（ゼロ・シャープ）の存在と解析集合（Σ¹₁）無限ゲームの必勝戦略決定性（マルティンの定理）。"
      },
      {
        "domain": "math_bridge",
        "detail": "Ulam–Banach measure problem: showing that extending a finite σ-additive measure defined on all subsets of a set X requires X to have measurable-cardinal size.",
        "detail_ja": "バナッハ＝ウラムの測度問題：集合 X のすべての部分集合上で定義された連続的確率測度が存在するための濃度限界の特徴づけ。"
      }
    ]
  },
  "logic_math_induction": {
    "essence": "Mathematical induction converts local step-invariance (0 and n → n+1) into global certainty over unbounded discrete time, serving as the core proof rule of loops, protocols, and dynamic algorithms.",
    "essence_ja": "数学的帰納法は「初期状態」と「1ステップ遷移の不変性」という2つの局所検査から、任意に長い離散時間全体にわたる正しさを保証するアルゴリズム検証の中核図式である。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Hoare-logic loop invariants, k-induction hardware model checking of CPU pipelines, and structural induction over ASTs and recursive lists.",
        "detail_ja": "ホーア論理のループ不変条件による正当性検証、CPUパイプラインの k-帰納法モデル検査、抽象構文木（AST）上の構造的帰納法。"
      },
      {
        "domain": "cs_crypto",
        "detail": "Inductive security invariants over arbitrary message rounds in distributed consensus (Paxos, Raft) and blockchain state-transition protocols.",
        "detail_ja": "分散コンセンサス（Paxos・Raft）やブロックチェーン状態遷移において、任意のラウンド数 n にわたり安全性不変条件が崩れないことの帰納的証明。"
      },
      {
        "domain": "econ_fin",
        "detail": "Backward and forward induction establishing subgame-perfect equilibria and Bellman optimality equations across multi-period dynamic games.",
        "detail_ja": "多期間動学ゲームおよび動的計画法（ベルマン方程式）における部分ゲーム完全均衡の帰納的導出。"
      }
    ]
  },
  "logic_axiom_of_choice": {
    "essence": "The Axiom of Choice licenses simultaneous global selection across infinitely many local alternatives, unlocking fundamental existence theorems in functional analysis, algebra, and topology alongside counterintuitive decompositions.",
    "essence_ja": "選択公理は無限個の選択肢からの一斉選択を許すことで、関数解析・抽象代数・位相空間の基本存在定理を一挙に成立させる一方、非可測集合などの非構成的現象も生み出す。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Existence of bases for all vector spaces, maximal ideals in all non-zero rings (Krull), Tychonoff compactness of arbitrary product spaces, and Hahn–Banach functional extension.",
        "detail_ja": "任意のベクトル空間の基底存在、任意の環の極大イデアル存在（クルル）、無限直積空間のチホノフ・コンパクト性、ハーン＝バナッハ拡張の基礎。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Hahn–Banach separation constructing pure quantum states (GNS construction on C*-algebras) vs. Vitali/Banach–Tarski non-measurable sets motivating restriction to Borel observables.",
        "detail_ja": "C*環上の量子状態構成（GNS構成とハーン＝バナッハ分離）を支える一方、ヴィタリ集合・バナッハ＝タルスキー分割を通じて物理的可観測量をボレル集合へ制限する根拠を与える。"
      },
      {
        "domain": "econ_fin",
        "detail": "Infinite-horizon social welfare aggregation and existence of competitive equilibria in infinite-dimensional commodity spaces (Bewley / Aliprantis–Brown).",
        "detail_ja": "無限期間・無限次元商品空間における一般均衡価格（ハーン＝バナッハ分離超平面）の存在理論。"
      }
    ]
  },
  "logic_cumul_hierarchy": {
    "essence": "Stratifying sets into ordinal-ranked stages V_α eliminates circular self-membership at the root while providing a universal rank metric for induction over arbitrary mathematical objects.",
    "essence_ja": "集合を順序数ランクごとの階層 V_α に層別化することで、自己帰属の循環矛盾を根絶しつつ、あらゆる数学的対象の「階層ランク」による整礎帰納法を可能にする。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Scott's trick defining canonical set representatives of equivalence classes (such as cardinalities or isomorphism types) without the Axiom of Choice by taking elements of minimal rank α.",
        "detail_ja": "選択公理を使わずに最小ランク α の要素だけを切り出して同値類（濃度や同型類）を集合として代表させる「スコットのトリック」。"
      },
      {
        "domain": "cs_algo",
        "detail": "Hereditarily finite sets V_ω serving as the exact mathematical universe of nested JSON/tree data structures, finite state-charts, and Ackermann bit-encoding.",
        "detail_ja": "第 ω 階層である遺伝的有限集合 V_ω が、入れ子JSONデータや有限木構造全体とアッカーマン符号化で1対1対応する離散データモデル。"
      }
    ]
  },
  "logic_constructible_l": {
    "essence": "Gödel's Constructible Universe L demonstrates that restricting set formation strictly to first-order definability yields an austere canonical inner universe where Choice, GCH, and fine combinatorial principles all hold.",
    "essence_ja": "構成可能宇宙 L は集合生成を一階定義可能性のみに絞ることで、選択公理・一般連続体仮説・微細構造組合せ原理がすべて同時に成立する標準内部宇宙を与える。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Relative consistency proof Con(ZF) ⇒ Con(ZFC + GCH), ensuring that invoking Choice or the Continuum Hypothesis can never introduce a contradiction if ZF itself is consistent.",
        "detail_ja": "ZFが無矛盾であれば選択公理と一般連続体仮説を加えても決して矛盾が生じないこと（Con(ZF) ⇒ Con(ZFC + GCH)）の歴史的証明。"
      },
      {
        "domain": "math_bridge",
        "detail": "Jensen's fine structure theory of L (□_κ and ◊ principles) resolving open classification problems in infinite abelian groups, general topology, and inner model theory.",
        "detail_ja": "イェンセンによる L の微細構造理論（□や◊などの組合せ原理）を用いた無限アーベル群・位相空間論の未解決問題の解明。"
      }
    ]
  },
  "logic_elem_substructure": {
    "essence": "Elementary substructures provide small, tractable snapshots of vast mathematical universes that preserve the truth of every first-order statement without distortion.",
    "essence_ja": "初等部分構造は巨大な数学宇宙の中から切り出された「歪みのない縮小スナップショット」であり、すべての一階命題の真偽を100%そのまま保存する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Real algebraic numbers ℝ_alg ≼ ℝ and complex algebraic numbers ℚ̄ ≼ ℂ forming countable elementary substructures of the uncountable real and complex fields.",
        "detail_ja": "実代数的数体 ℝ_alg ≼ ℝ および代数的数体 ℚ̄ ≼ ℂ が、非可算な実数体・複素数体の「可算な初等部分構造」をなし計算機代数での厳密計算を可能にする事実。"
      },
      {
        "domain": "math_bridge",
        "detail": "Countable elementary submodels M ≼ H_θ used in set-theoretic topology and combinatorics to reduce uncountable arguments to transparent countable closures.",
        "detail_ja": "集合論的位相空間論や無限組合せ論において、巨大な H_θ の可算初等部分モデル M ≼ H_θ をとることで非可算な議論を見通しよく簡約する標準技法。"
      }
    ]
  },
  "logic_definable_set": {
    "essence": "Definable sets unify algebraic varieties, semialgebraic regions, and logical database views by tracking what geometry survives projections (existential quantifiers) and Boolean operations.",
    "essence_ja": "定義可能集合は代数多様体・半代数的集合・データベースビューを統合し、射影（存在量化）とブール演算のもとでどのような幾何学的形状が保たれるかを追跡する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Codd's Theorem in database theory: relational calculus (first-order definable sets over finite database structures) has the exact same expressive power as SQL relational algebra.",
        "detail_ja": "データベース理論のコッドの定理：有限構造上の一階定義可能集合（関係論理）とSQLの基本関係代数が全く同じ表現力を持つことの基礎づけ。"
      },
      {
        "domain": "cs_ai",
        "detail": "O-minimal definable sets (ℝ_{an,exp}) guaranteeing that neural network activation landscapes (piecewise-linear, sigmoid, exponential) have finitely many connected components and tame gradient flows.",
        "detail_ja": "o-極小構造における定義可能集合論（ℝ_{an,exp}）により、深層学習の損失関数が病的な無限振動を起こさず確率的勾配降下法が収束することの数学的保証。"
      },
      {
        "domain": "math_bridge",
        "detail": "Constructible sets (Chevalley's theorem in algebraic geometry) and semialgebraic sets (Tarski–Seidenberg) closing polynomial geometry under projection maps.",
        "detail_ja": "代数幾何のシュヴァレー構成可能集合および実代数幾何の半代数的集合（タルスキ＝ザイデンベルグ）における射影閉包性。"
      }
    ]
  },
  "logic_qe_def": {
    "essence": "Quantifier elimination compiles high-level existential and universal specifications (such as testing whether a collision trajectory exists under arbitrary bounded disturbances) into direct quantifier-free algebraic inequalities.",
    "essence_ja": "量化記号消去は「あらゆる外乱に対し衝突軌道が存在するか否か」といった高水準の量化仕様を、量化子を含まない直接的な代数不等式へと変換する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Cylindrical Algebraic Decomposition (CAD) in Mathematica/Maple/Z3 and Cooper's integer QE algorithm powering SMT solvers and hybrid cyber-physical safety verification (KeYmaera X).",
        "detail_ja": "円筒代数的分解（CAD）やクーパー法によるSMTソルバー（Z3）および自動運転・航空機衝突回避システム（KeYmaera X）の形式的安全領域計算。"
      },
      {
        "domain": "phys_classical",
        "detail": "Exact workspace singularity analysis and inverse-kinematics solvability regions of multi-joint robotic manipulators via real polynomial quantifier elimination.",
        "detail_ja": "多関節ロボットアームの可到達作業空間と特異点回避条件を実多項式の量化記号消去によって厳密な不等式領域として導出する運動学解析。"
      }
    ]
  },
  "logic_logical_type": {
    "essence": "Complete logical types package an infinite consistent stream of constraints into a single ideal point, letting mathematicians reason cleanly about generic, transcendental, or infinitesimal elements before building an extension model.",
    "essence_ja": "完全型は無限個の整合的な制約条件を1つの「理想点」としてパッケージ化し、拡大モデルを具体的に作る前から超越元や無限小元の振る舞いを精密に制御する。",
    "items": [
      {
        "domain": "math_bridge",
        "detail": "Exact equivalence between complete n-types over a field K in ACF and prime ideals of K[x₁,…,xₙ] (scheme-theoretic generic points of Spec K[x̄]).",
        "detail_ja": "代数閉体理論 ACF における体 K 上の完全 n-型と多項式環 K[x₁,…,xₙ] の素イデアル（グロタンディークのスキーム Spec K[x̄] の生成点）の美しい1対1対応。"
      },
      {
        "domain": "math_bridge",
        "detail": "Morley rank and stability theory classifying complete types over models to prove Mordell–Lang and Manin–Mumford diophantine finiteness results (Hrushovski).",
        "detail_ja": "完全型のモーリー階数と安定性理論を駆使したフルショフスキによるモーデル＝ラング予想（数論幾何の有理点・ねじれ点有限性）の証明。"
      }
    ]
  },
  "logic_homogeneous_str": {
    "essence": "Ultrahomogeneous structures exhibit maximal local-to-global symmetry, turning infinite-domain constraint satisfaction problems into decidable finite-template algebra.",
    "essence_ja": "超均質構造は局所同型が常に全体対称性へ伸びる極限の対称性を持ち、無限領域上の制約充足問題（CSP）を有限テンプレートの代数へと還元させる。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Infinite-domain Constraint Satisfaction Problems (Bodirsky–Pinsker temporal and spatial reasoning over (ℚ, <) and Allen's interval algebra) classified via polymorphism clones of ultrahomogeneous templates.",
        "detail_ja": "時間・空間推論AI（有理数順序 (ℚ, <) やアレン区間代数上の無限領域制約充足問題）の計算複雑度を、超均質構造の多態性クローンで分類する理論。"
      },
      {
        "domain": "math_bridge",
        "detail": "Kechris–Pestov–Todorčević (KPT) correspondence linking extreme amenability of topological automorphism groups Aut(M) of ultrahomogeneous structures directly to finite structural Ramsey theory.",
        "detail_ja": "超均質構造の自己同型群 Aut(M) の極端従順性（位相力学系）と有限構造ラムゼー理論が同値であることを結ぶ KPT 対応。"
      }
    ]
  },
  "logic_type": {
    "essence": "Static formal types eliminate entire categories of runtime failures and logical paradoxes at compile time by making well-formedness an intrinsic syntactic invariant of every expression.",
    "essence_ja": "形式的な型システムは構成の正当性をすべての式の構文的不変量とすることで、実行時バグや自己言及の矛盾を計算実行前のコンパイル段階で根絶する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Type safety (progress and preservation) in modern programming languages (Rust, Haskell, TypeScript, OCaml) preventing null-pointer dereferences, data races, and memory corruption.",
        "detail_ja": "Rust・Haskell・TypeScript等の現代プログラミング言語における型安全性（進行定理と保存定理）によるメモリ破壊やデータ競合のコンパイル時排除。"
      },
      {
        "domain": "phys_quantum",
        "detail": "Linear type systems (Girard's linear logic types where resources cannot be silently duplicated or discarded) enforcing the quantum No-Cloning Theorem in quantum programming languages (Quipper, QWire).",
        "detail_ja": "変数の複製と破棄を型レベルで禁止する線形型システムを用い、量子複製不可能定理（No-Cloning）をコンパイル時に強制する量子プログラミング言語設計。"
      }
    ]
  },
  "logic_function_type": {
    "essence": "Function types A → B treat transformations themselves as first-class composable values while mirroring logical implication A ⇒ B through the Curry–Howard isomorphism.",
    "essence_ja": "関数型 A → B は変換処理そのものを自由に合成・受け渡しできる第一級データとして扱うと同時に、カリー＝ハワード同型を通じて論理の含意 A ⇒ B と完全に一体化する。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Higher-order functional programming (map, fold, currying A × B → C ≅ A → (B → C)), Hindley–Milner polymorphic type inference, and automatic differentiation combinators.",
        "detail_ja": "高階関数プログラミング（map・fold・カリー化同型）、ヒンドリー＝ミルナー多相型推論、および機械学習フレームワークの自動微分コンビネータ。"
      },
      {
        "domain": "cs_ai",
        "detail": "Montague formal semantics in computational linguistics assigning compositional function types (e → t, (e → t) → t) to natural-language verbs, quantifiers, and modifiers.",
        "detail_ja": "計算言語学のモンタギュー形式意味論における、動詞・量化詞・修飾語への合成的関数型（個体 e と真理値 t からなる高階関数型）の割り当て。"
      }
    ]
  },
  "logic_identity_type": {
    "essence": "Intensional identity types elevate equality from a mere silent assertion into a structured mathematical object carrying transport rules, symmetries, and higher topological paths.",
    "essence_ja": "内包的同一性型は「等しさ」を単なる判定結果から、構造の輸送規則・対称変換・高次の連続変形（ホモトピー道）を担う豊かな数学的対象へと引き上げる。",
    "items": [
      {
        "domain": "cs_algo",
        "detail": "Generalized Algebraic Data Types (GADTs) and equality-witness coercion (Refl / Eq a b) in Lean, Coq, Agda, and Haskell enabling zero-overhead type-safe casts and verified invariants.",
        "detail_ja": "Lean・Coq・AgdaおよびHaskellのGADTにおける等式証人型（Refl）を用いた型安全なキャストと、配列境界チェック不要の検証済みコード生成。"
      },
      {
        "domain": "math_bridge",
        "detail": "Synthetic homotopy theory computing fundamental groups π₁(S¹) ≅ ℤ and higher homotopy groups of spheres purely from iterated identity types Id(Id_A(a,b), p, q).",
        "detail_ja": "反復された同一性型 Id(Id_A(a,b), p, q) を高次ホモトピー群とみなし、円周の基本群 π₁(S¹) ≅ ℤ などを純粋に型理論内部で構成的に計算する総合ホモトピー論。"
      }
    ]
  }
};
