# MCM 备赛工作台 · 2027 辅助学习系统

面向零基础学习者的 2027 MCM/ICM（美国大学生数学建模竞赛）免费辅助学习网站。  
纯静态站点、零构建、无后端；学习进度只保存在浏览器 `localStorage`，可导出 / 导入 JSON 备份。

**在线访问：** <https://elcatty.github.io/mcm-learning-system/>

---

## 这个站点解决什么问题

大多数美赛资料是"视频合集 + 模板包"，零基础的人看完仍然不知道下一步做什么。本站把规则、选题、路径、AI 合规、真题精读和赛中执行组织成一条可以走完的路线：

| 模块 | 你能得到什么 |
| --- | --- |
| 总览 `#/home` | 2027 赛程倒计时、关键事实、三条起步路线、今日任务、准备度 |
| 零基础入门 `#/start` | 北京时间轴、六条硬规则、建模六步闭环、分工、奖项体系、术语表、FAQ |
| A/B/C 选题 `#/tracks` | 三条赛道的本质 / 适合人群 / 能力清单 / 模型工具 / 七天试水 / 高频误区 / 对比表 / **8 题诊断** |
| 学习路径 `#/paths` | **14 天启动**、**8 周进阶**、**赛前 72 小时**三条清单 + **99 小时作战计划**，逐项打卡 |
| AI 协作实验室 `#/ai` | 2027 AI 政策要点、红黄绿灯边界、六步工作流、**8 个提问模板**（一键复制）、引用与披露写法、8 题小测、三个常见误解 |
| 真题与范文 `#/papers` | 2025–2026 A/B/C 六道真题精读（原题 PDF、任务拆解、建模路线、数据说明、坑点）+ 2025 C O 奖论文逐节拆解 |
| 免费资源库 `#/resources` | 51 个精选免费资源（官方文件 / B 站视频 / 课程 / 教材 / 工具 / 数据），按类型、方向、阶段筛选，可搜索、可收藏 |
| 我的作战室 `#/workspace` | 准备度、路径进度、学习足迹、AI 使用日志（导出 `Report on Use of AI` 草稿）、39 项论文自查、25 页预算器、学习笔记、JSON 备份 |

全站支持 `Ctrl/⌘ + K` 或 `/` 搜索，**日间 / 夜间双模式 × 暖纸 / 森林 / 海军蓝 / 极夜四套配色**（顶栏或侧边栏切换，选择保存在本机），移动端适配，打印清单。

---

## 内容口径（2027）

- 规则、赛程、提交方式、AI 政策均以 COMAP 官方 2027 页面为准（站内标注"更新于 2026-12-20"）：
  - 竞赛窗口：2027-01-28 17:00 EST → 2027-02-01 20:00 EST（北京时间 01-29 06:00 → 02-02 09:00，共 **99 小时**）
  - 提交截止：2027-02-01 21:00 EST（北京时间 02-02 10:00）
  - 注册截止：2027-01-28 15:00 EST（北京时间 01-29 04:00）
  - 论文 **25 页硬上限**（含摘要页、目录、正文、参考文献、附录与代码）；AI 报告附在 25 页之后、不计页数
  - AI 允许负责任地使用：正文行内引用 + 参考文献条目；非翻译类使用需保留 Query 与完整 Output，文末附 `Report on Use of AI`（官方 AI 政策 PDF 示例标题为 `Report on Use of AI Tools`，以当年 Instructions 为准）
- 真题 PDF、O 奖论文 PDF 与 2026 C 官方数据已随站内放在 `assets/`，可离线阅读。
- 第三方课程、视频与文章仅作学习推荐，站内逐条注明"为什么推荐 / 怎么用"；链接于 2026-12-20 逐条校验。

---

## 本地运行

站点使用原生 ES Modules，需要通过 HTTP 访问（直接双击 `index.html` 无法加载模块）：

```bash
# 在仓库根目录
python -m http.server 8765
# 打开 http://127.0.0.1:8765/
```

或 `npx serve .`。没有依赖、没有构建步骤。

---

