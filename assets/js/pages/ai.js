// AI 协作实验室
import { AI_FACTS, AI_BOUNDARIES, AI_WORKFLOW, AI_PROMPTS, AI_CITATIONS, AI_QUIZ, AI_MYTHS } from '../data/ai.js';
import { Store } from '../store.js';
import { icon, esc, copyText } from '../ui.js';

let quizPicks = {};

function quizFeedback(idx, pick) {
  const item = AI_QUIZ[idx];
  if (!pick) return '';
  const ok = pick === item.answer;
  const label = { green: '绿灯', yellow: '黄灯', red: '红灯' }[item.answer];
  return `<div class="quiz-feedback ${ok ? 'quiz-feedback--ok' : 'quiz-feedback--bad'}">${icon(ok ? 'checkCircle' : 'alert', 16)}<div>${ok ? '判断正确。' : `再想想：这题更接近 <strong>${label}</strong>。`} 参考答案：<strong>${label}</strong>。${esc(item.why)}</div></div>`;
}

export function render() {
  const logs = Store.get().aiLogs.length;
  const answered = Object.keys(quizPicks).length;
  const correct = Object.entries(quizPicks).filter(([i, a]) => AI_QUIZ[Number(i)].answer === a).length;
  return `
  <div class="ai-page">
    <header class="page-head">
      <div class="page-head__eyebrow">AI COLLABORATION · 2027</div>
      <h1>AI 协作实验室：<br>让它当陪练，<br class="br-sm">而不是枪手。</h1>
      <p>2027 规则允许负责任地使用 AI，但要求透明、引用、核验。真正拉开差距的，不是“谁用了 AI”，而是“谁能判断 AI 的输出对不对、有没有用、该不该信”。</p>
      <div class="page-head__aside">
        <a class="btn btn--soft btn--sm" href="https://www.contest.comap.com/undergraduate/contests/mcm/flyer/Contest_AI_Policy.pdf" target="_blank" rel="noopener">${icon('external', 14)} 官方 AI 政策 PDF</a>
        <a class="btn btn--accent btn--sm" href="#/workspace/ai">${icon('pen', 14)} 打开 AI 使用日志 ${logs ? `(${logs})` : ''}</a>
      </div>
    </header>

    <div class="callout callout--warn">
      ${icon('alert', 18)}
      <div><strong>官方原话：</strong>“Solving the problems does not require the use of AI tools, although their responsible use is permitted.” 解题不需要 AI，但允许负责任地使用。官方同时对<strong>模型选择与构建、代码辅助、数据与结果解释、科学结论</strong>明确提醒谨慎（advise caution），并强调 AI 无法替代人的创造力与批判性思维。</div>
    </div>

    <section class="section section--tight">
      <div class="ai-facts">
        ${AI_FACTS.map((f) => `
          <article class="ai-fact">
            <div class="ai-fact__top"><span class="ai-fact__no">${f.no}</span><span class="ai-fact__icon">${icon(f.icon, 16)}</span></div>
            <h3>${esc(f.title)}</h3>
            <p>${esc(f.text)}</p>
          </article>`).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-head__left">
          <div class="section-head__kicker">BOUNDARIES</div>
          <h2>红黄绿灯：把“能不能用”变成可操作边界</h2>
          <p>官方没有用红黄绿分类；这是本站根据政策整理的操作化建议。核心原则：<strong>低风险辅助可以用，高风险环节必须人来判断与核验，任何使用都要披露。</strong></p>
        </div>
      </div>
      <div class="lane-grid">
        ${AI_BOUNDARIES.map((lane) => `
          <div class="lane lane--${lane.key}">
            <div class="lane__head"><span class="lane__dot"></span><div><h3>${esc(lane.label)}</h3><p>${esc(lane.sub)}</p></div></div>
            <ul class="lane__body">${lane.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          </div>`).join('')}
      </div>
      <div class="callout" style="margin-top:14px;">${icon('info', 17)}<div><strong>注意：</strong>官方政策把数学软件、翻译软件、代码补全/自动完成等也纳入“AI 辅助技术”的披露范围。不是只有聊天机器人才需要记录；不确定时，记录并披露永远比隐瞒安全。</div></div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-head__left">
          <div class="section-head__kicker">WORKFLOW</div>
          <h2>把 AI 用在“更高杠杆”的地方：六步工作流</h2>
          <p>关键不是“用不用”，而是“在哪一步用、怎么用、如何验证”。</p>
        </div>
      </div>
      <div class="flow">
        ${AI_WORKFLOW.map((s) => `<div class="flow-step"><div class="flow-step__no">${s.no}</div><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div>`).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-head__left">
          <div class="section-head__kicker">PROMPT LIBRARY</div>
          <h2>8 个提问模板：把 AI 放在“审查者”位置</h2>
          <p>直接复制，把方括号里的内容替换成你们自己的材料。注意：不要把整道赛题或未公开数据随意贴进公共对话；先想清楚需要 AI 看哪一小块。</p>
        </div>
      </div>
      <div class="prompt-grid">
        ${AI_PROMPTS.map((p) => `
          <article class="prompt-card">
            <div class="prompt-card__head"><span class="prompt-card__tag">${esc(p.tag)}</span><div><h4>${esc(p.title)}</h4><div class="prompt-card__when">${esc(p.when)}</div></div></div>
            <div class="prompt-card__body">
              <pre class="prompt-card__pre" id="prompt-${p.id}">${esc(p.prompt)}</pre>
              <div class="prompt-card__foot">
                <span class="prompt-card__out"><strong>产出怎么用：</strong>${esc(p.output)}</span>
                <button class="btn btn--soft btn--sm" type="button" data-copy-id="prompt-${p.id}">${icon('copy', 14)} 复制模板</button>
              </div>
            </div>
          </article>`).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-head__left">
          <div class="section-head__kicker">CITATION & DISCLOSURE</div>
          <h2>怎么引用、怎么写报告：可直接改的模板</h2>
          <p>所有方括号都要换成真实信息。行内引用与参考文献放在 25 页正文内；Report on Use of AI 附在 25 页之后，不计页数。</p>
        </div>
      </div>
      <div class="grid grid--2">
        <div class="stack">
          ${AI_CITATIONS.inline.map((c, i) => `
            <div class="cite-box">
              <div class="cite-box__head"><h4>行内引用 · ${esc(c.label)}</h4><button class="btn btn--soft btn--sm" type="button" data-copy-id="cite-inline-${i}">${icon('copy', 14)} 复制</button></div>
              <pre class="cite-pre" id="cite-inline-${i}">${esc(c.text)}</pre>
            </div>`).join('')}
          ${AI_CITATIONS.reference.map((c, i) => `
            <div class="cite-box">
              <div class="cite-box__head"><h4>参考文献 · ${esc(c.label)}</h4><button class="btn btn--soft btn--sm" type="button" data-copy-id="cite-ref-${i}">${icon('copy', 14)} 复制</button></div>
              <pre class="cite-pre" id="cite-ref-${i}">${esc(c.text)}</pre>
            </div>`).join('')}
        </div>
        <div class="stack">
          ${AI_CITATIONS.report.map((c, i) => `
            <div class="cite-box">
              <div class="cite-box__head"><h4>Report on Use of AI · ${esc(c.label)}</h4><button class="btn btn--soft btn--sm" type="button" data-copy-id="cite-report-${i}">${icon('copy', 14)} 复制</button></div>
              <pre class="cite-pre" id="cite-report-${i}">${esc(c.text)}</pre>
            </div>`).join('')}
        </div>
      </div>
      <div class="callout callout--warn" style="margin-top:14px;">${icon('alert', 17)}<div><strong>标题细节：</strong>${esc(AI_CITATIONS.note)}</div></div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-head__left">
          <div class="section-head__kicker">RED / YELLOW / GREEN QUIZ</div>
          <h2>情景判断：这些用法，你会亮什么灯？</h2>
          <p>点选后立即看到解释。没有检测器，只有判断力；赛前和队友一起过一遍，比背条款更有效。</p>
        </div>
        <span class="chip chip--accent" id="quizScore">${answered ? `已答 ${answered} / ${AI_QUIZ.length} · 正确 ${correct}` : `共 ${AI_QUIZ.length} 题`}</span>
      </div>
      <div class="grid grid--2" id="aiQuiz">
        ${AI_QUIZ.map((item, i) => {
          const pick = quizPicks[i] || '';
          return `
          <div class="quiz-card" data-quiz-card="${i}">
            <div class="quiz-card__q"><span class="quiz-card__no">${String(i + 1).padStart(2, '0')}</span><span>${esc(item.q)}</span></div>
            <div class="quiz-opts">
              <button type="button" class="quiz-opt ${pick === 'green' ? 'is-picked' : ''}" data-quiz-idx="${i}" data-quiz-ans="green"><span class="lane__dot" style="display:inline-block;background:var(--green);margin-right:3px;"></span>绿灯</button>
              <button type="button" class="quiz-opt ${pick === 'yellow' ? 'is-picked' : ''}" data-quiz-idx="${i}" data-quiz-ans="yellow"><span class="lane__dot" style="display:inline-block;background:var(--gold);margin-right:3px;"></span>黄灯</button>
              <button type="button" class="quiz-opt ${pick === 'red' ? 'is-picked' : ''}" data-quiz-idx="${i}" data-quiz-ans="red"><span class="lane__dot" style="display:inline-block;background:var(--red);margin-right:3px;"></span>红灯</button>
            </div>
            <div data-quiz-feedback>${quizFeedback(i, pick)}</div>
          </div>`;
        }).join('')}
      </div>
      <div class="btn-row" style="margin-top:14px;">
        <button class="btn btn--ghost btn--sm" type="button" id="quizReset">${icon('refresh', 14)} 清空重做</button>
        <a class="btn btn--accent btn--sm" href="#/workspace/ai">${icon('pen', 14)} 去写一条真实的 AI 日志</a>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-head__left">
          <div class="section-head__kicker">MYTHS</div>
          <h2>三个常见误解</h2>
        </div>
      </div>
      <div class="grid grid--3">
        ${AI_MYTHS.map((m, i) => `
          <div class="card">
            <div class="card__label">MYTH 0${i + 1}</div>
            <h3 style="font-family:var(--font-serif);font-size:18px;font-weight:700;line-height:1.4;margin:7px 0 6px;">“${esc(m.myth)}”</h3>
            <p class="small" style="color:var(--ink-2);">${esc(m.truth)}</p>
          </div>`).join('')}
      </div>
    </section>

    <section class="section">
      <div class="card card--ink" style="display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;">
        <div style="max-width:720px;">
          <div class="card__label" style="color:var(--panel-accent);">PRACTICE</div>
          <h2 style="font-family:var(--font-serif);font-size:25px;line-height:1.3;color:var(--panel-ink);margin:6px 0;">现在就用一次：让 AI 攻击你的假设</h2>
          <p style="font-size:13.5px;">先写下你的 3 条假设，复制“魔鬼代言人”模板，把 AI 的批评转成验证待办，然后立刻记进 AI 日志——从第一次使用开始就养成可审计的习惯。</p>
        </div>
        <div class="btn-row">
          <button class="btn btn--accent btn--lg" type="button" data-copy-id="prompt-p_devil">${icon('copy', 16)} 复制模板</button>
          <a class="btn btn--ghost btn--lg" href="#/workspace/ai" style="color:var(--panel-ink);border-color:color-mix(in srgb, var(--panel-ink) 32%, transparent);">${icon('pen', 16)} 打开 AI 日志</a>
        </div>
      </div>
    </section>
  </div>`;
}

export function mount(root) {
  const page = root.querySelector('.ai-page');
  if (!page) return;
  page.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('[data-copy-id]');
    if (copyBtn) {
      const el = page.querySelector('#' + CSS.escape(copyBtn.dataset.copyId));
      if (el) copyText(el.textContent, '已复制，记得替换方括号里的内容');
      return;
    }
    const opt = e.target.closest('[data-quiz-ans]');
    if (opt) {
      const idx = Number(opt.dataset.quizIdx);
      quizPicks[idx] = opt.dataset.quizAns;
      const card = opt.closest('[data-quiz-card]');
      card.querySelectorAll('.quiz-opt').forEach((b) => b.classList.toggle('is-picked', b === opt));
      card.querySelector('[data-quiz-feedback]').innerHTML = quizFeedback(idx, opt.dataset.quizAns);
      const answered = Object.keys(quizPicks).length;
      const correct = Object.entries(quizPicks).filter(([i, a]) => AI_QUIZ[Number(i)].answer === a).length;
      const score = page.querySelector('#quizScore');
      if (score) score.textContent = `已答 ${answered} / ${AI_QUIZ.length} · 正确 ${correct}`;
      return;
    }
    if (e.target.closest('#quizReset')) {
      quizPicks = {};
      page.querySelectorAll('[data-quiz-card]').forEach((card, i) => {
        card.querySelectorAll('.quiz-opt').forEach((b) => b.classList.remove('is-picked'));
        card.querySelector('[data-quiz-feedback]').innerHTML = '';
      });
      const score = page.querySelector('#quizScore');
      if (score) score.textContent = `共 ${AI_QUIZ.length} 题`;
    }
  });
}
