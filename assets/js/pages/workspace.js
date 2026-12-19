// 我的作战室：进度、AI 日志、论文自查、页数预算、学习笔记
import { Store, overallStats, pathStats, streakDays, dateKey } from '../store.js';
import { PATHS, getPath, flattenPath } from '../data/paths.js';
import { CHECKLIST_GROUPS, CHECKLIST_ALL, PAGE_SECTIONS, PAGE_TIPS } from '../data/checklist.js';
import { RESOURCE_MAP } from '../data/resources.js';
import { TRACKS, TRACK_ORDER } from '../data/tracks.js';
import { AI_LOG_SEED } from '../data/ai.js';
import { icon, esc, ring, toast, downloadText, copyText, fmtDate, timeAgo, emptyState } from '../ui.js';

const TRACK_COLOR = { A: 'var(--accent)', B: 'var(--teal)', C: 'var(--gold)' };
const TABS = [
  { id: 'progress', label: '概览与进度', icon: 'chart' },
  { id: 'ai', label: 'AI 使用日志', icon: 'sparkles' },
  { id: 'check', label: '论文自查', icon: 'shield' },
  { id: 'budget', label: '页数预算', icon: 'file' },
  { id: 'notes', label: '学习笔记', icon: 'pen' },
];
const BUDGET_COLORS = ['#C8553D', '#D98E5F', '#B9852E', '#8A9A5B', '#1F6F78', '#3E8E9A', '#4A7FB5', '#6B6FA8', '#8C6BA8', '#B56B8A', '#7A8B99', '#A39A8B'];

function rerender() { window.dispatchEvent(new Event('hashchange')); }

/* ── 顶部概览 ─────────────────────────────────────────────────────────── */
function heroHTML(state) {
  const o = overallStats();
  const color = o.readiness >= 80 ? 'var(--green)' : o.readiness >= 40 ? 'var(--teal)' : 'var(--accent)';
  return `
    <div class="ws-top">
      <div class="ws-hero">
        <div class="ws-hero__ring ring-wrap">${ring(o.readiness, 88, 7, color)}<span class="ring-wrap__text" style="font-size:15px;">${o.readiness}%</span></div>
        <div style="flex:1;min-width:230px;">
          <div class="card__label">MY STUDIO · 本机数据</div>
          <h2 id="wsGreeting">${state.profile.name ? `你好，${esc(state.profile.name)}` : '你好，同学'} <span style="font-weight:400;color:var(--muted);font-size:15px;">准备度 ${o.readiness}%</span></h2>
          <p>诊断、路径任务、笔记、AI 日志、自查与作战计划共同构成准备度。数据只保存在这个浏览器，记得定期导出备份。</p>
          <div class="ws-hero__form">
            <input class="input input--sm" id="wsName" type="text" maxlength="20" placeholder="怎么称呼你" value="${esc(state.profile.name)}" aria-label="你的名字">
            <select class="select input--sm" id="wsTrack" aria-label="当前方向">
              <option value="">方向未定</option>
              ${TRACK_ORDER.map((id) => `<option value="${id}" ${state.profile.track === id ? 'selected' : ''}>${id} · ${esc(TRACKS[id].name)}</option>`).join('')}
            </select>
            <button class="btn btn--accent btn--sm" type="button" id="profileSave">${icon('check', 14)} 保存资料</button>
          </div>
        </div>
      </div>
      <div class="ws-quick">
        <div class="row row--between"><h3>数据与备份</h3><span class="chip chip--muted">${icon('shield', 12)} 仅本机</span></div>
        <div class="ws-stats">
          <div class="ws-stat"><strong id="statTasks">${o.completedCount}</strong><span>路径任务</span></div>
          <div class="ws-stat"><strong id="statNotes">${o.notes}</strong><span>学习笔记</span></div>
          <div class="ws-stat"><strong id="statAi">${o.logs}</strong><span>AI 日志</span></div>
          <div class="ws-stat"><strong id="statCheck">${o.checklistDone}/${CHECKLIST_ALL.length}</strong><span>论文自查</span></div>
        </div>
        <div class="btn-row">
          <button class="btn btn--soft btn--sm" type="button" id="exportJson">${icon('download', 14)} 导出备份 JSON</button>
          <button class="btn btn--ghost btn--sm" type="button" id="importBtn">${icon('upload', 14)} 导入备份</button>
          <input type="file" id="importFile" accept="application/json,.json" hidden>
          <button class="btn btn--ghost btn--sm" type="button" id="printBtn">${icon('printer', 14)} 打印当前页</button>
          <button class="btn btn--danger btn--sm" type="button" id="resetAll">${icon('trash', 14)} 重置全部</button>
        </div>
      </div>
    </div>`;
}

function navHTML(tab, state) {
  const o = overallStats();
  const counts = { ai: o.logs, check: o.checklistDone, notes: o.notes, progress: '', budget: '' };
  return `<nav class="ws-nav no-print" aria-label="作战室功能">
    ${TABS.map((t) => `<a class="ws-nav__btn ${t.id === tab ? 'is-active' : ''}" href="#/workspace/${t.id === 'progress' ? '' : t.id}">${icon(t.icon, 15)} ${esc(t.label)} ${counts[t.id] !== '' ? `<span class="count" id="wsCount${t.id}">${counts[t.id]}</span>` : ''}</a>`).join('')}
  </nav>`;
}

