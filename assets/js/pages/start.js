// 零基础入门：规则、建模闭环、角色、时间轴、术语与 FAQ
import { MODELING_LOOP, ROLES, GLOSSARY, FAQ, SITE } from '../data/site.js';
import { icon, esc, contestSnapshot } from '../ui.js';

const TIMELINE = [
  { label: '报名截止', time: '1 月 29 日 04:00', sub: '北京时间 · 美东 1 月 28 日 15:00', note: '所有队伍必须在此前完成注册；逾期不接受。' },
  { label: '竞赛开始', time: '1 月 29 日 06:00', sub: '北京时间 · 美东 1 月 28 日 17:00', note: '赛题公布，六选一；比赛窗口正式开始。' },
  { label: '竞赛结束', time: '2 月 2 日 09:00', sub: '北京时间 · 美东 2 月 1 日 20:00', note: '停止修改论文；实际窗口为 99 小时。' },
  { label: '提交截止', time: '2 月 2 日 10:00', sub: '北京时间 · 美东 2 月 1 日 21:00', note: 'PDF 必须在此之前通过在线表单送达；不要卡点。' },
];

const RULE_CARDS = [
  { icon: 'file', title: '25 页硬上限', text: '摘要页、目录、正文、参考文献、注释、附录、代码和题目特别要求全部计入。AI 使用报告附在 25 页之后，不计页数。' },
  { icon: 'sparkles', title: 'AI 必须可审计', text: '允许负责任地使用，但要在正文行内引用、参考文献列出，并在文末附 Report on Use of AI；未披露可能被认定抄袭。' },
  { icon: 'shield', title: '全程匿名', text: '论文任何一页都不得出现队员、指导教师、学校名称或其他身份信息，只能出现团队控制号。' },
  { icon: 'send', title: '在线提交一次', text: '用 2027 新在线表单，准备控制号、指导教师 ID 与选题；文件名为控制号.pdf，小于 25MB，只提交一次。' },
  { icon: 'users', title: '队外零交流', text: '开赛后不得向队外任何人求助或讨论，也不得在任何平台发布赛题、思路或成果；可使用自己找到的公开资料。' },
  { icon: 'clock', title: '99 小时窗口', text: '北京时间 1 月 29 日 06:00 开赛，2 月 2 日 09:00 结束，10:00 提交截止。常说的“96 小时”并不精确。' },
];

const AWARDS = [
  ['Outstanding Winner', 'O 奖', '最高等级，综合表现相对最强'],
  ['Finalist', 'F 奖', '决赛入围，官方 FAQ 称通常不超过约 2%'],
  ['Meritorious', 'M 奖', '建模、求解与表达多方面优秀'],
  ['Honorable Mention', 'H 奖', '建模与求解有良好进展'],
  ['Successful Participant', 'S 奖', '完整回应题目并清楚沟通结果'],
];

