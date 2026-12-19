// A/B/C 选题页：深度对比、7 天试水计划与 8 题诊断
import { TRACKS, TRACK_ORDER, TRACK_COMPARE, DIAGNOSTIC, scoreDiagnostic } from '../data/tracks.js';
import { RESOURCE_MAP } from '../data/resources.js';
import { Store } from '../store.js';
import { icon, esc, toast } from '../ui.js';

const TRACK_COLORS = { A: 'var(--accent)', B: 'var(--teal)', C: 'var(--gold)' };
const TRACK_SOFT = { A: 'var(--accent-soft)', B: 'var(--teal-soft)', C: 'var(--gold-soft)' };
const LEVEL_CLASS = { '核心': 'core', '重要': 'important', '基础': 'basic' };

let diagAnswers = [];
let diagResult = null;

function initDiag() {
  const saved = Store.get().diagnostic;
  if (saved && Array.isArray(saved.answers) && saved.answers.length === DIAGNOSTIC.length) {
    diagAnswers = saved.answers.slice();
    diagResult = saved;
  } else {
    diagAnswers = Array(DIAGNOSTIC.length).fill(null);
    diagResult = saved || null;
  }
}

function resultHTML(res) {
  if (!res) return '';
  const rec = TRACKS[res.recommended];
  const max = Math.max(...Object.values(res.scores), 1);
  return `
    <div class="diag-result__top">
      <span class="diag-result__letter" style="background:${TRACK_COLORS[rec.id]};">${rec.id}</span>
      <div style="flex:1;min-width:220px;">
        <div class="card__label">YOUR LEANING · ${res.tie ? '两者非常接近' : '当前倾向'}</div>
        <h4>${rec.id} · ${esc(rec.name)}</h4>
        <p>${esc(rec.diagnostic)}${res.tie ? ` 你的得分与 ${TRACKS[res.order[1]].id} 非常接近，建议用两道真题各做 2 小时试水后再定。` : ''}</p>
      </div>
      <div class="btn-row">
        <button class="btn btn--accent btn--sm" type="button" data-set-track="${rec.id}">${icon('check', 14)} 把 ${rec.id} 设为我的方向</button>
        <a class="btn btn--ghost btn--sm" href="#/papers/${rec.firstPaper.year}/${rec.firstPaper.track.toLowerCase()}">看第一道真题 ${icon('arrowRight', 13)}</a>
      </div>
    </div>
    <div class="diag-bars">
      ${TRACK_ORDER.map((id) => `
        <div class="diag-bar">
          <span><strong style="color:${TRACK_COLORS[id]};">${id}</strong> ${esc(TRACKS[id].name)}</span>
          <div class="diag-bar__track"><div class="diag-bar__fill" style="width:${Math.round((res.scores[id] / max) * 100)}%;background:${TRACK_COLORS[id]};"></div></div>
          <span class="diag-bar__score">${Number(res.scores[id]).toFixed(1)}</span>
        </div>`).join('')}
    </div>
    <div class="callout" style="margin-top:14px;">${icon('info', 16)}<div><strong>怎么用这个结果：</strong>${esc(rec.starterProject)} 做完后，再决定要不要把它设为主攻方向。诊断只反映偏好，不预测获奖。</div></div>`;
}