/* ── 概览与进度 ───────────────────────────────────────────────────────── */
function activityHTML(state) {
  const days = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const k = dateKey(d);
    days.push({ k, label: `${d.getMonth() + 1}/${d.getDate()}`, count: state.activity[k] || 0 });
  }
  const max = Math.max(1, ...days.map((d) => d.count));
  const total = days.reduce((a, d) => a + d.count, 0);
  return `
    <div class="activity" aria-label="近 14 天学习活动">
      ${days.map((d, i) => `<div class="activity__col ${d.count ? 'has' : ''}" title="${d.k}：${d.count} 次学习动作"><div class="activity__bar" style="height:${d.count ? Math.max(10, Math.round((d.count / max) * 64)) : 4}px"></div><div class="activity__label">${i % 3 === 0 || i === 13 ? d.label.split('/')[1] : ''}</div></div>`).join('')}
    </div>
    <div class="row row--between small muted" style="margin-top:6px;"><span>近 14 天共 ${total} 次学习动作</span><span>连续 ${streakDays()} 天</span></div>`;
}

function progressTab(state) {
  const diag = state.diagnostic;
  const bookmarks = state.bookmarks.map((id) => RESOURCE_MAP[id]).filter(Boolean);
  return `
    <div class="ws-two">
      <div class="ws-card">
        <h3>我的路径进度</h3>
        <p class="ws-card__desc">当前路径会显示在首页“今天先做一件事”。切换路径不会丢失已完成记录。</p>
        ${PATHS.map((p) => {
          const s = pathStats(p.id);
          const isActive = (state.activePath || 'p14') === p.id;
          return `<div class="path-progress-row">
            <div class="path-progress-row__main">
              <div class="path-progress-row__title"><span>${esc(p.name)} ${isActive ? '<span class="chip chip--green" style="font-size:10px;padding:1px 7px;margin-left:4px;">当前</span>' : ''}</span><span>${s.done}/${s.total} · ${s.pct}%</span></div>
              <div class="progress progress--thin"><span style="width:${s.pct}%;background:${p.accent};"></span></div>
            </div>
            <button class="btn btn--ghost btn--sm" type="button" data-set-active-path="${p.id}" ${isActive ? 'disabled' : ''}>${isActive ? '当前' : '设为当前'}</button>
          </div>`;
        }).join('')}
        <div class="btn-row" style="margin-top:14px;"><a class="btn btn--soft btn--sm" href="#/paths">${icon('route', 14)} 打开学习路径</a></div>
      </div>
      <div class="ws-card">
        <h3>学习足迹</h3>
        <p class="ws-card__desc">完成一个任务 +2，保存诊断 +3，写一条 AI 日志 +2。不是打卡竞赛，只是让进步可见。</p>
        ${activityHTML(state)}
      </div>
    </div>

    <div class="ws-two">
      <div class="ws-card">
        <h3>选题诊断结果</h3>
        ${diag ? `
          <p class="ws-card__desc">完成于 ${fmtDate(diag.date, true)} · ${diag.tie ? '结果接近，建议试水' : '当前倾向'}</p>
          <div class="row row--top" style="gap:14px;flex-wrap:wrap;">
            <span class="diag-result__letter" style="background:${TRACK_COLOR[diag.recommended]};width:52px;height:52px;font-size:30px;border-radius:13px;">${diag.recommended}</span>
            <div style="flex:1;min-width:200px;">
              <strong style="font-family:var(--font-serif);font-size:20px;">${diag.recommended} · ${esc(TRACKS[diag.recommended].name)}</strong>
              <p class="small muted" style="margin-top:2px;">${esc(TRACKS[diag.recommended].tagline)}</p>
            </div>
          </div>
          <div class="diag-bars" style="margin-top:14px;">
            ${TRACK_ORDER.map((id) => `<div class="diag-bar"><span><strong style="color:${TRACK_COLOR[id]};">${id}</strong> ${esc(TRACKS[id].name)}</span><div class="diag-bar__track"><div class="diag-bar__fill" style="width:${Math.round((diag.scores[id] / Math.max(...Object.values(diag.scores), 1)) * 100)}%;background:${TRACK_COLOR[id]};"></div></div><span class="diag-bar__score">${Number(diag.scores[id]).toFixed(1)}</span></div>`).join('')}
          </div>
          <div class="btn-row" style="margin-top:14px;"><a class="btn btn--soft btn--sm" href="#/tracks/${diag.recommended.toLowerCase()}">查看 ${diag.recommended} 深度页</a><a class="btn btn--ghost btn--sm" href="#/tracks">重新诊断</a></div>
        ` : `${emptyState('还没有诊断结果', '8 道题、3 分钟，先找到你更偏好的思维方式。', 'compass')}<div class="btn-row" style="margin-top:12px;"><a class="btn btn--accent btn--sm" href="#/tracks">${icon('compass', 14)} 去做选题诊断</a></div>`}
      </div>
      <div class="ws-card">
        <h3>我的收藏 <span class="small muted" style="font-family:var(--font-sans);font-weight:400;">(${bookmarks.length})</span></h3>
        <p class="ws-card__desc">在资源库点书签图标收藏；这里只展示，不占额外空间。</p>
        <div id="bookmarkList" class="stack--sm" style="display:grid;">
          ${bookmarks.length ? bookmarks.map((r) => `
            <div class="row row--between bookmark-item" style="padding:9px 11px;border:1px solid var(--line);border-radius:10px;background:var(--surface-2);gap:8px;">
              <div style="min-width:0;"><a href="${esc(r.url)}" target="_blank" rel="noopener" style="font-size:13px;font-weight:600;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(r.title)}</a><span class="small muted">${esc(r.type)} · ${esc(r.source)}</span></div>
              <button class="icon-btn" type="button" data-remove-bookmark="${r.id}" aria-label="移除收藏：${esc(r.title)}" title="移除收藏">${icon('x', 14)}</button>
            </div>`).join('') : emptyState('还没有收藏', '去资源库挑 2–3 个这周真正会用的资源。', 'bookmark')}
        </div>
        <div class="btn-row" style="margin-top:12px;"><a class="btn btn--soft btn--sm" href="#/resources">${icon('library', 14)} 去资源库</a></div>
      </div>
    </div>`;
}

