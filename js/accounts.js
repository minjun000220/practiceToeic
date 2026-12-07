/* =========================================================
 * accounts.js — 강사 친구 추가 · 내 계정 · 강사용 학생 관리
 * (로그인한 뒤에만 불러옴. 로그인/회원가입 화면은 cloud.js)
 * ========================================================= */
const ROLE_KO = { student: '학생', teacher: '강사' };

function relDay(dateStr) {
  if (!dateStr) return '기록 없음';
  const n = U.dayDiff(dateStr, U.today());
  return n <= 0 ? '오늘' : n === 1 ? '어제' : `${n}일 전`;
}
function busy(btn, on, text) {
  if (!btn) return;
  if (on) { btn.dataset.t = btn.textContent; btn.textContent = text || '처리 중…'; btn.disabled = true; }
  else { btn.textContent = btn.dataset.t || btn.textContent; btn.disabled = false; }
}
function authErr(el, e) { el.textContent = Cloud.errorText ? Cloud.errorText(e) : (e.message || String(e)); el.hidden = false; }

/* ---------- 학습 진도 요약 (강사에게 공유되는 정보) ---------- */
window.buildProgressSummary = function () {
  const d = Store.data;
  let c = 0, t = 0;
  Object.values(d.stats).forEach(v => { c += v.c; t += v.t; });
  const active = Object.keys(d.activeDays).sort();
  const history = {};
  for (let i = 0; i < 90; i++) { const k = U.addDays(U.today(), -i); if (d.history[k]) history[k] = d.history[k]; }
  return {
    name: Cloud.profile ? Cloud.profile.name : '', username: Cloud.profile ? Cloud.profile.username : '',
    role: Cloud.profile ? Cloud.profile.role : 'student',
    currentDay: Plan.current(), doneDays: Plan.doneCount(), streak: Store.streak(),
    lastActive: active[active.length - 1] || null, today: U.today(), todayCount: d.history[U.today()] || 0,
    total: t, correct: c,
    wordsLearned: Object.keys(d.srs).length, wordsMastered: Object.values(d.srs).filter(s => s.box >= 4).length,
    dueWords: Store.srsDue().length, wrongCount: Object.keys(d.wrong).length,
    plan: d.plan, stats: d.stats, history, tests: (d.tests || []).slice(-20), mocks: d.mocks || {},
  };
};

/* ---------- 접근 제어 ---------- */
// 로그인은 cloud.js 에서 끝난 상태. 학생은 강사님께 친구 요청을 보내야 시작할 수 있다.
function gateBlocked() {
  const body = document.body;
  body.classList.remove('landing');
  if (Cloud.profile.role === 'student' && !Cloud.links.some(l => l.status !== 'rejected')) { renderLinkGate(); return true; }
  body.classList.remove('auth-only');
  updateUserChrome();
  return false;
}

function updateUserChrome() {
  const chip = document.getElementById('userChip');
  const navT = document.getElementById('navTeacher');
  const isInst = Cloud.profile && Cloud.profile.role === 'teacher';
  if (navT) navT.hidden = !isInst;
  if (!chip) return;
  if (Cloud.user && Cloud.profile) {
    chip.hidden = false;
    chip.innerHTML = `<a href="#/account">${isInst ? '👩‍🏫' : '🎓'} ${U.esc(Cloud.profile.name)}</a>`;
  } else chip.hidden = true;
  if (typeof AppInstall !== 'undefined') AppInstall.refresh();
}

