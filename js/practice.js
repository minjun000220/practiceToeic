/* =========================================================
 * practice.js — 파트별·난이도별 연습 + 실전 모의고사
 * ========================================================= */
function doPractice(kind, arg) {
  const lvName = Store.data.settings.level ? ` · ${LV_NAMES[Store.data.settings.level]}` : '';
  const empty = back => { $app().innerHTML = `<div class="empty">이 난이도에는 문제가 없어요.<br><br><a class="btn" href="${back}">돌아가기</a></div>`; };
  switch (kind) {
    case 'p5': {
      if (arg === 'vocab-words') { // 내가 외운 단어로 만든 어휘 문제
        const pool = Vocab.learnedWords().filter(w => w.blank);
        const src = pool.length >= 10 ? pool : Vocab.all.filter(w => w.blank && w.day <= Math.max(10, Plan.current()));
        return Quiz.start({ title: 'Part 5 · 단어장 어휘 문제 15', sets: U.sample(src, 15).map(w => ({ questions: [{ ...Gen.context(w), lv: w.day <= 30 ? 1 : w.day <= 70 ? 2 : 3 }] })), backHref: '#/part5' });
      }
      const qs = Bank.pool('p5', arg === 'all' ? {} : { topic: arg });
      if (!qs.length) return empty('#/part5');
      const title = arg === 'all' ? '전체 랜덤' : P5_TOPIC_NAME(arg);
      return Quiz.start({ title: `Part 5 · ${title}${lvName}`, sets: Bank.p5Sets(U.sample(qs, arg === 'all' ? 20 : 15)), backHref: '#/part5' });
    }
    case 'p6': {
      const pool = Bank.pool('p6');
      if (!pool.length) return empty('#/part6');
      return Quiz.start({ title: 'Part 6 장문 빈칸' + lvName, sets: arg === 'all' ? U.sample(pool, 3) : [Bank.findSet(arg)], backHref: '#/part6' });
    }
    case 'p7': {
      const t = arg === 'all' ? null : arg;
      const pool = Bank.pool('p7', { k: t });
      if (!pool.length) return empty('#/part7');
      return Quiz.start({ title: 'Part 7 · ' + (t ? P7_TYPES[t].name : '랜덤 독해') + lvName, sets: U.sample(pool, t ? 6 : 3), backHref: '#/part7' });
    }
    case 'p7set':
      return Quiz.start({ title: 'Part 7 독해', sets: [Bank.findSet(arg)], backHref: '#/part7' });
    case 'lc': {
      if (arg === 'p2') { const p = Bank.pool('p2'); return p.length ? Quiz.start({ title: 'Part 2 · 질의응답 10문제' + lvName, sets: U.sample(p, 10), backHref: '#/listening' }) : empty('#/listening'); }
      if (arg === 'p3' || arg === 'p4' || arg === 'p34') {
        const p = Bank.pool('p34').filter(s => arg === 'p34' || (arg === 'p3' ? /PART 3|Part 3/.test(s.label || s.audio.label) : /PART 4|Part 4/.test(s.label || s.audio.label)));
        return p.length ? Quiz.start({ title: (arg === 'p3' ? 'Part 3 · 대화' : arg === 'p4' ? 'Part 4 · 담화' : 'Part 3·4') + lvName, sets: U.sample(p, 4), backHref: '#/listening' }) : empty('#/listening');
      }
      const pool = Vocab.learnedWords().length >= 10 ? Vocab.learnedWords() : Vocab.all.filter(w => w.day <= Math.max(5, Plan.current()));
      if (arg === 'word') return Quiz.start({ title: '단어 듣고 뜻 고르기', sets: U.sample(pool, 10).map(w => Gen.listenWord(w).set), backHref: '#/listening' });
      if (arg === 'dict') return Quiz.start({ title: '예문 받아쓰기 5문장', sets: U.sample(pool.filter(w => w.exPlain.length < 75), 5).map(w => Gen.dictSet(w)), backHref: '#/listening' });
    }
  }
  $app().innerHTML = '<div class="empty">문제를 찾을 수 없어요.</div>';
}