/* ── AI 日志 ──────────────────────────────────────────────────────────── */
function logEntry(log, index = 1) {
  const head = `${index}. ${log.tool || '[工具名]'}${log.version ? ` (${log.version}, accessed ${log.date || '[日期]'})` : (log.date ? ` (accessed ${log.date})` : '')}`;
  return [
    head,
    `Purpose: ${log.purpose || '[用途]'}`,
    `Query: ${log.prompt || '[粘贴你输入给 AI 的原文]'}`,
    `Output: ${log.output || '[粘贴 AI 的完整输出]'}`,
    `How used: ${log.usage || '[采纳/修改/拒绝了什么]'}`,
    `Verification: ${log.verification || '[如何核验]'}`,
    log.location ? `Location in paper: ${log.location}` : '',
  ].filter(Boolean).join('\n');
}

function buildReport(logs) {
  const ordered = [...logs].reverse();
  return `Report on Use of AI\n\n${ordered.map((l, i) => logEntry(l, i + 1)).join('\n\n')}\n`;
}

function logsHTML(state) {
  if (!state.aiLogs.length) return emptyState('还没有 AI 使用记录', '每次用 AI（包括翻译、代码补全）都记一条；写报告时一键生成草稿。', 'sparkles');
  return state.aiLogs.map((log) => `
    <div class="log-item" data-log-id="${log.id}">
      <div class="log-item__head">
        <div>
          <div class="log-item__title"><strong>${esc(log.tool || '未命名工具')}</strong>${log.version ? `<span class="chip chip--muted">${esc(log.version)}</span>` : ''}<span class="chip chip--accent">${esc(log.purpose || '未填写用途')}</span></div>
          <div class="log-item__meta">${esc(log.date || '')} · 记录于 ${fmtDate(log.createdAt, true)}${log.location ? ` · ${esc(log.location)}` : ''}</div>
        </div>
        <div class="btn-row">
          <button class="icon-btn icon-btn--copy" type="button" data-copy-log="${log.id}" title="复制这条记录" aria-label="复制这条记录">${icon('copy', 14)}</button>
          <button class="icon-btn" type="button" data-del-log="${log.id}" title="删除这条记录" aria-label="删除这条记录">${icon('trash', 14)}</button>
        </div>
      </div>
      <div class="log-item__body">
        <div class="log-field"><b>Query · 输入</b><pre>${esc(log.prompt || '—')}</pre></div>
        <div class="log-field"><b>Output · 输出</b><pre>${esc(log.output || '—')}</pre></div>
        <div class="log-field"><b>How used · 如何采用</b>${esc(log.usage || '—')}</div>
        <div class="log-field"><b>Verification · 核验方式</b>${esc(log.verification || '—')}</div>
      </div>
    </div>`).join('');
}