/* 학생: 강사 친구 추가 (필수) */
function instructorForm(id = 'lk') {
  return `<form id="${id}" class="link-form">
      <input type="text" id="${id}Code" maxlength="31" placeholder="강사님 아이디" autocapitalize="off" spellcheck="false" autocomplete="off" required>
      <input type="text" id="${id}Msg" maxlength="200" placeholder="한마디 (선택) 예: 3개월 안에 850점 목표예요!" class="grow">
      <button class="btn primary" id="${id}Btn" style="white-space:nowrap">친구 요청</button></form>
    <div class="auth-err" id="${id}Err" hidden></div>`;
}
function bindInstructorForm(id, after) {
  document.getElementById(id).addEventListener('submit', async e => {
    e.preventDefault();
    const btn = document.getElementById(id + 'Btn'), err = document.getElementById(id + 'Err');
    err.hidden = true; busy(btn, true);
    try {
      const t = await Cloud.requestInstructor(document.getElementById(id + 'Code').value, document.getElementById(id + 'Msg').value);
      U.toast(`${t.name} 강사님께 친구 요청을 보냈어요`); after();
    } catch (ex) { authErr(err, ex); busy(btn, false); }
  });
}
function renderLinkGate() {
  const body = document.body;
  body.classList.add('auth-only'); body.classList.remove('landing');
  updateUserChrome();
  const rejected = Cloud.links.filter(l => l.status === 'rejected');
  $app().innerHTML = `
    <div class="auth-card"><div class="card">
      <div style="font-size:2.2rem">🤝</div>
      <h2 style="margin-top:4px">강사님을 친구로 추가해 주세요</h2>
      <p class="muted">${U.esc(Cloud.profile.name)}님, 학습을 시작하려면 <b>강사님 아이디</b>로 친구 요청을 보내야 해요. 요청을 보내면 바로 공부할 수 있고, 강사님이 수락하면 진도와 점수를 함께 볼 수 있어요.</p>
      ${rejected.length ? `<div class="banner warn">${rejected.map(l => U.esc(l.instructorName)).join(', ')} 강사님이 요청을 거절했어요. 아이디를 확인하고 다시 요청해 주세요.</div>` : ''}
      ${instructorForm('lk')}
      <p class="small muted" style="margin-top:14px">아이디는 강사님께 직접 물어보세요. (강사님 화면의 <b>내 강사 아이디</b>)</p>
      <p class="small" style="text-align:right;margin:0">@${U.esc(Cloud.profile.username)} · <a href="javascript:void 0" id="lkOut">로그아웃</a></p>
    </div></div>`;
  bindInstructorForm('lk', () => go('#/'));
  document.getElementById('lkOut').addEventListener('click', () => Cloud.signOut());
}

/* 대시보드 상단 배너 (학생) */
function linkBanner() {
  if (!Cloud.profile || Cloud.profile.role !== 'student') return '';
  const acc = Cloud.links.filter(l => l.status === 'accepted');
  if (acc.length) return `<div class="banner ok">👩‍🏫 ${acc.map(l => U.esc(l.instructorName)).join(', ')} 강사님이 학습 진도를 함께 보고 있어요.</div>`;
  const pend = Cloud.links.filter(l => l.status === 'pending');
  return `<div class="banner">⏳ ${pend.map(l => U.esc(l.instructorName)).join(', ')} 강사님의 친구 수락을 기다리는 중이에요. 그동안에도 학습 기록은 저장돼요. <a href="#/account">내 계정</a></div>`;
}

/* =========================================================
 * 내 계정
 * ========================================================= */
