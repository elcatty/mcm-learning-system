// 首页 / 总览
import { SITE, KEY_FACTS, RULE_CHANGES, MODELING_LOOP } from '../data/site.js';
import { TRACKS, TRACK_ORDER } from '../data/tracks.js';
import { PATHS, flattenPath } from '../data/paths.js';
import { RESOURCE_MAP } from '../data/resources.js';
import { Store, overallStats, streakDays, pathStats } from '../store.js';
import { icon, esc, contestSnapshot, ring, fmtDate } from '../ui.js';

const AI_CONTRAST = [
  ['先背一堆模型名，比赛时硬套。', '先定义问题与 baseline，再决定要不要加模型。'],
  ['让 AI 直接写一段、甚至写整篇论文。', '让 AI 当反例制造机、代码审查员、模拟评委。'],
  ['用“模型很复杂”显得高级。', '用验证、敏感性与不确定性证明可信。'],
  ['把代码、附表、补充推导全塞进附录。', '25 页预算内只留支撑论证的核心证据。'],
  ['摘要在最后随便改改。', '摘要页就是答辩：问题—方法—数字—验证—建议。'],
  ['追求一个精确答案。', '给区间、给条件、给可执行建议。'],
];

function renderDossier(snap) {
  const pad = (n) => String(n).padStart(2, '0');
  return `
    <div class="dossier" aria-label="2027 赛程与论文结构速览">
      <div class="dossier__sheet">
        <div class="dossier__top"><span>2027 FIELD DOSSIER</span><strong>MCM / ICM</strong></div>
        <div class="dossier__count">
          <div class="dossier__count-label"><span class="pulse"></span><span data-cd-label>${esc(snap.label)}</span></div>
          <div class="dossier__digits">
            <span class="num" data-cd-days>${pad(snap.parts.days)}</span><span class="unit">天</span>
            <span class="sub"><span><span data-cd-hours>${pad(snap.parts.hours)}</span> 时 <span data-cd-mins>${pad(snap.parts.minutes)}</span> 分 <span data-cd-secs>${pad(snap.parts.seconds)}</span> 秒</span><small data-cd-target>${esc(snap.targetLabel)}</small></span>
          </div>
        </div>
        <div class="dossier__timeline">
          <div class="dossier__tl-item"><span>开赛 · 北京时间</span><strong>01.29 / 06:00</strong></div>
          <div class="dossier__tl-arrow">${icon('arrowRight', 16)}</div>
          <div class="dossier__tl-item dossier__tl-item--right"><span>提交截止 · 北京时间</span><strong>02.02 / 10:00</strong></div>
        </div>
        <div class="dossier__pages" aria-hidden="true">
          <div class="dossier__page-row"><span>01</span><span class="bar"><i style="width:100%"></i></span><span class="pg">摘要 1p</span></div>
          <div class="dossier__page-row"><span>02</span><span class="bar"><i style="width:82%"></i></span><span class="pg">正文 18p</span></div>
          <div class="dossier__page-row"><span>03</span><span class="bar"><i style="width:46%"></i></span><span class="pg">验证 5p</span></div>
          <div class="dossier__page-row"><span>04</span><span class="bar"><i style="width:30%"></i></span><span class="pg">附录 1p</span></div>
        </div>
        <div class="dossier__ai"><span><strong>AI REPORT</strong> · 附在 25 页之后，不计页数</span><span>25 + ∞</span></div>
      </div>
      <div class="dossier__stamp" aria-hidden="true">2027<small>FIELD MANUAL</small></div>
      <div class="dossier__note"><span>${icon('shield', 13)} 25 页是硬上限，含摘要、目录、参考文献与附录</span><span>更新于 ${esc(SITE.updatedAt)}</span></div>
    </div>`;
}