const srcName = src => src === 'base' ? '' : (Bank.mocks.find(m => m.id === src) || {}).title || '';

/* ---------- Part 5 ---------- */
on('/part5', () => {
  const total = Bank.count('p5');
  $app().innerHTML = `
    ${header('✏️ Part 5 · 문법·어휘 유형별 연습', `단문 빈칸 채우기 · 현재 난이도에서 <b>${total}문제</b>`)}
    ${levelTabs()}
    <div class="grid grid-2" style="margin-bottom:8px">
      <a class="tile" href="#/do/p5/all"><div class="t-icon">🎲</div><div class="t-title">전체 랜덤 20문제</div><div class="t-desc">모든 유형 섞어서 · ${accBadge(statOf('p5'))}</div></a>
      <a class="tile" href="#/do/p5/vocab"><div class="t-icon">🔤</div><div class="t-title">어휘 문제 (${Bank.count('p5', { topic: 'vocab' })})</div><div class="t-desc">어휘·콜로케이션 빈칸 · ${accBadge(statOf('p5:vocab'))}</div></a>
      <a class="tile" href="#/do/p5/vocab-words"><div class="t-icon">📒</div><div class="t-title">내 단어장 어휘 문제 15</div><div class="t-desc">외운 단어로 만든 문맥 빈칸</div></a>
    </div>
    <h2>문법 유형별</h2>
    <div class="grid grid-3">${GRAMMAR.map(g => { const c = Bank.count('p5', { topic: g.id }); return `<a class="tile" href="#/do/p5/${g.id}" ${c ? '' : 'style="opacity:.5"'}><div class="t-icon">${g.icon}</div><div class="t-title">${U.esc(g.title)}</div><div class="t-desc">${c}문제</div><div style="margin-top:6px">${accBadge(statOf('p5:' + g.id))}</div></a>`; }).join('')}</div>
    <p class="small muted" style="margin-top:16px">💡 개념이 헷갈리면 <a href="#/grammar">문법 개념 학습</a>에서 먼저 정리하세요.</p>`;
  bindLevelTabs();
});

/* ---------- Part 6 ---------- */
on('/part6', () => {
  const pool = Bank.pool('p6');
  $app().innerHTML = `
    ${header('🧩 Part 6 · 장문 빈칸', `지문 1개당 4문제: 문법 · 어휘 · 접속부사 · 문장 삽입 · 현재 난이도 <b>${pool.length}지문 (${pool.length * 4}문제)</b>`)}
    ${levelTabs()}
    <div class="row" style="margin-bottom:14px"><a class="btn primary" href="#/do/p6/all">🎲 랜덤 3지문 풀기</a>${accBadge(statOf('p6'))}</div>
    <div class="grid grid-2">${pool.map(p => `<a class="tile" href="#/do/p6/${p.id}"><div class="row"><span class="badge blue">${U.esc(p.ptype || '')}</span>${lvBadge(p.lv)}<span class="spacer"></span><span class="small muted">${U.esc(srcName(p.src))}</span></div><div class="t-title">${U.esc(p.title || '')}</div><div class="t-desc">${[...new Set(p.questions.map(q => q.tag.replace('Part 6 · ', '')))].join(' · ')}</div></a>`).join('') || '<div class="empty">이 난이도에는 지문이 없어요.</div>'}</div>`;
  bindLevelTabs();
});

