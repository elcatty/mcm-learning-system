// 真题与范文页
import { PAPERS, PAPER_YEARS, O_PAPER, DATA_PROFILE_2026C, getPaper } from '../data/papers.js';
import { RESOURCE_MAP } from '../data/resources.js';
import { Store } from '../store.js';
import { icon, esc } from '../ui.js';

const TRACK_COLOR = { A: 'var(--accent)', B: 'var(--teal)', C: 'var(--gold)' };
const TRACK_SOFT = { A: 'var(--accent-soft)', B: 'var(--teal-soft)', C: 'var(--gold-soft)' };

function paperTab(p) {
  return `
    <a class="paper-tab" href="#/papers/${p.year}/${p.track.toLowerCase()}">
      <span class="paper-tab__top"><span class="paper-tab__track" style="background:${TRACK_COLOR[p.track]};">${p.track}</span><span class="paper-tab__year">${p.year} MCM · ${esc(p.difficulty)}</span></span>
      <strong>${esc(p.titleCn)}</strong>
      <small>${esc(p.title)}</small>
    </a>`;
}

function dataProfileHTML() {
  const d = DATA_PROFILE_2026C;
  return `
    <div class="data-profile">
      <div class="row row--between row--wrap" style="margin-bottom:10px;"><strong style="font-family:var(--font-serif);font-size:17px;">2026 C 官方数据速览</strong><span class="small muted">先体检，再建模</span></div>
      <div class="data-profile__stats">
        <div class="data-profile__stat"><strong>${d.rows}</strong><span>选手-赛季记录</span></div>
        <div class="data-profile__stat"><strong>${d.seasons}</strong><span>季（Season 1–34）</span></div>
        <div class="data-profile__stat"><strong>${d.columns}</strong><span>列（其中 ${d.weekColumns} 列周评分）</span></div>
        <div class="data-profile__stat"><strong>${d.missingCells.toLocaleString()}</strong><span>缺失/N/A 单元格</span></div>
      </div>
      <div class="small muted" style="margin-bottom:8px;">共 ${d.uniqueCelebrities} 位名人、${d.partners} 位职业舞伴。行业分布（记录数）：</div>
      ${d.industries.map((it) => `
        <div class="data-bar"><span>${esc(it.name)}</span><div class="data-bar__track"><i style="width:${Math.round((it.count / d.industries[0].count) * 100)}%"></i></div><span class="data-bar__n">${it.count}</span></div>`).join('')}
      <div class="small muted" style="margin-top:10px;">数据坑点：0 分表示已淘汰，N/A 表示未开赛/无该评委；第 15 季为全明星季；部分周淘汰 0 人或多人。完整数据可在上方下载。</div>
    </div>`;
}

