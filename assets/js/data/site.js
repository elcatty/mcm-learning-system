// 站点级配置与通用内容。修改这里即可更新全站导航、赛程和仓库链接。
export const SITE = {
  name: 'MCM 备赛工作台',
  shortName: 'MCM 工作台',
  tagline: '2027 MCM/ICM 辅助学习系统',
  version: '1.0.0',
  updatedAt: '2026-12-20',
  repo: {
    owner: 'elcatty',
    name: 'mcm-learning-system',
    url: 'https://github.com/elcatty/mcm-learning-system',
    branch: 'main',
  },
  // 2027 官方时间（美东 EST = UTC-5）。用带时区的 ISO 字符串，避免手动换算出错。
  contest: {
    startISO: '2027-01-28T17:00:00-05:00',
    endISO: '2027-02-01T20:00:00-05:00',
    deadlineISO: '2027-02-01T21:00:00-05:00',
    resultsISO: '2027-05-08T12:00:00-04:00',
    registrationISO: '2027-01-28T15:00:00-05:00',
    startLabel: '1 月 29 日 06:00',
    endLabel: '2 月 2 日 09:00',
    deadlineLabel: '2 月 2 日 10:00',
    registrationLabel: '1 月 29 日 04:00',
  },
};

export const NAV = [
  {
    label: '起步',
    items: [
      { id: 'home', path: '', label: '总览', icon: 'grid', desc: '先看全局与今日任务' },
      { id: 'start', path: 'start', label: '零基础入门', icon: 'book', desc: '规则、流程与必备概念' },
    ],
  },
  {
    label: '找方向',
    items: [
      { id: 'tracks', path: 'tracks', label: 'A / B / C 选题', icon: 'compass', desc: '三条主线深度对比与测评' },
      { id: 'paths', path: 'paths', label: '学习路径', icon: 'route', desc: '14 天、8 周与赛前 72 小时' },
    ],
  },
  {
    label: '实战',
    items: [
      { id: 'ai', path: 'ai', label: 'AI 协作实验室', icon: 'sparkles', desc: '2027 政策、边界与提问模板' },
      { id: 'papers', path: 'papers', label: '真题与范文', icon: 'file', desc: '2025–2026 A/B/C 精读' },
    ],
  },
  {
    label: '支持',
    items: [
      { id: 'resources', path: 'resources', label: '免费资源库', icon: 'library', desc: '精选课程、文章、视频与工具' },
      { id: 'workspace', path: 'workspace', label: '我的作战室', icon: 'sliders', desc: '进度、笔记、自查与 AI 日志' },
    ],
  },
];

export const PAGE_META = {
  home: { eyebrow: 'OVERVIEW', title: '总览', desc: '2027 赛季全景、倒计时与今日行动。' },
  start: { eyebrow: 'FOUNDATIONS', title: '零基础入门', desc: '先把规则和建模流程弄对，再谈技巧。' },
  tracks: { eyebrow: 'PROBLEM TRACKS', title: 'A / B / C 选题', desc: '看懂三类题的本质，再做一次有依据的选择。' },
  paths: { eyebrow: 'ROADMAPS', title: '学习路径', desc: '按你的时间，把免费资源排成可执行的日程。' },
  ai: { eyebrow: 'AI COLLABORATION', title: 'AI 协作实验室', desc: '合规、透明、可验证地使用 AI，而不是把思考外包。' },
  papers: { eyebrow: 'ARCHIVE', title: '真题与范文', desc: '从 2025–2026 真题和 O 奖论文里提取可迁移的动作。' },
  resources: { eyebrow: 'LIBRARY', title: '免费资源库', desc: '只推荐能打开、能学完、能用在论文里的资源。' },
  workspace: { eyebrow: 'MY STUDIO', title: '我的作战室', desc: '所有进度只保存在本机浏览器，随时可导出。' },
};

export const KEY_FACTS = [
  { label: '竞赛窗口', value: '1.29 06:00 — 2.2 09:00', sub: '北京时间 · 共 99 小时', icon: 'clock' },
  { label: '提交截止', value: '2 月 2 日 10:00', sub: '北京时间 · 美东 2 月 1 日 21:00', icon: 'send' },
  { label: '论文上限', value: '25 页', sub: '含摘要、目录、参考文献、附录与代码', icon: 'file' },
  { label: 'AI 报告', value: '附在 25 页之后', sub: '不计页数，但必须如实披露', icon: 'sparkles' },
];

