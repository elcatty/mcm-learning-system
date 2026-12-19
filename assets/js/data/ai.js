// 2027 AI 政策、使用边界、提问模板与自测题。
// 规则依据：COMAP 2027 Instructions 与 Use of AI Tools in COMAP Contests (v102025)。
export const AI_FACTS = [
  {
    no: '01', title: '允许，但不是必须', icon: 'check',
    text: '官方明确：解题并不要求使用 AI，但允许负责任地使用。AI 是生产力工具，不是参赛门槛。',
  },
  {
    no: '02', title: '范围比“聊天机器人”更广', icon: 'layers',
    text: '政策覆盖 LLM、生成式 AI、数学软件、翻译软件、代码补全/自动完成等 AI 辅助技术，贯穿研究、建模、代码与写作全过程。',
  },
  {
    no: '03', title: '两处披露 + 一份报告', icon: 'file',
    text: '在 25 页正文中行内引用，并在参考文献中列出；在 25 页之后追加独立章节 Report on Use of AI，说明工具、版本与用途。',
  },
  {
    no: '04', title: '不披露的代价很高', icon: 'alert',
    text: '官方指出：缺少开放清晰的 AI 使用引用，问题段落更可能被认定为抄袭并取消资格；COMAP 会对未披露使用采取行动。',
  },
];

export const AI_BOUNDARIES = [
  {
    key: 'green', label: '绿灯 · 可以用', sub: '低风险辅助，仍需按规则披露',
    items: [
      '语言润色：改语法、压缩冗余、统一时态，不改变论证与数字。',
      '翻译：中译英或英译中；官方示例允许翻译场景用说明句披露。',
      '格式与排版：检查 LaTeX 报错、表格列宽、参考文献格式。',
      '总结自己的笔记/会议记录，生成待办清单。',
      '概念导师：先自己尝试，再让 AI 用例子解释不懂的定义。',
      '生成练习问题、检查清单、模拟评委提问。',
    ],
  },
  {
    key: 'yellow', label: '黄灯 · 慎用', sub: '可以用，但官方提醒风险；必须逐项核验、人来拍板',
    items: [
      '模型选择与建模：让 AI 列候选模型/反例/遗漏变量，但选择理由必须自己写。',
      '代码辅助：生成脚手架、调试、补测试；每一行都要读懂并在自己的数据上验证。',
      '数据与结果解释：让 AI 提出替代解释或质疑，但统计结论必须由数据与验证支撑。',
      '敏感性/不确定性实验设计：让 AI 给方案，自己判断哪些参数、范围与指标合理。',
      '文献与数据来源线索：AI 可能编造引用，必须逐条打开原文核实。',
      '图表与论证批评：让 AI 扮演挑剔评委，但修改由团队完成。',
    ],
  },
  {
    key: 'red', label: '红灯 · 不要做', sub: '队伍守则：这些做法会破坏可信度或直接违规',
    items: [
      '让 AI 生成整篇论文或核心模型，而团队无法解释、无法复现。',
      '编造参考文献、数据、实验结果或“验证过了”的结论。',
      '隐藏 AI 使用，或不记录工具、版本、用途与输出。',
      '把未公开的数据、队友隐私或账号密码贴进公共 AI 对话。',
      '用 AI 代替理解：代码能跑却不知道输入输出、假设与边界。',
      '比赛期间把赛题、思路或成果发到公开群聊/论坛/社媒求助——这属于队外交流，规则明令禁止。',
    ],
  },
];

export const AI_WORKFLOW = [
  { no: '1', title: '先自己想 10 分钟', text: '写下你的初步判断、卡点和至少一个自己的尝试。没有自己的草稿，就不要打开 AI。' },
  { no: '2', title: '只给必要上下文', text: '说明问题、你的假设、数据/模型片段、希望 AI 扮演的角色与输出格式。不要整篇粘贴未公开内容。' },
  { no: '3', title: '让 AI 当陪练，而不是枪手', text: '优先用“攻击假设、找反例、审查代码、模拟评委、诊断表达”这类角色，而不是“帮我写完”。' },
  { no: '4', title: '逐项核验', text: '每个事实、数字、引用、公式、代码输出都要回到原始来源或自己重算；把“AI 说的”降级为“待验证线索”。' },
  { no: '5', title: '留下日志', text: '记录时间、工具与版本、目的、输入原文、输出原文/摘要、如何采用、核验方式、进入论文的位置。' },
  { no: '6', title: '用自己的话重写并披露', text: '最终文本必须体现团队的论证；按官方要求在正文行内引用、参考文献列出，并附 Report on Use of AI。' },
];