## 目录结构

```text
.
├── index.html                  # 应用外壳：侧边栏、顶栏、主题面板、搜索弹窗、页脚
├── 404.html                    # GitHub Pages 404 回退
├── assets/
│   ├── css/style.css           # 设计系统（配色令牌、组件、响应式、打印、明暗模式）
│   ├── data/2026_MCM_Problem_C_Data.csv
│   ├── js/
│   │   ├── app.js              # 哈希路由、导航、倒计时、主题面板、全站搜索
│   │   ├── store.js            # localStorage 状态与统计（路径进度、连续天数、准备度）
│   │   ├── ui.js               # 图标、toast、复制/下载、倒计时快照、进度环
│   │   ├── data/               # 内容数据层（site / themes / tracks / paths / resources / papers / ai / checklist）
│   │   └── pages/              # 8 个页面模块（render + mount）
│   └── papers/                 # 2025–2026 原题 PDF、2025 C O 奖论文 PDF
└── .github/workflows/pages.yml # 推送 main 自动部署 GitHub Pages
```

### 如何扩展内容

- **加资源**：在 `assets/js/data/resources.js` 的 `RESOURCES` 追加一条（`id` 唯一），资源库、搜索、学习路径引用会自动出现。
- **加真题**：在 `assets/js/data/papers.js` 的 `PAPERS` 追加对象，并把 PDF 放进 `assets/papers/`。
- **改任务 / 路径**：`assets/js/data/paths.js`；任务 `id` 是进度存储的键，发布后不要改名。
- **改自查清单**：`assets/js/data/checklist.js`；`PAGE_SECTIONS` 同时驱动 25 页预算器。
- **改 AI 边界 / 模板 / 小测**：`assets/js/data/ai.js`。

进度存储键为 `mcm2027_state_v1`。修改数据结构时请在 `store.js` 的 `load()` 中做向后兼容合并。

### 主题与配色

- 顶栏右侧的配色按钮（移动端为调色盘图标）或侧边栏底部按钮可打开「主题与配色」面板：切换 **日间 / 夜间**，以及 **暖纸 Warm Paper / 森林 Forest / 海军蓝 Navy / 极夜 Midnight** 四套配色。
- 实现方式：`<html>` 上的 `data-theme`（`light` / `dark`）× `data-palette`（`paper` / `forest` / `navy` / `midnight`）驱动 `assets/css/style.css` 顶部的 CSS 变量块；组件只引用语义令牌（`--bg` `--surface` `--ink` `--accent` `--teal` `--gold` `--panel-*` `--nav-*` `--chart-1..8` 等），派生色用 `color-mix()` 计算，因此新增组件无需关心具体配色。
- 选择写入 `localStorage`（`theme` / `palette` 字段），刷新、跨页面保持；`重置全部` 不会重置主题与配色。
- 新增配色：在 `assets/css/style.css` 复制一组 `[data-palette="xxx"]` 与 `[data-palette="xxx"][data-theme="dark"]` 令牌块，并在 `assets/js/data/themes.js` 的 `PALETTES` 追加 `{ id, name, en, desc, swatch, meta }` 即可，切换面板与 `theme-color` 会自动出现。

---

## 部署（GitHub Pages）

推送到 `main` 后，`.github/workflows/pages.yml` 会通过 `actions/deploy-pages` 自动发布。  
仓库 Settings → Pages → Source 需为 **GitHub Actions**（本仓库已通过 API 配置）。

---

## 版权与免责声明

- 站内 2025–2026 赛题 PDF、2025 C O 奖论文 PDF 版权归 **COMAP** 所有，仅作为学习资料原样收录并注明来源；如版权方要求，请删除对应文件并改为官方链接。
- 站点为个人学习项目，不代表 COMAP 官方立场。规则与时间以 [COMAP 官方页面](https://www.contest.comap.com/undergraduate/contests/mcm/instructions.php) 为准。
- 所有学习记录仅存于当前浏览器，不上传服务器；清除浏览器数据或更换设备前请在"我的作战室"导出 JSON 备份。
