/* =========================================================
 * app.js — 라우터 + 화면
 * ========================================================= */
const $app = () => document.getElementById('app');
let cleanup = null; // 화면 이동 시 정리할 함수 (키보드 리스너 등)

/* ---------- 공통 UI ---------- */
function updateChrome() {
  document.getElementById('streakChip').textContent = `🔥 ${Store.streak()}일`;
  if (typeof AppInstall !== 'undefined') AppInstall.refresh();
}
function applyTheme() {
  const t = Store.data.settings.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', t);
}
function statOf(prefix, stats = Store.data.stats) {
  let c = 0, t = 0;
  Object.entries(stats || {}).forEach(([k, v]) => { if (k === prefix || k.startsWith(prefix + ':') || (prefix.endsWith(':') && k.startsWith(prefix))) { c += v.c; t += v.t; } });
  return { c, t, p: U.pct(c, t) };
}
function accBadge(s) {
  if (!s.t) return '<span class="badge">미응시</span>';
  return `<span class="badge ${s.p >= 75 ? 'green' : s.p >= 50 ? 'blue' : 'red'}">정답률 ${s.p}% · ${s.t}문제</span>`;
}
function header(title, sub, crumb) {
  return `${crumb ? `<div class="breadcrumb">${crumb}</div>` : ''}<h1>${title}</h1>${sub ? `<p class="muted" style="margin-top:0">${sub}</p>` : ''}`;
}

/* ---------- 라우터 ---------- */
const routes = [];
function on(pattern, fn) { routes.push([new RegExp('^' + pattern.replace(/:\w+/g, '([^/]+)') + '$'), fn]); }

function route() {
  if (cleanup) { cleanup(); cleanup = null; }
  const path = (location.hash || '#/').slice(1) || '/';
  // 앱 설치 안내(#/app)는 로그인 전에도 열람 가능
  if (path !== '/app' && typeof gateBlocked === 'function' && gateBlocked()) return;
  TTS.stop();
  clearInterval(Quiz._timer);
  for (const [re, fn] of routes) {
    const m = path.match(re);
    if (m) {
      fn(...m.slice(1).map(decodeURIComponent));
      const top = '/' + (path.split('/')[1] || '');
      const kind = path.split('/')[2] || '';
      const doNav = kind.startsWith('day') ? 'today' : { p5: 'part5', p6: 'part6', p7: 'part7', p7set: 'part7', lc: 'listening', review: 'review' }[kind] || 'vocab';
      const navKey = { '/': 'home', '/day': 'today', '/do': doNav, '/flash': 'vocab' }[top] || top.slice(1);
      document.querySelectorAll('.sidebar a').forEach(a => a.classList.toggle('active', a.dataset.nav === navKey));
      updateChrome();
      closeMenu();
      window.scrollTo(0, 0);
      return;
    }
  }
  $app().innerHTML = `<div class="empty">페이지를 찾을 수 없어요. <a href="#/">홈으로</a></div>`;
}
function go(h) { if (location.hash === h) route(); else location.hash = h; }

/* =========================================================
 * 대시보드
 * ========================================================= */
on('/', () => {
  const cur = Plan.current(), info = Plan.info(cur), st = Plan.state(cur);
  const done = Plan.doneCount();
  const due = Store.srsDue().length;
  const wrongN = Object.keys(Store.data.wrong).length;
  const todayN = Store.data.history[U.today()] || 0;
  const steps = [st.words, st.vocabTest != null, st.listen != null, st.grammar, st.practice != null].filter(Boolean).length;

  // 약점 분석
  const areas = [
    ...GRAMMAR.map(g => ({ name: 'Part 5 · ' + g.title.split(' (')[0], s: statOf('p5:' + g.id), href: '#/do/p5/' + g.id })),
    ...Object.entries(P7_TYPES).map(([k, v]) => ({ name: 'Part 7 · ' + v.name, s: statOf('p7:' + k), href: '#/do/p7/' + k })),
    { name: 'Part 1 사진', s: statOf('lc:p1'), href: '#/do/lc/p1' },
    { name: 'Part 2 응답', s: statOf('lc:p2'), href: '#/do/lc/p2' },
    { name: '받아쓰기', s: statOf('lc:dict'), href: '#/do/lc/dict' },
  ].filter(a => a.s.t >= 3).sort((a, b) => a.s.p - b.s.p).slice(0, 4);

  $app().innerHTML = `
    ${typeof linkBanner === 'function' ? linkBanner() : ''}
    <div class="hero">
      <div class="small" style="opacity:.85">100일 토익 플랜 · 진행 ${done}/100일</div>
      <h1 style="margin:4px 0 6px">Day ${cur} · ${U.esc(info.vocab.theme)}</h1>
      <div style="opacity:.9">오늘의 문법: <b>${U.esc(info.grammar.title)}</b> · 오늘의 독해: <b>${info.rc.kind === 'p6' ? 'Part 6 장문 빈칸' : 'Part 7 독해'}</b>${info.review ? ' · ⭐ 누적 복습일' : ''}</div>
      <div class="progress" style="margin:14px 0 6px"><div style="width:${steps * 20}%"></div></div>
      <div class="small" style="opacity:.85;margin-bottom:12px">오늘 학습 ${steps}/5 단계 완료</div>
      <a class="btn" href="#/day/${cur}" style="background:#fff;color:#3461ff">${steps ? '이어서 학습하기 →' : '오늘의 학습 시작 →'}</a>
    </div>

    <div class="grid grid-4" style="margin-top:14px">
      <div class="card"><div class="muted small">연속 학습</div><div class="stat-num">🔥 ${Store.streak()}일</div></div>
      <div class="card"><div class="muted small">오늘 푼 문제</div><div class="stat-num">${todayN}</div></div>
      <a class="card tile" href="#/flash/srs"><div class="muted small">복습할 단어</div><div class="stat-num">${due}</div><div class="small" style="color:var(--primary)">복습하기 →</div></a>
      <a class="card tile" href="#/review"><div class="muted small">오답노트</div><div class="stat-num">${wrongN}</div><div class="small" style="color:var(--primary)">다시 풀기 →</div></a>
    </div>

    ${areas.length ? `<h2>📉 집중 보완이 필요한 유형</h2>
    <div class="grid grid-2">${areas.map(a => `<a class="tile" href="${a.href}"><div class="t-title">${U.esc(a.name)}</div>${accBadge(a.s)}<div class="t-desc" style="margin-top:6px">눌러서 이 유형 다시 연습 →</div></a>`).join('')}</div>` : ''}

    <h2>바로가기</h2>
    <div class="grid grid-3">
      <a class="tile" href="#/plan"><div class="t-icon">📅</div><div class="t-title">100일 플랜 전체 보기</div><div class="t-desc">Day 1~100 진도와 점수를 한눈에</div></a>
      <a class="tile" href="#/vocab"><div class="t-icon">🔤</div><div class="t-title">어휘 단어장 (1,000단어)</div><div class="t-desc">플래시카드 · 발음 듣기 · 간격 반복 복습</div></a>
      <a class="tile" href="#/grammar"><div class="t-icon">📖</div><div class="t-title">문법 개념 16개</div><div class="t-desc">핵심 개념 + 암기카드 + 유형 문제</div></a>
      <a class="tile" href="#/listening"><div class="t-icon">🎧</div><div class="t-title">듣기 훈련</div><div class="t-desc">Part 1·2·3·4 · 단어 듣기 · 받아쓰기</div></a>
      <a class="tile" href="#/part7"><div class="t-icon">📰</div><div class="t-title">Part 7 유형별</div><div class="t-desc">목적 · 세부 · 추론 · 동의어 · 문장삽입 · 연계</div></a>
      <a class="tile" href="#/test"><div class="t-icon">⏱️</div><div class="t-title">미니 모의고사</div><div class="t-desc">LC + RC 실전 타이머 모드</div></a>
    </div>`;
});