export const AI_PROMPTS = [
  {
    id: 'p_devil', tag: '建模', title: '魔鬼代言人：攻击我的假设',
    when: '写完假设表或 baseline 后，用来找逻辑漏洞。',
    prompt: `You are a strict but fair MCM/ICM judge. I will paste our problem restatement and assumption table. Do NOT solve the problem for us. Instead:
1) Identify the 3 weakest assumptions and explain how each could fail.
2) For each, suggest one concrete check, data source, or sensitivity test we could run.
3) Point out any variable, unit, or feedback loop we may have missed.
4) Ask 3 questions a judge would likely ask about our modeling logic.
Keep the critique specific to what I pasted; if information is missing, say so.

[粘贴：问题重述 + 假设表 + baseline 方程/结构]`,
    output: '把批评转成“修正—验证”待办；不要直接把 AI 的重写贴进论文。',
  },
  {
    id: 'p_baseline', tag: '建模', title: 'Baseline 清单，而不是最终答案',
    when: '面对新题，想快速列出从简单到复杂的模型路线。',
    prompt: `Act as a modeling consultant. Based only on the problem summary below, propose a ladder of 3 models:
(a) a defensible baseline that can be solved in 2 hours,
(b) one meaningful extension that addresses a specific limitation of (a),
(c) an optional advanced approach only if the data and time justify it.
For each: state the key variables, required data/parameters, what it can and cannot answer, and one validation check. Do not invent citations or data. End with the single question we should answer before choosing a model.

[粘贴：题目重述 + 可用数据/参数清单]`,
    output: '用它来补全自己的模型路线图，并写下“为什么不用更复杂的模型”。',
  },
  {
    id: 'p_code', tag: '代码', title: '代码审查：找 bug 与边界',
    when: '代码能跑，但不确定是否正确、稳健。',
    prompt: `Review the following code as a careful scientific computing reviewer. Do not rewrite the whole program unless necessary.
1) List likely bugs, unit inconsistencies, silent assumptions, and numerical edge cases.
2) Check whether the output matches the stated model (equations/constraints) — point out mismatches.
3) Suggest 3 small tests (including one boundary case) that we can run ourselves.
4) If you propose a fix, show only the minimal changed lines and explain why.
Do not claim the code is correct without tests.

[粘贴：最小可复现代码 + 方程/模型说明 + 输入输出样例]`,
    output: '每条建议都要自己跑测试验证；日志里记录你实际改了什么。',
  },
  {
    id: 'p_sens', tag: '验证', title: '敏感性实验设计',
    when: '模型跑通后，需要决定扰动哪些参数、怎么呈现。',
    prompt: `We have the model and key parameters below. Help us design a compact sensitivity and uncertainty analysis suitable for a 25-page MCM paper.
- Propose 4–6 parameters/ranges with justification (do not just say ±10%).
- Suggest one global sensitivity method and one scenario analysis that fit our time budget.
- Specify which figure/table would make each result convincing, and what decision each result could change.
- Flag any analysis that would be misleading given our model assumptions.

[粘贴：模型结构 + 参数表（值/范围/来源）+ 主要输出]`,
    output: '选 2–3 个真正能改变结论的实验，不要堆图。',
  },
  {
    id: 'p_english', tag: '写作', title: '英文表达诊断（保留原意）',
    when: '段落意思清楚但表达冗长、含糊或中式。',
    prompt: `Edit the paragraph below for clarity, concision, and academic English. Preserve every number, claim, hedge, and logical relation. Do not add new claims or citations.
Return a table with: (1) original sentence, (2) problem type (wordiness / ambiguity / grammar / flow), (3) suggested revision, (4) why. Then give one revised version. Flag any sentence whose meaning is unclear rather than guessing.

[粘贴：自己写的段落]`,
    output: '只采纳不改变原意的修改；最终版本由写作手确认并记录使用。',
  },
  {
    id: 'p_summary', tag: '写作', title: '摘要页红队审稿',
    when: 'Summary Sheet 初稿完成后，用评委视角做压力测试。',
    prompt: `You are an MCM/ICM judge reading only our one-page Summary Sheet. Do not rewrite it yet.
1) In one sentence, what do you think our problem, method, and main finding are? (Test whether our message is clear.)
2) Which claims lack a number, comparison, or validation?
3) Which sentence is generic and could appear in any paper?
4) What are the top 3 questions you would ask before reading the body?
5) Give a prioritized revision checklist, not a ghostwritten summary.

[粘贴：Summary Sheet 全文 + 题目小问列表]`,
    output: '按优先级修改摘要页；摘要必须仍然由你们自己写。',
  },
  {
    id: 'p_tutor', tag: '学习', title: '概念导师：先尝试再提问',
    when: '遇到不懂的统计/建模概念，不想直接要答案。',
    prompt: `I am learning [概念]. My current understanding is: [写下你的理解]. I tried [你的尝试/例子] and got stuck at [具体卡点].
Please: (1) point out what is right or wrong in my understanding, (2) explain the concept with one concrete MCM-style example, (3) give me one small check question to test whether I really understand it. Do not give me a ready-made paragraph for my paper.

[填写：概念 + 你的理解 + 尝试 + 卡点]`,
    output: '把解释用自己的话写进笔记，并完成检查题。',
  },
  {
    id: 'p_data', tag: '数据', title: '数据体检清单（不碰原始数据也能先规划）',
    when: '刚拿到 C 题数据，不知道从哪开始检查。',
    prompt: `We are analyzing a tabular dataset for an MCM Problem C. Based on the data dictionary below, produce a data-audit checklist:
1) fields with ambiguous meaning or likely coding traps (e.g., missing vs zero, repeated entities),
2) consistency checks across columns/seasons,
3) 5 EDA plots that could reveal data quality issues or patterns,
4) modeling leakage risks to avoid,
5) what must be documented in the paper's data section.
Do not assume any values that are not in the dictionary.

[粘贴：数据字典/字段说明 + 行列数，不要粘贴敏感原始数据]`,
    output: '逐项跑检查并把结果写进 Data 小节；AI 不接触未公开原始数据更稳妥。',
  },
];