/* ---------- Part 7 ---------- */
on('/part7', () => {
  const pool = Bank.pool('p7');
  const nq = pool.reduce((n, s) => n + s.questions.length, 0);
  $app().innerHTML = `
    ${header('📰 Part 7 · 독해 유형별 연습', `문제 유형별로 골라 풀 수 있어요 · 현재 난이도 <b>${pool.length}지문 · ${nq}문제</b>`)}
    ${levelTabs()}
    <div class="row" style="margin-bottom:14px"><a class="btn primary" href="#/do/p7/all">🎲 랜덤 3지문</a>${accBadge(statOf('p7'))}</div>
    <div class="grid grid-2">${Object.entries(P7_TYPES).map(([k, v]) => `
      <a class="tile" href="#/do/p7/${k}"><div class="row"><span class="t-icon">${v.icon}</span><span class="spacer"></span>${accBadge(statOf('p7:' + k))}</div>
        <div class="t-title">${v.name} <span class="small muted">(${Bank.count('p7', { k })}문제)</span></div><div class="t-desc">💡 ${v.tip}</div></a>`).join('')}</div>
    <h2>지문 목록</h2>
    <div class="grid grid-3">${pool.map(p => `<a class="tile" href="#/do/p7set/${p.id}"><div class="row">${p.passages.map(ps => `<span class="badge">${U.esc(ps.type.replace('Part 7 · ', ''))}</span>`).join('')}${lvBadge(p.lv)}</div>
      <div class="t-desc" style="margin-top:6px">${p.questions.length}문제 · ${[...new Set(p.questions.map(q => P7_TYPES[q.k].name))].join(', ')}</div>${p.src !== 'base' ? `<div class="small muted">${U.esc(srcName(p.src))}</div>` : ''}</a>`).join('')}</div>`;
  bindLevelTabs();
});

/* ---------- 듣기 ---------- */
on('/listening', () => {
  const ok = TTS.supported;
  const n3 = Bank.pool('p34').filter(s => /3/.test((s.label || s.audio.label).split('·')[0])).length;
  const n4 = Bank.pool('p34').length - n3;
  $app().innerHTML = `
    ${header('🎧 듣기 훈련', '브라우저 음성 합성으로 원어민 발음을 들려줍니다. 미국·영국·호주 억양은 <a href="#/settings">설정</a>에서 바꿀 수 있어요.')}
    ${ok ? '' : '<div class="card" style="border-color:var(--bad)">⚠️ 이 브라우저는 음성 재생을 지원하지 않아요. Chrome, Edge, Safari 최신 버전을 사용해 주세요.</div>'}
    ${levelTabs()}
    <div class="card" style="margin-bottom:14px"><div class="row"><b>🔊 소리 테스트</b><button class="btn sm" data-say="Welcome to the TOEIC listening practice. Can you hear me clearly?">재생</button><span class="small muted">소리가 안 들리면 기기 볼륨과 설정의 음성을 확인하세요.</span></div></div>
    <div class="grid grid-2">
      <a class="tile" href="#/do/lc/p2"><div class="t-icon">💬</div><div class="t-title">Part 2 · 질의응답 (${Bank.count('p2')}문제 중 10)</div><div class="t-desc">질문과 보기 3개를 듣고 고르기. 보기 문장은 답한 후에 공개돼요.</div><div style="margin-top:6px">${accBadge(statOf('lc:p2'))}</div></a>
      <a class="tile" href="#/do/lc/p3"><div class="t-icon">👥</div><div class="t-title">Part 3 · 대화 (${n3}세트 중 4)</div><div class="t-desc">2~3인 대화를 듣고 3문제씩</div><div style="margin-top:6px">${accBadge(statOf('lc:p34'))}</div></a>
      <a class="tile" href="#/do/lc/p4"><div class="t-icon">📢</div><div class="t-title">Part 4 · 담화 (${n4}세트 중 4)</div><div class="t-desc">안내 방송 · 전화 메시지 · 회의 · 광고를 듣고 3문제씩</div></a>
      <a class="tile" href="#/do/lc/word"><div class="t-icon">👂</div><div class="t-title">단어 듣고 뜻 고르기 (10문제)</div><div class="t-desc">외운 단어의 발음을 귀로 확인</div><div style="margin-top:6px">${accBadge(statOf('lc:word'))}</div></a>
      <a class="tile" href="#/do/lc/dict"><div class="t-icon">✍️</div><div class="t-title">예문 받아쓰기 (5문장)</div><div class="t-desc">들리는 문장을 그대로 입력 → 틀린 단어 표시</div><div style="margin-top:6px">${accBadge(statOf('lc:dict'))}</div></a>
    </div>
    <h2>Part 2 질문 유형별 공략</h2>
    <div class="concept"><ul>
      <li><b>의문사 의문문</b>(Who/When/Where/Why/How/What): 첫 단어(의문사)를 절대 놓치지 마세요. <b>Yes/No로 시작하는 보기는 오답!</b></li>
      <li><b>제안·요청</b>(Why don't we ~ / Could you ~ / Would you mind ~): Sure, Of course, That sounds good / 거절 + 이유</li>
      <li><b>선택 의문문</b>(A or B): 둘 중 하나, 둘 다, 제3의 선택이 정답. Yes/No 불가</li>
      <li><b>간접 응답</b>이 정답인 경우가 많아요: "아직 결정 안 됐어요", "~에게 물어보세요", "이메일 못 받으셨어요?"</li>
      <li><b>함정</b>: 질문 단어 반복·유사 발음(launch/lunch)·다의어(order, book, left) 보기는 대부분 오답</li></ul></div>`;
  bindLevelTabs();
});

