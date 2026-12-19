// 学习路径与 99 小时作战计划。所有任务 id 稳定，便于本地进度持久化。
export const PATHS = [
  {
    id: 'p14',
    name: '零基础 14 天启动',
    short: '14 天启动',
    en: '14-DAY LAUNCH',
    duration: '每天 90–120 分钟',
    level: '零基础 / 第一次参赛',
    summary: '先跑通一次从读题到提交的完整闭环。14 天后你不一定“很强”，但会知道每个环节该做什么、缺什么、下一步补什么。',
    outcome: '产出：一份 3 页小论文、一份摘要页、一次 AI 使用日志、一份个人补强清单。',
    accent: 'var(--accent)',
    days: [
      {
        label: '第 1 天', theme: '规则与定位',
        tasks: [
          { id: 'p14-d1-1', text: '通读 2027 官方规则，标出 25 页、AI 报告、提交方式、匿名要求四处硬规则。', res: ['r_comap_rules', 'r_comap_ai'] },
          { id: 'p14-d1-2', text: '看完 2027 零基础系统速通课前 60 分钟，记下 3 个没听懂的名词。', res: ['r_bili_2027'] },
          { id: 'p14-d1-3', text: '完成本站 A/B/C 选题诊断，记录推荐结果与理由（允许之后改变）。', link: { label: '去做选题诊断', href: '#/tracks' } },
        ],
      },
      {
        label: '第 2 天', theme: '建模闭环',
        tasks: [
          { id: 'p14-d2-1', text: '用自己的话解释“问题—假设—模型—求解—验证—建议”六步，每步写一句检查问题。', link: { label: '复习六步闭环', href: '#/start' } },
          { id: 'p14-d2-2', text: '选一道 2026 真题，写 1 页 Problem Restatement，把所有小问编号列全。', res: ['r_comap_tips'], link: { label: '打开 2026 真题', href: '#/papers' } },
          { id: 'p14-d2-3', text: '读一篇 O 奖论文的摘要页与目录，标出它如何回应每个小问。', link: { label: '看 O 奖结构拆解', href: '#/papers' } },
        ],
      },
      {
        label: '第 3 天', theme: '三题试吃',
        tasks: [
          { id: 'p14-d3-1', text: '看 2026 A/B/C 三道题的思路解析视频，各记 3 个关键词。', res: ['r_bili_2026a', 'r_bili_2026b', 'r_bili_2026c'] },
          { id: 'p14-d3-2', text: '用“对象—数学—输出—最易失分”四行，做一张 A/B/C 对比卡。', link: { label: '对照表', href: '#/tracks' } },
          { id: 'p14-d3-3', text: '选定一个“主攻方向”和一个“备选方向”，写下选择依据。', link: { label: '更新我的方向', href: '#/workspace' } },
        ],
      },
      {
        label: '第 4 天', theme: '工具就位',
        tasks: [
          { id: 'p14-d4-1', text: '准备好 Python 环境（Colab 或本地 Jupyter），成功运行 pandas + matplotlib 示例。', res: ['r_colab', 'r_pdsh'] },
          { id: 'p14-d4-2', text: '下载 COMAP 摘要页模板，建立论文文件夹（Word 或 LaTeX 二选一）。', res: ['r_comap_summary_word', 'r_comap_summary_tex', 'r_overleaf'] },
          { id: 'p14-d4-3', text: '建一个 ai_log.md 与 references.md，之后每次使用都记录。', res: ['r_zotero'] },
        ],
      },
      {
        label: '第 5 天', theme: '第一个 baseline',
        tasks: [
          { id: 'p14-d5-1', text: 'A 向：写一个 dSOC/dt 的电池模型并用 solve_ivp 求解；B 向：用 scipy/PuLP 解一个小型产能分配；C 向：对 2026 C 数据做体检。', res: ['r_bili_2026a', 'r_bili_2026b', 'r_bili_2026c'] },
          { id: 'p14-d5-2', text: '把 baseline 的结果画成 1 张图，写 3 句话解释“图说明了什么”。', res: ['r_pdsh'] },
        ],
      },
      {
        label: '第 6 天', theme: '数据、参数与图表',
        tasks: [
          { id: 'p14-d6-1', text: '给 baseline 的 4 个关键参数找来源或合理范围，做一张参数表（值/单位/范围/来源）。', res: ['r_worldbank', 'r_owid'] },
          { id: 'p14-d6-2', text: '重画 1 张图：去掉多余网格、直接标注、标题写结论而不是“Figure 1”。', res: ['r_kaggle_learn'] },
        ],
      },
      {
        label: '第 7 天', theme: '6 小时迷你项目',
        tasks: [
          { id: 'p14-d7-1', text: '按主攻方向完成一个 6 小时迷你项目：A 电池情景 / B 月球运力账本 / C 舞蹈数据 baseline。', link: { label: '查看项目说明', href: '#/tracks' } },
          { id: 'p14-d7-2', text: '写 3 页技术备忘：问题、假设、模型、结果、一个局限、两条建议。' },
          { id: 'p14-d7-3', text: '请队友或同学用 5 分钟只挑逻辑漏洞，把问题列成清单。' },
        ],
      },
      {
        label: '第 8 天', theme: '写作与摘要页',
        tasks: [
          { id: 'p14-d8-1', text: '看清风论文写作教程中“摘要/引言/模型/检验”相关章节，记下 5 个可复用句式。', res: ['r_bili_writing', 'r_bili_read_writing'] },
          { id: 'p14-d8-2', text: '为第 7 天的迷你项目写 1 页 Summary Sheet：背景 2 句、方法 3 句、结果数字、建议 2 条。', res: ['r_comap_summary_word'] },
        ],
      },
      {
        label: '第 9 天', theme: '敏感性、不确定性与鲁棒性',
        tasks: [
          { id: 'p14-d9-1', text: '看灵敏度分析视频，区分“参数敏感性”“情景分析”“不确定性量化”。', res: ['r_bili_sensitivity'] },
          { id: 'p14-d9-2', text: '对 baseline 做一次至少 3 参数的扰动，画龙卷风图或热图，写一句“最敏感的是……”。' },
        ],
      },
      {
        label: '第 10 天', theme: 'AI 合规协作',
        tasks: [
          { id: 'p14-d10-1', text: '读完 2027 AI 政策与本站边界矩阵，写下你们队的“可用/慎用/不用”清单。', res: ['r_comap_ai'], link: { label: 'AI 协作实验室', href: '#/ai' } },
          { id: 'p14-d10-2', text: '用“魔鬼代言人”模板让 AI 攻击你的假设，记录输入、输出摘要与你的修正。', link: { label: '复制提问模板', href: '#/ai' } },
          { id: 'p14-d10-3', text: '在作战室填写 1 条 AI 使用日志，并导出一次 Markdown 看看格式。', link: { label: '填写 AI 日志', href: '#/workspace' } },
        ],
      },
      {
        label: '第 11 天', theme: '8 小时限时挑战',
        tasks: [
          { id: 'p14-d11-1', text: '从 2025 A/B/C 中选一题（最好不是主攻题），8 小时内只完成前两问。', link: { label: '打开 2025 真题', href: '#/papers' } },
          { id: 'p14-d11-2', text: '结束后用 10 分钟复盘：卡在哪、为什么卡、下次怎么避免。' },
        ],
      },
      {
        label: '第 12 天', theme: '交叉审稿',
        tasks: [
          { id: 'p14-d12-1', text: '和队友交换论文，用本站“论文自查清单”互相挑刺，至少找出 5 个问题。', link: { label: '打开论文自查', href: '#/workspace' } },
          { id: 'p14-d12-2', text: '用页数预算器检查 25 页分配，删掉一个“看起来高级但不支撑结论”的内容。', link: { label: '页数预算器', href: '#/workspace' } },
        ],
      },
      {
        label: '第 13 天', theme: '提交演练',
        tasks: [
          { id: 'p14-d13-1', text: '按 2027 规则做一次“假提交”：匿名、页眉、控制号文件名、25MB 内、PDF 可打开。', res: ['r_comap_submit'] },
          { id: 'p14-d13-2', text: '整理 AI 报告：检查每条使用是否有行内引用、参考文献条目与报告记录。' },
        ],
      },
      {
        label: '第 14 天', theme: '定方向与下一阶段',
        tasks: [
          { id: 'p14-d14-1', text: '重新做一次选题诊断，对比 14 天前的自己；确定主攻方向。', link: { label: '重新诊断', href: '#/tracks' } },
          { id: 'p14-d14-2', text: '在作战室写下 4 周补强计划：每周一个可交付的小项目，而不是“学完某本书”。' },
        ],
      },
    ],
  },
  {
    id: 'w8',
    name: '8 周系统进阶',
    short: '8 周进阶',
    en: '8-WEEK SYSTEM',
    duration: '每周 6–8 小时',
    level: '有基础 / 目标 M 奖以上',
    summary: '按“基础—三题—数据与不确定性—全真模拟—表达与提交”推进。适合已经跑通一次小项目、想提高论文完整度与获奖档位的团队。',
    outcome: '产出：2 次限时模拟、1 篇完整 25 页论文、1 套团队协作与提交 SOP。',
    accent: 'var(--teal)',
    weeks: [
      {
        label: '第 1 周', theme: '规则、流程与团队',
        tasks: [
          { id: 'w8-1-1', text: '三人各自读规则并做一份 10 题规则测验，错题集体过一遍。', res: ['r_comap_rules', 'r_comap_faq'] },
          { id: 'w8-1-2', text: '确定角色主责与备份，写下每日两次同步时间与升级机制。', link: { label: '角色说明', href: '#/start' } },
          { id: 'w8-1-3', text: '搭建共享工作区：论文模板、代码目录、数据目录、AI 日志、参考文献库。', res: ['r_overleaf', 'r_zotero'] },
        ],
      },
      {
        label: '第 2 周', theme: 'A 向：机制与数值',
        tasks: [
          { id: 'w8-2-1', text: '用 solve_ivp 完成一个 ODE 参数估计 + 敏感性小项目。', res: ['r_mit1803', 'r_bili_2026a'] },
          { id: 'w8-2-2', text: '做 2026 A 题 6 小时 baseline：只做连续时间模型 + 两情景，不追求完整论文。', link: { label: '2026 A 真题', href: '#/papers' } },
          { id: 'w8-2-3', text: '互评：建模手讲 5 分钟方程，编程手与写作手各问 2 个“为什么”。' },
        ],
      },
      {
        label: '第 3 周', theme: 'B 向：约束与情景',
        tasks: [
          { id: 'w8-3-1', text: '用 PuLP/scipy 完成一个带整数变量的规划，并做约束松弛分析。', res: ['r_kaggle_learn'] },
          { id: 'w8-3-2', text: '做 2026 B 题 6 小时物流账本：三情景 + 故障敏感性 + 1 页 Letter。', res: ['r_bili_2026b'], link: { label: '2026 B 真题', href: '#/papers' } },
          { id: 'w8-3-3', text: '复盘：你的模型里哪条约束最容易被评委质疑？补上依据。' },
        ],
      },
      {
        label: '第 4 周', theme: 'C 向：数据与不确定性',
        tasks: [
          { id: 'w8-4-1', text: '完成 2026 C 数据体检 + baseline + 交叉验证 + 区间估计。', res: ['r_bili_2026c', 'r_isl'] },
          { id: 'w8-4-2', text: '学 Bootstrap 或贝叶斯基础，给一个估计加上 95% 区间并解释含义。', res: ['r_statquest', 'r_khan_stats'] },
          { id: 'w8-4-3', text: '写 2 页 Memo，要求非技术读者 3 分钟内能说出你的三条结论。' },
        ],
      },
      {
        label: '第 5 周', theme: '数据叙事与可视化',
        tasks: [
          { id: 'w8-5-1', text: '把同一组结果做两版图：一版“默认设置”，一版“结论先行”，互相点评差异。', res: ['r_pdsh'] },
          { id: 'w8-5-2', text: '建立图表规范：每张图有结论式标题、轴标签单位、直接标注、来源注释。' },
        ],
      },
      {
        label: '第 6 周', theme: '全真 99 小时模拟（压缩版）',
        tasks: [
          { id: 'w8-6-1', text: '选一道未做过的真题，做 48 小时压缩模拟：必须产出摘要页 + 正文 + 参考文献 + AI 报告。' },
          { id: 'w8-6-2', text: '模拟中强制使用 AI 日志与页数预算器，结束后复盘时间去哪了。', link: { label: '作战计划', href: '#/paths' } },
          { id: 'w8-6-3', text: '按评分维度互评：问题回应、模型合理性、验证、表达、合规，各打 1–5 分。' },
        ],
      },
      {
        label: '第 7 周', theme: '英文写作与摘要页',
        tasks: [
          { id: 'w8-7-1', text: '精看论文写作教程中摘要、模型、检验、优缺点部分，整理 10 个高频句式。', res: ['r_bili_writing', 'r_craft_writing'] },
          { id: 'w8-7-2', text: '把第 6 周的摘要页重写 3 版：第一版信息全，第二版删 20%，第三版只留最强证据。' },
        ],
      },
      {
        label: '第 8 周', theme: '红队审查与提交',
        tasks: [
          { id: 'w8-8-1', text: '红队演练：一人扮演挑剔评委，按论文自查清单逐项质询；记录并修复高危项。', link: { label: '论文自查', href: '#/workspace' } },
          { id: 'w8-8-2', text: '做一次完整提交演练并计时；把检查表、联系人、备用网络写成团队 SOP。', res: ['r_comap_submit'] },
        ],
      },
    ],
  },
  {
    id: 'h72',
    name: '赛前 72 小时清单',
    short: '赛前 72h',
    en: 'T-72 CHECKLIST',
    duration: '赛前 3 天',
    level: '全队适用',
    summary: '最后 72 小时不学新模型。只做三件事：把规则变成肌肉记忆，把模板和工具调试到可用，把睡眠和提交风险管好。',
    outcome: '产出：可用的论文模板、已核对的注册信息、团队分工与提交 SOP、充足睡眠。',
    accent: 'var(--gold)',
    phases: [
      {
        label: 'T-72h', theme: '规则与信息',
        tasks: [
          { id: 'h72-1-1', text: '核对注册信息：控制号、指导教师 ID、三名队员拼写、选题方式；确认已收到控制号。', res: ['r_comap_rules'] },
          { id: 'h72-1-2', text: '全队一起过 25 页、AI 报告、匿名、页眉、PDF 命名与大小、提交表单六项硬规则。', res: ['r_comap_ai', 'r_comap_submit'] },
          { id: 'h72-1-3', text: '确认比赛期间不向队外任何人求助、不在任何平台发布赛题或思路。' },
        ],
      },
      {
        label: 'T-48h', theme: '模板与技术演练',
        tasks: [
          { id: 'h72-2-1', text: '在比赛将用的电脑上完整导出一次 PDF：页眉、页码、字体 ≥12pt、公式、图、表、参考文献。', res: ['r_comap_summary_word', 'r_comap_summary_tex'] },
          { id: 'h72-2-2', text: '断网测试：所有数据、代码、模板本地可用；准备一份离线资料包与备用热点。' },
          { id: 'h72-2-3', text: '预填 AI 日志模板与 Report on Use of AI 骨架，确认谁负责记录。', link: { label: 'AI 日志模板', href: '#/workspace' } },
        ],
      },
      {
        label: 'T-24h', theme: '角色与节奏',
        tasks: [
          { id: 'h72-3-1', text: '确定首轮读题分工与选题会议时间（建议开赛后 3 小时内完成选题）。', link: { label: '看 99 小时计划', href: '#/paths' } },
          { id: 'h72-3-2', text: '设好睡眠轮换与“最后修改时间”：2 月 2 日 06:00 后只做检查与提交，不再改核心结论。' },
          { id: 'h72-3-3', text: '把提交链接、控制号、指导教师 ID 写在离线可见的地方；指定提交人 A/B 角。' },
        ],
      },
      {
        label: 'T-0', theme: '开赛',
        tasks: [
          { id: 'h72-4-1', text: '1 月 29 日 06:00 开赛，先读全部六题，用选题矩阵做第一轮筛选。' },
          { id: 'h72-4-2', text: '开赛后 3 小时内定题；把题目逐小问抄进共享文档，每问分配负责人。' },
        ],
      },
    ],
  },
];