export const AI_CITATIONS = {
  inline: [
    { label: '语言润色 / 结构建议', text: 'We used [Tool name] ([model/version], accessed [date]) to [purpose, e.g., critique the clarity of our assumptions]. All suggestions were reviewed and revised by the team, who are responsible for the final content.' },
    { label: '代码辅助', text: 'We used [Tool name] ([model/version], accessed [date]) to [purpose, e.g., review our ODE solver for edge cases]. The code was tested and validated by the team on [data/scenarios].' },
    { label: '翻译', text: 'We used [Tool name] ([model/version], accessed [date]) to translate our team-written draft from Chinese into English. The team reviewed and edited the translated text.' },
  ],
  reference: [
    { label: '参考文献条目（示例格式，按需调整）', text: '[Organization]. ([Year]). [Tool name] ([Model/version], [Month Day, Year] version) [Large language model]. [URL]' },
  ],
  report: [
    {
      label: '非翻译场景（保留 Query 与 Output）',
      text: `Report on Use of AI

1. [Tool name] ([Model/version], [Month Day, Year] version)
Purpose: [e.g., critique the assumptions and suggest sensitivity tests]
Query: <insert the exact wording you input into the AI tool>
Output: <insert the complete output from the AI tool>
How used: [which suggestions were adopted, changed, or rejected]
Verification: [how the team checked the output]`,
    },
    {
      label: '翻译场景（官方示例 1 的写法）',
      text: `Report on Use of AI

1. [Translation tool name] ([version/date])
Uploaded entire paper written in [language] to be translated into English. The team reviewed and edited the translation.`,
    },
    {
      label: '代码补全 / 自动完成（官方示例 4 的写法）',
      text: `Report on Use of AI

1. [Code assistant name] ([version/date])
Auto-completions for code used in preparing our models. The team reviewed, tested, and validated the code.`,
    },
  ],
  note: '标题与格式提醒：2027 Instructions 要求章节名为 “Report on Use of AI”，而官方 AI 政策 PDF（v102025）中的示例标题为 “Report on Use of AI Tools”。两者指向同一披露要求；比赛时请以当年 Instructions 的最新措辞为准，并在提交前再次核对。所有 [方括号] 都要替换成真实信息。',
};