/* ---------- 미니 모의고사 ---------- */
on('/test', () => {
  const hist = (Store.data.tests || []).slice(-10).reverse();
  $app().innerHTML = `
    ${header('⏱️ 미니 모의고사', '실전처럼 끝까지 풀고 한 번에 채점합니다. 매번 문제 은행에서 새로 뽑아요. (전체 200문항 구성은 <a href="#/mock">실전 모의고사</a>)')}
    ${levelTabs()}
    <div class="grid grid-2">
      <button class="tile" id="tMini"><div class="t-icon">⚡</div><div class="t-title">미니 테스트 (약 25분)</div><div class="t-desc">LC: Part 2 ×5, Part 3·4 ×2세트<br>RC: Part 5 ×12, Part 6 ×1지문, Part 7 ×2지문</div></button>
      <button class="tile" id="tRC"><div class="t-icon">📚</div><div class="t-title">RC 집중 (약 20분)</div><div class="t-desc">Part 5 ×15, Part 6 ×1지문, Part 7 ×2지문</div></button>
    </div>
    <h2>응시 기록</h2>
    ${hist.length ? `<div class="card">${hist.map(t => `<div class="row" style="padding:6px 0;border-bottom:1px solid var(--border)"><b>${t.date}</b><span>${U.esc(t.name)}</span><span class="spacer"></span><span class="badge ${t.score >= 75 ? 'green' : t.score >= 50 ? 'blue' : 'red'}">${t.score}점 (${t.c}/${t.t})</span><span class="small muted">${U.fmtTime(t.sec)}</span></div>`).join('')}</div>` : '<p class="muted">아직 응시 기록이 없어요.</p>'}`;
  bindLevelTabs();
  const run = (name, sets, sec) => {
    if (sets.some(s => !s)) { U.toast('이 난이도에 문제가 부족해요. 다른 난이도를 골라 주세요.'); return; }
    Quiz.start({
      title: name, sets, mode: 'exam', timeLimit: sec, backHref: '#/test',
      onFinish: r => { (Store.data.tests = Store.data.tests || []).push({ date: U.today(), name, score: r.score, c: r.correct, t: r.total, sec: r.elapsed }); Store.save(); },
    });
  };
  const p5 = n => Bank.p5Sets(U.sample(Bank.pool('p5'), n));
  document.getElementById('tMini').addEventListener('click', () => run('미니 모의고사', [
    ...U.sample(Bank.pool('p2'), 5), ...U.sample(Bank.pool('p34'), 2), ...p5(12), U.sample(Bank.pool('p6'), 1)[0], ...U.sample(Bank.pool('p7'), 2),
  ], 25 * 60));
  document.getElementById('tRC').addEventListener('click', () => run('RC 집중 모의고사', [
    ...p5(15), U.sample(Bank.pool('p6'), 1)[0], ...U.sample(Bank.pool('p7'), 2),
  ], 20 * 60));
});

/* =========================================================
 * 실전 모의고사 (회차별 전체 구성)
 * ========================================================= */