export const RULE_CHANGES = [
  {
    no: '01',
    title: '25 页成为真正的硬上限',
    old: '过去常见做法：正文控制页数，代码、附表、补充推导全塞进附录。',
    now: '2027 规则明确：摘要页、目录、正文、参考文献、注释、附录、代码以及题目特别要求，全部计入 25 页。',
    action: '把 25 页当成预算而不是垃圾桶。代码只留支撑论证的核心片段；把可复现脚本留在自己的电脑里，不随论文提交。',
    tag: '页数',
  },
  {
    no: '02',
    title: 'AI 使用从“提一句”变成“可审计”',
    old: '旧习惯：用 AI 润色或生成后，只在致谢里写一句“We used ChatGPT”。',
    now: '2027 规则要求：在正文中行内引用，并在参考文献中列出；在 25 页正文之后追加独立章节 Report on Use of AI，说明工具、版本与用途。',
    action: '从开赛第一分钟就记 AI 日志：时间、工具/版本、目的、输入、输出、核验方式、进入论文的位置。没有日志，就没有合规的披露。',
    tag: 'AI 合规',
  },
  {
    no: '03',
    title: '提交改为在线表单，且注册拆成两步',
    old: '旧习惯：把论文发到邮箱，或等最后一天再处理注册。',
    now: '2027 使用新的在线提交表单，需要团队控制号、指导教师 ID 与选题；注册拆为 Advisor Registration 与 Team Registration 两部分。',
    action: '赛前完成注册并核对控制号；PDF 以控制号命名（如 0000000.pdf），小于 25MB；只提交一次，截止前至少预留 1 小时。',
    tag: '提交',
  },
];

export const MODELING_LOOP = [
  {
    no: '1',
    title: '读懂问题，而不是读懂单词',
    text: '把题目改写成“决策者是谁、要回答什么、输出什么形式、哪些限制不能碰”。每个小问编号，最后逐条回填答案。',
    output: '一页 Problem Restatement + 小问清单',
  },
  {
    no: '2',
    title: '先建 baseline，再谈高级模型',
    text: '用最简单、能解释、能算出来的模型先跑通。baseline 不是丢人的草稿，它是你判断复杂模型是否真的带来增益的标尺。',
    output: '一个能产出数字与图表的 v0 模型',
  },
  {
    no: '3',
    title: '让假设可辩护',
    text: '每条假设后面写三件事：为什么需要它、现实依据是什么、如果它不成立会怎样。没有检验方式的假设，只是愿望。',
    output: '假设表：假设 / 理由 / 影响 / 检验',
  },
  {
    no: '4',
    title: '验证、敏感性与不确定性',
    text: '算出来不等于可信。至少做一次基准校验、一次参数扰动、一次情景比较；说明结论在什么范围内成立。',
    output: '验证方案 + 敏感性图 + 局限性',
  },
  {
    no: '5',
    title: '把结果变成决策',
    text: '评委不只读模型，也读“所以呢”。每个结果都回答：对谁有用、怎么用、代价是什么、下一步做什么。',
    output: '建议清单 / Memo / Letter',
  },
  {
    no: '6',
    title: '用 25 页讲一个完整故事',
    text: '摘要页先给答案，正文按“问题—假设—模型—结果—验证—建议”推进。图表承担论证，不是装饰。',
    output: '摘要页 + 正文 + 引用 + AI 报告',
  },
];

export const ROLES = [
  {
    id: 'modeler',
    name: '建模手',
    en: 'Modeler',
    focus: '问题抽象、假设、公式推导、模型选择与边界',
    must: '能说清每个符号的含义与单位；能写出 baseline；能解释为什么不用另一个模型。',
    ai: '让 AI 攻击假设、列出遗漏变量、给出反例；最终公式必须自己推一遍。',
    warning: '不要把“找模型”变成“套模型名”。',
  },
  {
    id: 'coder',
    name: '编程手',
    en: 'Coder',
    focus: '数据处理、求解、可视化、复现与结果核对',
    must: '所有图能从脚本一键重跑；关键数字有唯一来源；代码输出与论文表格一致。',
    ai: '让 AI 做代码审查、边界测试、画图改进建议；不要直接粘贴未读过的代码。',
    warning: '不要用漂亮图掩盖没算完的模型。',
  },
  {
    id: 'writer',
    name: '写作手',
    en: 'Writer',
    focus: '叙事结构、摘要页、英文表达、引用与排版',
    must: '能把模型翻译成“问题—方法—结果—意义”；保证匿名、页眉、页数与格式。',
    ai: '让 AI 做语言诊断与逻辑审稿；论证和结论必须来自团队。',
    warning: '不要等到最后 12 小时才开始写。',
  },
];