function renderTrack(track, currentTrack) {
  const isSelected = currentTrack === track.id;
  const resIds = [...new Set(track.resourceIds || [])].map((id) => RESOURCE_MAP[id]).filter(Boolean);
  const firstPaper = track.firstPaper;
  return `
    <div class="track-hero track-hero--${track.id}" data-letter="${track.id}">
      <div class="track-hero__head">
        <div class="track-hero__letter">${track.id}</div>
        <div>
          <div class="track-hero__code">${esc(track.code)} · ${esc(track.en)}</div>
          <h2>${esc(track.name)}</h2>
          <div class="track-hero__tagline">${esc(track.tagline)}</div>
        </div>
      </div>
      <p class="track-hero__essence">${esc(track.essence)}</p>
      <div class="track-hero__quote">${icon('compass', 16)} 核心问题：${esc(track.coreQuestion)}</div>
      <div class="track-hero__actions">
        <button class="btn ${isSelected ? 'btn--soft' : 'btn--accent'}" type="button" data-set-track="${track.id}" ${isSelected ? 'disabled' : ''}>
          ${icon(isSelected ? 'checkCircle' : 'target', 15)} ${isSelected ? '已是我的方向' : `把 ${track.id} 设为我的方向`}
        </button>
        <a class="btn btn--ghost" href="#/papers/${firstPaper.year}/${firstPaper.track.toLowerCase()}">${icon('file', 15)} 精读 ${esc(firstPaper.label)}</a>
        <a class="btn btn--ghost" href="#/paths">${icon('route', 15)} 去 14 天路径试水</a>
      </div>
    </div>

    <div class="fit-grid">
      <div class="fit-box fit-box--yes">
        <h4>${icon('checkCircle', 16)} 你可能会喜欢 ${track.id}，如果……</h4>
        <ul>${track.fit.map((x) => `<li>${icon('check', 14)}<span>${esc(x)}</span></li>`).join('')}</ul>
      </div>
      <div class="fit-box fit-box--no">
        <h4>${icon('alert', 16)} 先别急着选 ${track.id}，如果……</h4>
        <ul>${track.notFit.map((x) => `<li>${icon('x', 14)}<span>${esc(x)}</span></li>`).join('')}</ul>
      </div>
    </div>

    <div class="track-cols">
      <div class="stack--lg" style="display:grid;gap:22px;">
        <section>
          <div class="section-head section-head--tight" style="margin-bottom:10px;"><div class="section-head__left"><div class="section-head__kicker">SKILLS</div><h2 style="font-size:23px;">核心能力清单</h2></div></div>
          <div class="card">
            <div class="skill-list">
              ${track.skills.map((s) => `
                <div class="skill-row">
                  <strong>${esc(s.name)} <span class="level level--${LEVEL_CLASS[s.level] || 'basic'}">${esc(s.level)}</span></strong>
                  <p>${esc(s.why)}</p>
                </div>`).join('')}
            </div>
          </div>
        </section>

        <section>
          <div class="section-head section-head--tight" style="margin-bottom:10px;"><div class="section-head__left"><div class="section-head__kicker">TOOLBOX</div><h2 style="font-size:23px;">常见模型与工具</h2></div></div>
          <div class="card">
            <div class="chip-row" style="margin-bottom:14px;">${track.models.map((m) => `<span class="chip chip--${track.id === 'A' ? 'accent' : track.id === 'B' ? 'teal' : 'gold'}">${esc(m)}</span>`).join('')}</div>
            <div class="small muted" style="margin-bottom:7px;font-weight:600;letter-spacing:.04em;">工具栈（选一个主工具，不要贪多）</div>
            <div class="chip-row">${track.tools.map((t) => `<span class="chip">${icon('terminal', 13)} ${esc(t)}</span>`).join('')}</div>
          </div>
        </section>

        <section>
          <div class="section-head section-head--tight" style="margin-bottom:10px;"><div class="section-head__left"><div class="section-head__kicker">PAST PROBLEMS</div><h2 style="font-size:23px;">近年真题怎么出</h2></div><a class="section-head__link" href="#/papers">全部真题 ${icon('arrowRight', 13)}</a></div>
          <div class="paper-mini">
            ${track.past.map((p) => `
              <article class="paper-mini__item">
                <div class="paper-mini__top"><span class="paper-mini__year">${p.year} · MCM ${track.id}</span><span class="chip chip--muted">${p.year === 2026 ? '最新真题' : '经典真题'}</span></div>
                <h4>${esc(p.title)}</h4>
                <div class="paper-mini__cn">${esc(p.titleCn)}</div>
                <p><strong>题目要你做什么：</strong>${esc(p.what)}</p>
                <div class="paper-mini__how"><strong>可以怎么下手：</strong>${esc(p.how)}</div>
                <div class="paper-mini__watch">${icon('alert', 14)}<span><strong>容易踩的坑：</strong>${esc(p.watch)}</span></div>
                <div class="btn-row" style="margin-top:12px;">
                  <a class="btn btn--soft btn--sm" href="#/papers/${p.year}/${track.id.toLowerCase()}">看精读拆解 ${icon('arrowRight', 13)}</a>
                  ${p.year === 2026 && RESOURCE_MAP['r_bili_2026' + track.id.toLowerCase()] ? `<a class="btn btn--ghost btn--sm" href="${esc(RESOURCE_MAP['r_bili_2026' + track.id.toLowerCase()].url)}" target="_blank" rel="noopener">${icon('play', 13)} 思路视频</a>` : ''}
                </div>
              </article>`).join('')}
          </div>
        </section>

        <section>
          <div class="section-head section-head--tight" style="margin-bottom:10px;"><div class="section-head__left"><div class="section-head__kicker">7-DAY TRIAL</div><h2 style="font-size:23px;">7 天试水计划</h2><p style="font-size:13px;">每天 1–1.5 小时。第 7 天产出一份 3 页小论文，再决定要不要主攻。</p></div></div>
          <div class="plan7">
            ${track.prepPlan.map((p) => `
              <div class="plan7__row">
                <div class="plan7__day">${esc(p.day)}</div>
                <div><p>${esc(p.task)}</p><div class="plan7__out">${icon('file', 13)} 产出：${esc(p.output)}</div></div>
              </div>`).join('')}
          </div>
        </section>

        <section>
          <div class="section-head section-head--tight" style="margin-bottom:10px;"><div class="section-head__left"><div class="section-head__kicker">PITFALLS</div><h2 style="font-size:23px;">四个高频误区</h2></div></div>
          <div class="pitfall-list">
            ${track.pitfalls.map((p) => `
              <div class="pitfall">
                <div class="pitfall__wrong">${icon('x', 14)}<div><span class="pitfall__tag">常见做法</span>${esc(p.wrong)}</div></div>
                <div class="pitfall__right">${icon('check', 14)}<div><span class="pitfall__tag">更稳的做法</span>${esc(p.right)}</div></div>
              </div>`).join('')}
          </div>
        </section>
      </div>

      <aside class="track-side">
        <div class="side-card side-card--tint">
          <div class="card__label">YOUR TRACK</div>
          <h4 style="margin-top:6px;">${isSelected ? `你当前选择了 ${track.id} · ${esc(track.name)}` : `还没把 ${track.id} 设为方向？`}</h4>
          <p>${isSelected ? '很好。下一步：完成诊断或直接进入 7 天试水计划，用一个小项目验证感觉。' : '先做下方 8 题诊断，看看 A/B/C 哪个更像你；也可以先做一次 6 小时小项目再决定。'}</p>
          <div class="stack--sm" style="margin-top:12px;">
            <button class="btn ${isSelected ? 'btn--soft' : 'btn--accent'}" type="button" data-set-track="${track.id}" ${isSelected ? 'disabled' : ''}>${icon(isSelected ? 'checkCircle' : 'target', 15)} ${isSelected ? '已选定' : '设为主攻方向'}</button>
            <a class="btn btn--ghost" href="#diagnostic">${icon('compass', 15)} 去做 8 题诊断</a>
          </div>
        </div>
        <div class="side-card">
          <div class="card__label">6-HOUR STARTER</div>
          <h4 style="margin-top:6px;">先做，再决定</h4>
          <p>${esc(track.starterProject)}</p>
        </div>
        <div class="side-card">
          <div class="card__label">RECOMMENDED</div>
          <h4 style="margin-top:6px;">这条线的免费资源</h4>
          <div class="chip-row" style="margin-top:8px;">
            ${resIds.map((r) => `<a class="task-res" href="${esc(r.url)}" target="_blank" rel="noopener" title="${esc(r.title)}">${icon(r.type === '视频' ? 'play' : r.type === '数据' ? 'chart' : 'library', 12)} ${esc(r.title.length > 22 ? r.title.slice(0, 22) + '…' : r.title)}</a>`).join('')}
          </div>
          <a class="section-head__link" style="margin-top:12px;display:inline-flex;" href="#/resources">按条件筛选全部资源 ${icon('arrowRight', 13)}</a>
        </div>
        <div class="side-card">
          <div class="card__label">NOT SURE?</div>
          <h4 style="margin-top:6px;">看看另外两条线</h4>
          <div class="chip-row" style="margin-top:8px;">
            ${TRACK_ORDER.filter((id) => id !== track.id).map((id) => `<a class="chip" href="#/tracks/${id.toLowerCase()}">${id} · ${esc(TRACKS[id].name)} ${icon('arrowRight', 12)}</a>`).join('')}
          </div>
        </div>
      </aside>
    </div>`;
}