function mockCounts(m) {
  const P = m.parts, q = arr => arr.reduce((n, s) => n + s.questions.length, 0);
  return { p2: P.p2.length, p3: q(P.p3), p4: q(P.p4), p5: P.p5.length, p6: q(P.p6), p7: q(P.p7), lc: P.p2.length + q(P.p3) + q(P.p4), rc: P.p5.length + q(P.p6) + q(P.p7) };
}
on('/mock', () => {
  const rec = Store.data.mocks || {};
  const card = m => {
    const c = mockCounts(m), r = rec[m.id];
    return `<a class="tile" href="#/mock/${m.id}">
      <div class="row"><span class="t-icon">${m.lv >= 3 ? '🔥' : '📝'}</span>${lvBadge(m.lv)}<span class="spacer"></span>${r ? `<span class="badge green">최고 ${r.best}점</span>` : '<span class="badge">미응시</span>'}</div>
      <div class="t-title">${U.esc(m.title)}</div><div class="t-desc">${U.esc(m.desc)}</div>
      <div class="small muted" style="margin-top:6px">LC ${c.lc}문항 · RC ${c.rc}문항${r ? ` · ${r.count}회 응시 · 최근 ${r.date}` : ''}</div></a>`;
  };
  const normal = Bank.mocks.filter(m => m.lv < 3), hard = Bank.mocks.filter(m => m.lv >= 3);
  $app().innerHTML = `
    ${header('🏆 실전 모의고사', '실제 토익과 같은 순서·문항 수로 구성된 회차별 모의고사예요. 끝까지 풀고 제출하면 <b>LC·RC 예상 점수</b>를 알려드려요.')}
    <div class="card small" style="margin-bottom:14px">📌 구성: <b>LC</b> Part 2 (25) · Part 3 (39) · Part 4 (30) / <b>RC</b> Part 5 (30) · Part 6 (16) · Part 7 (54) — 시험 시간 LC 약 45분 · RC 75분<br>
      <span class="muted">※ Part 1(사진 묘사)은 사진이 필요해 제외했어요. 문제 번호는 실제 시험처럼 7번부터 시작합니다. 예상 점수는 참고용이에요.</span></div>
    <h2>📝 기본 모의고사</h2><div class="grid grid-2">${normal.map(card).join('')}</div>
    ${hard.length ? `<h2>🔥 고난도 모의고사 <span class="small muted">(850점 이상 목표)</span></h2><div class="grid grid-2">${hard.map(card).join('')}</div>` : ''}
    <p class="small muted" style="margin-top:16px">💡 모의고사 문제는 파트별 연습에도 섞여 나와요. 모의고사를 처음 보는 상태로 풀고 싶다면 <a href="#/settings">설정</a>에서 "연습에 모의고사 문제 포함"을 꺼 두세요.</p>`;
});

on('/mock/:id', id => {
  const m = Bank.mocks.find(x => x.id === id);
  if (!m) return go('#/mock');
  const c = mockCounts(m), r = (Store.data.mocks || {})[id];
  $app().innerHTML = `
    ${header(`${m.lv >= 3 ? '🔥' : '📝'} ${U.esc(m.title)}`, U.esc(m.desc), '<a href="#/mock">🏆 실전 모의고사</a>')}
    <div class="card">
      <table class="data-table"><tr><th>구분</th><th>파트</th><th>문항</th><th>번호</th></tr>
        <tr><td rowspan="3"><b>LC</b></td><td>Part 2 질의응답</td><td>${c.p2}</td><td>7–${6 + c.p2}</td></tr>
        <tr><td>Part 3 대화</td><td>${c.p3}</td><td>${7 + c.p2}–${6 + c.p2 + c.p3}</td></tr>
        <tr><td>Part 4 담화</td><td>${c.p4}</td><td>${7 + c.p2 + c.p3}–${6 + c.lc}</td></tr>
        <tr><td rowspan="3"><b>RC</b></td><td>Part 5 단문 빈칸</td><td>${c.p5}</td><td>101–${100 + c.p5}</td></tr>
        <tr><td>Part 6 장문 빈칸</td><td>${c.p6}</td><td>${101 + c.p5}–${100 + c.p5 + c.p6}</td></tr>
        <tr><td>Part 7 독해</td><td>${c.p7}</td><td>${101 + c.p5 + c.p6}–${100 + c.rc}</td></tr></table>
      <label class="row small" style="margin-top:12px;gap:6px"><input type="checkbox" id="mNoReplay"> 🎧 실전 모드: LC 음성 한 번만 재생 (다시 듣기 불가)</label>
      <div class="row" style="margin-top:14px">
        <button class="btn primary" data-sec="all">전체 응시 (LC+RC · 120분)</button>
        <button class="btn" data-sec="lc">LC만 (45분)</button>
        <button class="btn" data-sec="rc">RC만 (75분)</button>
      </div>
    </div>
    <h2>응시 기록</h2>
    ${r && r.history ? `<div class="card">${r.history.slice().reverse().map(h => `<div class="row small" style="padding:6px 0;border-bottom:1px solid var(--border)"><b>${h.date}</b><span>${h.section === 'all' ? '전체' : h.section.toUpperCase()}</span>
      ${h.lc != null ? `<span>LC <b>${h.lc}</b> (${h.lcC}/${h.lcT})</span>` : ''}${h.rc != null ? `<span>RC <b>${h.rc}</b> (${h.rcC}/${h.rcT})</span>` : ''}<span class="spacer"></span>${h.total != null ? `<span class="badge green">예상 ${h.total}점</span>` : ''}<span class="muted">${U.fmtTime(h.sec)}</span></div>`).join('')}</div>` : '<p class="muted">아직 응시 기록이 없어요.</p>'}`;
  $app().querySelectorAll('[data-sec]').forEach(b => b.addEventListener('click', () => startMock(m, b.dataset.sec, document.getElementById('mNoReplay').checked)));
});

