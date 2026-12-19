// 应用入口：哈希路由、侧边栏、倒计时、主题与全站搜索。
import { SITE, NAV, PAGE_META } from './data/site.js';
import { TRACKS } from './data/tracks.js';
import { PAPERS } from './data/papers.js';
import { RESOURCES } from './data/resources.js';
import { PALETTES, PALETTE_MAP, DEFAULT_PALETTE } from './data/themes.js';
import { Store } from './store.js';
import { icon, esc, toast, contestSnapshot, countdownParts } from './ui.js';

import * as home from './pages/home.js';
import * as start from './pages/start.js';
import * as tracks from './pages/tracks.js';
import * as paths from './pages/paths.js';
import * as ai from './pages/ai.js';
import * as papers from './pages/papers.js';
import * as resources from './pages/resources.js';
import * as workspace from './pages/workspace.js';

const PAGES = { home, start, tracks, paths, ai, papers, resources, workspace };
const appEl = document.getElementById('app');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('sidebarBackdrop');
const menuBtn = document.getElementById('menuBtn');
const searchModal = document.getElementById('searchModal');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const themePanel = document.getElementById('themePanel');
const paletteBtnTop = document.getElementById('paletteBtnTop');
const paletteBtnSide = document.getElementById('paletteBtnSide');
const paletteBtnLabel = document.getElementById('paletteBtnLabel');

let currentRoute = null;
let lastPhase = null;
let lastThemeKey = '';
let searchHits = [];
let searchIndex = 0;

function navigate(path) {
  const clean = String(path || '').replace(/^#?\/?/, '');
  const target = '#/' + clean;
  if (location.hash === target) renderRoute();
  else location.hash = target;
}

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [pathPart, queryPart = ''] = raw.split('?');
  const segments = pathPart.split('/').filter(Boolean).map((s) => { try { return decodeURIComponent(s); } catch (e) { return s; } });
  const pageId = segments[0] || 'home';
  return { pageId: PAGES[pageId] ? pageId : 'home', segments: segments.slice(1), query: Object.fromEntries(new URLSearchParams(queryPart)) };
}

function buildNav() {
  const nav = document.getElementById('sidebarNav');
  nav.innerHTML = NAV.map((group) => `
    <div class="nav__group">
      <div class="nav__label">${esc(group.label)}</div>
      ${group.items.map((item) => `
        <a class="nav__item" href="#/${item.path}" data-nav="${item.id}">
          ${icon(item.icon, 18)}
          <span class="nav__item-text">
            <span class="nav__item-title">${esc(item.label)}</span>
            <span class="nav__item-desc">${esc(item.desc)}</span>
          </span>
        </a>`).join('')}
    </div>`).join('');
}

function setActiveNav(pageId) {
  document.querySelectorAll('[data-nav]').forEach((el) => {
    const on = el.dataset.nav === pageId;
    el.classList.toggle('is-active', on);
    if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
  });
}