function trackCard(t) {
  const short = {
    A: '用微分方程与机制假设描述动态系统。适合喜欢推导、物理直觉与数值模拟的人。',
    B: '用优化、图论、仿真与情景分析做规划与决策。适合喜欢约束、取舍与方案落地的人。',
    C: '用统计、机器学习与不确定性量化从数据中提炼证据。适合喜欢数据、编程与证据链的人。',
  }[t.id];
  return `
    <a class="track-card track-card--${t.id}" href="#/tracks/${t.id.toLowerCase()}">
      <span class="track-card__ghost" aria-hidden="true">${t.id}</span>
      <div class="track-card__top">
        <span class="track-card__code">${esc(t.code)}</span>
        <span class="track-card__letter">${t.id}</span>
      </div>
      <h3>${esc(t.name)}</h3>
      <div class="track-card__tagline">${esc(t.tagline)}</div>
      <p class="track-card__text">${short}</p>
      <div class="track-card__foot">
        <span>看题型深度拆解 ${icon('arrowRight', 14)}</span>
        <span class="chips"><span class="chip chip--muted">2026 真题</span></span>
      </div>
    </a>`;
}

export function render() {
  const state = Store.get();
  const snap = contestSnapshot(new Date());
  const activePath = PATHS.find((p) => p.id === state.activePath) || PATHS[0];
  const tasks = flattenPath(activePath);
  const nextTasks = tasks.filter((t) => !state.completed[t.id]).slice(0, 3);
  const pStats = pathStats(activePath.id);
  const overall = overallStats();
  const streak = streakDays();
  const track = state.profile.track && TRACKS[state.profile.track];
  const featured = ['r_comap_rules', 'r_bili_2027', 'r_bili_writing', 'r_comap_ai'].map((id) => RESOURCE_MAP[id]).filter(Boolean);

  return `
  <section class="hero">
    <div>
      <div class="hero__eyebrow"><span class="dot"></span>2027 MCM / ICM · 零基础友好 · 免费开放</div>
      <h1 class="hero__title"><span class="nowrap">把美赛，</span><span class="nowrap">从一场混战</span><br><span class="nowrap">变成一套</span><em>可执行的方法</em>。</h1>
      <p class="hero__lead">这里不是又一个“资料合集”。先帮你<strong>看懂规则与题型</strong>，再用 <strong>A/B/C 诊断、14 天启动路径、AI 合规工作流和真题精读</strong>，把免费资源排成一条能走完的路。</p>
      <div class="hero__actions">
        <a class="btn btn--accent btn--lg" href="#/tracks">${icon('compass', 17)} 3 分钟找到你的方向</a>
        <a class="btn btn--ghost btn--lg" href="#/paths">${icon('route', 17)} 查看 14 天启动路径</a>
      </div>
      <div class="hero__meta">
        <span>${icon('checkCircle', 14)} 2027 新规已核对至 COMAP 官方</span>
        <span>${icon('checkCircle', 14)} 进度只存本机，无需注册</span>
        <span>${icon('checkCircle', 14)} 支持导出笔记、日志与清单</span>
      </div>
    </div>
    ${renderDossier(snap)}
  </section>

  <section class="fact-strip" aria-label="2027 关键事实">
    ${KEY_FACTS.map((f) => `
      <div class="fact">
        <div class="fact__label">${icon(f.icon, 14)} ${esc(f.label)}</div>
        <div class="fact__value">${esc(f.value)}</div>
        <div class="fact__sub">${esc(f.sub)}</div>
      </div>`).join('')}
  </section>

  <section class="section">
    <div class="section-head">
      <div class="section-head__left">
        <div class="section-head__kicker">START WHERE YOU ARE</div>
        <h2>你现在在哪一步？</h2>
        <p>不同起点，不同走法。别从“收藏 50 个视频”开始，从下一步动作开始。</p>
      </div>
    </div>
    <div class="home-paths">
      <a class="path-card" href="#/paths">
        <span class="path-card__no">01 / 完全零基础</span>
        <h3>先跑通一次完整闭环</h3>
        <p>不知道从哪下手、没组队、编程也弱？用 14 天、每天 90 分钟，从规则读到第一次“假提交”。</p>
        <div class="path-card__meta"><span class="chip">14 天</span><span class="chip">每天 1.5h</span><span class="chip">3 页小论文</span></div>
        <div class="path-card__foot"><span>进入零基础路径</span>${icon('arrowRight', 16)}</div>
      </a>
      <a class="path-card" href="#/tracks">
        <span class="path-card__no">02 / 已组队，不会选题</span>
        <h3>先诊断，再试吃三道真题</h3>
        <p>用 8 道题判断你更接近 A、B 还是 C，再用 2025/2026 真题各做一次 2 小时试水。</p>
        <div class="path-card__meta"><span class="chip">8 题诊断</span><span class="chip">A/B/C 深度对比</span></div>
        <div class="path-card__foot"><span>做选题诊断</span>${icon('arrowRight', 16)}</div>
      </a>
      <a class="path-card" href="#/ai">
        <span class="path-card__no">03 / 想冲更高奖</span>
        <h3>把 AI 变成陪练，而不是枪手</h3>
        <p>2027 的差距不只在模型，更在验证、表达与合规。学会用 AI 攻击假设、审查代码、模拟评委。</p>
        <div class="path-card__meta"><span class="chip">2027 AI 政策</span><span class="chip">8 个提问模板</span><span class="chip">AI 日志</span></div>
        <div class="path-card__foot"><span>进入 AI 协作实验室</span>${icon('arrowRight', 16)}</div>
      </a>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="section-head__left">
        <div class="section-head__kicker">2027 CHANGES</div>
        <h2>开赛前，必须先知道的三个变化</h2>
        <p>规则变了，旧攻略会把你带沟里。下面每一条都对应一个可执行动作。</p>
      </div>
      <a class="section-head__link" href="#/start">完整规则与入门 ${icon('arrowRight', 14)}</a>
    </div>
    <div class="change-grid">
      ${RULE_CHANGES.map((c) => `
        <article class="change-card">
          <div class="change-card__top"><span class="change-card__no">${c.no}</span><span class="chip chip--accent">${esc(c.tag)}</span></div>
          <h3>${esc(c.title)}</h3>
          <div class="change-card__old"><strong>旧习惯：</strong>${esc(c.old)}</div>
          <div class="change-card__new"><strong>2027 规则：</strong>${esc(c.now)}</div>
          <div class="change-card__action">${icon('target', 16)}<span><strong>现在就这样做：</strong>${esc(c.action)}</span></div>
        </article>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="section-head__left">
        <div class="section-head__kicker">THREE TRACKS</div>
        <h2>A / B / C，不是三档难度，是三种思维方式</h2>
        <p>没有“哪题更容易拿奖”，只有“哪题更适合你们队的脑子”。点进去看本质、真题、7 天试水计划与避坑清单。</p>
      </div>
      <a class="section-head__link" href="#/tracks">完整对比表 ${icon('arrowRight', 14)}</a>
    </div>
    <div class="track-cards">
      ${TRACK_ORDER.map((id) => trackCard(TRACKS[id])).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="section-head__left">
        <div class="section-head__kicker">AI-POWERED ERA</div>
        <h2>AI 让“像论文的东西”变多，<br>也让真正的思考更值钱</h2>
        <p>当模板、代码和漂亮句子都能被秒生成，拉开差距的是：问题定义、假设的可辩护性、验证闭环、以及对结果的判断。旧习惯该更新了。</p>
      </div>
      <a class="section-head__link" href="#/ai">进入 AI 协作实验室 ${icon('arrowRight', 14)}</a>
    </div>
    <div class="ai-contrast">
      <div class="ai-contrast__head ai-contrast__head--old">${icon('x', 15)} 正在失效的旧习惯</div>
      <div class="ai-contrast__head ai-contrast__head--new">${icon('check', 15)} 更值得练的新做法</div>
      ${AI_CONTRAST.map(([oldT, newT]) => `
        <div class="ai-contrast__row">
          <div class="ai-contrast__old">${icon('x', 15)}<span>${esc(oldT)}</span></div>
          <div class="ai-contrast__new">${icon('check', 15)}<span>${esc(newT)}</span></div>
        </div>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="section-head__left">
        <div class="section-head__kicker">TODAY</div>
        <h2>今天先做一件事</h2>
        <p>${track ? `你当前的方向是 <strong>${track.id} · ${esc(track.name)}</strong>，当前路径：<strong>${esc(activePath.name)}</strong>。` : '还没做选题诊断？先花 3 分钟找到倾向，再开始路径。'}</p>
      </div>
      <a class="section-head__link" href="#/workspace">打开我的作战室 ${icon('arrowRight', 14)}</a>
    </div>
    <div class="home-progress">
      <div class="today-card">
        <div class="today-card__kicker">NEXT ACTION · ${esc(activePath.short)}</div>
        <h3>${nextTasks.length ? (state.diagnostic ? `继续「${esc(activePath.short)}」的下一步` : '先花 3 分钟，做一次选题诊断') : '这条路径已经全部完成，去挑战 8 周进阶或做一次限时模拟'}</h3>
        <p>${state.diagnostic ? `已完成 ${pStats.done}/${pStats.total} 项。每次只做下一件事，不用一次看完整个网站。` : '诊断没有标准答案，只帮你看清自己更偏好的思维方式；结果之后可以随时改。'}</p>
        ${state.diagnostic ? nextTasks.map((t, i) => `<div class="today-task"><span class="num">0${i + 1}</span><span>${esc(t.text)}</span></div>`).join('') : `
          <div class="today-task"><span class="num">01</span><span>打开 A/B/C 选题页，完成 8 道诊断题。</span></div>
          <div class="today-task"><span class="num">02</span><span>看完结果后，任选 2026 一道真题，写下 1 页问题重述。</span></div>`}
        <a class="btn btn--accent" href="${state.diagnostic ? '#/paths' : '#/tracks'}">${state.diagnostic ? '继续当前路径' : '开始选题诊断'} ${icon('arrowRight', 15)}</a>
      </div>
      <div class="side-progress">
        <div class="side-progress__top">
          <div class="ring-wrap">${ring(pStats.pct, 72, 6, 'var(--accent)')}<span class="ring-wrap__text">${pStats.pct}%</span></div>
          <div><h3>${esc(activePath.name)}</h3><p>${pStats.done} / ${pStats.total} 项已完成 · 连续学习 ${streak} 天</p></div>
        </div>
        <div class="stat-row">
          <div class="stat-mini"><strong>${overall.completedCount}</strong><span>路径任务</span></div>
          <div class="stat-mini"><strong>${overall.notes}</strong><span>学习笔记</span></div>
          <div class="stat-mini"><strong>${overall.logs}</strong><span>AI 日志</span></div>
        </div>
        <div class="progress"><span style="width:${pStats.pct}%"></span></div>
        <p class="small muted">准备度 ${overall.readiness}%：诊断、笔记、AI 日志、自查与作战计划共同构成。数据只保存在本机浏览器。</p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="section-head__left">
        <div class="section-head__kicker">EDITOR'S PICKS</div>
        <h2>如果只先看四个资源</h2>
        <p>每个都免费、可打开、能在本周用上。先看规则，再建立全貌，然后练写作与 AI 合规。</p>
      </div>
      <a class="section-head__link" href="#/resources">全部 ${Object.keys(RESOURCE_MAP).length} 个资源 ${icon('arrowRight', 14)}</a>
    </div>
    <div class="grid grid--2">
      ${featured.map((r) => `
        <article class="res-card">
          <div class="res-card__top">
            <div class="res-card__badges"><span class="badge badge--${r.type}">${esc(r.type)}</span><span class="badge badge--soft">${esc(r.lang)}</span><span class="badge badge--soft">${esc(r.time)}</span></div>
          </div>
          <h3><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a></h3>
          <div class="res-card__source">${esc(r.source)}</div>
          <p class="res-card__why">${esc(r.why)}</p>
          <div class="res-card__foot"><a class="res-card__link" href="${esc(r.url)}" target="_blank" rel="noopener">打开资源 ${icon('arrowUpRight', 14)}</a><a class="res-card__link" href="#/resources">看使用方法 ${icon('arrowRight', 14)}</a></div>
        </article>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;background:linear-gradient(135deg,var(--surface),var(--surface-2));">
      <div style="max-width:720px;">
        <div class="card__label">FROM THE ARCHIVE</div>
        <h2 style="font-family:var(--font-serif);font-size:clamp(22px,2.6vw,30px);line-height:1.3;margin:6px 0 8px;">2025 C 题 O 奖论文：26 页里到底装了什么？</h2>
        <p class="muted" style="font-size:14px;">逐节拆解摘要页、任务地图、LSTM + 不确定性、DiD 名帅效应、敏感性与第 26 页的 AI 报告——学可迁移的动作，而不是背模型名。</p>
      </div>
      <a class="btn btn--soft btn--lg" href="#/papers/2025/c">${icon('file', 16)} 看范文拆解</a>
    </div>
  </section>
  `;
}

export function mount() { /* 首页交互均为链接与全局倒计时 */ }