function startMock(m, section, noReplay) {
  const sets = Bank.mockSets(m.id, section);
  const secLabel = { all: '전체', lc: 'LC', rc: 'RC' }[section];
  const split = r => {
    const lcQ = r.all.filter(q => q.cat.startsWith('lc')), rcQ = r.all.filter(q => !q.cat.startsWith('lc'));
    const lcC = lcQ.filter(q => r.answers.get(q).correct).length, rcC = rcQ.filter(q => r.answers.get(q).correct).length;
    const lc = lcQ.length ? estScore(lcC, lcQ.length, 'lc') : null, rc = rcQ.length ? estScore(rcC, rcQ.length, 'rc') : null;
    return { lcC, lcT: lcQ.length, rcC, rcT: rcQ.length, lc, rc, total: lc != null && rc != null ? lc + rc : null };
  };
  Quiz.start({
    title: `${m.title} · ${secLabel}`, sets, mode: 'exam', noReplay,
    timeLimit: { all: 120, lc: 45, rc: 75 }[section] * 60,
    numStart: section === 'rc' ? 101 : 7,
    backHref: `#/mock/${m.id}`,
    onFinish: r => {
      const sp = split(r);
      Store.data.mocks = Store.data.mocks || {};
      const rec = Store.data.mocks[m.id] = Store.data.mocks[m.id] || { title: m.title, count: 0, history: [] };
      const shown = sp.total ?? sp.lc ?? sp.rc;
      rec.count++; rec.date = U.today(); rec.title = m.title;
      if (sp.lc != null) rec.lastLC = sp.lc;
      if (sp.rc != null) rec.lastRC = sp.rc;
      if (sp.total != null) rec.best = Math.max(rec.best || 0, sp.total);
      else if (rec.best == null) rec.best = shown;
      rec.history.push({ date: U.today(), section, ...sp, sec: r.elapsed });
      rec.history = rec.history.slice(-20);
      Store.save();
    },
    resultExtra: r => {
      const sp = split(r);
      return `<div class="card" style="margin-bottom:14px"><div class="small muted" style="text-align:center;margin-bottom:8px">📊 예상 토익 점수 (참고용)</div>
        <div class="score-split">
          <div><div class="muted small">LC</div><div class="stat-num">${sp.lc ?? '-'}</div><div class="small muted">${sp.lcT ? `${sp.lcC}/${sp.lcT}` : '미응시'}</div></div>
          <div><div class="muted small">RC</div><div class="stat-num">${sp.rc ?? '-'}</div><div class="small muted">${sp.rcT ? `${sp.rcC}/${sp.rcT}` : '미응시'}</div></div>
          <div><div class="muted small">합계</div><div class="stat-num">${sp.total ?? '-'}</div><div class="small muted">/ 990</div></div>
        </div></div>`;
    },
  });
}