/* =========================================================
 * 100일 플랜
 * ========================================================= */
on('/plan', () => {
  const cur = Plan.current();
  const cells = [];
  for (let n = 1; n <= Plan.DAYS; n++) {
    const s = Plan.state(n), done = Plan.isDone(n);
    const partial = !done && (s.words || s.vocabTest != null || s.listen != null || s.practice != null);
    cells.push(`<a class="day-cell ${done ? 'done' : partial ? 'partial' : ''} ${n === cur ? 'current' : ''} ${n % 10 === 0 ? 'review' : ''}" href="#/day/${n}" title="Day ${n} · ${U.esc(Vocab.byDay[n - 1].theme)}">
      ${n}<small>${done ? (s.practice != null ? s.practice + '점' : '✓') : n === cur ? '오늘' : ''}</small></a>`);
  }
  const blocks = [];
  for (let b = 0; b < 10; b++) {
    blocks.push(`<details ${Math.floor((cur - 1) / 10) === b ? 'open' : ''} class="card" style="padding:12px 16px"><summary style="cursor:pointer;font-weight:700">Day ${b * 10 + 1} ~ ${b * 10 + 10}</summary>
      <table class="word-table" style="margin-top:8px">${Array.from({ length: 10 }, (_, i) => {
        const n = b * 10 + i + 1, info = Plan.info(n);
        return `<tr><td style="width:70px"><a href="#/day/${n}"><b>Day ${n}</b></a> ${Plan.isDone(n) ? '✅' : ''}</td><td>🔤 ${U.esc(info.vocab.theme)}</td><td class="small">📖 ${U.esc(info.grammar.title.split(' (')[0])}</td><td class="small muted">${info.rc.kind === 'p6' ? 'Part 6' : 'Part 7'}${info.p34 >= 0 ? ' · Part 3/4' : ''}${info.review ? ' · ⭐복습' : ''}</td></tr>`;
      }).join('')}</table></details>`);
  }
  $app().innerHTML = `
    ${header('📅 100일 토익 플랜', '하루에 한 Day씩! 매일 <b>단어 10개 + 문법 1주제 + 듣기 + 실전 문제</b>로 구성돼 있어요. 10일마다 ⭐누적 복습이 포함됩니다.')}
    <div class="card">
      <div class="row" style="margin-bottom:10px"><b>진행률 ${Plan.doneCount()}%</b><span class="spacer"></span>
        <span class="badge green">완료</span><span class="badge blue">진행 중</span><span class="badge">예정</span></div>
      <div class="progress" style="margin-bottom:14px"><div style="width:${Plan.doneCount()}%"></div></div>
      <div class="day-grid">${cells.join('')}</div>
    </div>
    <h2>일자별 커리큘럼</h2>
    ${blocks.join('')}`;
});

on('/today', () => go('#/day/' + Plan.current()));

/* =========================================================
 * Day 상세
 * ========================================================= */