export const AI_QUIZ = [
  {
    q: '用 AI 把团队自己写的摘要从 320 词压到 240 词，保留所有数字与原意。',
    answer: 'green',
    why: '语言润色属于低风险辅助；仍要核验数字与原意是否被改变，并按规则披露。',
  },
  {
    q: '让 AI 直接生成 2026 C 的完整模型、代码和 15 页英文正文，团队改几个词就提交。',
    answer: 'red',
    why: '这等于把核心智力工作外包，团队无法真正解释与核验；也不符合“AI 不能替代团队独立工作”的诚信要求。',
  },
  {
    q: '让 AI 审查 ODE 求解代码的单位、步长与边界条件，然后自己写测试验证。',
    answer: 'yellow',
    why: '代码辅助属于官方提醒要谨慎的区域；可以用，但必须读懂、测试、验证，并记录。',
  },
  {
    q: '让 AI 推荐 5 篇“关于奥运奖牌预测”的论文，直接放进参考文献。',
    answer: 'red',
    why: 'AI 可能编造不存在的文献。任何引用都必须自己打开原文核实；不能直接采用未验证的引用。',
  },
  {
    q: '把团队写好的中文论文交给翻译工具译成英文，并在 AI 报告中说明。',
    answer: 'green',
    why: '翻译是官方示例明确允许的场景，官方指出翻译用途可用说明句披露；团队仍需校对译文并按规定记录。',
  },
  {
    q: '让 AI 替团队决定用哪个模型，并把 AI 的结论直接写成论文的“验证已通过”。',
    answer: 'red',
    why: '模型选择需要团队判断，验证必须来自真实实验；伪造验证结论属于学术不端。',
  },
  {
    q: '把我们自己的假设表贴给 AI，让它列出最弱的 3 条假设和可能的反例。',
    answer: 'green',
    why: '这是把 AI 当“陪练/批评者”，不外包核心思考；采纳的建议仍要自己验证并披露。',
  },
  {
    q: '把 2026 C 的完整原始数据上传到公共 AI 对话，让它直接写分析结论。',
    answer: 'yellow',
    why: '数据本身是公开的，但让 AI 直接给结论属于“解读数据”的谨慎区域；更稳妥的是先自己做体检与 baseline，再用 AI 审查思路，并核验所有结论。',
  },
];

export const AI_MYTHS = [
  { myth: '用了 AI 就一定要写很长的报告', truth: '不一定。官方示例中，翻译与代码补全可以用简短说明句；但非翻译的问答示例要求保留 Query 与 Output。关键不是长度，而是完整、准确、可核验。' },
  { myth: '只要不被 AI 检测器抓就没事', truth: 'COMAP 的规则核心是披露、引用、核验与学术诚信，不是“躲检测”。未披露的 AI 使用本身就可能让论文被怀疑抄袭。' },
  { myth: 'AI 不能用来建模', truth: '官方允许负责任地使用，但对模型选择/构建、代码、数据与结论解释明确提醒谨慎。可以用 AI 做陪练和审查，不能让它替代你的判断。' },
];

export const AI_LOG_SEED = {
  tool: 'ChatGPT',
  version: 'GPT-5.x（按实际填写）',
  date: '2027-01-29',
  purpose: 'critique assumptions',
  prompt: 'You are a strict MCM/ICM judge... [粘贴实际输入]',
  output: '[粘贴完整输出或输出摘要]',
  usage: '采纳了第 1、3 条，修改了假设表 A2/A4；其余未采用。',
  verification: '用 2026 A 题数据重算参数敏感性，确认第 1 条指出的单位问题确实存在。',
  location: 'Section 3.2 Assumptions; Report on Use of AI #1',
};
