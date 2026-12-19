// A/B/C 三条 MCM 主线的深度内容与选题诊断。
// 内容结构固定，新增题目/训练任务时直接往数组里追加即可。
export const TRACK_ORDER = ['A', 'B', 'C'];

export const TRACKS = {
  A: {
    id: 'A',
    letter: 'A',
    code: 'MCM · Problem A',
    name: '连续型建模',
    en: 'Continuous Modeling',
    tagline: '用方程描述“世界如何随时间变化”',
    color: 'var(--accent)',
    soft: 'var(--accent-soft)',
    essence: 'A 题关心的是机制：某个量如何随时间、空间或状态连续变化。你要写出状态方程、说明变化率由什么驱动，再用数据估计参数并验证。它更像“用数学写一篇带证据的物理解释”，而不是把历史数据拟合一条曲线。',
    coreQuestion: '什么机制在驱动变化？把它写成方程后，能否解释、预测并经受扰动？',
    fit: ['喜欢追问“为什么”，愿意从机制出发推导', '微积分、微分方程不排斥，愿意处理单位与量纲', '能接受参数估计、数值求解和“结果不完美但有解释”', '享受把一个简单模型逐步扩展成系统模型'],
    notFit: ['看到推导和符号就头疼，只想套现成算法', '只愿意做数据拟合，不想解释机制', '希望答案是唯一精确值，而不是区间与情景'],
    skills: [
      { name: '微积分与微分方程', level: '核心', why: '写清状态变量、变化率、平衡点与稳定性。' },
      { name: '数值方法', level: '核心', why: '欧拉法、RK4、scipy.integrate.solve_ivp，能检查步长与误差。' },
      { name: '参数估计', level: '核心', why: '从文献、规格书或数据中给参数一个可辩护的范围。' },
      { name: '量纲分析与守恒', level: '重要', why: '避免单位混乱；用守恒/平衡关系检查方程是否荒唐。' },
      { name: '敏感性 / 稳定性', level: '重要', why: '说明结论对哪些参数最敏感、在什么条件下失效。' },
      { name: '科学绘图', level: '基础', why: '相图、时间序列、情景对比、参数热图。' },
    ],
    models: ['一阶/二阶 ODE 与方程组', 'SIR/SEIR、种群、传热、电池 SOC 等机理模型', 'PDE 与扩散/波动（慎用，需理由）', '系统动力学与反馈回路', '蒙特卡洛与情景模拟', '参数拟合 + 残差/校准检查'],
    tools: ['Python: scipy, numpy, matplotlib', 'MATLAB / Simulink（可选）', 'Desmos 做快速直觉检查', 'LaTeX / Word 排版'],
    past: [
      {
        year: 2026,
        title: 'Modeling Smartphone Battery Drain',
        titleCn: '智能手机耗电建模',
        what: '为锂离子电池建立连续时间模型，输出 SOC(t) 与剩余可用时间；考虑屏幕、CPU、网络、GPS、后台、温度与老化，做敏感性分析与用户/系统建议。',
        how: '先写 dSOC/dt = −P_total(t, SOC, T, age) / E_eff 的 baseline，再逐项加入耗电机制；用规格书/公开测量估参；对不同使用情景积分到 SOC=0；用参数扰动和情景比较说明哪些因素最要紧。题目明确：只做离散曲线拟合或黑箱机器学习不满足要求。',
        watch: '不要把“连续时间”写成“按分钟采样的回归”；不要忽略温度与老化的耦合；单位（%/h、W、Wh）要统一。',
      },
      {
        year: 2025,
        title: 'Testing Time: The Constant Wear on Stairs',
        titleCn: '楼梯磨损与年代推断',
        what: '根据楼梯磨损形态推断使用频率、方向偏好、并行人数，并在给定年代/使用信息时判断磨损是否一致、能否推断修缮与材料来源。',
        how: '把磨损看成长期人流作用下的累积过程：先建单次踩踏磨损—使用频率—时间的关系，再考虑方向与并行造成的空间分布；用可测量的几何量反演参数；讨论可识别性（哪些结论数据根本支持不了）。',
        watch: '这题很容易写成“拍脑袋公式”。需要明确测量方案、参数来源与不确定性；不要忽略“非破坏、低成本”的约束。',
      },
    ],
    prepPlan: [
      { day: 'Day 1', task: '把“变化率 = 输入 − 输出”用到三个生活系统：手机电量、热水杯、传播过程。', output: '3 个方程草图 + 变量/单位表' },
      { day: 'Day 2', task: '用 solve_ivp 解一个 ODE，比较欧拉法与 RK4，改变步长看误差。', output: '一张步长—误差图' },
      { day: 'Day 3', task: '精读 2026 A 题；写出 baseline 方程与 6 个可扩展项。', output: '1 页模型蓝图' },
      { day: 'Day 4', task: '做参数估计：从公开规格/论文中找 3 个参数，给出范围与来源。', output: '参数表（值/范围/来源）' },
      { day: 'Day 5', task: '实现电池 baseline：固定功率、变功率、温度折减三种情景。', output: 'SOC(t) 与 time-to-empty 图' },
      { day: 'Day 6', task: '做一次全局敏感性：至少 3 个参数同时扰动，找出最敏感因素。', output: '龙卷风图或热图 + 结论' },
      { day: 'Day 7', task: '写 3 页技术备忘：模型、结果、局限、建议；请队友只挑逻辑漏洞。', output: '3 页 PDF + 问题清单' },
    ],
    pitfalls: [
      { wrong: '只做曲线拟合，没有机制方程。', right: '先写清 dSOC/dt 或等价的连续时间关系，数据只用于估参与验证。' },
      { wrong: '一上来就上 PDE / 深度学习。', right: 'baseline 能解释主要现象后，再判断新项是否必要。' },
      { wrong: '参数来源不写、单位不统一。', right: '每个参数有值、单位、范围、来源；方程两边量纲一致。' },
      { wrong: '敏感性只做“±10% 重算一遍”。', right: '说明哪个参数最影响结论、在什么阈值会翻转结论、这对建议意味着什么。' },
    ],
    diagnostic: '你更适合 A：你对“机制、变化率、方程”有耐心，愿意用模型解释现象，而不是只追求预测分数。',
    firstPaper: { year: 2026, track: 'A', label: '2026 A 手机耗电' },
    starterProject: '用 6 小时做一个“手机耗电 baseline”：写出方程、估 4 个参数、比较 3 种情景、给 3 条建议。',
    resourceIds: ['r_bili_2027', 'r_bili_2026a', 'r_mit1803', 'r_3b1b_de', 'r_matlab', 'r_bili_sensitivity'],
  },
  B: {
    id: 'B',
    letter: 'B',
    code: 'MCM · Problem B',
    name: '离散型建模',
    en: 'Discrete Modeling',
    tagline: '在约束与选择之间，设计一套可执行的方案',
    color: 'var(--teal)',
    soft: 'var(--teal-soft)',
    essence: 'B 题通常围绕“怎么安排、怎么分配、怎么调度、怎么选”展开：对象是离散的（人、船、材料、设施、任务），核心是约束、权衡与情景。好的 B 题论文像一份能落地的方案书：模型给出决策，敏感性说明方案稳不稳，Memo/Letter 告诉决策者怎么执行。',
    coreQuestion: '决策变量是什么、约束是什么、目标是什么？当现实不完美时，方案还成立吗？',
    fit: ['喜欢做规划、排程、资源分配、路径与网络问题', '对“约束—目标—权衡”敏感，能把现实规则翻译成数学条件', '愿意做情景设计与成本/时间核算，注重可执行性', '写作时擅长给决策者写 Memo / Letter'],
    notFit: ['讨厌繁琐的约束和单位换算，只想推漂亮公式', '不愿做情景比较，只想要一个“最优解”', '不关心方案能否落地，只想堆算法'],
    skills: [
      { name: '线性/整数规划', level: '核心', why: 'LP/MILP 是 B 题的通用语言：变量、目标、约束。' },
      { name: '图论与网络模型', level: '重要', why: '路径、匹配、网络流、选址与连通性。' },
      { name: '离散事件 / 蒙特卡洛模拟', level: '核心', why: '处理排队、故障、随机到达与多阶段流程。' },
      { name: '情景设计与敏感性', level: '核心', why: '题目常要求“不完美条件”“不同方案”“环境 impact”。' },
      { name: '成本 / 时间 / 产能核算', level: '核心', why: 'B 题的结果必须能算账、能排期、能检查可行性。' },
      { name: 'Memo / Letter 写作', level: '重要', why: '把技术结果翻译成决策建议，而不是复制摘要。' },
    ],
    models: ['线性规划 / 混合整数规划', '网络流、最短路、匹配、选址', '排队论与库存模型', '离散事件仿真、系统动力学', '多目标权衡与情景分析', '鲁棒/随机优化（进阶）'],
    tools: ['Python: scipy.optimize, PuLP / OR-Tools', 'SimPy / 自写蒙特卡洛', 'Excel Solver / OpenSolver（快速原型）', 'NetworkX 做图与网络', 'draw.io / Matplotlib 做流程图与甘特图'],
    past: [
      {
        year: 2026,
        title: 'Creating a Moon Colony Using a Space Elevator System',
        titleCn: '太空电梯与月球殖民地物流',
        what: '为 2050 年起建设 10 万人月球殖民地运输 1 亿吨材料，比较太空电梯、传统火箭、两者混合三种方案的成本与时间线；考虑故障/摆动、运营后一年用水、环境影响，并写 1 页建议信。',
        how: '先做物料平衡：总需求 = 年运力 × 年数 × 可用率；分别估太空电梯与火箭的单位成本、发射节奏、基地容量；建立混合整数/情景模型比较三方案；对故障率、运力、成本做敏感性；把水需求作为额外货物纳入同一运输模型。',
        watch: '单位是“公吨/年”和“公吨”，别把 1 亿吨和 17.9 万吨/年算错；三种情景的定义要严格；Letter 要给出明确推荐与条件。',
      },
      {
        year: 2025,
        title: 'Managing Sustainable Tourism',
        titleCn: '可持续旅游管理（朱诺市）',
        what: '为阿拉斯加朱诺建立可持续旅游模型，考虑游客量、收入、过度拥挤、基础设施与环保支出反馈；做敏感性分析，迁移到另一个过度旅游目的地，并写 1 页备忘录。',
        how: '定义决策变量（游客上限、税费、配额、推广投入等）与目标（社区净收益/可持续性），写清约束（承载能力、财政、生态）；把额外收入按规则回流到保护与基础设施；做情景比较与敏感性；迁移时说明参数与约束如何变化。',
        watch: '不要只写“收税越多越好”；要说明支出如何反馈、谁承担成本、哪些因素最重要；Memo 不是摘要的复制。',
      },
    ],
    prepPlan: [
      { day: 'Day 1', task: '把 2026 B 题改写成“决策变量 / 目标 / 约束 / 情景”四列表。', output: '1 页问题结构化表' },
      { day: 'Day 2', task: '用 scipy 或 PuLP 解一个 3 变量的小型生产/运输规划，并写出对偶含义（可选）。', output: '可运行脚本 + 最优方案' },
      { day: 'Day 3', task: '做一次产能—时间核算：给定年运力与总需求，算完工时间与瓶颈。', output: '时间线图 + 瓶颈说明' },
      { day: 'Day 4', task: '给模型加不确定性：故障率/可用率扰动，做 1000 次蒙特卡洛。', output: '完工时间分布图' },
      { day: 'Day 5', task: '设计三种情景（乐观/基准/保守），写清每个情景的假设差异。', output: '情景对比表' },
      { day: 'Day 6', task: '读一篇 O 奖或优秀论文的 B 题结构，列出它的模型链与图表。', output: '结构拆解卡' },
      { day: 'Day 7', task: '写 1 页 Letter：推荐哪个方案、在什么条件下改选、最大风险是什么。', output: '1 页决策信' },
    ],
    pitfalls: [
      { wrong: '只给一个“最优解”，不做情景与稳健性。', right: 'B 题的现实感来自情景：基准、保守、乐观，以及关键参数翻转点。' },
      { wrong: '目标函数写得漂亮，约束却漏掉产能/预算/时间。', right: '先列可行性约束，再谈优化；解出来先检查是否真的可执行。' },
      { wrong: '单位混乱，数量级不合理。', right: '做量纲与数量级 sanity check；把关键换算写在模型假设里。' },
      { wrong: 'Memo/Letter 只是把摘要换个语气。', right: 'Memo 面向决策者：结论、理由、风险、执行步骤、需要拍板的事。' },
    ],
    diagnostic: '你更适合 B：你喜欢把现实规则翻译成约束与方案，擅长在取舍中做决策，并愿意为“可执行”负责。',
    firstPaper: { year: 2026, track: 'B', label: '2026 B 太空电梯' },
    starterProject: '用 6 小时做“月球殖民地运力账本”：三情景成本/时间线 + 一个故障敏感性 + 1 页 Letter。',
    resourceIds: ['r_bili_2027', 'r_bili_2026b', 'r_bili_selection', 'r_kaggle_learn', 'r_drawio', 'r_bili_2027'],
  },
  C: {
    id: 'C',
    letter: 'C',
    code: 'MCM · Problem C',
    name: '数据型建模',
    en: 'Data Analytics',
    tagline: '从脏数据与不确定性里，提炼可信的证据',
    color: 'var(--gold)',
    soft: 'var(--gold-soft)',
    essence: 'C 题给你数据，但不给你答案。真正的难点不是“跑一个模型”，而是：数据能支持什么、不能支持什么；隐藏变量如何估计；结论有多确定；不同方法是否给出同样结论。C 题论文的说服力来自“数据清洗—建模—验证—不确定性—决策建议”的完整闭环。',
    coreQuestion: '数据里真正可识别的信息是什么？你的估计有多确定，换一种合理方法还成立吗？',
    fit: ['喜欢从数据和图表里找线索，愿意和脏数据较劲', '统计、编程不排斥，能读懂回归/分类/模拟的结果', '愿意做模型比较、不确定性与稳健性，而不是只报一个分数', '擅长把分析结果讲成决策者听得懂的故事'],
    notFit: ['只想套一个机器学习模型，不关心解释与假设', '不愿意清洗数据、核对字段与异常值', '对“没有唯一答案、要给区间和条件”感到不安'],
    skills: [
      { name: '数据清洗与 EDA', level: '核心', why: '缺失、异常、重复、口径变化、字段含义，决定模型上限。' },
      { name: '统计推断与回归', level: '核心', why: '估计效应、控制混杂、解释系数、做检验。' },
      { name: '机器学习（回归/分类/树模型）', level: '重要', why: '预测与模式发现；必须交叉验证、防泄漏、可解释。' },
      { name: '不确定性量化', level: '核心', why: '置信/预测区间、Bootstrap、贝叶斯、集成/模拟。' },
      { name: '优化 / 反问题', level: '重要', why: '如 2026 C 的隐藏票数估计、2025 C 的资源配置。' },
      { name: '可复现与数据叙事', level: '核心', why: '图表清晰、口径一致、结论能被复查。' },
    ],
    models: ['回归 / GLM / 面板与固定效应', '分类、树模型、XGBoost / 随机森林', '聚类与降维', '时间序列与预测区间', '贝叶斯 / Bootstrap / 蒙特卡洛', '约束优化 / 反演 / 机制+数据混合'],
    tools: ['Python: pandas, numpy, scipy, statsmodels, scikit-learn', 'Matplotlib / Seaborn / Plotly', 'Jupyter / Colab / VS Code', 'R（可选）', 'Zotero 管理文献与数据来源'],
    past: [
      {
        year: 2026,
        title: 'Data With The Stars',
        titleCn: '《与星共舞》隐藏票数估计',
        what: '用 34 季评委分数与淘汰结果，估计未知的观众票数；比较按排名与按百分比两种合并方式；分析争议选手、职业舞伴与名人特征的影响；提出更公平的投票系统，并写 1–2 页 Memo。',
        how: '先理解两种投票规则与淘汰机制；把“观众票数未知”转成约束/反问题或概率模型（如基于淘汰一致性的可行域、贝叶斯潜变量、最大熵）；对估计给出不确定性；用反事实模拟比较 rank vs percent 与 bottom-two 评审制；再做效应回归/分类与机制建议。',
        watch: '数据有 421 行、53 列，存在大量 N/A 与 0 分（淘汰后记 0），还有双人舞/团队舞平均分、评委轮换等口径；不读题注直接建模会踩坑。',
      },
      {
        year: 2025,
        title: 'Models for Olympic Medal Tables',
        titleCn: '奥运奖牌榜预测与洞察',
        what: '仅用官方提供的数据，预测 2028 洛杉矶奥运会各国金牌/总奖牌并给预测区间；预测哪些国家可能首获奖牌；分析项目设置、主办国效应与“名帅效应”；给出对各国奥委会的洞察。',
        how: '先做数据体检与口径统一（历史国家变更、项目增减、主办国）；建立可解释的基准预测（历史均值/趋势/主办效应）再比较机器学习模型；用 Bootstrap/后验/时间序列给区间；用 DiD 或对照设计估计名帅效应；所有结论回扣“不确定性”。',
        watch: '题目限定只用提供的数据（背景文献可引用但不可混入建模数据）；预测区间与模型评估是硬要求；不要只报点预测。',
      },
    ],
    prepPlan: [
      { day: 'Day 1', task: '下载 2026 C 数据，完成数据体检：行列、缺失、异常、口径、字段含义。', output: '数据体检表 + 5 条坑点' },
      { day: 'Day 2', task: '精读 2026 C 题附录的两种投票规则，手算一个小例子。', output: 'rank / percent 规则对照卡' },
      { day: 'Day 3', task: '用 pandas 做 3 张探索图：淘汰周分布、评委分与名次、舞伴/行业对比。', output: '3 张有结论的图' },
      { day: 'Day 4', task: '做一个 baseline：用评委分预测淘汰/名次，报告交叉验证与混淆矩阵。', output: 'baseline 结果表' },
      { day: 'Day 5', task: '给 baseline 加不确定性：Bootstrap 或模拟，输出区间而不是单点。', output: '区间图 + 解释' },
      { day: 'Day 6', task: '做一个反事实：同一季分别用 rank 与 percent 规则，找结果翻转的案例。', output: '反事实对比图' },
      { day: 'Day 7', task: '写 2 页 Memo：三条发现、两条建议、一个局限。', output: '2 页决策备忘' },
    ],
    pitfalls: [
      { wrong: '拿到数据直接上模型，不做数据体检。', right: '先写清每列含义、缺失机制、0 分/N/A 的含义与处理规则。' },
      { wrong: '只报准确率/R²，没有不确定性。', right: '给区间、交叉验证、模型比较；说明结论在什么数据/假设下成立。' },
      { wrong: '数据泄漏：用未来信息或淘汰后信息预测。', right: '严格按时间切分；特征只用当时可得的信息。' },
      { wrong: '模型很复杂，但不回答题目的小问。', right: '为每个小问建立“结论—证据—图表”映射，Memo 单独写。' },
    ],
    diagnostic: '你更适合 C：你喜欢和数据、统计与不确定性打交道，愿意用证据讲故事，并能把分析变成决策建议。',
    firstPaper: { year: 2026, track: 'C', label: '2026 C 舞蹈投票' },
    starterProject: '用 6 小时做“2026 C 数据体检 + baseline”：3 张探索图、一个淘汰预测 baseline、2 页 Memo。',
    resourceIds: ['r_bili_2027', 'r_bili_2026c', 'r_isl', 'r_kaggle_learn', 'r_pdsh', 'r_fpp3', 'r_bili_sensitivity'],
  },
};