on('/day/:n', (nStr) => {
  const n = Math.min(Math.max(+nStr || 1, 1), Plan.DAYS);
  const info = Plan.info(n), s = Plan.state(n);
  const step = (num, done, href, title, desc, extra = '') =>
    `<a class="step ${done ? 'done' : ''}" href="${href}"><div class="num">${done ? '✓' : num}</div><div style="flex:1"><div class="s-title">${title}</div><div class="s-desc">${desc}</div></div>${extra}<span>›</span></a>`;
  $app().innerHTML = `
    ${header(`Day ${n} <span class="muted" style="font-size:1rem">/ 100</span>`, `${U.esc(info.vocab.theme)} · ${U.esc(info.grammar.title)}`, `<a href="#/plan">📅 100일 플랜</a> › Day ${n}`)}
    <div class="row" style="margin-bottom:14px">
      ${n > 1 ? `<a class="btn sm" href="#/day/${n - 1}">← Day ${n - 1}</a>` : ''}
      ${n < Plan.DAYS ? `<a class="btn sm" href="#/day/${n + 1}">Day ${n + 1} →</a>` : ''}
      <span class="spacer"></span>
      ${Plan.isDone(n) ? `<span class="badge green">✅ 완료 (${s.doneAt || ''})</span>` : ''}
    </div>
    ${info.review ? `<div class="card" style="margin-bottom:12px;border-color:var(--warn)">⭐ <b>누적 복습일</b> — 단어 테스트에 Day ${n - 9}~${n - 1} 단어 10문제가 추가됩니다.</div>` : ''}
    <div class="steps">
      ${step(1, s.words, `#/vocab/day/${n}`, '📖 오늘의 단어 10개 외우기', '발음 듣기 · 가리고 외우기 · 플래시카드')}
      ${step(2, s.vocabTest != null, `#/do/day-vocab/${n}`, '🔤 단어 테스트', `뜻 고르기 · 단어 고르기 · 듣고 뜻 고르기 (${info.review ? 20 : 10}문제)`, s.vocabTest != null ? `<span class="badge green">${s.vocabTest}점</span>` : '')}
      ${step(3, s.listen != null, `#/do/day-listen/${n}`, '🎧 듣기 훈련', `Part 1 ×1 · Part 2 ×3${info.p34 >= 0 ? ' · Part 3/4 1세트' : ''} · 받아쓰기 ×2`, s.listen != null ? `<span class="badge green">${s.listen}점</span>` : '')}
      ${step(4, s.grammar, `#/grammar/${info.grammar.id}?day=${n}`, `✏️ 문법 개념: ${U.esc(info.grammar.title)}`, U.esc(info.grammar.summary))}
      ${step(5, s.practice != null, `#/do/day-practice/${n}`, '📝 오늘의 실전 문제', `Part 5 문법 6 · 어휘 3 · ${info.rc.kind === 'p6' ? 'Part 6 장문 1세트' : 'Part 7 독해 1세트'}`, s.practice != null ? `<span class="badge green">${s.practice}점</span>` : '')}
    </div>
    <h2>오늘의 단어 미리보기</h2>
    <div class="card"><div class="row">${info.vocab.words.map(w => `<span class="badge blue" style="font-size:.85rem">${U.esc(w.word)}</span>`).join('')}</div></div>`;
});

/* =========================================================
 * 문제 풀이 실행 라우트 (#/do/종류/인자)
 * ========================================================= */
on('/do/:kind/:arg', (kind, arg) => {
  const n = +arg;
  const day = (key, title, sets, next) => Quiz.start({
    title: `Day ${n} · ${title}`, sets, backHref: `#/day/${n}`,
    nextHref: next, nextLabel: '다음 단계 →',
    onFinish: r => Plan.mark(n, key, r.score),
  });
  switch (kind) {
    case 'day-vocab': return day('vocabTest', '단어 테스트', Plan.vocabTestSets(n), `#/do/day-listen/${n}`);
    case 'day-listen': return day('listen', '듣기 훈련', Plan.listenSets(n), `#/grammar/${Plan.info(n).grammar.id}?day=${n}`);
    case 'day-practice': return day('practice', '실전 문제', Plan.practiceSets(n), n < Plan.DAYS ? `#/day/${n + 1}` : '#/stats');
    case 'p5': case 'p6': case 'p7': case 'p7set': case 'lc': case 'lcset': return doPractice(kind, arg);
    case 'type': return doTypePractice(arg);
    case 'vday': { // 단어장 Day별 테스트
      const rand = Math.random;
      const ws = U.shuffle(Vocab.byDay[n - 1].words);
      return Quiz.start({ title: `Day ${n} 단어 테스트`, sets: ws.map((w, i) => i % 3 === 2 ? Gen.listenWord(w, rand).set : { questions: [i % 3 ? Gen.reverse(w, rand) : Gen.meaning(w, rand)] }), backHref: `#/vocab/day/${n}` });
    }
    case 'vdict':
      return Quiz.start({ title: `Day ${n} 예문 받아쓰기`, sets: U.shuffle(Vocab.byDay[n - 1].words).map(w => Gen.dictSet(w)), backHref: `#/vocab/day/${n}` });
    case 'star': {
      const ws = Object.keys(Store.data.starred).map(w => Vocab.get(w)).filter(Boolean);
      return Quiz.start({ title: '⭐ 내 단어장 테스트', sets: U.shuffle(ws).slice(0, 20).map((w, i) => ({ questions: [i % 2 ? Gen.reverse(w) : Gen.meaning(w)] })), backHref: '#/vocab' });
    }
    case 'review': {
      const items = Object.values(Store.data.wrong).filter(q => arg === 'all' || (q.cat || '').startsWith(arg));
      const groups = new Map();
      items.forEach(q => {
        const key = q.passages ? JSON.stringify(q.passages).slice(0, 200) + (q.audio ? 'a' : '') : (q.audio ? 'a:' + q.id : 'q:' + q.id);
        if (!groups.has(key)) groups.set(key, { passages: q.passages, audio: q.audio, questions: [] });
        groups.get(key).questions.push({ ...q, passages: undefined, audio: undefined, _fromReview: true });
      });
      return Quiz.start({ title: '오답노트 다시 풀기', sets: [...groups.values()], backHref: '#/review' });
    }
  }
  $app().innerHTML = '<div class="empty">문제를 찾을 수 없어요.</div>';
});

/* =========================================================
 * 어휘 단어장
 * ========================================================= */