on('/account', () => {
  const p = Cloud.profile, isInst = p.role === 'teacher';
  $app().innerHTML = `
    ${header('👤 내 계정')}
    <div class="card">
      <div class="row"><div style="font-size:2rem">${isInst ? '👩‍🏫' : '🎓'}</div>
        <div style="flex:1"><div style="font-weight:800;font-size:1.15rem">${U.esc(p.name)} <span class="badge blue">${ROLE_KO[p.role]}</span></div><div class="small muted">아이디 @${U.esc(p.username)}</div></div>
        <button class="btn sm" id="acRename">이름 변경</button><button class="btn sm" id="acPw">비밀번호 변경</button><button class="btn sm" id="acOut">로그아웃</button></div>
    </div>
    ${isInst ? `
    <div class="card">
      <h3 style="margin-top:0">🔑 내 강사 아이디</h3>
      <p class="small muted">학생에게 이 아이디를 알려주세요. 학생이 아이디로 친구 요청을 보내면 <a href="#/teacher">학생 관리</a>에서 수락할 수 있어요.</p>
      <div class="row"><div class="code-box id-box">${U.esc(p.username)}</div><button class="btn" id="acCopy">📋 복사</button></div>
    </div>` : `
    <div class="card">
      <h3 style="margin-top:0">👩‍🏫 내 강사님</h3>
      ${Cloud.links.map(l => `<div class="row" style="padding:8px 0;border-bottom:1px solid var(--border)"><b>${U.esc(l.instructorName)}</b>
<span class="small muted">@${U.esc(l.instructorUsername)}</span>
        ${l.status === 'accepted' ? '<span class="badge green">연결됨 · 진도 공유 중</span>' : l.status === 'rejected' ? '<span class="badge red">거절됨</span>' : '<span class="badge">수락 대기 중</span>'}
        <span class="spacer"></span><button class="btn sm ghost" data-unlink="${U.esc(l.id)}">${l.status === 'accepted' ? '연결 끊기' : l.status === 'rejected' ? '삭제' : '요청 취소'}</button></div>`).join('')}
      <p class="small muted" style="margin-bottom:6px">다른 강사님도 추가할 수 있어요.</p>
      ${instructorForm('lk2')}
      <p class="small muted">강사님께 공유되는 정보: 이름·아이디, 100일 플랜 진도와 점수, 유형별 정답률, 학습한 날짜, 단어/오답 개수, 모의고사 점수</p>
    </div>`}
    <div class="card">
      <h3 style="margin-top:0">☁️ 동기화</h3>
      <p class="small muted">학습 기록은 계정에 자동 저장돼서 다른 기기에서 로그인해도 이어서 할 수 있어요.${Cloud.lastPush ? ` 마지막 저장: ${Cloud.lastPush.toLocaleTimeString()}` : ''}</p>
      <button class="btn sm" id="acSync">지금 저장하기</button>
    </div>`;
  document.getElementById('acOut').addEventListener('click', () => Cloud.signOut());
  document.getElementById('acRename').addEventListener('click', async () => {
    const n = prompt('새 이름', p.name);
    if (n && n.trim()) { await Cloud.updateName(n); U.toast('이름을 바꿨어요'); route(); }
  });
  document.getElementById('acPw').addEventListener('click', async () => {
    const cur = prompt('현재 비밀번호'); if (!cur) return;
    const nx = prompt('새 비밀번호 (6자 이상)'); if (!nx) return;
    try { await Cloud.changePassword(cur, nx); U.toast('비밀번호를 바꿨어요'); } catch (ex) { alert(Cloud.errorText(ex)); }
  });
  document.getElementById('acCopy')?.addEventListener('click', () => { navigator.clipboard?.writeText(p.username); U.toast('강사 아이디를 복사했어요'); });
  document.getElementById('acSync').addEventListener('click', async e => { busy(e.target, true); try { await Cloud.push(true); U.toast('저장했어요'); } catch (ex) { U.toast(Cloud.errorText(ex)); } route(); });
  $app().querySelectorAll('[data-unlink]').forEach(b => b.addEventListener('click', async () => {
    if (!confirm('정말 연결을 끊을까요?')) return;
    try { await Cloud.removeLink(b.dataset.unlink); } catch (ex) { U.toast(Cloud.errorText(ex)); }
    route();
  }));
  if (!isInst) bindInstructorForm('lk2', () => route());
});

/* =========================================================
 * 강사: 학생 관리
 * ========================================================= */