function renderDiag() {
  const answered = diagAnswers.filter(Boolean).length;
  const all = answered === DIAGNOSTIC.length;
  return `
    <div class="diag__head">
      <div>
        <div class="card__label">3-MINUTE DIAGNOSTIC</div>
        <h3>你更像 A、B 还是 C？</h3>
        <p>8 道题，没有对错。凭第一直觉选；结果只反映当前偏好，不预测获奖。做完后会保存到本机，并给出适合你的第一道真题与试水任务。</p>
      </div>
      <span class="chip chip--accent">${icon('clock', 13)} 约 3 分钟</span>
    </div>
    <div class="diag__body">
      <div class="diag__progress"><span id="diagCount">${answered} / ${DIAGNOSTIC.length} 已作答</span><div class="progress"><span id="diagBar" style="width:${Math.round((answered / DIAGNOSTIC.length) * 100)}%"></span></div></div>
      <div id="diagQuestions">
        ${DIAGNOSTIC.map((q, qi) => `
          <div class="diag-q">
            <div class="diag-q__title"><span class="diag-q__no">Q${qi + 1}</span><span>${esc(q.text)}</span></div>
            <div class="diag-options">
              ${q.options.map((o) => `
                <label class="diag-opt">
                  <input type="radio" name="diag_${qi}" value="${o.key}" ${diagAnswers[qi] === o.key ? 'checked' : ''}>
                  <span class="diag-opt__key">${o.key === 'X' ? '?' : o.key}</span>
                  <span>${esc(o.label)}</span>
                </label>`).join('')}
            </div>
          </div>`).join('')}
      </div>
      <div class="diag__foot">
        <span class="small muted">${all ? '8 题已完成，可以查看结果。' : '答完 8 题后即可查看结果；也可以修改答案重新计算。'}</span>
        <div class="btn-row">
          <button class="btn btn--ghost btn--sm" type="button" id="diagReset">${icon('refresh', 14)} 清空重做</button>
          <button class="btn btn--accent" type="button" id="diagSubmit" ${all ? '' : 'disabled'}>${icon('sparkles', 15)} ${diagResult ? '重新计算结果' : '查看我的倾向'}</button>
        </div>
      </div>
      <div id="diagResult">${resultHTML(diagResult)}</div>
    </div>`;
}