on('/vocab', () => {
  const due = Store.srsDue().length, learned = Object.keys(Store.data.srs).length;
  const mastered = Object.values(Store.data.srs).filter(s => s.box >= 4).length;
  const starN = Object.keys(Store.data.starred).length;
  const cur = Plan.current();
  $app().innerHTML = `
    ${header('🔤 어휘 단어장', '100일 × 10단어 = 토익 빈출 1,000단어. 외운 단어는 <b>간격 반복(SRS)</b>으로 잊을 때쯤 다시 나와요.')}
    <div class="grid grid-4">
      <a class="card tile" href="#/flash/srs"><div class="muted small">오늘 복습할 단어</div><div class="stat-num">${due}</div><div class="small" style="color:var(--primary)">${due ? '지금 복습 →' : '복습 완료 👍'}</div></a>
      <div class="card"><div class="muted small">학습한 단어</div><div class="stat-num">${learned}</div><div class="small muted">/ ${Vocab.all.length}</div></div>
      <div class="card"><div class="muted small">완전히 외운 단어</div><div class="stat-num">${mastered}</div><div class="small muted">상자 5단계 이상</div></div>
      <a class="card tile" href="#/vocab/star"><div class="muted small">⭐ 내 단어장</div><div class="stat-num">${starN}</div><div class="small" style="color:var(--primary)">보기 →</div></a>
    </div>
    <a class="card tile" href="#/vtest" style="margin-top:12px;display:block"><div class="row"><b>📝 Day별 단어 시험</b><span class="spacer"></span><span class="small" style="color:var(--primary)">시험 보러 가기 →</span></div><div class="t-desc">원하는 Day(또는 여러 Day)를 골라 뜻·철자·듣기 시험 — 오늘의 학습과 별개로 기록돼요</div></a>
    <h2>단어 검색</h2>
    <input type="search" id="vSearch" placeholder="영어 단어 또는 한글 뜻으로 검색 (예: deadline, 연기하다)">
    <div id="vResult"></div>
    <h2>Day별 단어장</h2>
    <div class="grid grid-3">${Vocab.byDay.map(d => {
      const k = d.words.filter(w => Store.data.srs[w.word]).length;
      const m = d.words.filter(w => (Store.data.srs[w.word] || {}).box >= 4).length;
      return `<a class="tile" href="#/vocab/day/${d.day}" ${d.day === cur ? 'style="border-color:var(--warn)"' : ''}>
        <div class="row"><b>Day ${d.day}</b>${d.day === cur ? '<span class="badge" style="background:var(--warn);color:#fff">오늘</span>' : ''}<span class="spacer"></span>${k ? `<span class="badge ${m === 10 ? 'green' : 'blue'}">${m === 10 ? '암기 완료' : '학습 ' + k}</span>` : ''}</div>
        <div class="t-desc">${U.esc(d.theme)}</div>
        <div class="small muted" style="margin-top:4px">${d.words.slice(0, 4).map(w => U.esc(w.word)).join(', ')} …</div></a>`;
    }).join('')}</div>`;
  const input = document.getElementById('vSearch'), out = document.getElementById('vResult');
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { out.innerHTML = ''; return; }
    const hits = Vocab.all.filter(w => w.word.toLowerCase().includes(q) || w.mean.includes(q)).slice(0, 30);
    out.innerHTML = hits.length ? `<div class="card" style="margin-top:10px">${wordTable(hits, true)}</div>` : '<p class="muted">검색 결과가 없어요.</p>';
  });
  bindWordTable(out);
});

function wordTable(words, showDay = false) {
  return `<table class="word-table">${words.map(w => {
    const srs = Store.data.srs[w.word];
    return `<tr>
      <td style="width:38%"><div class="row" style="gap:6px;flex-wrap:nowrap">${sayBtn(w.word, '발음 듣기')}<span class="w w-text">${U.esc(w.word)}</span><span class="pos">${POS_KO[w.pos] || ''}</span>
        <button class="star ${Store.data.starred[w.word] ? 'on' : ''}" data-star="${U.esc(w.word)}" title="내 단어장에 추가">${Store.data.starred[w.word] ? '★' : '☆'}</button></div>
        ${showDay ? `<div class="small muted"><a href="#/vocab/day/${w.day}">Day ${w.day}</a></div>` : ''}
        ${srs ? `<div class="small muted">암기 단계 ${'●'.repeat(srs.box)}${'○'.repeat(6 - srs.box)}</div>` : ''}</td>
      <td><div class="m-text" style="font-weight:600">${U.esc(w.mean)}</div>
        <div class="ex row" style="gap:6px;flex-wrap:nowrap;align-items:flex-start"><span>${w.ex}</span>${sayBtn(w.exPlain, '예문 듣기')}</div></td></tr>`;
  }).join('')}</table>`;
}
function bindWordTable(root) {
  root.addEventListener('click', e => {
    const st = e.target.closest('[data-star]');
    if (st) {
      const w = st.dataset.star;
      if (Store.data.starred[w]) delete Store.data.starred[w]; else Store.data.starred[w] = true;
      Store.save();
      st.classList.toggle('on'); st.textContent = Store.data.starred[w] ? '★' : '☆';
      U.toast(Store.data.starred[w] ? '⭐ 내 단어장에 추가했어요' : '내 단어장에서 뺐어요');
      return;
    }
    const peek = e.target.closest('.w-text, .m-text');
    if (peek) peek.classList.toggle('peek');
  });
}

/** 단어 목록 연속 재생: 단어 → (한국어 뜻) → 예문 */
function playList(words, withKo) {
  const lines = [];
  words.forEach(w => {
    lines.push({ text: w.word, pause: 500 });
    if (withKo) lines.push({ text: w.mean.replace(/[;,].*$/, ''), accent: 'ko-KR', pause: 400 });
    lines.push({ text: w.exPlain, pause: 1000 });
  });
  return TTS.seq(lines);
}

on('/vocab/day/:n', (nStr) => {
  const n = +nStr, d = Vocab.byDay[n - 1];
  if (!d) return go('#/vocab');
  const s = Plan.state(n);
  $app().innerHTML = `
    ${header(`Day ${n} 단어장`, U.esc(d.theme), `<a href="#/vocab">🔤 어휘 단어장</a> › <a href="#/day/${n}">Day ${n} 학습</a>`)}
    <div class="card" style="margin-bottom:12px">
      <div class="row">
        <button class="btn primary" id="playAll">▶ 전체 듣기</button>
        <button class="btn" id="stopAll">⏹ 정지</button>
        <label class="row small" style="gap:4px"><input type="checkbox" id="withKo" checked> 한국어 뜻도 읽기</label>
        <span class="spacer"></span>
        <label class="row small" style="gap:4px"><input type="checkbox" id="hideWord"> 단어 가리기</label>
        <label class="row small" style="gap:4px"><input type="checkbox" id="hideMean"> 뜻 가리기</label>
      </div>
      <div class="small muted" style="margin-top:6px">💡 가리기를 켜고 흐린 부분을 눌러 확인하며 셀프 테스트하세요. 🔊 = 발음/예문 듣기</div>
    </div>
    <div class="card" id="wt">${wordTable(d.words)}</div>
    <div class="row" style="margin-top:16px">
      <a class="btn primary" href="#/flash/day/${n}">🃏 플래시카드로 외우기</a>
      <a class="btn" href="#/vtest/${n}">📝 단어 시험 (기록 저장)</a>
      <a class="btn" href="#/do/vdict/${n}">✍️ 예문 받아쓰기</a>
      <span class="spacer"></span>
      <button class="btn ${s.words ? 'ok' : ''}" id="markWords">${s.words ? '✓ 외우기 완료' : '다 외웠어요 ✓ (복습 목록에 추가)'}</button>
    </div>`;
  const wt = document.getElementById('wt');
  bindWordTable(wt);
  document.getElementById('hideWord').addEventListener('change', e => wt.classList.toggle('hide-word', e.target.checked));
  document.getElementById('hideMean').addEventListener('change', e => wt.classList.toggle('hide-mean', e.target.checked));
  document.getElementById('playAll').addEventListener('click', () => playList(d.words, document.getElementById('withKo').checked));
  document.getElementById('stopAll').addEventListener('click', () => TTS.stop());
  document.getElementById('markWords').addEventListener('click', () => {
    Plan.mark(n, 'words', true);
    U.toast('단어 10개를 복습 목록(SRS)에 추가했어요');
    go(`#/day/${n}`);
  });
});