function aiTab(state) {
  const today = dateKey();
  return `
    <div class="callout callout--warn">${icon('alert', 17)}<div><strong>写报告前先看：</strong>官方示例要求非翻译场景保留 <span class="mono">Query</span> 原文与 <span class="mono">Output</span> 全文；翻译与代码补全可用说明句。2027 Instructions 的章节名是 <span class="mono">Report on Use of AI</span>（政策 PDF 示例为 “Report on Use of AI Tools”），提交前以当年官方页面为准。导出的 Markdown 只是整理草稿，请按官方最新要求核对。</div></div>
    <div class="ws-card">
      <div class="row row--between row--wrap" style="margin-bottom:4px;"><h3>新增 AI 使用记录</h3><span class="chip chip--muted">${icon('shield', 12)} 仅保存在本机</span></div>
      <p class="ws-card__desc">开赛第一分钟就开始记。别等写报告时凭记忆补，那时你早就忘了哪个输出被采纳、怎么核验的。</p>
      <form id="aiLogForm" class="stack" autocomplete="off">
        <div class="form-grid">
          <div class="field"><label for="aiTool">工具名称 *</label><input class="input" id="aiTool" type="text" placeholder="如 ChatGPT / Claude / DeepL / GitHub Copilot" required></div>
          <div class="field"><label for="aiVersion">模型 / 版本</label><input class="input" id="aiVersion" type="text" placeholder="如 GPT-5.x / 2026-xx 版本"></div>
          <div class="field"><label for="aiDate">使用日期</label><input class="input" id="aiDate" type="date" value="${today}"></div>
          <div class="field"><label for="aiPurpose">用途 *</label><input class="input" id="aiPurpose" type="text" placeholder="如 润色摘要 / 审查 ODE 代码 / 翻译整篇论文" required></div>
          <div class="field field--full"><label for="aiPrompt">输入 Query（尽量保留原文）</label><textarea class="textarea" id="aiPrompt" rows="3" placeholder="把实际输入给 AI 的文字贴在这里；翻译场景可只写说明句。"></textarea></div>
          <div class="field field--full"><label for="aiOutput">输出 Output（保留全文或完整摘要）</label><textarea class="textarea" id="aiOutput" rows="3" placeholder="官方示例要求保留完整输出；若内容很长，先导出原文另存，再在此保留全文。"></textarea></div>
          <div class="field"><label for="aiUsage">如何采用</label><textarea class="textarea" id="aiUsage" rows="2" placeholder="采纳了哪些、改了哪些、拒绝了哪些"></textarea></div>
          <div class="field"><label for="aiVerify">核验方式</label><textarea class="textarea" id="aiVerify" rows="2" placeholder="如何确认数字、引用、代码或语言修改正确"></textarea></div>
          <div class="field field--full"><label for="aiLocation">进入论文的位置</label><input class="input" id="aiLocation" type="text" placeholder="如 Section 3.2 Assumptions；Report on Use of AI #1"></div>
        </div>
        <div class="btn-row">
          <button class="btn btn--accent" type="submit">${icon('plus', 15)} 保存记录</button>
          <button class="btn btn--ghost" type="button" id="aiFillDemo">${icon('pen', 14)} 填入示例</button>
          <button class="btn btn--ghost" type="button" id="aiClearForm">${icon('refresh', 14)} 清空表单</button>
        </div>
      </form>
    </div>

    <div class="ws-card">
      <div class="row row--between row--wrap" style="margin-bottom:10px;">
        <div><h3>使用记录 <span class="small muted" style="font-family:var(--font-sans);font-weight:400;" id="aiLogCount">(${state.aiLogs.length})</span></h3><p class="ws-card__desc" style="margin-bottom:0;">导出时按时间正序编号；请确认每条都包含工具、版本、用途与输入输出。</p></div>
        <div class="btn-row">
          <button class="btn btn--soft btn--sm" type="button" id="aiCopyReport">${icon('copy', 14)} 复制报告草稿</button>
          <button class="btn btn--accent btn--sm" type="button" id="aiExportReport">${icon('download', 14)} 导出 .md</button>
        </div>
      </div>
      <div class="log-list" id="logList">${logsHTML(state)}</div>
    </div>`;
}

/* ── 论文自查 ─────────────────────────────────────────────────────────── */
function checkStats(state) {
  const done = CHECKLIST_ALL.filter((i) => state.paperCheck[i.id]).length;
  const total = CHECKLIST_ALL.length;
  const criticalLeft = CHECKLIST_ALL.filter((i) => i.critical && !state.paperCheck[i.id]).length;
  return { done, total, pct: Math.round((done / total) * 100), criticalLeft };
}

function checkScoreHTML(state) {
  const s = checkStats(state);
  const color = s.done === s.total ? 'var(--green)' : s.criticalLeft ? 'var(--accent)' : 'var(--gold)';
  const title = s.done === s.total ? '全部通过：可以进入提交演练' : s.criticalLeft ? `还有 ${s.criticalLeft} 项硬规则未确认` : '硬规则已确认，还有非硬规则待检查';
  const desc = s.done === s.total ? '不要大意：提交前再按官方规则核对一次页数、匿名与 AI 报告标题。' : s.criticalLeft ? '带“硬规则”标记的条目可能导致降级、取消资格或不被评审，请优先处理。' : '继续完成表达、图表与导出细节；全部勾选后再打印一份纸质版交叉检查。';
  return `
    <div class="ring-wrap">${ring(s.pct, 78, 7, color)}<span class="ring-wrap__text" style="font-size:14px;">${s.pct}%</span></div>
    <div style="flex:1;min-width:220px;"><div class="card__label">PAPER AUDIT · ${s.done}/${s.total}</div><h3>${title}</h3><p>${desc}</p></div>
    <div class="btn-row no-print"><button class="btn btn--soft btn--sm" type="button" data-print>${icon('printer', 14)} 打印清单</button><button class="btn btn--ghost btn--sm" type="button" id="checkReset">${icon('refresh', 14)} 清空勾选</button></div>`;
}