function closeSidebar() {
  sidebar.classList.remove('is-open');
  backdrop.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
function openSidebar() {
  sidebar.classList.add('is-open');
  backdrop.classList.add('is-open');
  menuBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function renderRoute() {
  const route = parseHash();
  currentRoute = route;
  const mod = PAGES[route.pageId];
  const meta = PAGE_META[route.pageId];
  const ctx = { route, segments: route.segments, query: route.query, navigate };
  try {
    appEl.innerHTML = mod.render(ctx);
    mod.mount?.(appEl, ctx);
  } catch (err) {
    console.error(err);
    appEl.innerHTML = `<div class="page-head"><div class="page-head__eyebrow">ERROR</div><h1>页面加载出错了</h1><p>${esc(err.message || '未知错误')}</p></div><button class="btn btn--accent" onclick="location.hash='#/'">返回总览</button>`;
  }
  setActiveNav(route.pageId);
  document.getElementById('crumbCurrent').textContent = meta.title;
  document.title = `${meta.title} · ${SITE.name}`;
  closeSidebar();
  window.scrollTo({ top: 0, behavior: 'auto' });
  updateCountdown(true);
  const main = document.getElementById('main-content');
  if (main) main.focus({ preventScroll: true });
}

/* ── 主题与配色 ───────────────────────────────────────────────────────── */
function currentTheme() {
  const st = Store.get();
  return {
    mode: st.theme === 'dark' ? 'dark' : 'light',
    palette: PALETTE_MAP[st.palette] ? st.palette : DEFAULT_PALETTE,
  };
}

function buildThemePanel() {
  if (!themePanel) return;
  themePanel.innerHTML = `
    <div class="theme-panel__head">
      <div><strong>主题与配色</strong><span>明暗模式 + 四套配色，选择会保存在本机</span></div>
      <button class="theme-panel__close" type="button" data-theme-close aria-label="关闭主题面板">${icon('x', 14)}</button>
    </div>
    <div class="theme-panel__modes" role="group" aria-label="明暗模式">
      <button class="theme-mode" type="button" data-theme-mode="light" aria-pressed="false">${icon('sun', 15)} 日间</button>
      <button class="theme-mode" type="button" data-theme-mode="dark" aria-pressed="false">${icon('moon', 15)} 夜间</button>
    </div>
    <div class="theme-panel__label">配色方案 · PALETTE</div>
    <div class="theme-panel__grid" id="themePaletteGrid">
      ${PALETTES.map((p) => `
        <button class="palette-opt" type="button" data-palette-option="${p.id}" aria-pressed="false" title="${esc(p.desc)}">
          <span class="palette-opt__swatch" aria-hidden="true">${p.swatch.map((c) => `<i style="background:${c}"></i>`).join('')}</span>
          <span><span class="palette-opt__name">${esc(p.name)}</span><span class="palette-opt__en">${esc(p.en)}</span></span>
          <span class="palette-opt__check" aria-hidden="true">${icon('check', 12)}</span>
        </button>`).join('')}
    </div>
    <p class="theme-panel__hint">${icon('checkCircle', 13)} 已自动保存到 localStorage，刷新后保持</p>`;
}

function syncThemePanel() {
  if (!themePanel) return;
  const { mode, palette } = currentTheme();
  themePanel.querySelectorAll('[data-theme-mode]').forEach((b) => {
    const on = b.dataset.themeMode === mode;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  themePanel.querySelectorAll('[data-palette-option]').forEach((b) => {
    const on = b.dataset.paletteOption === palette;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  });
}

function openThemePanel() {
  if (!themePanel) return;
  syncThemePanel();
  themePanel.classList.add('is-open');
  themePanel.setAttribute('aria-hidden', 'false');
  paletteBtnTop?.setAttribute('aria-expanded', 'true');
  paletteBtnSide?.setAttribute('aria-expanded', 'true');
}
function closeThemePanel() {
  if (!themePanel) return;
  themePanel.classList.remove('is-open');
  themePanel.setAttribute('aria-hidden', 'true');
  paletteBtnTop?.setAttribute('aria-expanded', 'false');
  paletteBtnSide?.setAttribute('aria-expanded', 'false');
}
function toggleThemePanel() {
  if (themePanel?.classList.contains('is-open')) closeThemePanel(); else openThemePanel();
}

function applyTheme() {
  const { mode, palette } = currentTheme();
  lastThemeKey = `${mode}|${palette}`;
  const root = document.documentElement;
  root.dataset.theme = mode;
  root.dataset.palette = palette;
  const ic = icon(mode === 'dark' ? 'sun' : 'moon', 16);
  const sideBtn = document.getElementById('themeBtnSide');
  const topBtn = document.getElementById('themeBtnTop');
  if (sideBtn) { sideBtn.innerHTML = ic; sideBtn.title = mode === 'dark' ? '切换到日间模式' : '切换到夜间模式'; }
  if (topBtn) topBtn.innerHTML = ic;
  if (paletteBtnSide) paletteBtnSide.innerHTML = icon('palette', 16);
  const pal = PALETTE_MAP[palette];
  if (paletteBtnLabel) paletteBtnLabel.textContent = pal.name;
  paletteBtnTop?.setAttribute('aria-label', `配色主题：${pal.name}（${mode === 'dark' ? '夜间' : '日间'}），点击切换`);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pal.meta[mode]);
  syncThemePanel();
}
function toggleTheme() {
  Store.setTheme(Store.get().theme === 'dark' ? 'light' : 'dark');
  applyTheme();
}

function updateCountdown(force = false) {
  const now = new Date();
  const snap = contestSnapshot(now);
  if (force || snap.phase !== lastPhase) {
    lastPhase = snap.phase;
    if (!force && currentRoute) { renderRoute(); return; }
  }
  const top = document.getElementById('topCount');
  const side = document.getElementById('sideCount');
  const pad = (n) => String(n).padStart(2, '0');
  if (top) top.innerHTML = `${icon(snap.phase === 'live' ? 'clock' : 'calendar', 14)}<span>${esc(snap.chip)}</span>`;
  if (side) side.textContent = snap.phase === 'before' ? `${pad(snap.parts.days)} 天 ${pad(snap.parts.hours)}:${pad(snap.parts.minutes)}:${pad(snap.parts.seconds)}` : snap.phase === 'live' ? `${pad(snap.parts.days)}天 ${pad(snap.parts.hours)}:${pad(snap.parts.minutes)}:${pad(snap.parts.seconds)}` : snap.phase === 'submit' ? `距截止 ${pad(snap.parts.hours)}:${pad(snap.parts.minutes)}:${pad(snap.parts.seconds)}` : '2027 已结束';
  document.querySelectorAll('[data-cd-days]').forEach((el) => { el.textContent = pad(snap.parts.days); });
  document.querySelectorAll('[data-cd-hours]').forEach((el) => { el.textContent = pad(snap.parts.hours); });
  document.querySelectorAll('[data-cd-mins]').forEach((el) => { el.textContent = pad(snap.parts.minutes); });
  document.querySelectorAll('[data-cd-secs]').forEach((el) => { el.textContent = pad(snap.parts.seconds); });
  document.querySelectorAll('[data-cd-label]').forEach((el) => { el.textContent = snap.label; });
  document.querySelectorAll('[data-cd-target]').forEach((el) => { el.textContent = snap.targetLabel; });
}

/* ── 全站搜索 ─────────────────────────────────────────────────────────── */
function buildSearchIndex() {
  const items = [];
  NAV.flatMap((g) => g.items).forEach((item) => items.push({ group: '页面', title: item.label, sub: item.desc, type: '页面', href: `#/${item.path}`, icon: item.icon, keys: `${item.label} ${item.desc}` }));
  items.push(
    { group: '工具', title: 'A/B/C 选题诊断', sub: '8 道题，3 分钟得到方向建议', type: '工具', href: '#/tracks', icon: 'compass', keys: '诊断 测评 选题 测试 A B C' },
    { group: '工具', title: '99 小时作战计划', sub: '从开赛到提交的 8 个阶段与检查点', type: '工具', href: '#/paths', icon: 'clock', keys: '99 小时 96 作战 时间轴 计划 赛程' },
    { group: '工具', title: 'AI 使用日志', sub: '记录工具、版本、输入输出，一键导出 Markdown', type: '工具', href: '#/workspace/ai', icon: 'sparkles', keys: 'AI 日志 report 报告 导出 披露' },
    { group: '工具', title: '论文自查清单', sub: '7 组 39 项，覆盖规则、匿名、AI 合规', type: '工具', href: '#/workspace/check', icon: 'shield', keys: '自查 清单 检查 匿名 页眉 25 页' },
    { group: '工具', title: '25 页预算器', sub: '按章节分配页数，避免附录超页', type: '工具', href: '#/workspace/budget', icon: 'chart', keys: '页数 预算 25 页 附录 摘要' },
    { group: '工具', title: '学习笔记', sub: '记录问题、复盘与写作句式', type: '工具', href: '#/workspace/notes', icon: 'pen', keys: '笔记 复盘 记录' }
  );
  Object.values(TRACKS).forEach((t) => items.push({ group: '题型', title: `${t.letter} · ${t.name}`, sub: t.tagline, type: '题型', href: `#/tracks/${t.letter.toLowerCase()}`, icon: 'compass', keys: `${t.letter} ${t.name} ${t.en} ${t.tagline} ${t.essence} ${t.models.join(' ')}` }));
  PAPERS.forEach((p) => items.push({ group: '真题', title: `${p.year} ${p.track} · ${p.titleCn}`, sub: p.title, type: '真题', href: `#/papers/${p.year}/${p.track.toLowerCase()}`, icon: 'file', keys: `${p.year} ${p.track} ${p.title} ${p.titleCn} ${p.tags.join(' ')} ${p.oneLine}` }));
  RESOURCES.forEach((r) => items.push({ group: '资源', title: r.title, sub: `${r.source} · ${r.type} · ${r.why}`, type: '资源', href: r.url, icon: 'library', external: true, keys: `${r.title} ${r.source} ${r.type} ${r.track || ''} ${(r.tracks || []).join(' ')} ${r.why} ${r.how}` }));
  return items;
}

function openSearch() {
  searchModal.classList.add('is-open');
  searchInput.value = '';
  renderSearch('');
  setTimeout(() => searchInput.focus(), 30);
}
function closeSearch() { searchModal.classList.remove('is-open'); }

function renderSearch(q) {
  const term = q.trim().toLowerCase();
  const idx = buildSearchIndex();
  let hits;
  if (!term) {
    hits = idx.filter((i) => ['选题诊断', '99 小时作战计划', 'AI 使用日志', '论文自查清单', '25 页预算器', '2027 MCM/ICM Contest Instructions', '2027 数学建模美赛零基础系统速通课', '2026 C · 《与星共舞》隐藏票数估计'].includes(i.title));
  } else {
    const words = term.split(/\s+/).filter(Boolean);
    hits = idx.map((i) => {
      const hay = `${i.title} ${i.sub} ${i.keys}`.toLowerCase();
      let score = 0;
      words.forEach((w) => { if (hay.includes(w)) score += 1; if (i.title.toLowerCase().includes(w)) score += 3; });
      return { i, score };
    }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 18).map((x) => x.i);
  }
  searchHits = hits;
  searchIndex = 0;
  if (!hits.length) {
    searchResults.innerHTML = `<div class="search-empty">没有找到“${esc(q)}”。试试“AI”“摘要”“2026 C”“Python”“匿名”等关键词。</div>`;
    return;
  }
  let html = '';
  let lastGroup = '';
  hits.forEach((h, i) => {
    if (h.group !== lastGroup) { html += `<div class="search-group__label">${esc(h.group)}</div>`; lastGroup = h.group; }
    html += `<a class="search-hit ${i === 0 ? 'is-selected' : ''}" href="${esc(h.href)}" ${h.external ? 'target="_blank" rel="noopener"' : 'data-search-internal'} data-idx="${i}">
      <span class="search-hit__icon">${icon(h.icon, 16)}</span>
      <span class="search-hit__text"><strong>${esc(h.title)}</strong><span>${esc(h.sub)}</span></span>
      <span class="search-hit__type">${esc(h.type)}${h.external ? ' ↗' : ''}</span>
    </a>`;
  });
  searchResults.innerHTML = html;
}

function moveSearch(delta) {
  if (!searchHits.length) return;
  searchIndex = (searchIndex + delta + searchHits.length) % searchHits.length;
  searchResults.querySelectorAll('.search-hit').forEach((el, i) => el.classList.toggle('is-selected', i === searchIndex));
  searchResults.querySelector('.search-hit.is-selected')?.scrollIntoView({ block: 'nearest' });
}

/* ── 事件绑定 ─────────────────────────────────────────────────────────── */
menuBtn.addEventListener('click', () => sidebar.classList.contains('is-open') ? closeSidebar() : openSidebar());
backdrop.addEventListener('click', closeSidebar);
document.getElementById('searchBtn').addEventListener('click', openSearch);
document.getElementById('themeBtnSide').addEventListener('click', toggleTheme);
document.getElementById('themeBtnTop').addEventListener('click', toggleTheme);
paletteBtnTop?.addEventListener('click', (e) => { e.stopPropagation(); toggleThemePanel(); });
paletteBtnSide?.addEventListener('click', (e) => { e.stopPropagation(); toggleThemePanel(); });
themePanel?.addEventListener('click', (e) => {
  if (e.target.closest('[data-theme-close]')) { closeThemePanel(); return; }
  const modeBtn = e.target.closest('[data-theme-mode]');
  if (modeBtn) {
    Store.setTheme(modeBtn.dataset.themeMode);
    applyTheme();
    return;
  }
  const palBtn = e.target.closest('[data-palette-option]');
  if (palBtn) {
    const id = palBtn.dataset.paletteOption;
    if (!PALETTE_MAP[id]) return;
    Store.setPalette(id);
    applyTheme();
    toast(`已切换配色：${PALETTE_MAP[id].name} · ${Store.get().theme === 'dark' ? '夜间' : '日间'}`, 'success');
  }
});
document.addEventListener('click', (e) => {
  if (!themePanel?.classList.contains('is-open')) return;
  if (themePanel.contains(e.target) || e.target.closest('#paletteBtnTop') || e.target.closest('#paletteBtnSide')) return;
  closeThemePanel();
});
searchModal.addEventListener('click', (e) => {
  if (e.target.closest('[data-search-close]')) closeSearch();
  const internal = e.target.closest('[data-search-internal]');
  if (internal) closeSearch();
});
searchInput.addEventListener('input', () => renderSearch(searchInput.value));
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { e.preventDefault(); moveSearch(1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); moveSearch(-1); }
  else if (e.key === 'Enter') {
    e.preventDefault();
    const hit = searchHits[searchIndex];
    if (!hit) return;
    if (hit.external) window.open(hit.href, '_blank', 'noopener');
    else navigate(hit.href.replace(/^#\/?/, ''));
    closeSearch();
  } else if (e.key === 'Escape') closeSearch();
});
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
  else if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) { e.preventDefault(); openSearch(); }
  else if (e.key === 'Escape') { closeSearch(); closeSidebar(); closeThemePanel(); }
});
window.addEventListener('hashchange', () => { closeSearch(); renderRoute(); });

// 初始
buildNav();
const repoUrl = SITE.repo.url;
const sideRepo = document.getElementById('sideRepo');
const footerRepo = document.getElementById('footerRepo');
if (sideRepo) sideRepo.href = repoUrl;
if (footerRepo) footerRepo.href = repoUrl;
buildThemePanel();
applyTheme();
Store.subscribe(() => {
  const { mode, palette } = currentTheme();
  if (`${mode}|${palette}` !== lastThemeKey) applyTheme();
});
renderRoute();
setInterval(updateCountdown, 1000);

// 供页面内部调用
window.MCM = { navigate };