on('/vocab/star', () => {
  const ws = Object.keys(Store.data.starred).map(w => Vocab.get(w)).filter(Boolean);
  $app().innerHTML = `
    ${header('⭐ 내 단어장', '헷갈리는 단어에 ☆를 눌러 모아두세요.', '<a href="#/vocab">🔤 어휘 단어장</a> › 내 단어장')}
    ${ws.length ? `<div class="row" style="margin-bottom:12px"><a class="btn primary" href="#/flash/star">🃏 플래시카드</a><a class="btn" href="#/do/star/0">🔤 테스트</a><button class="btn" id="playStar">▶ 전체 듣기</button></div>
    <div class="card" id="wt">${wordTable(ws, true)}</div>` : '<div class="empty">아직 별표한 단어가 없어요.<br>단어장에서 ☆를 눌러 추가하세요.</div>'}`;
  const wt = document.getElementById('wt'); if (wt) bindWordTable(wt);
  document.getElementById('playStar')?.addEventListener('click', () => playList(ws, true));
});

/* =========================================================
 * 플래시카드 (단어 / 문법 암기카드)
 * ========================================================= */
function flashView(src, arg) {
  let cards = [], title = '', back = '#/vocab', isWord = true;
  if (src === 'day') {
    const d = Vocab.byDay[+arg - 1]; cards = d.words; title = `Day ${arg} 플래시카드`; back = `#/vocab/day/${arg}`;
  } else if (src === 'srs') {
    cards = U.shuffle(Store.srsDue().map(w => Vocab.get(w)).filter(Boolean)).slice(0, 40); title = '오늘의 복습 (간격 반복)';
  } else if (src === 'star') {
    cards = U.shuffle(Object.keys(Store.data.starred).map(w => Vocab.get(w)).filter(Boolean)); title = '⭐ 내 단어장 플래시카드'; back = '#/vocab/star';
  } else if (src === 'grammar') {
    const g = GRAMMAR.find(x => x.id === arg); isWord = false; back = `#/grammar/${arg}`;
    title = `${g.title} 암기카드`;
    cards = g.cards.map((c, i) => ({ key: `${g.id}:${i}`, front: c[0], backTxt: c[1] }));
  }
  if (!cards.length) {
    $app().innerHTML = `${header(title)}<div class="empty">${src === 'srs' ? '🎉 오늘 복습할 단어가 없어요!<br>새 Day의 단어를 외우면 복습 목록에 추가돼요.' : '카드가 없어요.'}<br><br><a class="btn" href="${back}">돌아가기</a></div>`;
    return;
  }
  const st = { i: 0, flipped: false, known: 0, unknown: [], reverse: false, autoSay: isWord };
  const render = () => {
    if (st.i >= cards.length) {
      $app().innerHTML = `${header(title, '', `<a href="${back}">← 돌아가기</a>`)}
        <div class="card result-hero"><div class="score">${st.known} / ${cards.length}</div><div>알고 있는 카드</div>
        <div class="row" style="justify-content:center;margin-top:16px">
          ${st.unknown.length ? `<button class="btn primary" id="again">모르는 ${st.unknown.length}개 다시 보기</button>` : ''}
          <a class="btn" href="${back}">돌아가기</a></div></div>`;
      document.getElementById('again')?.addEventListener('click', () => { cards = st.unknown; Object.assign(st, { i: 0, known: 0, unknown: [], flipped: false }); render(); });
      updateChrome();
      return;
    }
    const c = cards[st.i];
    const front = isWord
      ? (st.reverse ? `<div class="big" style="font-size:1.5rem">${U.esc(c.mean)}</div>` : `<div class="big">${U.esc(c.word)}</div><div class="muted">${POS_KO[c.pos] || ''}</div>`)
      : `<div class="big" style="font-size:1.35rem">${U.esc(c.front)}</div>`;
    const backHTML = isWord
      ? `<div class="big">${st.reverse ? U.esc(c.word) : U.esc(c.mean)}</div>${st.reverse ? `<div class="muted">${U.esc(c.mean)}</div>` : `<div class="muted">${U.esc(c.word)}</div>`}<div class="ex">${c.ex}</div><div class="row" style="margin-top:10px">${sayBtn(c.word)} ${sayBtn(c.exPlain, '예문 듣기')}</div>`
      : `<div class="big" style="font-size:1.2rem">${U.esc(c.backTxt)}</div>`;
    $app().innerHTML = `
      ${header(title, '', `<a href="${back}">← 돌아가기</a>`)}
      <div class="row" style="margin-bottom:10px"><div class="progress" style="flex:1"><div style="width:${U.pct(st.i, cards.length)}%"></div></div><span class="timer">${st.i + 1} / ${cards.length}</span></div>
      ${isWord ? `<div class="row small" style="justify-content:center;margin-bottom:10px">
        <label class="row" style="gap:4px"><input type="checkbox" id="fRev" ${st.reverse ? 'checked' : ''}> 뜻 → 단어 모드</label>
        <label class="row" style="gap:4px"><input type="checkbox" id="fSay" ${st.autoSay ? 'checked' : ''}> 자동 발음</label></div>` : ''}
      <div class="flash-wrap">
        <div class="flashcard ${st.flipped ? 'flipped' : ''}" id="fc">
          <div class="flash-face flash-front">${front}${isWord && !st.reverse ? `<div style="margin-top:12px">${sayBtn(c.word)}</div>` : ''}<div class="hint">카드를 누르거나 <kbd>Space</kbd>로 뒤집기</div></div>
          <div class="flash-face flash-back">${backHTML}</div>
        </div>
        <div class="flash-actions">
          <button class="btn bad" id="fNo">😵 몰라요 <kbd>←</kbd></button>
          <button class="btn" id="fFlip">뒤집기</button>
          <button class="btn ok" id="fYes">😎 알아요 <kbd>→</kbd></button>
        </div>
      </div>`;
    document.getElementById('fc').addEventListener('click', e => { if (!e.target.closest('[data-say]')) flip(); });
    document.getElementById('fFlip').addEventListener('click', flip);
    document.getElementById('fYes').addEventListener('click', () => grade(true));
    document.getElementById('fNo').addEventListener('click', () => grade(false));
    document.getElementById('fRev')?.addEventListener('change', e => { st.reverse = e.target.checked; st.flipped = false; render(); });
    document.getElementById('fSay')?.addEventListener('change', e => { st.autoSay = e.target.checked; });
    if (isWord && st.autoSay && !st.reverse && !st.flipped) TTS.speak(c.word);
  };
  const flip = () => {
    st.flipped = !st.flipped;
    document.getElementById('fc').classList.toggle('flipped', st.flipped);
    const c = cards[st.i];
    if (isWord && st.autoSay && st.flipped) TTS.speak(st.reverse ? c.word : c.exPlain);
  };
  const grade = (ok) => {
    const c = cards[st.i];
    if (isWord) Store.srsGrade(c.word, ok);
    else { if (ok) Store.data.grammarKnown[c.key] = true; else delete Store.data.grammarKnown[c.key]; Store.save(); }
    if (ok) st.known++; else st.unknown.push(c);
    st.i++; st.flipped = false; render();
  };
  const onKey = e => {
    if (e.target.matches('input, textarea')) return;
    if (st.i >= cards.length) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
    else if (e.key === 'ArrowRight') grade(true);
    else if (e.key === 'ArrowLeft') grade(false);
  };
  document.addEventListener('keydown', onKey);
  cleanup = () => document.removeEventListener('keydown', onKey);
  render();
}
on('/flash/:src', src => flashView(src));
on('/flash/:src/:arg', (src, arg) => flashView(src, arg));