function checkTab(state) {
  return `
    <div class="check-score" id="checkScore">${checkScoreHTML(state)}</div>
    <div class="stack">
      ${CHECKLIST_GROUPS.map((g) => {
        const done = g.items.filter((i) => state.paperCheck[i.id]).length;
        return `<section class="check-group" data-check-group="${g.id}">
          <div class="check-group__head">
            <span class="check-group__icon">${icon(g.icon, 16)}</span>
            <div><h4>${esc(g.title)}</h4><p>${esc(g.desc)}</p></div>
            <span class="check-group__count" data-check-count="${g.id}">${done} / ${g.items.length}</span>
          </div>
          <div class="check-group__body">
            ${g.items.map((it) => `<label class="check">
              <input type="checkbox" data-paper-id="${it.id}" ${state.paperCheck[it.id] ? 'checked' : ''}>
              <span class="check__box">${icon('check', 12)}</span>
              <span class="check__body"><span class="check__text">${esc(it.text)} ${it.critical ? '<span class="chip chip--red" style="font-size:9.5px;padding:0 6px;margin-left:4px;">硬规则</span>' : ''}</span>${it.hint ? `<span class="check__hint">${esc(it.hint)}</span>` : ''}</span>
            </label>`).join('')}
          </div>
        </section>`;
      }).join('')}
    </div>`;
}

/* ── 页数预算 ─────────────────────────────────────────────────────────── */
function budgetTotals(state) {
  const total = PAGE_SECTIONS.reduce((a, s) => a + (Number(state.pageBudget[s.id]) || 0), 0);
  return { total: Math.round(total * 10) / 10, left: Math.round((25 - total) * 10) / 10, over: total > 25 };
}

function budgetSummaryHTML(state) {
  const { total, left, over } = budgetTotals(state);
  const scale = over ? total : 25;
  return `
    <div class="budget-total" style="margin-bottom:0;border:0;padding:0;background:transparent;">
      <div><div class="card__label">TOTAL · 25 页预算（AI 报告不计入）</div><div class="budget-total__num" style="color:${over ? 'var(--red)' : 'var(--ink)'};">${total}<small>/ 25 页</small></div></div>
      <div style="text-align:right;">
        <span class="chip ${over ? 'chip--red' : left <= 1 ? 'chip--gold' : 'chip--green'}">${over ? `超出 ${Math.abs(left)} 页` : left === 0 ? '刚好用完 25 页' : `还剩 ${left} 页缓冲`}</span>
        <p class="small muted" style="margin-top:6px;max-width:340px;">${over ? '必须删减：先删重复解释、低信息图和非核心附录，不要缩小字号。' : left < 1 ? '缓冲很薄，写作时留意图表与参考文献占页。' : '25 页是上限不是目标；20–24 页的完整论文通常更好读。'}</p>
      </div>
    </div>
    <div class="budget-bar" aria-hidden="true">
      ${PAGE_SECTIONS.map((s, i) => {
        const v = Number(state.pageBudget[s.id]) || 0;
        return v > 0 ? `<span style="width:${(v / scale) * 100}%;background:${BUDGET_COLORS[i % BUDGET_COLORS.length]};" title="${esc(s.label)}：${v} 页"></span>` : '';
      }).join('')}
    </div>`;
}

function budgetTab(state) {
  return `
    <div class="ws-card">
      <div class="row row--between row--wrap" style="margin-bottom:12px;">
        <div><h3>25 页预算器</h3><p class="ws-card__desc" style="margin-bottom:0;">按 0.5 页调整。预算自动保存；摘要页固定 1 页。AI 报告在 25 页之外，不纳入预算。</p></div>
        <div class="btn-row">
          <button class="btn btn--ghost btn--sm" type="button" data-budget-preset="A">A 型参考（无 Memo）</button>
          <button class="btn btn--ghost btn--sm" type="button" data-budget-preset="BC">B/C 型参考（含 Memo）</button>
          <button class="btn btn--soft btn--sm" type="button" id="budgetReset">${icon('refresh', 14)} 重置默认</button>
        </div>
      </div>
      <div id="budgetSummary">${budgetSummaryHTML(state)}</div>
      <div class="budget-grid" style="margin-top:16px;">
        ${PAGE_SECTIONS.map((s, i) => {
          const v = Number(state.pageBudget[s.id]) || 0;
          return `<div class="budget-row">
            <div class="budget-row__label"><span style="width:8px;height:8px;border-radius:50%;background:${BUDGET_COLORS[i % BUDGET_COLORS.length]};display:inline-block;flex:none;"></span><span>${esc(s.label)}<span class="budget-row__note">${esc(s.note)}</span></span></div>
            <input class="input input--sm" type="number" min="0" max="25" step="0.5" value="${v}" data-budget-id="${s.id}" ${s.fixed ? 'disabled' : ''} aria-label="${esc(s.label)}页数">
          </div>`;
        }).join('')}
      </div>
      <div class="callout" style="margin-top:16px;">${icon('info', 17)}<div><strong>页数分配不是死的：</strong>A 题没有 Memo/Letter，模型与验证可以多分；B/C 题有 Memo，模型部分要更克制。先写提纲估页数，每完成一节就回来更新。</div></div>
    </div>
    <div class="ws-card">
      <h3>五条页数纪律</h3>
      <ul class="note-list" style="margin-top:10px;">${PAGE_TIPS.map((t) => `<li>${icon('checkCircle', 15)}<span>${esc(t)}</span></li>`).join('')}</ul>
    </div>`;
}

