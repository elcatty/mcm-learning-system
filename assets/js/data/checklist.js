// 论文自查清单与 25 页预算器。
export const CHECKLIST_GROUPS = [
  {
    id: 'rules', title: '规则与匿名', icon: 'shield', desc: '这些是“一票否决”项，提交前逐条确认。',
    items: [
      { id: 'c_r1', text: '全文（含摘要、目录、正文、参考文献、附录、代码与题目特别要求）不超过 25 页。', critical: true, hint: '2027 起附录与代码也计入 25 页。' },
      { id: 'c_r2', text: 'AI 使用报告附在 25 页之后，且未计入 25 页；正文中没有把 AI 报告算进页数。', critical: true, hint: '若未使用 AI，也确认正文中没有需要披露的 AI 工具。' },
      { id: 'c_r3', text: '全文没有任何队员、指导教师、学校名称、致谢或其他可识别身份的信息。', critical: true, hint: '包括页眉、页脚、图片水印、文件属性、代码注释。' },
      { id: 'c_r4', text: '每页顶部有页眉：Team # [控制号], Page X of 25（或实际总页数，且总页数不超过 25）。', critical: true, hint: '按 2027 规则，每页都需控制号与页码。' },
      { id: 'c_r5', text: 'PDF 为英文、字体不小于 12pt、排版清晰、公式与图片正常显示。', critical: true },
      { id: 'c_r6', text: 'PDF 以团队控制号命名（如 0000000.pdf），大小小于 25MB。', critical: true },
      { id: 'c_r7', text: '通过 2027 在线表单提交，控制号、指导教师 ID、选题填写正确；只提交一次并保存成功凭证。', critical: true },
    ],
  },
  {
    id: 'structure', title: '结构与摘要页', icon: 'file', desc: '评委先看摘要，再决定是否细读正文。',
    items: [
      { id: 'c_s1', text: '第 1 页是 1 页以内的 Summary Sheet，包含问题、方法、关键数字、验证与建议。', critical: true },
      { id: 'c_s2', text: '摘要不是题目的复述，也没有“本文研究了……具有重要意义”这类空话。' },
      { id: 'c_s3', text: '题目每个小问都有明确回答，正文/摘要/Memo 中能一一对应。', critical: true },
      { id: 'c_s4', text: '若题目要求 Memo / Letter，已包含且在 25 页内，语气面向决策者而非评委。' },
      { id: 'c_s5', text: '目录页码与正文一致（若使用目录，它计入 25 页）。' },
      { id: 'c_s6', text: '参考文献完整、格式统一，正文引用与文献列表一一对应。' },
    ],
  },
  {
    id: 'model', title: '模型与假设', icon: 'compass', desc: '模型是否真的回答了问题，而不是展示技巧？',
    items: [
      { id: 'c_m1', text: '先有 baseline，再有扩展；每个扩展都说明解决了 baseline 的什么不足。', critical: true },
      { id: 'c_m2', text: '每条关键假设都有“理由 + 影响 + 检验方式”，不是只列愿望。', critical: true },
      { id: 'c_m3', text: '所有变量有定义、单位与范围；方程两边量纲一致。' },
      { id: 'c_m4', text: '代码/求解过程与论文中写的方程、约束、目标一致。', critical: true },
      { id: 'c_m5', text: '模型复杂度与数据/时间匹配；没有为了“高级”而堆砌算法。' },
      { id: 'c_m6', text: '对模型选择有理由：为什么不用更简单的/更复杂的替代方案？' },
    ],
  },
  {
    id: 'validation', title: '结果、验证与不确定性', icon: 'target', desc: '算出来不等于可信。',
    items: [
      { id: 'c_v1', text: '关键数字有唯一来源表，摘要、正文、图表三处一致。', critical: true },
      { id: 'c_v2', text: '至少做了一种模型验证（对照已知结果、边界情况、另一方法或样本外测试）。', critical: true },
      { id: 'c_v3', text: '敏感性/不确定性分析回答了“哪个因素最要紧、结论在什么范围成立”，而不是只放图。', critical: true },
      { id: 'c_v4', text: '没有把相关性写成因果；对无法识别的结论明确说“不能推断”。' },
      { id: 'c_v5', text: '明确写出局限、适用条件与可能的扩展。' },
    ],
  },
  {
    id: 'visual', title: '图表与表达', icon: 'chart', desc: '图表承担论证，不是装饰。',
    items: [
      { id: 'c_g1', text: '每张图有“结论式”标题或引导句；坐标轴有标签与单位，图例清晰。' },
      { id: 'c_g2', text: '图表在正文中被引用并解释；没有“孤儿图”或纯凑页数的图。' },
      { id: 'c_g3', text: '图表风格统一（配色、字体、字号、有效数字），黑白打印也能读懂。' },
      { id: 'c_g4', text: '英文表达清晰、时态一致、没有明显语法错误；关键术语前后统一。' },
      { id: 'c_g5', text: '页数分配合理：没有前松后紧，也没有用超大空白/低信息图凑页。' },
    ],
  },
  {
    id: 'integrity', title: '引用、数据与 AI 合规', icon: 'sparkles', desc: 'AI 时代最容易翻车，也最容易通过好习惯避免。',
    items: [
      { id: 'c_i1', text: '所有外部观点、数据、图表、代码来源都有引用；直接引用有引号或明确标识。', critical: true },
      { id: 'c_i2', text: '数据来源写清名称、版本/访问日期、许可证或使用许可。' },
      { id: 'c_i3', text: '所有使用的 AI 工具（含翻译、数学软件、代码补全等）都已在正文行内引用并在参考文献列出。', critical: true },
      { id: 'c_i4', text: 'Report on Use of AI 包含工具/版本、用途、输入输出（按官方示例）与核验说明；标题与当年 Instructions 一致。', critical: true },
      { id: 'c_i5', text: '逐条核验过 AI 生成的引用、数字、公式与代码输出；没有编造参考文献或验证结果。', critical: true },
      { id: 'c_i6', text: '比赛期间没有向队外任何人求助，也没有在任何公开平台发布赛题、思路或成果。', critical: true },
    ],
  },
  {
    id: 'submit', title: '导出与提交', icon: 'send', desc: '最后一公里，预留缓冲。',
    items: [
      { id: 'c_u1', text: '最终 PDF 在另一台设备/另一个阅读器打开正常，字体已嵌入、图片不糊。', critical: true },
      { id: 'c_u2', text: '文件属性中不含姓名/学校等身份信息；已做最终匿名扫描。', critical: true },
      { id: 'c_u3', text: '提前至少 1 小时提交；提交成功页面/确认信息已截图存档。' },
      { id: 'c_u4', text: '团队约定：2 月 2 日 06:00 后不再改核心结论，只修拼写/格式/明显错误。' },
    ],
  },
];