/* =========================================================
 * 문법
 * ========================================================= */
/* 문법 심화 정리(GRAMMAR_MORE) 합치기: 심화 HTML + 추가 암기카드 */
(window.GRAMMAR_MORE ? GRAMMAR : []).forEach(g => {
  const m = GRAMMAR_MORE[g.id];
  if (m && !g.more) { g.more = m.html; g.cards.push(...(m.cards || [])); }
});

on('/grammar', () => {
  $app().innerHTML = `
    ${header('📖 문법 개념 학습', 'Part 5·6에 나오는 핵심 문법 16개. <b>개념 읽기 → 암기카드 → 유형 문제</b> 순서로 공부하세요.')}
    <div class="grid grid-2">${GRAMMAR.map((g, i) => {
      const known = g.cards.filter((_, k) => Store.data.grammarKnown[`${g.id}:${k}`]).length;
      return `<a class="tile" href="#/grammar/${g.id}"><div class="row"><span class="t-icon">${g.icon}</span><span class="badge">${String(i + 1).padStart(2, '0')}</span><span class="spacer"></span>${accBadge(statOf('p5:' + g.id))}</div>
        <div class="t-title">${U.esc(g.title)}</div><div class="t-desc">${U.esc(g.summary)}</div>
        <div class="small muted" style="margin-top:6px">암기카드 ${known}/${g.cards.length} · 문제 ${g.qs.length}개</div></a>`;
    }).join('')}</div>`;
});

/* 기본 정리 예문 (영어 · 해석 · 포인트) */
const gramEx = x => `<h2>📝 예문으로 익히기 <span class="small muted">(해석 · 포인트)</span></h2>
  <div class="concept"><p style="margin-top:0">${x.intro}</p><ol class="gx">${x.ex.map(e => `<li><div class="gx-en">${e[0]}</div><div class="gx-ko">${e[1]}</div><div class="gx-pt">👉 ${e[2]}</div></li>`).join('')}</ol></div>`;
on('/grammar/:id', (idq) => {
  const [id, qs] = idq.split('?');
  const day = new URLSearchParams(qs || '').get('day');
  const g = GRAMMAR.find(x => x.id === id);
  if (!g) return go('#/grammar');
  if (day) Plan.mark(+day, 'grammar', true);
  const idx = GRAMMAR.indexOf(g);
  $app().innerHTML = `
    ${header(`${g.icon} ${U.esc(g.title)}`, U.esc(g.summary), day ? `<a href="#/day/${day}">← Day ${day} 학습으로</a>` : `<a href="#/grammar">📖 문법 개념</a> › ${U.esc(g.title)}`)}
    <div class="concept">${g.html}</div>
    ${(window.GRAMMAR_EX || {})[g.id] ? gramEx(GRAMMAR_EX[g.id]) : ''}
    ${g.more ? `<h2>📚 심화 정리 <span class="small muted">(세부 규칙 · 예외 · 토익 함정 · 풀이 순서 — 눌러서 펼치기)</span></h2><div class="concept more">${g.more}</div>` : ''}
    <h2>🧠 암기 카드 <span class="small muted">(뒷면을 가리고 말해보세요)</span></h2>
    <div class="card" id="memo">
      <label class="row small" style="margin-bottom:8px;gap:4px"><input type="checkbox" id="hideBack" checked> 답 가리기 (눌러서 확인)</label>
      ${g.cards.map((c, i) => `<div class="mem-card"><span class="badge ${Store.data.grammarKnown[`${g.id}:${i}`] ? 'green' : ''}">${i + 1}</span><div style="flex:1"><b>${U.esc(c[0])}</b><div class="m-text" style="color:var(--primary)">${U.esc(c[1])}</div></div></div>`).join('')}
    </div>
    <div class="row" style="margin-top:16px">
      <a class="btn" href="#/flash/grammar/${g.id}">🃏 암기카드 플래시 모드</a>
      <a class="btn primary" href="#/do/p5/${g.id}">✏️ 이 유형 문제 풀기 (${g.qs.length}문제)</a>
      <span class="spacer"></span>
      ${day ? `<a class="btn primary" href="#/do/day-practice/${day}">📝 Day ${day} 실전 문제로 →</a>` : ''}
    </div>
    <div class="row" style="margin-top:20px">
      ${idx > 0 ? `<a class="btn sm ghost" href="#/grammar/${GRAMMAR[idx - 1].id}">← ${U.esc(GRAMMAR[idx - 1].title)}</a>` : ''}
      <span class="spacer"></span>
      ${idx < GRAMMAR.length - 1 ? `<a class="btn sm ghost" href="#/grammar/${GRAMMAR[idx + 1].id}">${U.esc(GRAMMAR[idx + 1].title)} →</a>` : ''}
    </div>`;
  const memo = document.getElementById('memo');
  memo.classList.add('hide-mean');
  document.getElementById('hideBack').addEventListener('change', e => memo.classList.toggle('hide-mean', e.target.checked));
  bindWordTable(memo);
});

