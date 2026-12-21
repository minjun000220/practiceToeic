/* =========================================================
 * quiz.js — 공용 문제 풀이 엔진
 *  - mode 'instant' : 한 문제씩 바로 채점 + 해설
 *  - mode 'exam'    : 끝까지 풀고 한 번에 채점 (모의고사)
 *  문제 형식: {id, cat, tag, q, choices[], a, exp, type:'mc'|'dict', say, lcHide, script}
 *  세트 형식: {passages:[{type,title,html}], audio:{lines:[...]}, questions:[...] }
 * ========================================================= */
const LBL = ['A', 'B', 'C', 'D', 'E'];
const LV_NAMES = { 1: '기초', 2: '중급', 3: '고급' };

const Quiz = {
  s: null,

  start(opts) {
    TTS.stop();
    clearInterval(this._timer);
    const sets = opts.sets.filter(st => st.questions && st.questions.length);
    if (!sets.length) {
      document.getElementById('app').innerHTML = `<div class="empty">풀 문제가 없어요.<br><br><a class="btn" href="${opts.backHref || '#/'}">돌아가기</a></div>`;
      return;
    }
    sets.forEach(st => st.questions.forEach(q => { q._set = st; }));
    this.s = {
      ...opts, sets, idx: 0,
      mode: opts.mode || 'instant',
      answers: new Map(),  // q -> {pick | text, correct}
      started: Date.now(),
      remain: opts.timeLimit || 0,
    };
    if (this.s.mode === 'exam' && opts.timeLimit) {
      this._timer = setInterval(() => {
        if (!this.s || this.s.done) return clearInterval(this._timer);
        this.s.remain--;
        const el = document.getElementById('qTimer');
        if (el) el.textContent = '⏱ ' + U.fmtTime(Math.max(0, this.s.remain));
        if (this.s.remain <= 0) { clearInterval(this._timer); U.toast('시간 종료! 자동 제출됩니다.'); this.finish(); }
      }, 1000);
    }
    this.render();
  },

  get total() { return this.s.sets.reduce((n, st) => n + st.questions.length, 0); },
  get answeredCount() { return this.s.answers.size; },

  render() {
    const s = this.s, st = s.sets[s.idx];
    const app = document.getElementById('app');
    const hasPassage = st.passages && st.passages.length;
    const qNumStart = (s.numStart ? s.numStart - 1 : 0) + s.sets.slice(0, s.idx).reduce((n, x) => n + x.questions.length, 0);
    const timer = s.mode === 'exam' && s.timeLimit
      ? `<span class="timer" id="qTimer">⏱ ${U.fmtTime(s.remain)}</span>`
      : `<span class="timer">${s.idx + 1} / ${s.sets.length}</span>`;

    app.innerHTML = `
      <div class="breadcrumb"><a href="${s.backHref || '#/'}">← 나가기</a></div>
      <div class="row" style="margin-bottom:6px"><h1 style="margin:0">${U.esc(s.title || '문제 풀이')}</h1></div>
      <div class="quiz-head">
        <div class="progress"><div style="width:${U.pct(s.mode === 'exam' ? s.idx : this.answeredCount, s.mode === 'exam' ? s.sets.length : this.total)}%"></div></div>
        ${timer}
      </div>
      ${s.mode === 'exam' && s.sets.length > 8 ? this.jumpHTML() : ''}
      ${st.label ? `<div class="part-label">${U.esc(st.label)}</div>` : ''}
      ${st.audio ? this.audioBox(st) : ''}
      <div class="qset ${hasPassage ? 'has-passage' : ''}">
        ${hasPassage ? `<div>${st.passages.map(p => `
          <div class="passage">
            ${p.type ? `<div class="p-type">${U.esc(p.type)}</div>` : ''}
            ${p.title ? `<h4>${p.title}</h4>` : ''}
            ${p.html}
          </div>`).join('')}</div>` : ''}
        <div>${st.questions.map((q, i) => this.qHTML(q, qNumStart + i + 1)).join('')}</div>
      </div>
      <div class="quiz-foot">
        <button class="btn" id="qPrev" ${s.idx === 0 || s.mode === 'instant' ? 'style="visibility:hidden"' : ''}>← 이전</button>
        ${s.mode === 'exam'
          ? (s.idx === s.sets.length - 1
            ? `<button class="btn primary" id="qSubmit">제출하고 채점하기 (${this.answeredCount}/${this.total})</button>`
            : `<button class="btn primary" id="qNext">다음 →</button>`)
          : `<button class="btn primary" id="qNext" ${this.setDone(st) ? '' : 'disabled'}>${s.idx === s.sets.length - 1 ? '결과 보기' : '다음 문제 →'}</button>`}
      </div>`;

    this.bind(st);
    s.played = s.played || new Set();
    if (st.audio && st.audio.autoplay !== false && s.autoplayed !== s.idx && !(s.noReplay && s.played.has(st))) {
      s.autoplayed = s.idx; s.played.add(st); setTimeout(() => this.play(st), 300);
    }
    window.scrollTo(0, 0);
  },

  audioBox(st) {
    if (this.s.noReplay) return `<div class="audio-box"><span style="font-size:1.4rem">🎧</span><div><b>${U.esc(st.audio.label || '음성을 듣고 답하세요')}</b><div class="small muted">실전 모드: 음성은 한 번만 재생돼요</div></div></div>`;
    return `<div class="audio-box">
      <button class="play" id="qPlay" aria-label="재생">▶</button>
      <div><b>${U.esc(st.audio.label || '음성을 듣고 답하세요')}</b><div class="small muted">재생 버튼을 눌러 다시 들을 수 있어요 · 속도는 설정에서 변경</div></div>
      <span class="spacer"></span>
      <button class="btn sm" id="qSlow">🐢 천천히</button>
    </div>`;
  },

  /** 모의고사: 문제 번호로 이동 */
  jumpHTML() {
    const s = this.s;
    let n = s.numStart || 1;
    const opts = s.sets.map((st, i) => {
      const from = n, to = n + st.questions.length - 1; n = to + 1;
      const done = st.questions.every(q => s.answers.has(q));
      return `<option value="${i}" ${i === s.idx ? 'selected' : ''}>${done ? '✓' : '·'} ${from}${to > from ? '–' + to : ''}번${st.label ? ' (' + st.label.split(' · ')[0] + ')' : ''}</option>`;
    }).join('');
    return `<div class="row small" style="margin:-4px 0 10px"><span class="muted">문제 이동</span><select id="qJump" style="width:auto">${opts}</select><span class="muted">답한 문제 ${this.answeredCount}/${this.total}</span></div>`;
  },

  play(st, rate) {
    const btn = document.getElementById('qPlay');
    if (btn) btn.classList.add('playing');
    TTS.seq(st.audio.lines, rate ? { rate } : {}).then(() => {
      const b = document.getElementById('qPlay'); if (b) b.classList.remove('playing');
    });
  },

  qHTML(q, num) {
    const ans = this.s.answers.get(q);
    const instantShown = this.s.mode === 'instant' && ans;
    const tag = q.tag ? `<span class="badge blue">${U.esc(q.tag)}</span>` : '';
    if (q.type === 'dict') {
      return `<div class="question" data-q="${num}">
        <div class="q-meta"><span class="badge">${num}번</span>${tag}${q.lv ? `<span class="lv lv${q.lv}">${LV_NAMES[q.lv]}</span>` : ''}</div>
        <div class="q-text">${q.q || '들리는 문장을 그대로 받아 적으세요.'} ${q.say ? `<button class="speak" data-say="${U.esc(q.say)}" title="다시 듣기">🔊</button>` : ''}</div>
        <input type="text" class="dict-input" placeholder="${q.answer ? '영어 단어를 입력 후 Enter' : '여기에 영어로 입력 후 Enter'}" value="${ans ? U.esc(ans.text) : ''}" ${instantShown ? 'disabled' : ''} autocomplete="off" autocapitalize="off" spellcheck="false">
        ${instantShown ? '' : `<div class="row" style="margin-top:8px"><button class="btn sm primary dict-check">확인</button><button class="btn sm ghost dict-skip">모르겠어요 (정답 보기)</button></div>`}
        ${instantShown ? this.explainHTML(q, ans) : ''}
      </div>`;
    }
    const hidden = q.lcHide && !instantShown;
    return `<div class="question" data-q="${num}">
      <div class="q-meta"><span class="badge">${num}번</span>${tag}${q.lv ? `<span class="lv lv${q.lv}">${LV_NAMES[q.lv]}</span>` : ''}</div>
      ${q.q ? `<div class="q-text">${q.q}</div>` : ''}
      <div class="choices ${hidden ? 'lc-hidden' : ''}">
        ${q.choices.map((c, i) => {
          let cls = '';
          if (instantShown) { if (i === q.a) cls = 'correct'; else if (i === ans.pick) cls = 'wrong'; }
          else if (ans && ans.pick === i) cls = 'selected';
          return `<button class="choice ${cls}" data-i="${i}" ${instantShown ? 'disabled' : ''}><span class="lbl">(${LBL[i]})</span><span class="ctext">${hidden ? '· · · · · · · ·' : c}</span></button>`;
        }).join('')}
      </div>
      ${instantShown ? this.explainHTML(q, ans) : ''}
    </div>`;
  },

  explainHTML(q, ans) {
    let body = '';
    if (q.type === 'dict') {
      body = q.answer
        ? `<div style="margin:6px 0">내 답: <b>${U.esc(ans.text || '(입력 없음)')}</b> → 정답: <b>${U.esc(q.answer)}</b></div>`
        : `<div class="diff" style="margin:6px 0">${Dict.diffHTML(ans.text, q.say)}</div><div class="small muted">정답: ${U.esc(q.say)}</div>`;
    }
    return `<div class="explain">
      <div class="verdict ${ans.correct ? 'ok' : 'bad'}">${ans.correct ? '⭕ 정답!' : `❌ 오답 — 정답은 ${q.type === 'dict' ? (q.answer ? '아래 단어' : '아래 문장') : '(' + LBL[q.a] + ')'}`}</div>
      ${body}
      ${q.exp ? `<div>${q.exp}</div>` : ''}
      ${q.script ? `<div class="script">📝 스크립트: ${q.script}</div>` : ''}
      ${q.ko ? `<details class="ko-trans"><summary>🇰🇷 지문·스크립트 해석 보기</summary>${q.ko}</details>` : ''}
    </div>`;
  },

  setDone(st) { return st.questions.every(q => this.s.answers.has(q)); },

  bind(st) {
    const s = this.s, app = document.getElementById('app');
    const qEls = app.querySelectorAll('.question');
    st.questions.forEach((q, i) => {
      const el = qEls[i];
      if (q.type === 'dict') {
        const input = el.querySelector('input');
        const check = (skip) => {
          if (s.mode === 'instant' && s.answers.has(q)) return;
          const text = skip ? '' : input.value;
          const correct = !skip && Dict.score(text, q.answer || q.say) >= 0.999;
          s.answers.set(q, { text, correct });
          if (s.mode === 'instant') { Store.record(q, correct); this.render(); }
          else U.toast('답을 저장했어요');
        };
        input.addEventListener('keydown', e => { if (e.key === 'Enter') check(false); });
        input.addEventListener('change', () => { if (s.mode === 'exam') check(false); });
        el.querySelector('.dict-check')?.addEventListener('click', () => check(false));
        el.querySelector('.dict-skip')?.addEventListener('click', () => check(true));
        return;
      }
      el.querySelectorAll('.choice').forEach(btn => btn.addEventListener('click', () => {
        const pick = +btn.dataset.i;
        if (s.mode === 'instant') {
          if (s.answers.has(q)) return;
          const correct = pick === q.a;
          s.answers.set(q, { pick, correct });
          Store.record(q, correct);
          const y = window.scrollY;
          this.render();
          window.scrollTo(0, y);
          if (st.audio) TTS.stop();
        } else {
          s.answers.set(q, { pick, correct: pick === q.a });
          el.querySelectorAll('.choice').forEach(b => b.classList.toggle('selected', b === btn));
          const sub = document.getElementById('qSubmit');
          if (sub) sub.textContent = `제출하고 채점하기 (${this.answeredCount}/${this.total})`;
        }
      }));
    });
    document.getElementById('qJump')?.addEventListener('change', e => { s.idx = +e.target.value; this.render(); });
    document.getElementById('qPlay')?.addEventListener('click', () => this.play(st));
    document.getElementById('qSlow')?.addEventListener('click', () => this.play(st, 0.65));
    document.getElementById('qPrev')?.addEventListener('click', () => { s.idx--; this.render(); });
    document.getElementById('qNext')?.addEventListener('click', () => {
      if (s.idx < s.sets.length - 1) { s.idx++; this.render(); } else this.finish();
    });
    document.getElementById('qSubmit')?.addEventListener('click', () => {
      const left = this.total - this.answeredCount;
      if (left > 0 && !confirm(`아직 ${left}문제를 풀지 않았어요. 제출할까요?`)) return;
      this.finish();
    });
  },

  finish() {
    const s = this.s;
    if (s.done) return;
    s.done = true;
    clearInterval(this._timer);
    TTS.stop();
    const all = s.sets.flatMap(st => st.questions);
    if (s.mode === 'exam') {
      all.forEach(q => {
        const a = s.answers.get(q);
        if (!a) s.answers.set(q, { pick: -1, text: '', correct: false });
        Store.record(q, s.answers.get(q).correct);
      });
    }
    const correct = all.filter(q => s.answers.get(q)?.correct).length;
    const score = U.pct(correct, all.length);
    const elapsed = Math.round((Date.now() - s.started) / 1000);
    const result = { correct, total: all.length, score, elapsed, all, answers: s.answers };
    if (s.onFinish) s.onFinish(result);
    this.renderResult(result);
  },

  renderResult(r) {
    const s = this.s;
    const byTag = {};
    r.all.forEach(q => {
      const k = q.tag || '기타';
      byTag[k] = byTag[k] || { c: 0, t: 0 };
      byTag[k].t++; if (r.answers.get(q).correct) byTag[k].c++;
    });
    const wrong = r.all.filter(q => !r.answers.get(q).correct);
    const msg = r.score >= 90 ? '훌륭해요! 🎉' : r.score >= 70 ? '잘했어요! 👍' : r.score >= 50 ? '조금만 더 힘내요 💪' : '오답노트로 복습해봐요 📚';
    document.getElementById('app').innerHTML = `
      <div class="breadcrumb"><a href="${s.backHref || '#/'}">← 돌아가기</a></div>
      ${s.resultExtra ? s.resultExtra(r) : ''}
      <div class="card result-hero">
        <div class="muted">${U.esc(s.title || '')}</div>
        <div class="score">${r.score}점</div>
        <div style="font-size:1.1rem;font-weight:700">${r.correct} / ${r.total} 정답 · ${msg}</div>
        <div class="muted small">소요 시간 ${U.fmtTime(r.elapsed)}</div>
        <div class="row" style="justify-content:center;margin-top:16px">
          ${wrong.length ? `<button class="btn primary" id="rRetry">틀린 ${wrong.length}문제 다시 풀기</button>` : ''}
          ${s.nextHref ? `<a class="btn primary" href="${s.nextHref}">${U.esc(s.nextLabel || '다음 단계 →')}</a>` : ''}
          <a class="btn" href="${s.backHref || '#/'}">돌아가기</a>
        </div>
      </div>
      <h2>유형별 결과</h2>
      <div class="card">${Object.entries(byTag).map(([k, v]) => barRow(k, v.c, v.t)).join('')}</div>
      <h2>문제 다시 보기</h2>
      ${r.all.map((q, i) => {
        const a = r.answers.get(q);
        const yours = q.type === 'dict' ? U.esc(a.text || '(미입력)') : (a.pick >= 0 ? `(${LBL[a.pick]}) ${q.choices[a.pick]}` : '(미응답)');
        const right = q.type === 'dict' ? U.esc(q.answer || q.say) : `(${LBL[q.a]}) ${q.choices[q.a]}`;
        return `<div class="review-item ${a.correct ? 'ok' : 'bad'}">
          <div class="small muted">${i + 1}번 ${q.tag ? '· ' + U.esc(q.tag) : ''}</div>
          ${q.q ? `<div style="font-weight:600">${q.q}</div>` : ''}
          <div class="small">내 답: ${yours} ${a.correct ? '⭕' : '❌'}</div>
          ${a.correct ? '' : `<div class="small">정답: <b>${right}</b></div>`}
          ${q.exp ? `<details class="small"><summary>해설 보기</summary>${q.exp}${q.script ? `<div class="muted">📝 ${q.script}</div>` : ''}${q.ko ? `<div class="ko-trans">🇰🇷 ${q.ko}</div>` : ''}</details>` : ''}
        </div>`;
      }).join('')}`;
    document.getElementById('rRetry')?.addEventListener('click', () => {
      const sets = [];
      const seen = new Set();
      wrong.forEach(q => {
        const st = q._set;
        if (seen.has(st)) return; seen.add(st);
        sets.push({ ...st, questions: st.questions.filter(x => wrong.includes(x)).map(x => ({ ...x, _fromReview: true })) });
      });
      Quiz.start({ title: (s.title || '') + ' · 오답 다시 풀기', sets, mode: 'instant', backHref: s.backHref });
    });
    window.scrollTo(0, 0);
    updateChrome();
  },
};