/* ── 学习笔记 ─────────────────────────────────────────────────────────── */
function notesHTML(state) {
  if (!state.notes.length) return emptyState('还没有笔记', '把今天的一个问题、一个复盘、一个好句式记下来。', 'pen');
  return state.notes.map((n) => `
    <article class="note-card" data-note-id="${n.id}">
      <div class="note-card__head">
        <div><h4>${esc(n.title)}</h4><div class="note-card__date">${fmtDate(n.createdAt, true)} · ${timeAgo(n.updatedAt)}</div></div>
        <button class="icon-btn" type="button" data-note-del="${n.id}" title="删除笔记" aria-label="删除笔记：${esc(n.title)}">${icon('trash', 14)}</button>
      </div>
      ${n.body ? `<div class="note-card__body">${esc(n.body)}</div>` : ''}
      ${n.tags ? `<div class="note-card__tags">${n.tags.split(/[,，\s]+/).filter(Boolean).map((t) => `<span class="chip chip--muted">#${esc(t)}</span>`).join('')}</div>` : ''}
    </article>`).join('');
}

function notesTab(state) {
  return `
    <div class="notes-layout">
      <div class="ws-card">
        <h3>新建笔记</h3>
        <p class="ws-card__desc">记问题、复盘、写作句式、数据来源都可以。不要写成摘抄，用自己的话。</p>
        <form id="noteForm" class="stack" autocomplete="off">
          <div class="field"><label for="noteTitle">标题 *</label><input class="input" id="noteTitle" type="text" maxlength="80" placeholder="如：为什么我们的假设 A2 站不住" required></div>
          <div class="field"><label for="noteTags">标签（逗号或空格分隔）</label><input class="input" id="noteTags" type="text" placeholder="如：假设 敏感性 复盘"></div>
          <div class="field"><label for="noteBody">正文</label><textarea class="textarea" id="noteBody" rows="7" placeholder="写清楚：我原来怎么想、哪里卡住、证据是什么、下一步做什么。"></textarea></div>
          <button class="btn btn--accent" type="submit">${icon('plus', 15)} 保存笔记</button>
        </form>
      </div>
      <div class="stack">
        <div class="row row--between row--wrap">
          <span class="small muted">共 <strong id="noteCount">${state.notes.length}</strong> 条笔记</span>
          <button class="btn btn--soft btn--sm" type="button" id="exportNotes">${icon('download', 14)} 导出全部笔记 .md</button>
        </div>
        <div class="stack" id="noteList">${notesHTML(state)}</div>
      </div>
    </div>`;
}

/* ── 渲染与挂载 ───────────────────────────────────────────────────────── */
export function render(ctx) {
  const state = Store.get();
  const tab = TABS.some((t) => t.id === ctx.segments[0]) ? ctx.segments[0] : 'progress';
  let panel = '';
  if (tab === 'progress') panel = progressTab(state);
  else if (tab === 'ai') panel = aiTab(state);
  else if (tab === 'check') panel = checkTab(state);
  else if (tab === 'budget') panel = budgetTab(state);
  else panel = notesTab(state);

  return `
  <div class="ws-page">
    <header class="page-head">
      <div class="page-head__eyebrow">MY STUDIO · 本机数据</div>
      <h1>我的作战室：<br>把“看过”变成“做完”。</h1>
      <p>这里集中管理你的进度、AI 日志、论文自查、页数预算与学习笔记。所有数据只保存在当前浏览器，不上传服务器；换设备前记得导出 JSON 备份。</p>
    </header>
    ${heroHTML(state)}
    ${navHTML(tab, state)}
    <div class="ws-panel">${panel}</div>
  </div>`;
}

function updateQuickStats(page) {
  const state = Store.get();
  const o = overallStats();
  const set = (id, val) => { const el = page.querySelector('#' + id); if (el) el.textContent = val; };
  set('statTasks', o.completedCount);
  set('statNotes', o.notes);
  set('statAi', o.logs);
  set('statCheck', `${o.checklistDone}/${CHECKLIST_ALL.length}`);
  set('wsCountai', o.logs);
  set('wsCountcheck', o.checklistDone);
  set('wsCountnotes', o.notes);
}

function updateCheckUI(page) {
  const state = Store.get();
  const score = page.querySelector('#checkScore');
  if (score) score.innerHTML = checkScoreHTML(state);
  CHECKLIST_GROUPS.forEach((g) => {
    const done = g.items.filter((i) => state.paperCheck[i.id]).length;
    const el = page.querySelector(`[data-check-count="${g.id}"]`);
    if (el) el.textContent = `${done} / ${g.items.length}`;
  });
  updateQuickStats(page);
}

function updateBudgetUI(page) {
  const state = Store.get();
  const summary = page.querySelector('#budgetSummary');
  if (summary) summary.innerHTML = budgetSummaryHTML(state);
  page.querySelectorAll('[data-budget-id]').forEach((input) => {
    const id = input.dataset.budgetId;
    if (document.activeElement !== input) input.value = state.pageBudget[id];
  });
}