export function render(ctx) {
  initDiag();
  const currentTrack = Store.get().profile.track || '';
  const seg = (ctx.segments[0] || '').toLowerCase();
  const trackId = TRACK_ORDER.includes(seg.toUpperCase()) ? seg.toUpperCase() : (TRACK_ORDER.includes(currentTrack) ? currentTrack : 'A');
  const track = TRACKS[trackId];

  return `
  <div class="tracks-page">
  <header class="page-head">
    <div class="page-head__eyebrow">PROBLEM TRACKS · A / B / C</div>
    <h1>A / B / C 选题：<br>选的是思维方式，<br class="br-sm">不是难度。</h1>
    <p>三道题没有绝对的“简单”或“难拿奖”。A 问机制，B 问决策，C 问证据。先看本质与真题，再用 8 道诊断题和一次小项目试水，做出有依据的选择。</p>
    <div class="page-head__aside">
      <a class="btn btn--ghost btn--sm" href="#compare">${icon('layers', 14)} 直接看对比表</a>
      <a class="btn btn--accent btn--sm" href="#diagnostic">${icon('compass', 14)} 做 8 题诊断</a>
    </div>
  </header>

  <div class="track-switch">
    <div class="tabs" role="tablist" aria-label="选择题型">
      ${TRACK_ORDER.map((id) => `<a class="tab tab--track ${id === trackId ? 'is-active' : ''}" data-track="${id}" href="#/tracks/${id.toLowerCase()}" role="tab" aria-selected="${id === trackId}"><span class="tab__letter">${id}</span> ${esc(TRACKS[id].name)}</a>`).join('')}
    </div>
    <span class="small muted">${Store.get().profile.track ? `当前方向：<strong style="color:${TRACK_COLORS[Store.get().profile.track]};">${Store.get().profile.track} · ${esc(TRACKS[Store.get().profile.track].name)}</strong>` : '尚未选定方向 · 建议先做诊断'}</span>
  </div>

  ${renderTrack(track, currentTrack)}

  <section class="section" id="compare">
    <div class="section-head">
      <div class="section-head__left">
        <div class="section-head__kicker">SIDE BY SIDE</div>
        <h2>三条线放在一张表里</h2>
        <p>存下来或打印出来，选题讨论时比“我感觉”更有用。</p>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>维度</th><th><span class="table-track table-track--A">A</span> 连续型</th><th><span class="table-track table-track--B">B</span> 离散型</th><th><span class="table-track table-track--C">C</span> 数据型</th></tr></thead>
        <tbody>
          ${TRACK_COMPARE.map((r) => `<tr><td><strong>${esc(r.dim)}</strong></td><td>${esc(r.A)}</td><td>${esc(r.B)}</td><td>${esc(r.C)}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="callout" style="margin-top:14px;">${icon('info', 17)}<div><strong>别忘了 D / E / F：</strong>MCM 是 A/B/C，ICM 是 D（运筹与网络科学）、E（可持续性）、F（政策）。本站聚焦 A/B/C，但选题时请把六道题都看一遍；如果你明显更偏政策、可持续或网络优化，ICM 可能更适合你。规则与题型以当年官方赛题为准。</div></div>
  </section>

  <section class="section" id="diagnostic">
    <div class="diag">
      ${renderDiag()}
    </div>
  </section>

  <section class="section">
    <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;">
      <div style="max-width:700px;">
        <div class="card__label">AFTER THE DIAGNOSTIC</div>
        <h2 style="font-family:var(--font-serif);font-size:24px;line-height:1.35;margin:6px 0 4px;">选好了方向，下一步是把它变成日程。</h2>
        <p class="small muted">零基础走 14 天启动；有基础走 8 周系统进阶；临近比赛看赛前 72 小时与 99 小时作战计划。</p>
      </div>
      <div class="btn-row">
        <a class="btn btn--accent" href="#/paths">${icon('route', 15)} 打开学习路径</a>
        <a class="btn btn--ghost" href="#/papers">${icon('file', 15)} 看真题</a>
      </div>
    </div>
  </section>
  </div>`;
}

export function mount(root) {
  const page = root.querySelector('.tracks-page');
  if (!page) return;
  // 方向选择按钮（静态 + 诊断结果内动态生成）
  page.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-set-track]');
    if (!btn) return;
    const id = btn.dataset.setTrack;
    if (!TRACKS[id]) return;
    Store.setTrack(id);
    toast(`已把 ${id} · ${TRACKS[id].name} 设为当前方向`, 'success');
    // 更新所有同方向按钮，不整页重渲染，保留诊断结果可见
    root.querySelectorAll(`[data-set-track="${id}"]`).forEach((b) => {
      b.disabled = true;
      b.classList.remove('btn--accent');
      b.classList.add('btn--soft');
      if (b.closest('.track-hero__actions')) b.innerHTML = `${icon('checkCircle', 15)} 已是我的方向`;
      else if (b.closest('.side-card')) b.innerHTML = `${icon('checkCircle', 15)} 已选定`;
      else b.innerHTML = `${icon('check', 14)} 已设为我的方向`;
    });
    root.querySelectorAll('[data-set-track]').forEach((b) => {
      if (b.dataset.setTrack !== id) {
        b.disabled = false;
        if (b.closest('.track-hero__actions') || b.closest('.side-card')) {
          b.classList.add('btn--accent');
          b.classList.remove('btn--soft');
          const other = b.dataset.setTrack;
          b.innerHTML = b.closest('.side-card') ? `${icon('target', 15)} 设为主攻方向` : `${icon('target', 15)} 把 ${other} 设为我的方向`;
        }
      }
    });
  });

  const diag = root.querySelector('.diag');
  if (!diag) return;
  diag.addEventListener('change', (e) => {
    const input = e.target.closest('input[type="radio"]');
    if (!input) return;
    const qi = Number(input.name.replace('diag_', ''));
    diagAnswers[qi] = input.value;
    const answered = diagAnswers.filter(Boolean).length;
    const count = diag.querySelector('#diagCount');
    const bar = diag.querySelector('#diagBar');
    const submit = diag.querySelector('#diagSubmit');
    if (count) count.textContent = `${answered} / ${DIAGNOSTIC.length} 已作答`;
    if (bar) bar.style.width = `${Math.round((answered / DIAGNOSTIC.length) * 100)}%`;
    if (submit) submit.disabled = answered !== DIAGNOSTIC.length;
  });
  diag.addEventListener('click', (e) => {
    if (e.target.closest('#diagReset')) {
      diagAnswers = Array(DIAGNOSTIC.length).fill(null);
      diagResult = null;
      diag.querySelectorAll('input[type="radio"]').forEach((i) => { i.checked = false; });
      diag.querySelector('#diagCount').textContent = `0 / ${DIAGNOSTIC.length} 已作答`;
      diag.querySelector('#diagBar').style.width = '0%';
      diag.querySelector('#diagSubmit').disabled = true;
      diag.querySelector('#diagSubmit').innerHTML = `${icon('sparkles', 15)} 查看我的倾向`;
      diag.querySelector('#diagResult').innerHTML = '';
      return;
    }
    if (e.target.closest('#diagSubmit')) {
      if (diagAnswers.filter(Boolean).length !== DIAGNOSTIC.length) return;
      const res = scoreDiagnostic(diagAnswers);
      diagResult = { ...res, answers: diagAnswers.slice() };
      Store.saveDiagnostic(diagResult);
      diag.querySelector('#diagResult').innerHTML = resultHTML(diagResult);
      diag.querySelector('#diagSubmit').innerHTML = `${icon('refresh', 15)} 重新计算结果`;
      diag.querySelector('#diagResult').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      toast(`诊断完成：当前更接近 ${res.recommended} · ${TRACKS[res.recommended].name}`, 'success');
    }
  });
}