/* =========================================================
 * 오답노트
 * ========================================================= */
const CAT_NAMES = () => ({
  'p5': 'Part 5 문법·어휘', 'p6': 'Part 6', 'p7': 'Part 7', 'lc': '듣기', 'vocab': '단어',
});
on('/review', () => {
  const items = Object.values(Store.data.wrong).sort((a, b) => (b.wrongAt || '').localeCompare(a.wrongAt || ''));
  const groups = {};
  items.forEach(q => { const k = (q.cat || 'etc').split(':')[0]; (groups[k] = groups[k] || []).push(q); });
  $app().innerHTML = `
    ${header('❌ 오답노트', '틀린 문제가 자동으로 모입니다. 다시 풀어서 맞히면 오답노트에서 빠져요.')}
    ${items.length ? `
      <div class="row" style="margin-bottom:12px"><a class="btn primary" href="#/do/review/all">전체 다시 풀기 (${items.length})</a>
      ${Object.entries(groups).map(([k, v]) => `<a class="btn" href="#/do/review/${k}">${CAT_NAMES()[k] || k} (${v.length})</a>`).join('')}
      <span class="spacer"></span><button class="btn sm ghost" id="clearWrong">모두 지우기</button></div>
      ${items.slice(0, 60).map(q => `<div class="review-item bad">
        <div class="row small muted"><span>${U.esc(q.tag || '')}</span><span>· ${q.wrongAt} · ${q.wrongCount}회 틀림</span><span class="spacer"></span><button class="btn sm ghost" data-del="${U.esc(q.id)}">삭제</button></div>
        <div style="font-weight:600">${q.type === 'dict' ? '받아쓰기: ' + U.esc(q.say) : (q.q || (q.script ? '(듣기 문제)' : ''))}</div>
        ${q.type !== 'dict' ? `<div class="small">정답: <b>(${LBL[q.a]}) ${q.choices[q.a]}</b></div>` : ''}
        <details class="small"><summary>해설</summary>${q.exp || ''}${q.script ? `<div class="muted">📝 ${q.script}</div>` : ''}</details></div>`).join('')}
      ${items.length > 60 ? `<p class="muted small">… 외 ${items.length - 60}문제</p>` : ''}`
      : '<div class="empty">🎉 오답이 없어요!<br>문제를 풀다 틀리면 여기에 자동으로 모여요.</div>'}`;
  $app().querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => { delete Store.data.wrong[b.dataset.del]; Store.save(); route(); }));
  document.getElementById('clearWrong')?.addEventListener('click', () => { if (confirm('오답노트를 모두 지울까요?')) { Store.data.wrong = {}; Store.save(); route(); } });
});

/* =========================================================
 * 통계
 * ========================================================= */
on('/stats', () => {
  let all = { c: 0, t: 0 }; Object.values(Store.data.stats).forEach(v => { all.c += v.c; all.t += v.t; });
  // 최근 12주 히트맵
  const cells = [];
  const start = U.addDays(U.today(), -83);
  for (let i = 0; i < 84; i++) {
    const d = U.addDays(start, i), n = Store.data.history[d] || 0;
    cells.push(`<div class="${n >= 40 ? 'l3' : n >= 15 ? 'l2' : n > 0 ? 'l1' : ''}" title="${d}: ${n}문제"></div>`);
  }
  const row = (label, key) => { const s = statOf(key); return s.t ? barRow(label, s.c, s.t) : `<div class="bar-row"><div>${U.esc(label)}</div><div class="progress"></div><div class="small muted">-</div></div>`; };
  $app().innerHTML = `
    ${header('📊 학습 통계')}
    <div class="grid grid-4">
      <div class="card"><div class="muted small">100일 플랜</div><div class="stat-num">${Plan.doneCount()}일</div></div>
      <div class="card"><div class="muted small">총 푼 문제</div><div class="stat-num">${all.t}</div></div>
      <div class="card"><div class="muted small">전체 정답률</div><div class="stat-num">${U.pct(all.c, all.t)}%</div></div>
      <div class="card"><div class="muted small">학습한 단어</div><div class="stat-num">${Object.keys(Store.data.srs).length}</div></div>
    </div>
    <h2>학습 기록 (최근 12주)</h2>
    <div class="card"><div class="heat" style="max-width:420px">${cells.join('')}</div><div class="small muted" style="margin-top:6px">진할수록 많이 푼 날 · 연속 학습 🔥 ${Store.streak()}일</div></div>
    <h2>영역별 정답률</h2>
    <div class="card">
      ${row('단어 뜻', 'vocab')}${row('LC 단어 듣기', 'lc:word')}${row('LC 받아쓰기', 'lc:dict')}${row('LC Part 1', 'lc:p1')}${row('LC Part 2', 'lc:p2')}${row('LC Part 3·4', 'lc:p34')}
      ${row('Part 5 어휘', 'p5:vocab')}${row('Part 6', 'p6')}
    </div>
    <h2>Part 5 문법 유형별</h2>
    <div class="card">${GRAMMAR.map(g => row(g.title.split(' (')[0], 'p5:' + g.id)).join('')}</div>
    <h2>Part 7 유형별</h2>
    <div class="card">${Object.entries(P7_TYPES).map(([k, v]) => row(v.name, 'p7:' + k)).join('')}</div>
    <h2>Day별 점수</h2>
    <div class="card">${Object.keys(Store.data.plan).length ? Object.entries(Store.data.plan).sort((a, b) => a[0] - b[0]).map(([n, s]) => `<div class="row small" style="padding:4px 0;border-bottom:1px solid var(--border)"><a href="#/day/${n}"><b>Day ${n}</b></a><span>단어 ${s.vocabTest ?? '-'}</span><span>듣기 ${s.listen ?? '-'}</span><span>실전 ${s.practice ?? '-'}</span><span class="spacer"></span>${Plan.isDone(+n) ? '✅' : ''}</div>`).join('') : '<p class="muted">아직 기록이 없어요.</p>'}</div>`;
});