function detailHTML(p) {
  const video = p.videoRes ? RESOURCE_MAP[p.videoRes] : null;
  return `
    <article class="paper-detail" style="--pc:${TRACK_COLOR[p.track]};" data-letter="${p.track}">
      <div class="paper-detail__head">
        <div class="paper-detail__eyebrow">
          <span class="paper-tab__track" style="background:${TRACK_COLOR[p.track]};">${p.track}</span>
          <span>${p.year} MCM · Problem ${p.track}</span><span>·</span><span>难度 ${esc(p.difficulty)}</span><span>·</span><span>建议精读 ${p.minutes} 分钟</span>
        </div>
        <h2>${esc(p.title)}</h2>
        <div class="paper-detail__cn">${esc(p.titleCn)}</div>
        <p class="paper-detail__one">${esc(p.oneLine)}</p>
        <div class="chip-row" style="margin-top:12px;position:relative;z-index:1;">${p.tags.map((t) => `<span class="chip" style="border-color:color-mix(in srgb, ${TRACK_COLOR[p.track]} 38%, transparent);color:${TRACK_COLOR[p.track]};">${esc(t)}</span>`).join('')}</div>
        <div class="paper-detail__actions">
          <a class="btn btn--accent btn--sm" href="${esc(p.pdf)}" target="_blank" rel="noopener">${icon('file', 14)} 阅读原题 PDF</a>
          ${p.data ? `<a class="btn btn--soft btn--sm" href="${esc(p.data)}" download>${icon('download', 14)} 下载数据 CSV</a>` : (p.officialData ? `<a class="btn btn--soft btn--sm" href="${esc(p.officialData)}" target="_blank" rel="noopener">${icon('download', 14)} 官方数据 ZIP</a>` : '')}
          ${video ? `<a class="btn btn--ghost btn--sm" href="${esc(video.url)}" target="_blank" rel="noopener">${icon('play', 14)} 思路解析视频（${esc(video.time)}）</a>` : ''}
          <a class="btn btn--ghost btn--sm" href="${esc(p.official)}" target="_blank" rel="noopener">${icon('external', 14)} 官方原题</a>
        </div>
      </div>
      <div class="paper-detail__body">
        <section class="paper-block">
          <h3>${icon('book', 18)} 题目在说什么</h3>
          <p>${esc(p.scenario)}</p>
        </section>
        <section class="paper-block">
          <h3>${icon('target', 18)} 题目要求你交付什么</h3>
          <ol class="task-list">${p.tasks.map((t) => `<li><span>${esc(t)}</span></li>`).join('')}</ol>
        </section>
        <section class="paper-block">
          <h3>${icon('route', 18)} 一条可辩护的建模路线</h3>
          <div class="method-grid">
            ${p.methodMap.map((m) => `<div class="method-step"><div class="method-step__stage">${esc(m.stage)}</div><ul>${m.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
          </div>
        </section>
        ${p.id === '2026-c' ? `<section class="paper-block">${dataProfileHTML()}</section>` : ''}
        <div class="paper-cols">
          <section class="paper-block">
            <h3>${icon('info', 18)} 数据与规则备注</h3>
            <ul class="note-list">${p.dataNotes.map((n) => `<li>${icon('info', 14)}<span>${esc(n)}</span></li>`).join('')}</ul>
          </section>
          <section class="paper-block">
            <h3>${icon('alert', 18)} 最容易翻车的地方</h3>
            <ul class="note-list">${p.pitfalls.map((n) => `<li>${icon('alert', 14)}<span>${esc(n)}</span></li>`).join('')}</ul>
          </section>
        </div>
        <div class="paper-mini-prompt">
          <span>BEFORE YOU READ ANY SOLUTION · 先自己想 5 分钟</span>
          <p>${esc(p.miniPrompt)}</p>
        </div>
        <div class="callout">${icon('info', 17)}<div><strong>一句话带走：</strong>${esc(p.takeaway)}</div></div>
      </div>
    </article>`;
}

function oPaperHTML() {
  return `
    <section class="section" id="o-paper">
      <div class="section-head">
        <div class="section-head__left">
          <div class="section-head__kicker">OUTSTANDING PAPER DECONSTRUCTED</div>
          <h2>范文拆解：2025 C 题 O 奖论文的 26 页</h2>
          <p>工作区自带的 O 奖论文（Team 2504496）。不神化模型，不照搬句子，只看它如何把“题目—方法—证据—表达”扣在一起。</p>
        </div>
      </div>
      <div class="o-paper">
        <div class="o-paper__head">
          <div>
            <div class="o-paper__kicker">2025 MCM PROBLEM C · OUTSTANDING WINNER</div>
            <h3>${esc(O_PAPER.title)}</h3>
            <div class="o-paper__meta">${esc(O_PAPER.meta)}</div>
          </div>
          <div class="o-paper__pages">${esc(O_PAPER.pages)}</div>
        </div>
        <div class="o-paper__body">
          <div class="callout callout--green">${icon('star', 18)}<div><strong>先看这段，再看结构：</strong>${esc(O_PAPER.why)}</div></div>
          <div>
            <div class="row row--between row--wrap" style="margin-bottom:10px;"><h3 style="font-family:var(--font-serif);font-size:21px;font-weight:700;">逐节结构：每一页在干什么</h3><a class="btn btn--soft btn--sm" href="${esc(O_PAPER.pdf)}" target="_blank" rel="noopener">${icon('file', 14)} 打开 O 奖论文 PDF</a></div>
            <div class="o-structure">
              <div class="o-row o-row--head"><span>页码</span><span>章节</span><span>它在解决什么 / 你可以学什么</span></div>
              ${O_PAPER.structure.map((s) => `<div class="o-row"><span class="o-row__range">${esc(s.range)}</span><strong>${esc(s.title)}</strong><p>${esc(s.detail)}</p></div>`).join('')}
            </div>
          </div>
          <div>
            <h3 style="font-family:var(--font-serif);font-size:21px;font-weight:700;margin-bottom:12px;">六个可迁移的动作</h3>
            <div class="o-lessons">
              ${O_PAPER.lessons.map((l) => `<div class="o-lesson"><div class="o-lesson__no">${l.no}</div><h4>${esc(l.title)}</h4><p>${esc(l.text)}</p></div>`).join('')}
            </div>
          </div>
          <div class="callout callout--warn">${icon('alert', 18)}<div><strong>不要误读：</strong>${esc(O_PAPER.caution)}</div></div>
        </div>
      </div>
    </section>`;
}

export function render(ctx) {
  const year = [2026, 2025].includes(Number(ctx.segments[0])) ? Number(ctx.segments[0]) : 2026;
  const segTrack = (ctx.segments[1] || '').toUpperCase();
  const fallbackTrack = ['A', 'B', 'C'].includes(Store.get().profile.track) ? Store.get().profile.track : 'A';
  const track = ['A', 'B', 'C'].includes(segTrack) ? segTrack : fallbackTrack;
  const selected = getPaper(year, track) || PAPERS[0];

  return `
  <header class="page-head">
    <div class="page-head__eyebrow">ARCHIVE · 2025–2026</div>
    <h1>真题与范文：<br>看出题人想要什么，<br class="br-sm">看高手怎么给。</h1>
    <p>六道 A/B/C 真题精读，加上一篇 O 奖论文的逐节拆解。建议顺序：先限时自己想 2 小时 → 再看思路视频 → 最后读拆解，对比你的方案差在哪。</p>
    <div class="page-head__aside">
      <a class="btn btn--ghost btn--sm" href="#o-paper">${icon('star', 14)} O 奖论文拆解</a>
      <a class="btn btn--soft btn--sm" href="#/tracks">${icon('compass', 14)} 回到选题</a>
    </div>
  </header>

  <div class="paper-layout">
    <aside class="paper-list" aria-label="真题列表">
      ${PAPER_YEARS.map((y) => `<div class="card__label" style="padding:4px 4px 0;">${y} MCM · A / B / C</div>${['A', 'B', 'C'].map((t) => {
        const p = getPaper(y, t);
        return `<div class="${p.id === selected.id ? 'is-current' : ''}">${paperTab(p).replace('class="paper-tab"', `class="paper-tab ${p.id === selected.id ? 'is-active' : ''}"`)}</div>`;
      }).join('')}`).join('')}
      <div class="callout small" style="margin-top:4px;">${icon('info', 16)}<div>原题 PDF 与 O 奖论文已随站内提供，仅作学习用途，版权归 COMAP 及原作者所有。</div></div>
    </aside>
    <div>${detailHTML(selected)}</div>
  </div>

  ${oPaperHTML()}

  <section class="section">
    <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;">
      <div style="max-width:700px;">
        <div class="card__label">TURN READING INTO PRACTICE</div>
        <h2 style="font-family:var(--font-serif);font-size:24px;line-height:1.35;margin:6px 0 4px;">读完不等于会做。用清单把一篇论文逼到及格线以上。</h2>
        <p class="small muted">打开论文自查清单与页数预算器，边写边查；再打开 AI 日志，把今天用 AI 的地方记下来。</p>
      </div>
      <div class="btn-row">
        <a class="btn btn--accent" href="#/workspace/check">${icon('shield', 15)} 论文自查</a>
        <a class="btn btn--ghost" href="#/workspace/ai">${icon('pen', 15)} AI 日志</a>
      </div>
    </div>
  </section>`;
}

export function mount() { /* 路由参数驱动，无需额外绑定 */ }