export const GLOSSARY = [
  { term: 'MCM', full: 'The Mathematical Contest in Modeling', cn: '数学建模竞赛，含 A、B、C 三题。', note: '偏连续型、离散型与数据分析。' },
  { term: 'ICM', full: 'The Interdisciplinary Contest in Modeling', cn: '交叉学科建模竞赛，含 D、E、F 三题。', note: '偏运筹/网络、可持续性、政策。' },
  { term: 'Outstanding Winner', full: 'O 奖', cn: '最高等级，通常极少比例。', note: '不是“模型最复杂”，而是问题、模型、验证与表达整体最强。' },
  { term: 'Finalist', full: 'F 奖', cn: '决赛入围，通常不超过约 2%。', note: '官网 FAQ 表述为 at most two percent。' },
  { term: 'Meritorious', full: 'M 奖', cn: '在建模、求解与表达多方面优秀。', note: '常见的目标档位。' },
  { term: 'Honorable Mention', full: 'H 奖', cn: '建模与求解有良好进展。', note: '完整回应题目就有机会。' },
  { term: 'Summary Sheet', full: '摘要页', cn: '论文第 1 页，评委决定是否继续细读的关键。', note: '必须 1 页内；写最后，改最多。' },
  { term: 'SOC', full: 'State of Charge', cn: '电池荷电状态，即剩余电量百分比。', note: '2026 A 题核心变量。' },
  { term: 'Baseline', full: '基准模型', cn: '最简单的合理模型。', note: '先跑通，再迭代。' },
  { term: 'Sensitivity Analysis', full: '敏感性分析', cn: '看参数/假设变化时结果怎么变。', note: '不是“多画几张图”，要回答“哪个因素最要紧”。' },
  { term: 'Uncertainty Quantification', full: 'UQ', cn: '不确定性量化。', note: '给区间/概率，而不只是点预测。' },
  { term: 'Memo / Letter', full: '备忘录 / 建议信', cn: '面向非技术决策者的 1–2 页材料。', note: '题目要求时计入 25 页；不是摘要的复制粘贴。' },
];

export const FAQ = [
  {
    q: '完全不会编程，能参加美赛吗？',
    a: '可以，但需要在赛前补到“能改、能跑、能读懂报错”的程度。零基础优先选 Python：先用 pandas 读表、matplotlib 画图、scipy 解方程或优化，再按选题补工具。团队里至少一人能稳定写代码；不要三个都不会编程。',
  },
  {
    q: 'A、B、C 三题怎么选？',
    a: '先看题型与自身能力是否匹配，再看比赛当天题目是否“有话说”。用本站的 8 题诊断得到倾向，再用 2025/2026 真题各做一次 2 小时试水。不要只看往年“哪题容易拿奖”。',
  },
  {
    q: 'AI 能不能用来写论文？',
    a: '官方允许负责任地使用 AI，但明确说解题并不需要 AI。可以用它做结构头脑风暴、语言润色、总结、代码辅助等，但必须披露、核验，并对全部内容负责。不要生成整篇论文、编造引用或替代团队的核心思考。',
  },
  {
    q: '25 页到底包括什么？',
    a: '按 2027 规则：摘要页、目录、正文、参考文献、注释、附录、代码和题目特别要求全部计入 25 页。若使用 AI，Report on Use of AI 附在 25 页之后，不计入。',
  },
  {
    q: '三个人一定要三种角色吗？',
    a: '理想配置是建模、编程、写作各有主责，但边界要交叉：建模手要能读代码，编程手要能解释结果，写作手要能挑战模型。比赛时每天固定两次“对齐”，避免各做各的。',
  },
  {
    q: '什么时候开始准备？',
    a: '零基础建议至少 6–8 周；时间紧就先用 14 天启动路径跑通一次完整小项目，再进入 8 周路径。赛前 72 小时不再学新模型，只做规则、模板、协作和提交演练。',
  },
  {
    q: '需要学很多机器学习算法吗？',
    a: '不需要。模型是回答问题的工具，不是收藏品。先把回归、分类、聚类、优化、ODE/差分方程、蒙特卡洛、灵敏度分析弄到“能解释、能验证、能写清楚”的程度，比背十个算法名字有用。',
  },
  {
    q: '比赛中可以和队友之外的人讨论吗？',
    a: '不可以。规则禁止向队外任何人求助或讨论，也禁止在网上发布赛题、思路或任何部分成果。允许使用自己找到的网页、书籍、文章、数据库等“无生命”资源；AI 使用须遵守官方 AI 政策并披露。',
  },
];