export const CONTEST_PLAN = [
  {
    id: 'phase0', range: 'H0–H3', time: '1/29 06:00–09:00', title: '读题与初筛', goal: '不急着选，先把六道题都看一遍。',
    tasks: [
      '每人独立读 A–F 六题，写 3 行：要解决什么、需要什么数据/工具、我有没有把握。',
      '用选题矩阵打分：兴趣、能力匹配、数据可得性、可验证性、团队共识。',
      '对 A/B/C 候选各查一次数据/文献是否可得；注意比赛期间不得向队外求助。',
      '09:00 前选定一题；一旦选定，除非出现致命数据缺口，不再反复换题。',
    ],
  },
  {
    id: 'phase1', range: 'H3–H8', time: '1/29 09:00–14:00', title: '定义问题与 baseline', goal: '把题目变成可执行的研究计划。',
    tasks: [
      '完成 Problem Restatement 与小问清单，每个小问写清输出形式（数字/图/区间/建议）。',
      '列出 5–8 条假设，每条配理由、影响与检验方式。',
      '画出模型流程图与变量表；确定 baseline 与一个可选的扩展模型。',
      '确定数据/参数来源清单；建立共享目录与命名规范。',
    ],
  },
  {
    id: 'phase2', range: 'H8–H24', time: '1/29 14:00–1/30 06:00', title: 'baseline 跑通', goal: '第一天结束前必须有一个能产出结果的 v0。',
    tasks: [
      '完成数据清洗/参数估计/模型实现，产出第一组数字与图。',
      '写作手同步写 Introduction、Assumptions、Model 的 v0，不等模型完美。',
      '22:00 前开 20 分钟站会：确认 baseline 是否回答第一个小问；决定保留/修改/放弃什么。',
      '睡前把代码、结果图、AI 日志提交到共享目录；不要通宵。',
    ],
  },
  {
    id: 'phase3', range: 'H24–H48', time: '1/30 06:00–1/31 06:00', title: '核心模型与验证', goal: '从“能算”走向“可信”。',
    tasks: [
      '在 baseline 上加入 1–2 个真正有必要的扩展，每个扩展都要回答“解决了 baseline 的什么不足”。',
      '完成模型验证：与已知结果/边界情况/另一方法对照，记录误差。',
      '设计并运行敏感性/不确定性实验；提前锁定 3–4 张主图。',
      '写作手把结果段落与图表说明嵌入正文；AI 日志当天归档。',
    ],
  },
  {
    id: 'phase4', range: 'H48–H72', time: '1/31 06:00–2/1 06:00', title: '结果固化与主体成稿', goal: '所有小问都有答案，图表基本定稿。',
    tasks: [
      '补齐题目要求的 Memo/Letter（B/C 常见），先写“建议—理由—风险—行动”。',
      '正文所有数字建立唯一来源表，避免摘要、正文、图表三处不一致。',
      '完成一版完整正文（可仍有 TODO），页数预算对齐 25 页。',
      '红队检查：假设是否被用到？每个模型是否服务于问题？有没有“为复杂而复杂”？',
    ],
  },
  {
    id: 'phase5', range: 'H72–H90', time: '2/1 06:00–2/2 00:00', title: '摘要页、引用与 AI 报告', goal: '把“做完了”变成“讲清楚了”。',
    tasks: [
      '最后写 Summary Sheet：问题 2 句、方法 3–4 句、关键数字、验证、建议；控制在 1 页。',
      '统一图表风格、编号、交叉引用；补全参考文献与数据来源。',
      '生成 Report on Use of AI：逐条核对工具/版本/用途/输入输出/核验；检查正文行内引用。',
      '排版冻结：页眉 Team # 控制号 + Page X of 25；删除所有姓名、学校、致谢等身份信息。',
    ],
  },
  {
    id: 'phase6', range: 'H90–H96', time: '2/2 00:00–06:00', title: '交叉审查与冻结', goal: '只修错误，不加新内容。',
    tasks: [
      '三人交叉检查：规则/匿名/页数/引用/数字一致性/拼写；用自查清单逐项签字。',
      '导出最终 PDF，检查字体嵌入、图片清晰度、公式渲染、目录页码。',
      '把 PDF 命名为“控制号.pdf”，确认 <25MB；在另一台设备打开验证。',
      '02:00 前完成主体冻结；之后只允许修正拼写、格式与明显错误。',
    ],
  },
  {
    id: 'phase7', range: 'H96–H99+', time: '2/2 06:00–10:00', title: '提交与缓冲', goal: '提前提交，保留缓冲。',
    tasks: [
      '06:00 起可先提交一版“足够好”的最终 PDF；不要等 10:00。',
      '按新在线表单填写控制号、指导教师 ID、选题；只提交一次，保存成功页面/邮件截图。',
      '09:00 竞赛窗口结束；10:00 提交截止。提交后不要反复上传不同版本。',
      '补觉，复盘，归档；等待 5 月 8 日结果。',
    ],
  },
];

export function getPath(pathId) {
  return PATHS.find((p) => p.id === pathId) || PATHS[0];
}

export function flattenPath(path) {
  if (path.days) return path.days.flatMap((d) => d.tasks.map((t) => ({ ...t, group: d.label, theme: d.theme })));
  if (path.weeks) return path.weeks.flatMap((d) => d.tasks.map((t) => ({ ...t, group: d.label, theme: d.theme })));
  if (path.phases) return path.phases.flatMap((d) => d.tasks.map((t) => ({ ...t, group: d.label, theme: d.theme })));
  return [];
}

export function allPathTasks() {
  return PATHS.flatMap((p) => flattenPath(p).map((t) => ({ ...t, pathId: p.id })));
}