export const CHECKLIST_ALL = CHECKLIST_GROUPS.flatMap((g) => g.items);

export const PAGE_SECTIONS = [
  { id: 'summary', label: 'Summary Sheet（摘要页）', fixed: true, pages: 1, note: '固定 1 页，评委第一印象。' },
  { id: 'toc', label: 'Table of Contents（目录）', pages: 0.5, note: '鼓励但计入 25 页；可精简为半页。' },
  { id: 'intro', label: 'Introduction & Restatement', pages: 1.5, note: '背景、问题重述、总体思路图。' },
  { id: 'assume', label: 'Assumptions & Notation', pages: 1.5, note: '假设表 + 符号表，别写成愿望清单。' },
  { id: 'data', label: 'Data / Preprocessing', pages: 1.5, note: '数据来源、清洗、口径、局限；A 题可换成参数来源。' },
  { id: 'model', label: 'Model Development', pages: 6, note: '主体模型：假设→方程/约束→求解。A 题可多一点，C 题可少一点。' },
  { id: 'results', label: 'Results & Scenario Analysis', pages: 4, note: '逐小问回答，图表承担论证。' },
  { id: 'valid', label: 'Validation & Sensitivity', pages: 3, note: '验证、误差、敏感性、不确定性。' },
  { id: 'discuss', label: 'Strengths, Limitations & Extensions', pages: 1.5, note: '诚实写局限，比空泛自夸加分。' },
  { id: 'memo', label: 'Memo / Letter（如题目要求）', pages: 1, note: 'B/C 题常见；A 题可设为 0。' },
  { id: 'refs', label: 'References', pages: 1, note: '含数据与 AI 工具引用，计入 25 页。' },
  { id: 'appendix', label: 'Appendix / Core Code', pages: 0.5, note: '只放支撑论证的核心片段；全文代码不提交、也不靠附录凑页。' },
];

export const PAGE_TIPS = [
  '25 页是上限，不是目标。内容完整、逻辑闭合的 20–24 页，通常比塞满 25 页更易读。',
  '先做“页数预算”，写作时每完成一节就更新实际页数；不要等最后一天才发现超页。',
  'AI 使用报告单独放在 25 页之后，不要把它算进预算，也不要在正文里写“见 AI 报告第 X 页”造成页码混乱。',
  '如果某节超支，先删重复解释和低信息图，不要靠缩小字号或压缩页边距——规则要求可读字体至少 12pt。',
  'B/C 题的 Memo/Letter 是题目要求，必须计入 25 页；它不是摘要的复制粘贴，要单独留出预算。',
];
