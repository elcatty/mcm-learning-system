// 免费资源库：搜索、类型/方向/阶段筛选、收藏
import { RESOURCES, RESOURCE_TYPES, RESOURCE_TRACKS, RESOURCE_STAGES, RESOURCE_MAP } from '../data/resources.js';
import { Store } from '../store.js';
import { icon, esc, toast, emptyState } from '../ui.js';

const filters = { q: '', type: '全部', track: '全部', stage: '全部', bookmarked: false };

function matches(r, state) {
  if (filters.type !== '全部' && r.type !== filters.type) return false;
  if (filters.track !== '全部' && !(r.tracks || []).includes(filters.track)) return false;
  if (filters.stage !== '全部' && r.stage !== filters.stage) return false;
  if (filters.bookmarked && !state.bookmarks.includes(r.id)) return false;
  const q = filters.q.trim().toLowerCase();
  if (q) {
    const hay = `${r.title} ${r.source} ${r.type} ${r.why} ${r.how} ${(r.tracks || []).join(' ')} ${r.stage} ${r.lang}`.toLowerCase();
    if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
  }
  return true;
}

function cardHTML(r, state) {
  const on = state.bookmarks.includes(r.id);
  return `
    <article class="res-card" data-res-card="${r.id}">
      <div class="res-card__top">
        <div class="res-card__badges">
          <span class="badge badge--${r.type}">${esc(r.type)}</span>
          <span class="badge badge--soft">${esc(r.lang)}</span>
          <span class="badge badge--soft">${icon('clock', 11)} ${esc(r.time)}</span>
          ${r.featured ? `<span class="badge badge--soft" style="color:var(--accent);">${icon('star', 11)} 编辑精选</span>` : ''}
        </div>
        <button class="res-card__bookmark ${on ? 'is-on' : ''}" type="button" data-bookmark="${r.id}" aria-label="${on ? '取消收藏' : '收藏'}：${esc(r.title)}" aria-pressed="${on}" title="${on ? '取消收藏' : '收藏'}">${icon('bookmark', 16)}</button>
      </div>
      <h3><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a></h3>
      <div class="res-card__source">${esc(r.source)}<span>·</span><span>${(r.tracks || []).map((t) => t === '通用' ? 'A/B/C 通用' : t + ' 向').join(' / ')}</span><span>·</span><span>${esc(r.stage)}</span></div>
      <p class="res-card__why">${esc(r.why)}</p>
      <div class="res-card__how"><strong>怎么用 · HOW TO USE</strong>${esc(r.how)}</div>
      <div class="res-card__foot">
        <a class="res-card__link" href="${esc(r.url)}" target="_blank" rel="noopener">打开资源 ${icon('arrowUpRight', 14)}</a>
        <span class="small muted">${esc(r.type === '数据' ? '开放数据' : r.type === '工具' ? '免费工具' : '免费学习')}</span>
      </div>
    </article>`;
}

function chipRow(group, label, options, current) {
  return `
    <div class="res-filter-row">
      <span class="res-filter-label">${esc(label)}</span>
      <div class="res-chips">
        ${options.map((o) => `<button type="button" class="filter-chip ${current === o ? 'is-active' : ''}" data-filter-group="${group}" data-filter-value="${esc(o)}">${esc(o)}</button>`).join('')}
      </div>
    </div>`;
}

function gridInner(state) {
  const list = RESOURCES.filter((r) => matches(r, state));
  return {
    count: `<strong>${list.length}</strong> / ${RESOURCES.length} 个资源 · 已收藏 <strong>${state.bookmarks.length}</strong> 个`,
    html: list.length ? list.map((r) => cardHTML(r, state)).join('') : emptyState('没有匹配的资源', '试试减少筛选条件，或清空搜索关键词。', 'search'),
  };
}