export const TRACK_COMPARE = [
  { dim: '核心对象', A: '连续状态：电量、温度、浓度、位置随时间变化', B: '离散决策：人、货物、设施、任务、路径', C: '数据与潜在变量：个体、记录、指标、网络' },
  { dim: '典型问题', A: '机制解释、动态预测、情景模拟', B: '规划、调度、分配、选址、成本—时间权衡', C: '估计、预测、分类、归因、规则评估' },
  { dim: '常用数学', A: 'ODE/PDE、系统动力学、数值方法、参数估计', B: 'LP/MILP、图论、排队、仿真、多目标', C: '统计推断、回归、ML、贝叶斯、优化/反演' },
  { dim: '主要输出', A: 'SOC(t) 等轨迹、剩余时间、敏感性与建议', B: '方案、时间线、成本、Letter/Memo', C: '估计值 + 区间、模型比较、洞察、Memo' },
  { dim: '数据角色', A: '估参、校准、验证；不能替代机制', B: '参数与约束来源；可构造情景', C: '分析的核心对象；口径决定一切' },
  { dim: '最易失分', A: '只拟合不建模、参数无来源、无敏感性', B: '约束漏项、单位错、只给单一最优解、Memo 空泛', C: '数据不体检、无不确定性、泄漏、不回答小问' },
  { dim: '适合的人', A: '喜欢机制推导与物理直觉', B: '喜欢规划与做取舍', C: '喜欢数据、统计与证据链' },
  { dim: '2026 真题', A: 'Modeling Smartphone Battery Drain', B: 'Creating a Moon Colony Using a Space Elevator System', C: 'Data With The Stars' },
  { dim: '2025 真题', A: 'Testing Time: The Constant Wear on Stairs', B: 'Managing Sustainable Tourism', C: 'Models for Olympic Medal Tables' },
];

