// 学习路径与 99 小时作战计划
import { PATHS, CONTEST_PLAN, getPath, flattenPath } from '../data/paths.js';
import { RESOURCE_MAP } from '../data/resources.js';
import { Store, pathStats } from '../store.js';
import { icon, esc, ring, toast } from '../ui.js';

function taskHTML(t, { checked = false, attr = 'data-task-id', value = t.id } = {}) {
  const res = (t.res || []).map((id) => RESOURCE_MAP[id]).filter(Boolean);
  const uniq = [];
  const seen = new Set();
  res.forEach((r) => { if (!seen.has(r.id)) { seen.add(r.id); uniq.push(r); } });
  return `
    <label class="check">
      <input type="checkbox" ${attr}="${esc(value)}" ${checked ? 'checked' : ''}>
      <span class="check__box">${icon('check', 12)}</span>
      <span class="check__body">
        <span class="check__text">${esc(t.text)}</span>
        ${(uniq.length || t.link) ? `<span class="check__meta">
          ${t.link ? `<a class="check__link" href="${esc(t.link.href)}">${icon('arrowRight', 11)} ${esc(t.link.label)}</a>` : ''}
          ${uniq.map((r) => `<a class="task-res" href="${esc(r.url)}" target="_blank" rel="noopener" title="${esc(r.title)}">${icon(r.type === '视频' ? 'play' : r.type === '数据' ? 'chart' : 'library', 11)} ${esc(r.title.length > 20 ? r.title.slice(0, 20) + '…' : r.title)}</a>`).join('')}
        </span>` : ''}
      </span>
    </label>`;
}

function groupHTML(group, tasks, doneMap) {
  const done = tasks.filter((t) => doneMap[t.id]).length;
  return `
    <div class="path-group" data-group>
      <div class="path-group__head">
        <span class="path-group__label">${esc(group.label)}</span>
        <span class="path-group__theme">${esc(group.theme)}</span>
        <span class="path-group__count" data-group-count>${done} / ${tasks.length}</span>
      </div>
      <div class="path-group__body">${tasks.map((t) => taskHTML(t, { checked: !!doneMap[t.id] })).join('')}</div>
    </div>`;
}

function pathGroups(path) {
  if (path.days) return path.days.map((d) => ({ group: d, tasks: d.tasks }));
  if (path.weeks) return path.weeks.map((d) => ({ group: d, tasks: d.tasks }));
  return path.phases.map((d) => ({ group: d, tasks: d.tasks }));
}