/* =========================================================
 * 설정
 * ========================================================= */
on('/settings', () => {
  const s = Store.data.settings;
  const voices = TTS.voices;
  $app().innerHTML = `
    ${header('⚙️ 설정')}
    <div class="card">
      <h3 style="margin-top:0">🔊 음성</h3>
      <div class="grid grid-2">
        <label>억양 (토익은 미국·영국·호주·캐나다 발음이 섞여 나와요)
          <select id="sAccent">${[['en-US', '🇺🇸 미국'], ['en-GB', '🇬🇧 영국'], ['en-AU', '🇦🇺 호주'], ['en-CA', '🇨🇦 캐나다']].map(([v, l]) => `<option value="${v}" ${s.accent === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <label>음성 선택 (선택 시 억양보다 우선)
          <select id="sVoice"><option value="">자동</option>${voices.map(v => `<option value="${U.esc(v.name)}" ${s.voice === v.name ? 'selected' : ''}>${U.esc(v.name)} (${v.lang})</option>`).join('')}</select></label>
      </div>
      <label style="display:block;margin-top:12px">말하기 속도: <b id="rateVal">${s.rate}</b>x
        <input type="range" id="sRate" min="0.5" max="1.3" step="0.05" value="${s.rate}" style="width:100%"></label>
      <button class="btn" id="sTest" style="margin-top:8px">▶ 테스트 재생</button>
      ${voices.length ? '' : '<p class="small muted">음성 목록을 불러오는 중이거나 영어 음성이 없어요. 페이지를 새로고침해 보세요.</p>'}
    </div>
    <div class="card">
      <h3 style="margin-top:0">📝 문제</h3>
      <label class="row" style="gap:6px"><input type="checkbox" id="sMock" ${s.mockInPractice !== false ? 'checked' : ''}> 파트별 연습·100일 플랜에 실전 모의고사 문제도 포함하기</label>
      <p class="small muted" style="margin:4px 0 0">끄면 모의고사 문제는 모의고사에서만 나와요 (처음 보는 상태로 실전처럼 풀고 싶을 때).</p>
    </div>
    <div class="card">
      <h3 style="margin-top:0">🎨 화면</h3>
      <select id="sTheme" style="max-width:240px"><option value="">시스템 설정 따르기</option><option value="light" ${s.theme === 'light' ? 'selected' : ''}>라이트</option><option value="dark" ${s.theme === 'dark' ? 'selected' : ''}>다크</option></select>
    </div>
    <div class="card">
      <h3 style="margin-top:0">☁️ 학습 기록</h3>
      <p class="small muted">기록은 <b>내 계정(@${U.esc(Cloud.profile ? Cloud.profile.username : '')})</b>에 자동 저장돼요. 다른 기기에서 같은 아이디로 로그인하면 그대로 이어서 할 수 있어요.${Cloud.lastPush ? ` · 마지막 저장 ${Cloud.lastPush.toLocaleTimeString()}` : ''}</p>
      <div class="row"><button class="btn" id="sSync">☁️ 지금 저장</button><button class="btn ghost" id="sExport">⬇️ 백업 파일 받기</button>
      <span class="spacer"></span><button class="btn bad" id="sReset">전체 초기화</button></div>
    </div>`;
  const save = () => { Store.save(); };
  document.getElementById('sAccent').addEventListener('change', e => { s.accent = e.target.value; s.voice = ''; save(); route(); });
  document.getElementById('sVoice').addEventListener('change', e => { s.voice = e.target.value; save(); });
  document.getElementById('sRate').addEventListener('input', e => { s.rate = +e.target.value; document.getElementById('rateVal').textContent = s.rate; save(); });
  document.getElementById('sTest').addEventListener('click', () => TTS.speak('The quarterly meeting has been rescheduled to Thursday afternoon.'));
  document.getElementById('sMock').addEventListener('change', e => { s.mockInPractice = e.target.checked; save(); });
  document.getElementById('sTheme').addEventListener('change', e => { s.theme = e.target.value; save(); applyTheme(); });
  document.getElementById('sExport').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(Store.data, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `toeic-backup-${U.today()}.json`; a.click();
  });
  document.getElementById('sSync').addEventListener('click', async e => {
    e.target.disabled = true;
    try { await Cloud.push(true); U.toast('계정에 저장했어요'); } catch (ex) { U.toast('저장하지 못했어요: ' + Cloud.errorText(ex)); }
    route();
  });
  document.getElementById('sReset').addEventListener('click', () => {
    if (confirm('내 계정의 모든 학습 기록을 지울까요? 모든 기기에서 지워지고 되돌릴 수 없어요.')) { localStorage.removeItem(Store.KEY); Store.load(); Store.save(); Cloud.push(true).catch(() => {}); U.toast('초기화했어요'); go('#/'); }
  });
});

/* ---------- 시작 ---------- */
function closeMenu() { document.getElementById('sidebar').classList.remove('open'); document.getElementById('backdrop').classList.remove('show'); }
document.getElementById('menuBtn').addEventListener('click', () => { document.getElementById('sidebar').classList.toggle('open'); document.getElementById('backdrop').classList.toggle('show'); });
document.getElementById('backdrop').addEventListener('click', closeMenu);
document.getElementById('themeBtn').addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  Store.data.settings.theme = cur === 'dark' ? 'light' : 'dark'; Store.save(); applyTheme();
});
document.addEventListener('click', e => { // 같은 주소 링크 클릭 시에도 다시 그리기
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); }
});
window.addEventListener('hashchange', route);
// 현재 주소와 같은 링크(예: 시험 결과 → 같은 Day 시험 기록)도 다시 그리기
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href^="#/"]'); if (a && a.getAttribute('href') === location.hash && !e.defaultPrevented) { e.preventDefault(); route(); } });
if (TTS.supported) speechSynthesis.addEventListener?.('voiceschanged', () => { if (location.hash === '#/settings') route(); });
applyTheme();
// 시작(boot)은 accounts.js 에서