export const DIAGNOSTIC = [
  {
    id: 'q1',
    text: '拿到一个开放问题，你最自然的第一反应是？',
    options: [
      { key: 'A', label: '先问“背后是什么机制在驱动变化”，想画变量关系和变化率。', score: { A: 2 } },
      { key: 'B', label: '先问“谁要做决策、有哪些约束、怎么安排最合理”。', score: { B: 2 } },
      { key: 'C', label: '先问“有什么数据、能检验什么假设、结论有多确定”。', score: { C: 2 } },
      { key: 'X', label: '三种都有一点，说不清。', score: { A: 0.6, B: 0.6, C: 0.6 } },
    ],
  },
  {
    id: 'q2',
    text: '下面哪组数学工具，你学起来最有手感（或最不抗拒）？',
    options: [
      { key: 'A', label: '微积分、微分方程、数值积分、量纲分析。', score: { A: 2 } },
      { key: 'B', label: '线性规划、图论、排队、离散事件、成本核算。', score: { B: 2 } },
      { key: 'C', label: '统计推断、回归、机器学习、贝叶斯、模型比较。', score: { C: 2 } },
      { key: 'X', label: '都一般，需要从零补。', score: { A: 0.6, B: 0.6, C: 0.6 } },
    ],
  },
  {
    id: 'q3',
    text: '如果只能选一种“最不想逃避”的编程任务？',
    options: [
      { key: 'A', label: '解微分方程、跑数值模拟、画相图/轨迹。', score: { A: 2 } },
      { key: 'B', label: '写优化模型、调用求解器、做调度/情景模拟。', score: { B: 2 } },
      { key: 'C', label: '清洗表格、做 EDA、训练/评估模型、画统计图。', score: { C: 2 } },
      { key: 'X', label: '我编程还很弱，但愿意学。', score: { A: 0.5, B: 0.5, C: 0.7 } },
    ],
  },
  {
    id: 'q4',
    text: '你更享受哪一种“把结果讲清楚”的方式？',
    options: [
      { key: 'A', label: '解释一个机制：为什么这个因素会让曲线这样变化。', score: { A: 2 } },
      { key: 'B', label: '给出一套可执行方案：谁在什么时候做什么、成本多少。', score: { B: 2 } },
      { key: 'C', label: '用图表和区间说清：证据支持什么、不确定在哪里。', score: { C: 2 } },
      { key: 'X', label: '我都行，看题目。', score: { A: 0.6, B: 0.6, C: 0.6 } },
    ],
  },
  {
    id: 'q5',
    text: '下面哪道 2026 真题，让你更有“我想试试”的冲动？',
    options: [
      { key: 'A', label: 'A 题：给手机电池写连续时间模型，预测还能撑多久。', score: { A: 2.2 } },
      { key: 'B', label: 'B 题：比较太空电梯与火箭，规划 10 万人月球殖民地的物流。', score: { B: 2.2 } },
      { key: 'C', label: 'C 题：从 34 季舞蹈比赛数据中估计隐藏观众票数。', score: { C: 2.2 } },
      { key: 'X', label: '我想先都看看再决定。', score: { A: 0.5, B: 0.5, C: 0.5 } },
    ],
  },
  {
    id: 'q6',
    text: '面对“不确定性”，你更愿意怎么处理？',
    options: [
      { key: 'A', label: '做参数扰动和情景模拟，看轨迹怎么变。', score: { A: 2 } },
      { key: 'B', label: '设计保守/基准/乐观情景，看方案是否稳健。', score: { B: 2 } },
      { key: 'C', label: '给估计区间、做 Bootstrap/贝叶斯，区分不同来源的误差。', score: { C: 2 } },
      { key: 'X', label: '我还不太会，但知道很重要。', score: { A: 0.6, B: 0.6, C: 0.6 } },
    ],
  },
  {
    id: 'q7',
    text: '在一次 4 人天的模拟中，你最愿意主动认领哪块？',
    options: [
      { key: 'A', label: '推导核心方程、定义变量与假设、解释模型机制。', score: { A: 2 } },
      { key: 'B', label: '把现实规则写成约束与目标、核对方案可行性与成本。', score: { B: 2 } },
      { key: 'C', label: '数据清洗、建模、验证、可视化与结论表达。', score: { C: 2 } },
      { key: 'X', label: '我更像统筹/写作，哪块缺人补哪块。', score: { A: 0.7, B: 0.7, C: 0.7 } },
    ],
  },
  {
    id: 'q8',
    text: '你目前最能接受哪种“不完美”？',
    options: [
      { key: 'A', label: '参数只能估个范围，但机制解释得通。', score: { A: 2 } },
      { key: 'B', label: '模型是简化的，但方案可执行、取舍说得清。', score: { B: 2 } },
      { key: 'C', label: '预测不会完全准，但我诚实给了区间和适用条件。', score: { C: 2 } },
      { key: 'X', label: '我还没想好。', score: { A: 0.6, B: 0.6, C: 0.6 } },
    ],
  },
];

export function scoreDiagnostic(answers) {
  const scores = { A: 0, B: 0, C: 0 };
  DIAGNOSTIC.forEach((q, i) => {
    const key = answers[i];
    const opt = q.options.find((o) => o.key === key);
    if (!opt) return;
    Object.entries(opt.score).forEach(([k, v]) => { scores[k] += v; });
  });
  const order = TRACK_ORDER.slice().sort((a, b) => scores[b] - scores[a]);
  const top = scores[order[0]];
  const second = scores[order[1]];
  const tie = Math.abs(top - second) < 0.01;
  return {
    scores,
    order,
    recommended: order[0],
    tie,
    confidence: Math.round((top / (scores.A + scores.B + scores.C || 1)) * 100),
  };
}