export function render(ctx) {
  const state = Store.get();
  const selectedId = PATHS.some((p) => p.id === ctx.query.p) ? ctx.query.p : (state.activePath || 'p14');
  const path = getPath(selectedId);
  const activePath = getPath(state.activePath || 'p14');
  const stats = pathStats(path.id);
  const groups = pathGroups(path);
  const planTotal = CONTEST_PLAN.reduce((a, p) => a + p.tasks.length, 0);
  const planDone = Object.values(state.planCheck).filter(Boolean).length;

  return `
  <div id="pathsPage">
    <header class="page-head">
      <div class="page-head__eyebrow">ROADMAPS · 把资源变成日程</div>
      <h1>学习路径：<br>按你的时间，<br class="br-sm">排一条能走完的路。</h1>
      <p>三条赛前路径 + 一份赛中 99 小时作战计划。每条任务都有明确产出，勾选即保存；不用一次做完，按顺序做下一项就好。</p>
      <div class="page-head__aside">
        <button class="btn btn--ghost btn--sm no-print" type="button" data-print>${icon('printer', 14)} 打印当前清单</button>
        <a class="btn btn--soft btn--sm" href="#/workspace">${icon('sliders', 14)} 我的作战室</a>
      </div>
    </header>

    <div class="path-tabs" role="tablist" aria-label="选择学习路径">
      ${PATHS.map((p) => `
        <a class="path-tab ${p.id === path.id ? 'is-active' : ''}" href="#/paths?p=${p.id}" data-path-tab="${p.id}" style="--pt:${p.accent};" role="tab" aria-selected="${p.id === path.id}">
          <span class="path-tab__en">${esc(p.en)}</span>
          <strong>${esc(p.name)}</strong>
          <span>${esc(p.duration)} · ${esc(p.level)}</span>
        </a>`).join('')}
    </div>

    <div class="path-overview">
      <div class="path-overview__main">
        <div class="row row--wrap" style="margin-bottom:8px;">
          <span class="chip chip--accent">${esc(path.en)}</span>
          ${path.id === activePath.id ? `<span class="chip chip--green">${icon('checkCircle', 12)} 当前路径</span>` : ''}
        </div>
        <h3>${esc(path.name)}</h3>
        <p>${esc(path.summary)}</p>
        <div class="path-overview__meta">
          <span class="chip">${icon('clock', 13)} ${esc(path.duration)}</span>
          <span class="chip">${icon('target', 13)} ${esc(path.level)}</span>
          <span class="chip">${icon('checkCircle', 13)} ${stats.done} / ${stats.total} 已完成</span>
        </div>
        <div class="path-overview__out">${icon('file', 15)}<span>${esc(path.outcome)}</span></div>
      </div>
      <div class="path-overview__side">
        <div class="ring-wrap" id="pathRing">${ring(stats.pct, 92, 7, path.accent)}<span class="ring-wrap__text" style="font-size:16px;">${stats.pct}%</span></div>
        <strong>${stats.done === stats.total ? '这条路径已完成' : stats.next ? '下一项任务' : '开始第一项任务'}</strong>
        <p>${stats.next ? esc(stats.next.text.slice(0, 42)) + (stats.next.text.length > 42 ? '…' : '') : '可以挑战另一条路径，或做一次全真模拟。'}</p>
        <button class="btn ${path.id === activePath.id ? 'btn--soft' : 'btn--accent'} btn--sm" type="button" data-set-active="${path.id}" ${path.id === activePath.id ? 'disabled' : ''}>${icon(path.id === activePath.id ? 'checkCircle' : 'target', 14)} ${path.id === activePath.id ? '已设为当前路径' : '设为当前路径'}</button>
      </div>
    </div>

    <div class="path-list" id="pathList">
      ${groups.map(({ group, tasks }) => groupHTML(group, tasks, state.completed)).join('')}
    </div>
    <div class="path-actions no-print">
      <span class="small muted">进度自动保存在本机浏览器；导出与重置在 <a href="#/workspace" style="color:var(--accent);font-weight:600;">我的作战室</a>。</span>
      <div class="btn-row">
        <button class="btn btn--ghost btn--sm" type="button" data-print>${icon('printer', 14)} 打印当前清单</button>
        <a class="btn btn--accent btn--sm" href="#/workspace">查看总进度 ${icon('arrowRight', 14)}</a>
      </div>
    </div>

    <section class="section" id="contest-plan">
      <div class="section-head">
        <div class="section-head__left">
          <div class="section-head__kicker">CONTEST MODE · 2027</div>
          <h2>赛中 99 小时作战计划</h2>
          <p>从北京时间 1 月 29 日 06:00 开赛，到 2 月 2 日 10:00 提交截止。按阶段推进，但别把计划当铁律——每天至少两次对齐，根据实际进度调整。</p>
        </div>
        <span class="chip chip--gold">${icon('clock', 13)} 99 小时窗口 + 1 小时提交缓冲</span>
      </div>
      <div class="contest-plan">
        <div class="contest-plan__head">
          <div>
            <h3>把“四天”拆成 8 个可检查的阶段</h3>
            <p>每个阶段都有目标与交付物。勾选进度会保存；建议打印一份贴在桌边，或三人共享同一份清单。</p>
          </div>
          <div class="btn-row no-print">
            <button class="btn btn--accent btn--sm" type="button" data-print>${icon('printer', 14)} 打印作战计划</button>
          </div>
        </div>
        <div class="contest-progress">
          <span id="planCount">${planDone} / ${planTotal} 已完成</span>
          <div class="progress progress--teal"><span id="planBar" style="width:${Math.round((planDone / planTotal) * 100)}%"></span></div>
          <span id="planPct">${Math.round((planDone / planTotal) * 100)}%</span>
        </div>
        ${CONTEST_PLAN.map((phase) => {
          const done = phase.tasks.filter((_, i) => state.planCheck[`${phase.id}-${i}`]).length;
          return `
          <div class="plan-phase" data-plan-phase>
            <div class="plan-phase__side">
              <div class="plan-phase__range">${esc(phase.range)}</div>
              <div class="plan-phase__time">${esc(phase.time)}</div>
            </div>
            <div class="plan-phase__main">
              <div class="plan-phase__title">${esc(phase.title)} <span class="chip chip--muted" data-plan-phase-count>${done}/${phase.tasks.length}</span></div>
              <div class="plan-phase__goal">${esc(phase.goal)}</div>
              <div class="plan-phase__tasks">
                ${phase.tasks.map((text, i) => {
                  const key = `${phase.id}-${i}`;
                  return `<label class="check check--compact">
                    <input type="checkbox" data-plan-key="${key}" ${state.planCheck[key] ? 'checked' : ''}>
                    <span class="check__box">${icon('check', 12)}</span>
                    <span class="check__body"><span class="check__text">${esc(text)}</span></span>
                  </label>`;
                }).join('')}
              </div>
            </div>
          </div>`;
        }).join('')}
      </div>
    </section>
  </div>`;
}