on('/teacher', async () => {
  if (!Cloud.profile || Cloud.profile.role !== 'teacher') return go('#/account');
  $app().innerHTML = `${header('👩‍🏫 학생 관리')}<div class="empty">불러오는 중…</div>`;
  let progress = {};
  try {
    await Cloud.loadLinks();
    Cloud.links.filter(l => l.status === 'accepted').forEach(l => { progress[l.studentUid] = l.summary && l.summary.today ? l.summary : null; });
  } catch (e) { $app().innerHTML = `${header('👩‍🏫 학생 관리')}<div class="card">불러오기 실패: ${U.esc(Cloud.errorText(e))}</div>`; return; }
  if (!location.hash.startsWith('#/teacher')) return;
  const pending = Cloud.links.filter(l => l.status === 'pending');
  const students = Cloud.links.filter(l => l.status === 'accepted').sort((a, b) => a.studentName.localeCompare(b.studentName));
  const p = Cloud.profile;
  $app().innerHTML = `
    ${header('👩‍🏫 학생 관리', '학생이 내 아이디로 친구 요청을 보내면 여기서 수락하세요. 수락한 학생의 진도를 볼 수 있어요.')}
    <div class="card row"><div><div class="small muted">내 강사 아이디 (학생에게 알려 주세요)</div><div class="code-box id-box">${U.esc(p.username)}</div></div><button class="btn" id="tCopy">📋 복사</button><span class="spacer"></span><button class="btn" id="tRefresh">🔄 새로고침</button></div>
    ${pending.length ? `<h2>📬 친구 요청 (${pending.length})</h2><div class="card">${pending.map(l => `
      <div class="row" style="padding:8px 0;border-bottom:1px solid var(--border)"><div><b>${U.esc(l.studentName)}</b> <span class="small muted">@${U.esc(l.studentUsername)}</span>${l.message ? `<div class="small muted">“${U.esc(l.message)}”</div>` : ''}</div><span class="spacer"></span>
      <button class="btn sm ok" data-acc="${U.esc(l.id)}">수락</button><button class="btn sm ghost" data-rej="${U.esc(l.id)}">거절</button></div>`).join('')}</div>` : ''}
    <h2>🎓 내 학생 (${students.length})</h2>
    ${students.length ? `<div class="card" style="overflow-x:auto"><table class="data-table">
      <thead><tr><th>이름</th><th>100일 진도</th><th>현재</th><th>연속</th><th>마지막 학습</th><th>정답률</th><th>단어</th><th>오답</th><th>모의고사</th><th></th></tr></thead>
      <tbody>${students.map(l => {
        const g = progress[l.studentUid];
        if (!g) return `<tr><td><b>${U.esc(l.studentName)}</b><div class="small muted">@${U.esc(l.studentUsername)}</div></td><td colspan="8" class="muted small">아직 학습 기록이 없어요</td><td><button class="btn sm ghost" data-del="${l.id}">연결 끊기</button></td></tr>`;
        const last = relDay(g.lastActive), lastN = g.lastActive ? U.dayDiff(g.lastActive, U.today()) : 99;
        const mk = Object.values(g.mocks || {}).map(m => m.best).filter(x => x != null);
        return `<tr>
          <td><a href="#/teacher/student/${encodeURIComponent(l.studentUid)}"><b>${U.esc(l.studentName)}</b></a><div class="small muted">@${U.esc(l.studentUsername)}</div></td>
          <td style="min-width:120px"><div class="progress"><div style="width:${g.doneDays}%"></div></div><div class="small muted">${g.doneDays}/100일</div></td>
          <td>Day ${g.currentDay}</td><td>🔥${g.streak}</td>
          <td><span class="badge ${lastN <= 1 ? 'green' : lastN <= 3 ? 'blue' : 'red'}">${last}</span></td>
          <td>${g.total ? U.pct(g.correct, g.total) + '%' : '-'}<div class="small muted">${g.total}문제</div></td>
          <td>${g.wordsLearned}</td><td>${g.wrongCount}</td><td>${mk.length ? Math.max(...mk) + '점' : '-'}</td>
          <td><a class="btn sm" href="#/teacher/student/${encodeURIComponent(l.studentUid)}">상세</a></td></tr>`;
      }).join('')}</tbody></table></div>` : `<div class="empty">아직 연결된 학생이 없어요.<br>학생에게 강사 아이디 <b>${U.esc(p.username)}</b> 를 알려주세요.</div>`}`;
  document.getElementById('tCopy').addEventListener('click', () => { navigator.clipboard?.writeText(p.username); U.toast('강사 아이디를 복사했어요'); });
  document.getElementById('tRefresh').addEventListener('click', () => route());
  $app().querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', async () => { if (confirm('이 학생과 연결을 끊을까요?')) { await Cloud.removeLink(b.dataset.del); route(); } }));
  $app().querySelectorAll('[data-acc]').forEach(b => b.addEventListener('click', async () => { busy(b, true); await Cloud.acceptLink(b.dataset.acc); U.toast('수락했어요'); route(); }));
  $app().querySelectorAll('[data-rej]').forEach(b => b.addEventListener('click', async () => { if (confirm('요청을 거절할까요?')) { await Cloud.rejectLink(b.dataset.rej); route(); } }));
});