export function mount(root) {
  const page = root.querySelector('.ws-page');
  if (!page) return;

  page.addEventListener('click', (e) => {
    // 通用按钮
    if (e.target.closest('#printBtn') || e.target.closest('[data-print]')) { window.print(); return; }

    // 个人资料
    if (e.target.closest('#profileSave')) {
      const name = page.querySelector('#wsName')?.value.trim() || '';
      const track = page.querySelector('#wsTrack')?.value || '';
      Store.setProfile({ name, track });
      const g = page.querySelector('#wsGreeting');
      if (g) g.innerHTML = `${name ? `你好，${esc(name)}` : '你好，同学'} <span style="font-weight:400;color:var(--muted);font-size:15px;">准备度 ${overallStats().readiness}%</span>`;
      toast('资料已保存', 'success');
      return;
    }

    // 数据备份
    if (e.target.closest('#exportJson')) {
      downloadText(`mcm-2027-backup-${dateKey()}.json`, Store.exportJSON(), 'application/json;charset=utf-8');
      return;
    }
    if (e.target.closest('#importBtn')) { page.querySelector('#importFile')?.click(); return; }
    if (e.target.closest('#resetAll')) {
      if (confirm('确定要重置全部本机数据吗？路径进度、笔记、AI 日志、自查与预算都会被清空，且无法撤销。建议先导出 JSON 备份。')) {
        Store.resetAll();
        toast('已重置全部本机数据', 'default');
        rerender();
      }
      return;
    }

    // 进度：设为当前路径
    const setPath = e.target.closest('[data-set-active-path]');
    if (setPath) {
      Store.setActivePath(setPath.dataset.setActivePath);
      toast('已设为当前路径，首页会同步更新', 'success');
      page.querySelectorAll('[data-set-active-path]').forEach((b) => {
        const on = b.dataset.setActivePath === setPath.dataset.setActivePath;
        b.disabled = on;
        b.textContent = on ? '当前' : '设为当前';
      });
      return;
    }

    // 移除收藏
    const rmBookmark = e.target.closest('[data-remove-bookmark]');
    if (rmBookmark) {
      const id = rmBookmark.dataset.removeBookmark;
      Store.toggleBookmark(id);
      rmBookmark.closest('.bookmark-item')?.remove();
      const list = page.querySelector('#bookmarkList');
      if (list && !list.querySelector('.bookmark-item')) list.innerHTML = emptyState('还没有收藏', '去资源库挑 2–3 个这周真正会用的资源。', 'bookmark');
      toast('已移除收藏', 'default');
      return;
    }

    // AI 日志
    if (e.target.closest('#aiFillDemo')) {
      const seed = { ...AI_LOG_SEED, date: dateKey() };
      const setVal = (id, v) => { const el = page.querySelector('#' + id); if (el) el.value = v; };
      setVal('aiTool', seed.tool); setVal('aiVersion', seed.version); setVal('aiDate', seed.date); setVal('aiPurpose', seed.purpose);
      setVal('aiPrompt', seed.prompt); setVal('aiOutput', seed.output); setVal('aiUsage', seed.usage); setVal('aiVerify', seed.verification); setVal('aiLocation', seed.location);
      toast('已填入示例，请按真实情况修改后再保存', 'default');
      return;
    }
    if (e.target.closest('#aiClearForm')) {
      page.querySelector('#aiLogForm')?.reset();
      const d = page.querySelector('#aiDate'); if (d) d.value = dateKey();
      return;
    }
    if (e.target.closest('#aiCopyReport') || e.target.closest('#aiExportReport')) {
      const logs = Store.get().aiLogs;
      if (!logs.length) { toast('还没有日志，先添加一条记录', 'error'); return; }
      const md = buildReport(logs);
      if (e.target.closest('#aiCopyReport')) copyText(md, '报告草稿已复制，粘贴后请核对格式');
      else downloadText(`Report_on_Use_of_AI_draft_${dateKey()}.md`, md, 'text/markdown;charset=utf-8');
      return;
    }
    const copyLog = e.target.closest('[data-copy-log]');
    if (copyLog) {
      const log = Store.get().aiLogs.find((l) => l.id === copyLog.dataset.copyLog);
      if (log) copyText(`Report on Use of AI\n\n${logEntry(log, 1)}`, '已复制这条记录');
      return;
    }
    const delLog = e.target.closest('[data-del-log]');
    if (delLog) {
      if (!confirm('确定删除这条 AI 使用记录吗？')) return;
      Store.deleteAiLog(delLog.dataset.delLog);
      const state = Store.get();
      const list = page.querySelector('#logList'); if (list) list.innerHTML = logsHTML(state);
      const count = page.querySelector('#aiLogCount'); if (count) count.textContent = `(${state.aiLogs.length})`;
      updateQuickStats(page);
      toast('已删除记录', 'default');
      return;
    }

    // 论文自查
    if (e.target.closest('#checkReset')) {
      if (!confirm('确定清空论文自查的全部勾选吗？')) return;
      Store.update((s) => { s.paperCheck = {}; });
      updateCheckUI(page);
      toast('已清空自查勾选', 'default');
      return;
    }

    // 页数预算
    const preset = e.target.closest('[data-budget-preset]');
    if (preset) {
      const kind = preset.dataset.budgetPreset;
      const values = kind === 'A'
        ? { summary: 1, toc: 0.5, intro: 1.5, assume: 1.5, data: 2, model: 6.5, results: 4, valid: 3, discuss: 1.5, memo: 0, refs: 1, appendix: 0.5 }
        : { summary: 1, toc: 0.5, intro: 1.5, assume: 1.5, data: 1.5, model: 5.5, results: 4, valid: 3, discuss: 1.5, memo: 1.5, refs: 1, appendix: 0.5 };
      Store.update((s) => { s.pageBudget = { ...s.pageBudget, ...values }; });
      updateBudgetUI(page);
      toast(kind === 'A' ? '已套用 A 型参考预算' : '已套用 B/C 型参考预算', 'success');
      return;
    }
    if (e.target.closest('#budgetReset')) {
      Store.resetBudget();
      updateBudgetUI(page);
      toast('已重置为默认预算', 'default');
      return;
    }

    // 笔记
    if (e.target.closest('#exportNotes')) {
      const notes = Store.get().notes;
      if (!notes.length) { toast('还没有笔记可导出', 'error'); return; }
      const md = `# MCM 学习笔记\n\n${notes.map((n) => `## ${n.title}\n\n- 日期：${fmtDate(n.createdAt, true)}\n${n.tags ? `- 标签：${n.tags}\n` : ''}\n${n.body || ''}\n`).join('\n---\n\n')}`;
      downloadText(`mcm-notes-${dateKey()}.md`, md, 'text/markdown;charset=utf-8');
      return;
    }
    const delNote = e.target.closest('[data-note-del]');
    if (delNote) {
      if (!confirm('确定删除这条笔记吗？')) return;
      Store.deleteNote(delNote.dataset.noteDel);
      const state = Store.get();
      const list = page.querySelector('#noteList'); if (list) list.innerHTML = notesHTML(state);
      const count = page.querySelector('#noteCount'); if (count) count.textContent = String(state.notes.length);
      updateQuickStats(page);
      toast('已删除笔记', 'default');
    }
  });

  page.addEventListener('change', (e) => {
    // 导入备份
    if (e.target.id === 'importFile') {
      const file = e.target.files?.[0];
      if (!file) return;
      file.text().then((text) => {
        try {
          Store.importJSON(text);
          toast('备份已导入', 'success');
          rerender();
        } catch (err) {
          toast('导入失败：' + (err.message || 'JSON 格式不正确'), 'error');
        }
      }).catch(() => toast('读取文件失败', 'error'));
      return;
    }
    const paper = e.target.closest('[data-paper-id]');
    if (paper) {
      Store.togglePaper(paper.dataset.paperId);
      updateCheckUI(page);
      return;
    }
    const budget = e.target.closest('[data-budget-id]');
    if (budget) {
      const v = Math.max(0, Math.min(25, Math.round((Number(budget.value) || 0) * 2) / 2));
      Store.update((s) => { s.pageBudget[budget.dataset.budgetId] = v; });
      budget.value = v;
      updateBudgetUI(page);
    }
  });

  page.addEventListener('input', (e) => {
    const budget = e.target.closest('[data-budget-id]');
    if (budget) {
      const raw = Number(budget.value);
      if (Number.isNaN(raw)) return;
      const v = Math.max(0, Math.min(25, Math.round(raw * 2) / 2));
      Store.update((s) => { s.pageBudget[budget.dataset.budgetId] = v; });
      const summary = page.querySelector('#budgetSummary');
      if (summary) summary.innerHTML = budgetSummaryHTML(Store.get());
    }
  });

  page.addEventListener('submit', (e) => {
    if (e.target.id === 'aiLogForm') {
      e.preventDefault();
      const get = (id) => page.querySelector('#' + id)?.value.trim() || '';
      const tool = get('aiTool'), purpose = get('aiPurpose');
      if (!tool || !purpose) { toast('请至少填写工具名称与用途', 'error'); return; }
      Store.addAiLog({
        tool, version: get('aiVersion'), date: get('aiDate') || dateKey(), purpose,
        prompt: get('aiPrompt'), output: get('aiOutput'), usage: get('aiUsage'), verification: get('aiVerify'), location: get('aiLocation'),
      });
      e.target.reset();
      const d = page.querySelector('#aiDate'); if (d) d.value = dateKey();
      const state = Store.get();
      const list = page.querySelector('#logList'); if (list) list.innerHTML = logsHTML(state);
      const count = page.querySelector('#aiLogCount'); if (count) count.textContent = `(${state.aiLogs.length})`;
      updateQuickStats(page);
      toast('已保存 AI 使用记录', 'success');
      return;
    }
    if (e.target.id === 'noteForm') {
      e.preventDefault();
      const title = page.querySelector('#noteTitle')?.value.trim() || '';
      const body = page.querySelector('#noteBody')?.value.trim() || '';
      const tags = page.querySelector('#noteTags')?.value.trim() || '';
      if (!title && !body) { toast('至少写一个标题或正文', 'error'); return; }
      Store.addNote({ title, body, tags });
      e.target.reset();
      const state = Store.get();
      const list = page.querySelector('#noteList'); if (list) list.innerHTML = notesHTML(state);
      const count = page.querySelector('#noteCount'); if (count) count.textContent = String(state.notes.length);
      updateQuickStats(page);
      toast('笔记已保存', 'success');
    }
  });
}