export function render() {
  const snap = contestSnapshot(new Date());
  return `
  <header class="page-head">
    <div class="page-head__eyebrow">FOUNDATIONS · 零基础第一站</div>
    <h1>先弄对规则与流程，<br>再谈模型和技巧。</h1>
    <p>美赛不是“数学很强的人才能参加”的比赛，而是一次在 99 小时内完成“定义问题—建模—验证—表达”的协作演练。零基础最该先建立的，不是算法清单，而是正确的流程感与规则感。</p>
    <div class="page-head__aside">
      <a class="btn btn--soft btn--sm" href="${esc(SITE.contest.startISO ? 'https://www.contest.comap.com/undergraduate/contests/mcm/instructions.php' : '#')}" target="_blank" rel="noopener">${icon('external', 14)} COMAP 2027 官方规则</a>
      <a class="btn btn--accent btn--sm" href="#/tracks">${icon('compass', 14)} 去做选题诊断</a>
    </div>
  </header>

  <div class="callout callout--warn">
    ${icon('alert', 18)}
    <div><strong>先记住一句话：</strong>规则不是“注意事项”，而是参赛资格的一部分。2027 年最容易让人翻车的不是模型不够高级，而是超页、匿名信息没删干净、AI 使用没披露、提交卡点。<a href="#/workspace/check" style="color:var(--accent);font-weight:600;">论文自查清单</a> 会在提交前帮你逐项排雷。</div>
  </div>

  <section class="section">
    <div class="section-head">
      <div class="section-head__left">
        <div class="section-head__kicker">2027 TIMELINE</div>
        <h2>先把日历标对：实际是 99 小时</h2>
        <p>所有时间均已换算为北京时间。官方所有时间以美东标准时间 EST（UTC−5）为准。</p>
      </div>
      <span class="chip chip--accent">${icon('clock', 13)} ${esc(snap.chip)}</span>
    </div>
    <div class="grid grid--4">
      ${TIMELINE.map((t, i) => `
        <div class="card card--hover" style="display:flex;flex-direction:column;gap:6px;">
          <div class="card__label">0${i + 1} · ${esc(t.label)}</div>
          <div style="font-family:var(--font-serif);font-size:23px;font-weight:700;line-height:1.3;">${esc(t.time)}</div>
          <div class="small muted">${esc(t.sub)}</div>
          <p class="small" style="color:var(--ink-2);margin-top:4px;">${esc(t.note)}</p>
        </div>`).join('')}
    </div>
    <div class="callout" style="margin-top:14px;">${icon('info', 17)}<div><strong>为什么不是 96 小时？</strong> 美东 1 月 28 日 17:00 到 2 月 1 日 20:00 是 4 天 3 小时，即 99 小时；从开赛到提交截止则是 100 小时。做计划时按北京时间 1 月 29 日 06:00 到 2 月 2 日 09:00 排，别少算 3 小时。</div></div>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="section-head__left">
        <div class="section-head__kicker">RULES AT A GLANCE</div>
        <h2>2027 规则：六条底线</h2>
        <p>这不是完整规则，只是零基础必须先建立的框架。完整条款请读 COMAP 官方 Instructions。</p>
      </div>
    </div>
    <div class="grid grid--3">
      ${RULE_CARDS.map((r) => `
        <article class="card card--hover">
          <div class="row" style="margin-bottom:8px;"><span style="width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:var(--surface-2);color:var(--accent);border:1px solid var(--line);">${icon(r.icon, 17)}</span><h3 style="font-family:var(--font-serif);font-size:18px;font-weight:700;">${esc(r.title)}</h3></div>
          <p class="small" style="color:var(--ink-2);">${esc(r.text)}</p>
        </article>`).join('')}
    </div>
    <div class="callout" style="margin-top:14px;">${icon('info', 17)}<div><strong>页眉与文件：</strong>每页顶部需有团队控制号与页码，例如 <span class="mono">Team # 2700000, Page 6 of 25</span>（总页数写实际页数或按官方示例，均不得超过 25）。最终只提交一个 PDF，文件名用控制号（如 <span class="mono">2700000.pdf</span>），小于 25MB，不提交代码或数据附件。</div></div>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="section-head__left">
        <div class="section-head__kicker">THE MODELING LOOP</div>
        <h2>一篇论文的六步闭环</h2>
        <p>无论 A、B、C，最终都要走完这六步。每一步都有明确产出，避免“看起来很忙，但论文没前进”。</p>
      </div>
    </div>
    <div class="loop-grid">
      ${MODELING_LOOP.map((m) => `
        <article class="loop-card">
          <span class="loop-card__no">${m.no}</span>
          <h3>${esc(m.title)}</h3>
          <p>${esc(m.text)}</p>
          <div class="loop-card__out">${icon('file', 14)}<span><strong>本步产出：</strong>${esc(m.output)}</span></div>
        </article>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="section-head__left">
        <div class="section-head__kicker">TEAM OF THREE</div>
        <h2>三个人，三种主责，但不能各干各的</h2>
        <p>理想配置是建模、编程、写作各有主责；现实里常常是两个人强、一个人弱，或者三个人都半桶水。关键是：每天对齐，不让任何一块成为黑箱。</p>
      </div>
      <a class="section-head__link" href="#/paths">看团队学习路径 ${icon('arrowRight', 14)}</a>
    </div>
    <div class="roles-grid">
      ${ROLES.map((r) => `
        <article class="role-card">
          <div class="role-card__head">
            <span class="role-card__icon">${icon(r.id === 'modeler' ? 'compass' : r.id === 'coder' ? 'terminal' : 'pen', 20)}</span>
            <div><h3>${esc(r.name)}</h3><div class="role-card__en">${esc(r.en)}</div></div>
          </div>
          <dl>
            <div><dt>核心负责</dt><dd>${esc(r.focus)}</dd></div>
            <div><dt>必须做到</dt><dd>${esc(r.must)}</dd></div>
            <div><dt>怎么用 AI</dt><dd>${esc(r.ai)}</dd></div>
          </dl>
          <div class="role-card__warn">${icon('alert', 14)}<span>${esc(r.warning)}</span></div>
        </article>`).join('')}
    </div>
    <div class="callout" style="margin-top:14px;">${icon('info', 17)}<div><strong>只有 1–2 人怎么办？</strong> 规则允许 1–3 人组队。人少时不要硬拆三个角色，按“建模+编程”和“写作+验证”两条线分工，但每个人都要能读懂对方的产出；提交前互相做红队审查。</div></div>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="section-head__left">
        <div class="section-head__kicker">HOW JUDGING WORKS</div>
        <h2>奖项等级：先把“完整”作为第一目标</h2>
        <p>官方 FAQ 对等级有明确描述。对零基础来说，第一步不是幻想 O 奖，而是写出完整、可信、可读的论文，先进入 Successful / HM 区间。</p>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>等级</th><th>中文简称</th><th>官方描述 / 含义</th><th>对零基础的含义</th></tr></thead>
        <tbody>
          ${AWARDS.map(([en, cn, desc], i) => `
            <tr>
              <td><strong>${esc(en)}</strong></td>
              <td><span class="chip ${i === 0 ? 'chip--accent' : i === 1 ? 'chip--gold' : 'chip--muted'}">${esc(cn)}</span></td>
              <td>${esc(desc)}</td>
              <td class="small muted">${i === 0 ? '问题、模型、验证、表达都强，且有清晰洞见' : i === 1 ? '进入最终轮，整体完成度与创新性突出' : i === 2 ? '模型合理、验证充分、表达清楚' : i === 3 ? '回应题目、有建模过程、论文完整' : '完整回应题目并让评委看懂你的结果'}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <p class="small muted" style="margin-top:8px;">另有 Not Judged（未按规则提交）、Disqualified（违规/抄袭）、Unsuccessful Participant（未充分回应题目）等结果。不要低估“格式与诚信”带来的风险。</p>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="section-head__left">
        <div class="section-head__kicker">GLOSSARY</div>
        <h2>零基础术语表</h2>
        <p>先把这些词变成自己的话。看视频、读真题、和队友沟通都会反复用到。</p>
      </div>
    </div>
    <dl class="glossary-grid">
      ${GLOSSARY.map((g) => `
        <div class="glossary-item">
          <dt>${esc(g.term)}<small>${esc(g.full)}</small></dt>
          <dd>${esc(g.cn)}<span>${esc(g.note)}</span></dd>
        </div>`).join('')}
    </dl>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="section-head__left">
        <div class="section-head__kicker">FAQ</div>
        <h2>零基础最常问的 8 个问题</h2>
        <p>如果这里没有你的问题，先查 COMAP 官方 FAQ 与 Instructions。</p>
      </div>
    </div>
    <div>
      ${FAQ.map((f, i) => `
        <details class="acc" ${i === 0 ? 'open' : ''}>
          <summary><span class="mono" style="color:var(--accent);font-size:11px;">Q${String(i + 1).padStart(2, '0')}</span><span>${esc(f.q)}</span><span class="acc__chev">${icon('chevronDown', 16)}</span></summary>
          <div class="acc__body">${esc(f.a)}</div>
        </details>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="card card--ink" style="display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;">
      <div style="max-width:680px;">
        <div class="card__label" style="color:var(--panel-accent);">NEXT STEP</div>
        <h2 style="font-family:var(--font-serif);font-size:26px;line-height:1.3;color:var(--panel-ink);margin:6px 0;">规则看完了，接下来选一条路。</h2>
        <p style="font-size:13.5px;">先做 3 分钟选题诊断，或者直接进入 14 天启动路径。不要停在“我再看看”。</p>
      </div>
      <div class="btn-row">
        <a class="btn btn--accent btn--lg" href="#/tracks">${icon('compass', 16)} 选题诊断</a>
        <a class="btn btn--ghost btn--lg" href="#/paths" style="color:var(--panel-ink);border-color:color-mix(in srgb, var(--panel-ink) 32%, transparent);">${icon('route', 16)} 14 天路径</a>
      </div>
    </div>
  </section>
  `;
}

export function mount() { /* 纯静态内容与折叠面板 */ }