/* ---------- 받아쓰기 채점 ---------- */
const Dict = {
  norm(s) {
    return String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  },
  /** LCS 기반 단어 일치율 */
  lcs(a, b) {
    const m = a.length, n = b.length, dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    return dp;
  },
  score(input, answer) {
    const a = this.norm(input), b = this.norm(answer);
    if (!b.length) return 0;
    const dp = this.lcs(a, b);
    const l = dp[a.length][b.length];
    return l / Math.max(a.length, b.length);
  },
  diffHTML(input, answer) {
    const a = this.norm(input), b = this.norm(answer);
    const dp = this.lcs(a, b);
    const out = [];
    let i = a.length, j = b.length;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && a[i - 1] === b[j - 1]) { out.push(`<span class="d-ok">${U.esc(a[i - 1])}</span>`); i--; j--; }
      else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) { out.push(`<span class="d-miss">${U.esc(b[j - 1])}</span>`); j--; }
      else { out.push(`<span class="d-bad">${U.esc(a[i - 1])}</span>`); i--; }
    }
    return out.reverse().join(' ') + `<div class="small muted" style="margin-top:4px">초록=맞음 · <span class="d-miss">초록굵게</span>=빠진 단어 · <span class="d-bad">빨강</span>=틀린 단어</div>`;
  },
};

function barRow(label, c, t) {
  const p = U.pct(c, t);
  const cls = p < 50 ? 'low' : p < 75 ? 'mid' : 'high';
  return `<div class="bar-row"><div>${U.esc(label)}</div><div class="progress"><div class="${cls}" style="width:${p}%"></div></div><div class="small">${c}/${t} (${p}%)</div></div>`;
}
