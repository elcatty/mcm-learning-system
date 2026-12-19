// 免费资源库。每条资源包含：类型、语言、预计用时、适用题型/阶段、推荐理由与使用方法。
// 所有外链均为公开可访问页面；规则类内容以 COMAP 官方当年页面为准。
export const RESOURCE_TYPES = ['全部', '官方', '视频', '文章', '课程', '模板', '工具', '数据'];
export const RESOURCE_TRACKS = ['全部', '通用', 'A', 'B', 'C'];
export const RESOURCE_STAGES = ['全部', '入门', '进阶', '实战', '提交'];

export const RESOURCES = [
  // ───────────── 官方 ─────────────
  {
    id: 'r_comap_rules', title: '2027 MCM/ICM Contest Instructions', source: 'COMAP', type: '官方', lang: '英文', time: '30 分钟', tracks: ['通用'], stage: '入门', featured: true,
    url: 'https://www.contest.comap.com/undergraduate/contests/mcm/instructions.php',
    why: '唯一权威的 2027 规则来源：时间、25 页上限、AI 政策、提交方式、匿名与页眉要求都在这里。',
    how: '赛前至少读两遍。第一遍通读，第二遍把 2027 标红变化抄进自己的规则检查表；不要只依赖二手解读。',
  },
  {
    id: 'r_comap_ai', title: 'Use of AI Tools in COMAP Contests（官方 AI 政策 PDF）', source: 'COMAP', type: '官方', lang: '英文', time: '15 分钟', tracks: ['通用'], stage: '入门', featured: true,
    url: 'https://www.contest.comap.com/undergraduate/contests/mcm/flyer/Contest_AI_Policy.pdf',
    why: '官方用 2 页说明哪些 AI 工具要披露、如何引用、Report on Use of AI 应写什么，并给出 4 个示例。',
    how: '重点读 Guidance for teams 与 Citation and Referencing Directions；把 4 个示例改写成你们队的模板。',
  },
  {
    id: 'r_comap_tips', title: 'MCM/ICM: Procedures and Tips for a Great Experience', source: 'COMAP', type: '官方', lang: '英文', time: '20 分钟', tracks: ['通用'], stage: '入门',
    url: 'https://www.contest.comap.com/undergraduate/contests/mcm/flyer/MCM-ICM_Tips.pdf',
    why: 'COMAP 官方备赛建议：团队协作、时间管理、论文写作与评审关注点。',
    how: '三人各读一遍，赛前开会对照：我们最容易忽略哪三条？',
  },
  {
    id: 'r_comap_resources', title: 'Articles, Resources & Links', source: 'COMAP', type: '官方', lang: '英文', time: '30 分钟', tracks: ['通用'], stage: '进阶',
    url: 'https://www.contest.comap.com/undergraduate/contests/resources/index.html',
    why: 'COMAP 精选的建模文章与链接，包括 Go with What You Know、20 Years of Good Advice 等。',
    how: '选 1–2 篇读，不要收藏吃灰；读完后写 3 条能用在下一场比赛的动作。',
  },
  {
    id: 'r_comap_past', title: '2026 MCM/ICM Problems（官方镜像）', source: 'COMAP / comapmath.com', type: '官方', lang: '英文', time: '10 分钟', tracks: ['通用'], stage: '实战',
    url: 'https://www.comapmath.com/MCMICM/index.html',
    why: '2026 六道真题、数据文件与官方说明的稳定镜像，A/B/C 真题练习的起点。',
    how: '先下载 2026 A/B/C，按“先自己做 2 小时，再看解析视频”的顺序使用。',
  },
  {
    id: 'r_comap_summary_word', title: 'COMAP Summary Sheet 模板（Word）', source: 'COMAP', type: '模板', lang: '英文', time: '5 分钟', tracks: ['通用'], stage: '实战',
    url: 'https://www.contest.comap.com/undergraduate/contests/mcm/flyer/MCM-ICM_Summary.docx',
    why: '官方摘要页模板，含 Problem Chosen / Team Control Number / Summary Sheet 版式。',
    how: '第 4 天前下载并改成自己的模板；注意 2027 摘要页也计入 25 页。',
  },
  {
    id: 'r_comap_summary_tex', title: 'COMAP Summary Sheet 模板（LaTeX）', source: 'COMAP', type: '模板', lang: '英文', time: '10 分钟', tracks: ['通用'], stage: '实战',
    url: 'https://www.contest.comap.com/undergraduate/contests/mcm/flyer/MCM-ICM_Summary.tex',
    why: '官方 LaTeX 摘要页模板，适合 Overleaf 或本地 TeX 环境。',
    how: '在 Overleaf 新建项目后上传，先编译通过，再核对 12pt 与页眉。',
  },
  {
    id: 'r_comap_submit', title: '2027 Online Submission Process Guide（PDF）', source: 'COMAP', type: '官方', lang: '英文', time: '10 分钟', tracks: ['通用'], stage: '提交',
    url: 'https://www.contest.comap.com/undergraduate/contests/mcm/flyer/MCM-ICM_SubProcess.pdf',
    why: '新在线提交表单的操作说明：需要控制号、指导教师 ID、选题与 PDF。',
    how: '赛前 72 小时全队看一遍，并按清单做一次假提交演练。',
  },
  {
    id: 'r_comap_faq', title: 'MCM/ICM Frequently Asked Questions', source: 'COMAP', type: '官方', lang: '英文', time: '10 分钟', tracks: ['通用'], stage: '入门',
    url: 'https://www.contest.comap.com/undergraduate/contests/mcm/faq.php',
    why: '官方 FAQ：摘要页重要性、评审等级、团队资格等常见问题。',
    how: '遇到规则疑问先查这里和 Instructions，不要依赖群聊截图。',
  },

  // ───────────── 视频（B 站，已核验） ─────────────
  {
    id: 'r_bili_2027', title: '2027 数学建模美赛零基础系统速通课', source: '数学建模老哥 · 哔哩哔哩', type: '视频', lang: '中文', time: '161 分钟', tracks: ['通用'], stage: '入门', featured: true,
    url: 'https://www.bilibili.com/video/BV1bT486PE3x',
    why: '免费、系统，一场讲完入门、常见模型、灵敏度分析与论文图表，适合零基础先建立全貌。',
    how: '不要一口气刷完：第 1 天看前 60 分钟，第 3–5 天按需看模型与图表部分；边看边记“这题为什么用/不用”。第三方课程，规则仍以 COMAP 为准。',
  },
  {
    id: 'r_bili_2026a', title: '2026 数学建模美赛 A 题解题思路分析 + 模型建立 + 获奖要点', source: '数学建模老哥 · 哔哩哔哩', type: '视频', lang: '中文', time: '24 分钟', tracks: ['A'], stage: '实战',
    url: 'https://www.bilibili.com/video/BV1Hj6NBEE6j',
    why: '把 2026 A 题手机耗电拆成连续时间建模、参数估计与情景分析，适合看完原题后对照。',
    how: '先自己写 1 页模型蓝图，再看视频；只借鉴建模思路，不要照搬结论或代码。',
  },
  {
    id: 'r_bili_2026b', title: '2026 数学建模美赛 B 题 1–5 问思路解析 + 模型建立 + 获奖要点', source: '数学建模老哥 · 哔哩哔哩', type: '视频', lang: '中文', time: '27 分钟', tracks: ['B'], stage: '实战',
    url: 'https://www.bilibili.com/video/BV1wU6YBcExc',
    why: '覆盖太空电梯三情景、故障、用水、环境影响与建议信，适合建立 B 题“账本 + 情景”的感觉。',
    how: '重点看它如何定义情景与核算运力；自己重算一遍 1 亿吨 / 17.9 万吨每年的数量级。',
  },
  {
    id: 'r_bili_2026c', title: '2026 数学建模美赛 C 题 1–5 问思路解析 + 模型建立 + 要点分析', source: '数学建模老哥 · 哔哩哔哩', type: '视频', lang: '中文', time: '29 分钟', tracks: ['C'], stage: '实战',
    url: 'https://www.bilibili.com/video/BV1if6YBpEvr',
    why: '围绕隐藏票数估计、rank/percent 对比、争议选手与 Memo，快速看懂 2026 C 的题目结构。',
    how: '先读原题与数据说明，再看视频；注意视频是思路参考，不是标准答案。',
  },
  {
    id: 'r_bili_writing', title: '数学建模清风——论文写作方法教程（国赛和美赛）', source: '数学建模学习交流 · 哔哩哔哩', type: '视频', lang: '中文', time: '261 分钟', tracks: ['通用'], stage: '实战', featured: true,
    url: 'https://www.bilibili.com/video/BV1Na411w7c2',
    why: '播放量 150 万+ 的免费写作课，按摘要、引言、模型、检验、优缺点逐部分讲，后半专门讲美赛英文写作。',
    how: '分 3 次看：先看摘要与结构，再看模型/检验，最后看优缺点与英文表达；每看一段就改自己论文的一段。',
  },
  {
    id: 'r_bili_typeset', title: '数学建模清风——论文排版教程', source: '数学建模学习交流 · 哔哩哔哩', type: '视频', lang: '中文', time: '462 分钟（选看）', tracks: ['通用'], stage: '实战',
    url: 'https://www.bilibili.com/video/BV1Ci4y1c7Ld',
    why: '系统讲 Word/LaTeX 排版、公式、图表、页眉与参考文献，适合解决“内容有了但排版很乱”。',
    how: '不要从头看到尾：按“模板、页眉页码、公式、三线表、参考文献”挑章节，跟着做一遍。',
  },
  {
    id: 'r_bili_matlab', title: 'MATLAB 教程新手入门篇（上）', source: '数学建模学习交流 · 哔哩哔哩', type: '视频', lang: '中文', time: '按需选看', tracks: ['通用'], stage: '入门',
    url: 'https://www.bilibili.com/video/BV1dN4y1Q7Kt',
    why: '如果团队决定用 MATLAB，这套免费课从零讲起，覆盖矩阵运算、绘图与建模常用操作。',
    how: '零基础首选 Python 即可；已有 MATLAB 环境时，只挑矩阵、绘图、ODE/优化相关章节。',
  },
  {
    id: 'r_bili_selection', title: '数学建模美赛赛题选择及历年赛题算法汇总', source: '数模加油站 · 哔哩哔哩', type: '视频', lang: '中文', time: '11 分钟', tracks: ['通用'], stage: '入门',
    url: 'https://www.bilibili.com/video/BV1VG411676N',
    why: '用 11 分钟建立“题型—算法”地图，帮助零基础快速知道 A/B/C 各在考什么。',
    how: '看完只记“什么问题用什么工具”，不要背算法名；结合本站 A/B/C 深度页一起看。',
  },
  {
    id: 'r_bili_sensitivity', title: '【2025 美赛】灵敏度分析', source: 'z学长聊保研 · 哔哩哔哩', type: '视频', lang: '中文', time: '24 分钟', tracks: ['通用'], stage: '进阶',
    url: 'https://www.bilibili.com/video/BV1mG6GY9EN1',
    why: '把美赛论文里常见的敏感性分析做法讲得比较具体，适合从“知道要做”到“知道怎么画图”。',
    how: '看完立刻给自己的 baseline 做一次 3 参数扰动，产出一张龙卷风图或热图。',
  },

  // ───────────── 文章与写作 ─────────────
  {
    id: 'r_zhihu_2027', title: '2027 美赛时间已定：25 页上限、AI 披露与提交变化速览', source: '网易号 · 数模乐园', type: '文章', lang: '中文', time: '12 分钟', tracks: ['通用'], stage: '入门',
    url: 'https://www.163.com/dy/article/LDK6J9UQ05530N05.html',
    why: '中文梳理 2027 的 25 页、AI 披露、在线提交等变化，适合快速建立全局感。',
    how: '只当二手速览，所有规则回到 COMAP 官方核对；文中含机构辅助报名等营销内容，对“保奖/模板”话术保持警惕。',
  },
  {
    id: 'r_zhihu_2025', title: '2025 年美国大学生数学建模竞赛（MCM/ICM）参赛指南', source: '知乎专栏', type: '文章', lang: '中文', time: '20 分钟', tracks: ['通用'], stage: '入门',
    url: 'https://zhuanlan.zhihu.com/p/13232220689',
    why: '对赛制、评审等级、奖项与参赛流程有较完整的中文说明。',
    how: '只看流程与概念；2025 的页数/提交细节与 2027 不同，不要照搬。',
  },
  {
    id: 'r_bili_read_writing', title: '数学建模清风论文写作方法教程（配套文字笔记）', source: '哔哩哔哩专栏', type: '文章', lang: '中文', time: '15 分钟', tracks: ['通用'], stage: '实战',
    url: 'https://www.bilibili.com/read/cv13144805',
    why: '视频配套的文字提纲，按章节列出摘要、模型、检验、优缺点等写作要点，便于写论文时速查。',
    how: '写正文与摘要时放在旁边当检查表，不要逐句照抄模板。',
  },
  {
    id: 'r_craft_writing', title: 'The Craft of Writing Effectively', source: 'University of Chicago · YouTube', type: '视频', lang: '英文', time: '60 分钟', tracks: ['通用'], stage: '进阶',
    url: 'https://www.youtube.com/watch?v=vtIzMaLkCaM',
    why: '经典学术写作讲座：写作不是“表达你知道的”，而是帮助读者做出判断。对摘要页与 Memo 极有用。',
    how: '看一遍即可；重写摘要页时只问一句：读者读完这一段，能做出什么判断？',
  },
  {
    id: 'r_github_template', title: 'LaTeX-in-ICM-MCM：开源美赛 LaTeX 模板', source: 'GitHub · QTH1225', type: '模板', lang: '中文', time: '20 分钟', tracks: ['通用'], stage: '实战',
    url: 'https://github.com/QTH1225/LaTeX-in-ICM-MCM',
    why: '较完整的开源美赛 LaTeX 模板，含版式与示例，适合不想从零写导言区的人。',
    how: '先在 Overleaf 编译通过，再逐项核对 2027 页眉、页数与匿名要求；模板不自动保证合规。',
  },
  {
    id: 'r_turingway', title: 'The Turing Way：可复现研究指南', source: 'The Turing Way 社区', type: '文章', lang: '英文', time: '按需阅读', tracks: ['通用'], stage: '进阶',
    url: 'https://the-turing-way.netlify.app/',
    why: '开放、免费的研究可复现指南，帮你建立“代码—数据—图表—论文”可追溯的工作习惯。',
    how: '读 Reproducible Research 与 Project Design 两章，给团队定一个最小目录规范。',
  },

  // ───────────── 课程 ─────────────
  {
    id: 'r_mit1806', title: 'MIT OCW 18.06 Linear Algebra', source: 'MIT OpenCourseWare', type: '课程', lang: '英文', time: '按需选看', tracks: ['通用'], stage: '进阶',
    url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
    why: 'Gilbert Strang 的经典线性代数课，B 的优化/C 的回归与降维都离不开它。',
    how: '不要全刷；重点看向量空间、最小二乘、特征值/奇异值，配合具体模型理解。',
  },
  {
    id: 'r_mit1803', title: 'MIT OCW 18.03 Differential Equations', source: 'MIT OpenCourseWare', type: '课程', lang: '英文', time: '按需选看', tracks: ['A'], stage: '进阶',
    url: 'https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/',
    why: 'A 向最值得补的数学课：一阶/二阶方程、平衡点、稳定性、数值解。',
    how: '配合 2026 A 题看一阶方程与平衡点；每学一个模型就用 Python 数值解一次。',
  },
  {
    id: 'r_3b1b_de', title: '3Blue1Brown: Differential Equations', source: '3Blue1Brown', type: '课程', lang: '英文（可开字幕）', time: '约 2 小时', tracks: ['A'], stage: '入门',
    url: 'https://www.3blue1brown.com/?topic=differential-equations',
    why: '用动画建立微分方程的直觉：为什么一个方程能描述变化、相空间是什么。',
    how: '先看前 3 集建立直觉，再回到公式与数值方法；不要只看动画不动笔。',
  },
  {
    id: 'r_statquest', title: 'StatQuest with Josh Starmer', source: 'YouTube', type: '视频', lang: '英文（可开字幕）', time: '按需选看', tracks: ['C'], stage: '入门',
    url: 'https://www.youtube.com/@statquest',
    why: '把统计与机器学习概念讲得极清楚，适合补回归、交叉验证、树模型、PCA、Bootstrap。',
    how: '按需搜索单个概念看 10–15 分钟，然后在 2026 C 数据上做一遍。',
  },
  {
    id: 'r_khan_stats', title: 'Khan Academy: Statistics and Probability', source: 'Khan Academy', type: '课程', lang: '多语言', time: '按需选看', tracks: ['C'], stage: '入门',
    url: 'https://www.khanacademy.org/math/statistics-probability',
    why: '免费补齐描述统计、概率分布、置信区间与假设检验的基础。',
    how: '用 3 小时做诊断式复习：会做的跳过，不会的看视频+做练习。',
  },
  {
    id: 'r_mml', title: 'Mathematics for Machine Learning（免费在线书）', source: 'Deisenroth, Faisal & Ong', type: '课程', lang: '英文', time: '按需查阅', tracks: ['C'], stage: '进阶',
    url: 'https://mml-book.github.io/',
    why: '把线性代数、概率、优化与机器学习连起来的免费教材，适合补“为什么”。',
    how: '不要从头读到尾；按需查线性代数、概率、优化与模型评估章节。',
  },
  {
    id: 'r_isl', title: 'An Introduction to Statistical Learning（ISLR）', source: 'James, Witten, Hastie & Tibshirani', type: '课程', lang: '英文', time: '按需选读', tracks: ['C'], stage: '进阶', featured: true,
    url: 'https://www.statlearning.com/',
    why: '统计学习的经典免费入门：回归、分类、重采样、树模型、SVM、无监督，兼顾解释与预测。',
    how: '重点读 Ch.2–3、5、8；每章配一个 2026 C 数据上的小练习，不要只看不写。',
  },
  {
    id: 'r_pdsh', title: 'Python Data Science Handbook', source: 'Jake VanderPlas', type: '课程', lang: '英文', time: '按需查阅', tracks: ['C'], stage: '入门',
    url: 'https://jakevdp.github.io/PythonDataScienceHandbook/',
    why: 'pandas / NumPy / Matplotlib 的免费在线手册，数据清洗与画图时非常实用。',
    how: '当字典用：先看 pandas 的缺失值、合并、分组，再看 Matplotlib 的标注与子图。',
  },
  {
    id: 'r_r4ds', title: 'R for Data Science（第 2 版）', source: 'Wickham, Çetinkaya-Rundel & Grolemund', type: '课程', lang: '英文', time: '按需选读', tracks: ['C'], stage: '入门',
    url: 'https://r4ds.hadley.nz/',
    why: '如果团队选 R，这是最好的数据科学工作流免费书。',
    how: '只学数据导入、整理、可视化三章，足够应付 C 题大部分清洗与 EDA。',
  },
  {
    id: 'r_fpp3', title: 'Forecasting: Principles and Practice（第 3 版）', source: 'Hyndman & Athanasopoulos', type: '课程', lang: '英文', time: '按需选读', tracks: ['C'], stage: '进阶',
    url: 'https://otexts.com/fpp3/',
    why: '免费的时间序列预测教材，讲清趋势、季节、预测区间与模型评估。',
    how: '重点看 ETS、ARIMA、预测区间与分层预测；做预测题时不要只报点估计。',
  },
  {
    id: 'r_kaggle_learn', title: 'Kaggle Learn', source: 'Kaggle', type: '课程', lang: '英文', time: '5–10 小时', tracks: ['B', 'C'], stage: '入门', featured: true,
    url: 'https://www.kaggle.com/learn',
    why: '短小、可动手的免费微课程：Python、Pandas、数据可视化、机器学习、特征工程。',
    how: '零基础先完成 Python + Pandas 两个 track；C 向再加 Intro to Machine Learning。',
  },
  {
    id: 'r_google_ml', title: 'Google Machine Learning Crash Course', source: 'Google for Developers', type: '课程', lang: '多语言', time: '约 8 小时', tracks: ['C'], stage: '进阶',
    url: 'https://developers.google.com/machine-learning/crash-course',
    why: '系统讲清机器学习流程、泛化、过拟合、分类指标与数据问题，适合避免“只会调包”。',
    how: '重点看 generalization、overfitting、classification metrics、production ML 的数据部分。',
  },
  {
    id: 'r_matlab', title: 'MATLAB Onramp', source: 'MathWorks', type: '课程', lang: '英文', time: '约 2 小时', tracks: ['A', 'B'], stage: '入门',
    url: 'https://matlabacademy.mathworks.com/details/matlab-onramp/gettingstarted',
    why: '官方免费交互式入门，适合团队决定用 MATLAB 时快速上手。',
    how: '赛前完成并跑一个 ODE 或优化示例；如果团队已用 Python，不必为了它换工具。',
  },
  {
    id: 'r_julia', title: 'Julia Learning', source: 'JuliaLang', type: '课程', lang: '英文', time: '按需', tracks: ['A'], stage: '进阶',
    url: 'https://julialang.org/learning/',
    why: '高性能科学计算语言，适合对计算速度有要求的连续/优化模型（可选）。',
    how: '不建议零基础首选；已有 Python 基础且遇到性能瓶颈时再考虑。',
  },

  // ───────────── 工具 ─────────────
  {
    id: 'r_overleaf', title: 'Overleaf', source: 'Overleaf', type: '工具', lang: '中文界面', time: '免费版可用', tracks: ['通用'], stage: '实战',
    url: 'https://www.overleaf.com/',
    why: '在线 LaTeX 协作编辑，免安装，适合团队共同写论文与版本回溯。',
    how: '导入 COMAP 模板，赛前测试编译、图片上传与 PDF 导出；比赛时注意网络与免费版编译限制。',
  },
  {
    id: 'r_zotero', title: 'Zotero', source: 'Corporation for Digital Scholarship', type: '工具', lang: '多语言', time: '免费', tracks: ['通用'], stage: '实战',
    url: 'https://www.zotero.org/',
    why: '开源文献管理工具，帮你保存来源、生成引用，降低“编造参考文献”的风险。',
    how: '建 MCM2027 文件夹；网页、数据、论文都入库，写作时用统一引用格式。',
  },
  {
    id: 'r_drawio', title: 'draw.io（diagrams.net）', source: 'JGraph', type: '工具', lang: '中文界面', time: '免费', tracks: ['通用'], stage: '实战',
    url: 'https://app.diagrams.net/',
    why: '免费画模型流程图、系统结构图、时间线，导出矢量图进论文更清晰。',
    how: '开赛第一天画一张 Overall Framework：问题→假设→模型→结果→验证→建议。',
  },
  {
    id: 'r_colab', title: 'Google Colab', source: 'Google', type: '工具', lang: '中文界面', time: '免费', tracks: ['通用'], stage: '入门',
    url: 'https://colab.research.google.com/',
    why: '免安装 Python 环境，直接使用 pandas、scipy、scikit-learn，适合零基础快速跑通代码。',
    how: '第 4 天前跑通一个 notebook；比赛时注意网络稳定性，重要结果本地备份。',
  },
  {
    id: 'r_jupyter', title: 'Project Jupyter', source: 'Jupyter', type: '工具', lang: '英文', time: '免费', tracks: ['通用'], stage: '入门',
    url: 'https://jupyter.org/',
    why: '本地可复现的分析环境，代码、图表、解释放在同一个 notebook 里。',
    how: '按 01_data_audit、02_baseline、03_sensitivity 编号保存，论文数字能回溯。',
  },

  // ───────────── 数据 ─────────────
  {
    id: 'r_worldbank', title: 'World Bank Open Data', source: '世界银行', type: '数据', lang: '英文', time: '免费开放', tracks: ['通用'], stage: '实战',
    url: 'https://data.worldbank.org.cn/',
    why: '全球发展指标（经济、人口、教育、环境、健康），适合背景分析与跨国比较。',
    how: '下载前记录指标定义、年份、国家口径；引用时写清数据版本与访问日期。',
  },
  {
    id: 'r_owid', title: 'Our World in Data', source: 'Global Change Data Lab', type: '数据', lang: '英文', time: '免费开放', tracks: ['通用'], stage: '实战',
    url: 'https://ourworldindata.org/',
    why: '高质量可视化与可下载数据，覆盖能源、气候、健康、人口等议题，适合快速建立背景。',
    how: '用图表找问题，但建模前下载原始 CSV 并核对定义；不要把可视化文章当原始数据。',
  },
  {
    id: 'r_uci', title: 'UCI Machine Learning Repository', source: 'UC Irvine', type: '数据', lang: '英文', time: '免费开放', tracks: ['C'], stage: '实战',
    url: 'https://archive.ics.uci.edu/',
    why: '经典公开数据集仓库，适合练数据清洗、分类、回归与聚类。',
    how: '选 1 个中等规模数据集做完整 EDA+baseline，不要只跑模型不读字段说明。',
  },
  {
    id: 'r_kaggle_data', title: 'Kaggle Datasets', source: 'Kaggle', type: '数据', lang: '英文', time: '免费开放', tracks: ['C'], stage: '实战',
    url: 'https://www.kaggle.com/datasets',
    why: '数据集丰富，带社区 notebook 与字段说明，适合找 C 题练习数据。',
    how: '注意许可证与数据质量；比赛时题目指定数据优先，不能用外部数据替代。',
  },
  {
    id: 'r_fred', title: 'FRED Economic Data', source: 'Federal Reserve Bank of St. Louis', type: '数据', lang: '英文', time: '免费开放', tracks: ['B', 'C'], stage: '实战',
    url: 'https://fred.stlouisfed.org/',
    why: '美国及国际宏观经济时间序列，适合经济、政策、预测类练习。',
    how: '下载前核对频率、季节调整与单位；时间序列建模记得做训练/测试切分。',
  },
  {
    id: 'r_un_data', title: 'UN Data', source: 'United Nations', type: '数据', lang: '英文', time: '免费开放', tracks: ['通用'], stage: '实战',
    url: 'https://data.un.org/',
    why: '联合国统计数据库，覆盖人口、经济、社会、环境等全球指标。',
    how: '适合做国家/地区比较；注意不同机构的统计口径与缺失值。',
  },
  {
    id: 'r_who', title: 'WHO Global Health Observatory', source: 'World Health Organization', type: '数据', lang: '英文', time: '免费开放', tracks: ['通用'], stage: '实战',
    url: 'https://www.who.int/data/gho',
    why: '全球健康指标数据，适合公共卫生、医疗资源、流行病建模练习。',
    how: '先读指标元数据；涉及健康数据时注意伦理与因果解释边界。',
  },
  {
    id: 'r_datagov', title: 'Data.gov', source: 'U.S. General Services Administration', type: '数据', lang: '英文', time: '免费开放', tracks: ['通用'], stage: '实战',
    url: 'https://data.gov/',
    why: '美国政府开放数据门户，覆盖气候、交通、能源、社区等大量可下载数据。',
    how: '用关键词+地理范围筛选；下载后检查更新日期、许可证与字段说明。',
  },
];

export const RESOURCE_MAP = Object.fromEntries(RESOURCES.map((r) => [r.id, r]));