export function render() {
  const state = Store.get();
  const g = gridInner(state);
  return `
  <div class="res-page">
    <header class="page-head">
      <div class="page-head__eyebrow">LIBRARY · 精选免费资源</div>
      <h1>免费资源库：<br>少而准，<br class="br-sm">能学完，能用上。</h1>
      <p>${RESOURCES.length} 个精选资源：COMAP 官方规则与模板、核验过的 B 站课程与思路视频、免费教材与课程、数据源和工具。每一条都写了“为什么推荐”和“怎么用”，不做无脑堆砌。</p>
      <div class="page-head__aside">
        <a class="btn btn--ghost btn--sm" href="#/paths">${icon('route', 14)} 让资源进入学习路径</a>
        <a class="btn btn--soft btn--sm" href="#/workspace">${icon('bookmark', 14)} 我的收藏</a>
      </div>
    </header>

    <div class="callout" style="margin-bottom:16px;">${icon('info', 17)}<div><strong>使用原则：</strong>同一阶段最多同时用 2 个资源；先自己做/先读原题，再看视频与解析；第三方课程和文章只作学习参考，<strong>规则、时间、AI 政策一律以 COMAP 官方当年页面为准</strong>。收藏会保存在本机，可在作战室查看。</div></div>

    <div class="res-toolbar">
      <div class="res-search">
        ${icon('search', 17)}
        <input class="input" id="resSearch" type="search" placeholder="搜索标题、来源、用途，例如：摘要、Python、灵敏度、数据、2026…" value="${esc(filters.q)}" autocomplete="off" aria-label="搜索资源">
      </div>
      ${chipRow('type', '类型', RESOURCE_TYPES, filters.type)}
      ${chipRow('track', '方向', RESOURCE_TRACKS, filters.track)}
      ${chipRow('stage', '阶段', RESOURCE_STAGES, filters.stage)}
      <div class="res-meta-row">
        <span class="res-count" id="resCount">${g.count}</span>
        <div class="btn-row">
          <button type="button" class="filter-chip ${filters.bookmarked ? 'is-active' : ''}" id="resBookmarkFilter" data-filter-bookmark>${icon('bookmark', 12)} 只看收藏</button>
          <button type="button" class="btn btn--ghost btn--sm" id="resReset">${icon('refresh', 13)} 重置筛选</button>
        </div>
      </div>
    </div>

    <div class="res-grid" id="resGrid">${g.html}</div>
  </div>`;
}

export function mount(root) {
  const page = root.querySelector('.res-page');
  if (!page) return;

  function apply() {
    const state = Store.get();
    const g = gridInner(state);
    const grid = page.querySelector('#resGrid');
    const count = page.querySelector('#resCount');
    if (grid) grid.innerHTML = g.html;
    if (count) count.innerHTML = g.count;
    page.querySelectorAll('[data-filter-group]').forEach((b) => {
      b.classList.toggle('is-active', filters[b.dataset.filterGroup] === b.dataset.filterValue);
    });
    const bm = page.querySelector('#resBookmarkFilter');
    if (bm) bm.classList.toggle('is-active', filters.bookmarked);
  }

  page.addEventListener('input', (e) => {
    if (e.target.id === 'resSearch') { filters.q = e.target.value; apply(); }
  });
  page.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-filter-group]');
    if (chip) {
      filters[chip.dataset.filterGroup] = chip.dataset.filterValue;
      apply();
      return;
    }
    if (e.target.closest('#resBookmarkFilter')) {
      filters.bookmarked = !filters.bookmarked;
      apply();
      return;
    }
    if (e.target.closest('#resReset')) {
      filters.q = ''; filters.type = '全部'; filters.track = '全部'; filters.stage = '全部'; filters.bookmarked = false;
      const input = page.querySelector('#resSearch');
      if (input) input.value = '';
      apply();
      return;
    }
    const bm = e.target.closest('[data-bookmark]');
    if (bm) {
      const id = bm.dataset.bookmark;
      Store.toggleBookmark(id);
      const on = Store.get().bookmarks.includes(id);
      bm.classList.toggle('is-on', on);
      bm.setAttribute('aria-pressed', String(on));
      bm.setAttribute('aria-label', `${on ? '取消收藏' : '收藏'}：${RESOURCE_MAP[id]?.title || ''}`);
      toast(on ? '已收藏，可在作战室查看' : '已取消收藏', on ? 'success' : 'default');
      if (filters.bookmarked) apply();
      else {
        const state = Store.get();
        const count = page.querySelector('#resCount');
        const list = RESOURCES.filter((r) => matches(r, state));
        if (count) count.innerHTML = `<strong>${list.length}</strong> / ${RESOURCES.length} 个资源 · 已收藏 <strong>${state.bookmarks.length}</strong> 个`;
      }
    }
  });
}