function updatePathUI(wrapper, pathId) {
  const path = getPath(pathId);
  const stats = pathStats(pathId);
  const list = wrapper.querySelector('#pathList');
  if (list) {
    const groups = [...list.querySelectorAll('[data-group]')];
    groups.forEach((g, gi) => {
      const tasks = pathGroups(path)[gi]?.tasks || [];
      const done = tasks.filter((t) => Store.get().completed[t.id]).length;
      const c = g.querySelector('[data-group-count]');
      if (c) c.textContent = `${done} / ${tasks.length}`;
    });
  }
  const ringWrap = wrapper.querySelector('#pathRing');
  if (ringWrap) {
    ringWrap.innerHTML = `${ring(stats.pct, 92, 7, path.accent)}<span class="ring-wrap__text" style="font-size:16px;">${stats.pct}%</span>`;
  }
  const side = wrapper.querySelector('.path-overview__side');
  if (side) {
    const strong = side.querySelector('strong');
    const p = side.querySelector('p');
    if (strong) strong.textContent = stats.done === stats.total ? '这条路径已完成' : stats.next ? '下一项任务' : '开始第一项任务';
    if (p) p.textContent = stats.next ? (stats.next.text.slice(0, 42) + (stats.next.text.length > 42 ? '…' : '')) : '可以挑战另一条路径，或做一次全真模拟。';
  }
}

function updatePlanUI(wrapper) {
  const state = Store.get();
  const total = CONTEST_PLAN.reduce((a, p) => a + p.tasks.length, 0);
  const done = Object.values(state.planCheck).filter(Boolean).length;
  const pct = Math.round((done / total) * 100);
  const c = wrapper.querySelector('#planCount'); if (c) c.textContent = `${done} / ${total} 已完成`;
  const bar = wrapper.querySelector('#planBar'); if (bar) bar.style.width = `${pct}%`;
  const p = wrapper.querySelector('#planPct'); if (p) p.textContent = `${pct}%`;
  wrapper.querySelectorAll('[data-plan-phase]').forEach((el, idx) => {
    const phase = CONTEST_PLAN[idx];
    const d = phase.tasks.filter((_, i) => state.planCheck[`${phase.id}-${i}`]).length;
    const badge = el.querySelector('[data-plan-phase-count]');
    if (badge) badge.textContent = `${d}/${phase.tasks.length}`;
  });
}

export function mount(root) {
  const wrapper = root.querySelector('#pathsPage');
  if (!wrapper) return;
  wrapper.addEventListener('click', (e) => {
    const print = e.target.closest('[data-print]');
    if (print) { window.print(); return; }
    const tab = e.target.closest('[data-path-tab]');
    if (tab) { Store.setActivePath(tab.dataset.pathTab); return; }
    const setActive = e.target.closest('[data-set-active]');
    if (setActive) {
      Store.setActivePath(setActive.dataset.setActive);
      toast('已设为当前路径，首页“今天先做一件事”会同步更新', 'success');
      wrapper.querySelectorAll('[data-set-active]').forEach((b) => {
        b.disabled = true; b.classList.remove('btn--accent'); b.classList.add('btn--soft');
        b.innerHTML = `${icon('checkCircle', 14)} 已设为当前路径`;
      });
      const chip = wrapper.querySelector('.path-overview__main .chip--green');
      if (chip) chip.style.display = 'inline-flex';
    }
  });
  wrapper.addEventListener('change', (e) => {
    const task = e.target.closest('[data-task-id]');
    if (task) {
      Store.toggleCompleted(task.dataset.taskId);
      updatePathUI(wrapper, wrapper.querySelector('[data-path-tab].is-active')?.dataset.pathTab || Store.get().activePath);
      return;
    }
    const plan = e.target.closest('[data-plan-key]');
    if (plan) {
      Store.togglePlan(plan.dataset.planKey);
      updatePlanUI(wrapper);
    }
  });
}