on('/teacher/student/:uid', async (uid) => {
  if (!Cloud.profile || Cloud.profile.role !== 'teacher') return go('#/account');
  $app().innerHTML = '<div class="empty">불러오는 중…</div>';
  const link = Cloud.links.find(l => l.studentUid === String(uid) && l.status === 'accepted');
  let g = null;
  try { g = await Cloud.getProgress(uid); } catch (e) { /* 권한 없음 */ }
  if (!location.hash.startsWith('#/teacher/student')) return;
  if (!g) { $app().innerHTML = `${header('학생 정보', '', '<a href="#/teacher">← 학생 관리</a>')}<div class="empty">학습 기록이 없거나 볼 권한이 없어요.</div>`; return; }
  const st = g.stats || {};
  const row = (label, key) => { const s = statOf(key, st); return s.t ? barRow(label, s.c, s.t) : `<div class="bar-row"><div>${U.esc(label)}</div><div class="progress"></div><div class="small muted">-</div></div>`; };
  const cells = [];
  for (let n = 1; n <= 100; n++) {
    const s = (g.plan || {})[n] || {};
    const done = s.vocabTest != null && s.listen != null && s.practice != null;
    const partial = !done && (s.words || s.vocabTest != null || s.listen != null || s.practice != null);
    cells.push(`<div class="day-cell ${done ? 'done' : partial ? 'partial' : ''} ${n === g.currentDay ? 'current' : ''}" title="Day ${n}${s.doneAt ? ' · 완료 ' + s.doneAt : ''}">${n}<small>${s.practice != null ? s.practice : ''}</small></div>`);
  }
  const heat = [];
  const start = U.addDays(U.today(), -83);
  for (let i = 0; i < 84; i++) { const d = U.addDays(start, i), k = (g.history || {})[d] || 0; heat.push(`<div class="${k >= 40 ? 'l3' : k >= 15 ? 'l2' : k > 0 ? 'l1' : ''}" title="${d}: ${k}문제"></div>`); }
  const areas = [
    ...GRAMMAR.map(x => ({ n: 'Part 5 · ' + x.title.split(' (')[0], s: statOf('p5:' + x.id, st) })),
    ...Object.entries(P7_TYPES).map(([k, v]) => ({ n: 'Part 7 · ' + v.name, s: statOf('p7:' + k, st) })),
    { n: 'Part 2', s: statOf('lc:p2', st) }, { n: 'Part 3·4', s: statOf('lc:p34', st) }, { n: 'Part 6', s: statOf('p6', st) },
  ].filter(a => a.s.t >= 3).sort((a, b) => a.s.p - b.s.p).slice(0, 5);
  const mocks = Object.entries(g.mocks || {});
  $app().innerHTML = `
    ${header(`🎓 ${U.esc((link && link.studentName) || g.name || '학생')}`, '@' + U.esc((link && link.studentUsername) || g.username || ''), '<a href="#/teacher">← 학생 관리</a>')}
    <div class="grid grid-4">
      <div class="card"><div class="muted small">100일 플랜</div><div class="stat-num">${g.doneDays}일</div><div class="small muted">현재 Day ${g.currentDay}</div></div>
      <div class="card"><div class="muted small">마지막 학습</div><div class="stat-num" style="font-size:1.3rem">${relDay(g.lastActive)}</div><div class="small muted">연속 🔥${g.streak}일</div></div>
      <div class="card"><div class="muted small">전체 정답률</div><div class="stat-num">${U.pct(g.correct, g.total)}%</div><div class="small muted">${g.total}문제 풀이</div></div>
      <div class="card"><div class="muted small">단어</div><div class="stat-num">${g.wordsLearned}</div><div class="small muted">완전 암기 ${g.wordsMastered} · 복습 대기 ${g.dueWords}</div></div>
    </div>
    ${areas.length ? `<h2>📉 약한 유형</h2><div class="card">${areas.map(a => barRow(a.n, a.s.c, a.s.t)).join('')}</div>` : ''}
    <h2>100일 플랜 진도 <span class="small muted">(칸 안 숫자 = 실전 문제 점수)</span></h2>
    <div class="card"><div class="day-grid">${cells.join('')}</div></div>
    <h2>학습 기록 (최근 12주)</h2>
    <div class="card"><div class="heat" style="max-width:420px">${heat.join('')}</div><div class="small muted" style="margin-top:6px">오늘 ${g.lastActive === g.today ? g.todayCount : 0}문제 · 오답노트 ${g.wrongCount}문제</div></div>
    <h2>실전 모의고사</h2>
    <div class="card">${mocks.length ? mocks.map(([id, m]) => `<div class="row small" style="padding:5px 0;border-bottom:1px solid var(--border)"><b>${U.esc(m.title || id)}</b><span>최고 ${m.best}점</span><span class="muted">(LC ${m.lastLC ?? '-'} · RC ${m.lastRC ?? '-'})</span><span class="spacer"></span><span class="muted">${m.date || ''} · ${m.count || 1}회 응시</span></div>`).join('') : '<p class="muted small">아직 응시하지 않았어요.</p>'}
      ${(g.tests || []).length ? `<div class="small muted" style="margin-top:8px">미니 테스트: ${(g.tests || []).slice(-5).reverse().map(t => `${t.date} ${t.score}점`).join(' · ')}</div>` : ''}</div>
    <h2>영역별 정답률</h2>
    <div class="card">${row('단어', 'vocab')}${row('LC 단어 듣기', 'lc:word')}${row('LC 받아쓰기', 'lc:dict')}${row('LC Part 2', 'lc:p2')}${row('LC Part 3·4', 'lc:p34')}${row('Part 5 어휘', 'p5:vocab')}${row('Part 6', 'p6')}</div>
    <h2>Part 5 문법 유형별</h2><div class="card">${GRAMMAR.map(x => row(x.title.split(' (')[0], 'p5:' + x.id)).join('')}</div>
    <h2>Part 7 유형별</h2><div class="card">${Object.entries(P7_TYPES).map(([k, v]) => row(v.name, 'p7:' + k)).join('')}</div>
    <h2>Day별 점수</h2>
    <div class="card">${Object.entries(g.plan || {}).sort((a, b) => a[0] - b[0]).map(([n, s]) => `<div class="row small" style="padding:4px 0;border-bottom:1px solid var(--border)"><b>Day ${n}</b><span>단어 ${s.vocabTest ?? '-'}</span><span>듣기 ${s.listen ?? '-'}</span><span>실전 ${s.practice ?? '-'}</span><span class="spacer"></span><span class="muted">${s.doneAt ? '✅ ' + s.doneAt : ''}</span></div>`).join('') || '<p class="muted small">아직 기록이 없어요.</p>'}</div>
    <p class="small muted" style="margin-top:20px">마지막 동기화: ${g.syncedAt ? new Date(String(g.syncedAt).replace(' ', 'T') + (/[zZ+]|\d-\d\d:\d\d$/.test(String(g.syncedAt)) ? '' : 'Z')).toLocaleString() : '-'}
      ${link ? ` · <a href="javascript:void 0" id="tUnlink">이 학생과 연결 끊기</a>` : ''}</p>`;
  document.getElementById('tUnlink')?.addEventListener('click', async () => { if (confirm('이 학생과 연결을 끊을까요?')) { await Cloud.removeLink(link.id); go('#/teacher'); } });
});

on('/app', () => renderAppPage(false));

/* ---------- 시작 ---------- */
// 로그인과 콘텐츠 불러오기가 끝난 뒤 실행된다. 첫 화면 그리기는 cloud.js 가 route() 로 한다.
