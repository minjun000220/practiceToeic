/* =========================================================
 * accounts.js — 강사 친구 추가 · 내 계정 · 강사용 학생 관리
 * (로그인한 뒤에만 불러옴. 로그인/회원가입 화면은 cloud.js)
 * ========================================================= */
const ROLE_KO = { student: '학생', teacher: '강사', admin: '최고 관리자' };
const ROLE_ICON = { student: '🎓', teacher: '👩‍🏫', admin: '🛡️' };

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
  const navT = document.getElementById('navTeacher'), navA = document.getElementById('navAdmin');
  const role = Cloud.profile && Cloud.profile.role;
  if (navT) navT.hidden = role !== 'teacher';
  if (navA) navA.hidden = role !== 'admin';
  if (!chip) return;
  if (Cloud.user && Cloud.profile) {
    chip.hidden = false;
    chip.innerHTML = `<a href="#/account">${ROLE_ICON[role] || '🎓'} ${U.esc(Cloud.profile.name)}</a>`;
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
  const p = Cloud.profile, isInst = p.role === 'teacher', isAdmin = p.role === 'admin';
  $app().innerHTML = `
    ${header('👤 내 계정')}
    <div class="card">
      <div class="row"><div style="font-size:2rem">${ROLE_ICON[p.role] || '🎓'}</div>
        <div style="flex:1"><div style="font-weight:800;font-size:1.15rem">${U.esc(p.name)} <span class="badge blue">${ROLE_KO[p.role]}</span></div><div class="small muted">아이디 @${U.esc(p.username)}</div></div>
        <button class="btn sm" id="acRename">이름 변경</button><button class="btn sm" id="acPw">비밀번호 변경</button><button class="btn sm" id="acOut">로그아웃</button></div>
    </div>
    ${isAdmin ? `
    <div class="card">
      <h3 style="margin-top:0">🛡️ 최고 관리자</h3>
      <p class="small muted">강사 가입 승인, 전체 강사·학생 현황 확인, 회원 삭제는 <a href="#/admin">관리자</a> 메뉴에서 할 수 있어요.</p>
      <p class="small" style="margin:0">⚠️ 처음 받은 비밀번호를 쓰고 있다면 위의 <b>비밀번호 변경</b>으로 꼭 바꿔 주세요.</p>
    </div>` : isInst ? `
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
  if (!isInst && !isAdmin) bindInstructorForm('lk2', () => route());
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
  if (!Cloud.profile || !['teacher', 'admin'].includes(Cloud.profile.role)) return go('#/account');
  const back = Cloud.profile.role === 'admin' ? '<a href="#/admin">← 관리자</a>' : '<a href="#/teacher">← 학생 관리</a>';
  $app().innerHTML = '<div class="empty">불러오는 중…</div>';
  const link = Cloud.links.find(l => l.studentUid === String(uid) && l.status === 'accepted');
  let g = null;
  try { g = await Cloud.getProgress(uid); } catch (e) { /* 권한 없음 */ }
  if (!location.hash.startsWith('#/teacher/student')) return;
  if (!g) { $app().innerHTML = `${header('학생 정보', '', back)}<div class="empty">학습 기록이 없거나 볼 권한이 없어요.</div>`; return; }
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
    { n: 'Part 1', s: statOf('lc:p1', st) }, { n: 'Part 2', s: statOf('lc:p2', st) }, { n: 'Part 3·4', s: statOf('lc:p34', st) }, { n: 'Part 6', s: statOf('p6', st) },
  ].filter(a => a.s.t >= 3).sort((a, b) => a.s.p - b.s.p).slice(0, 5);
  const mocks = Object.entries(g.mocks || {});
  $app().innerHTML = `
    ${header(`🎓 ${U.esc((link && link.studentName) || g.name || '학생')}`, '@' + U.esc((link && link.studentUsername) || g.username || ''), back)}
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
    <div class="card">${row('단어', 'vocab')}${row('LC 단어 듣기', 'lc:word')}${row('LC 받아쓰기', 'lc:dict')}${row('LC Part 1', 'lc:p1')}${row('LC Part 2', 'lc:p2')}${row('LC Part 3·4', 'lc:p34')}${row('Part 5 어휘', 'p5:vocab')}${row('Part 6', 'p6')}</div>
    <h2>Part 5 문법 유형별</h2><div class="card">${GRAMMAR.map(x => row(x.title.split(' (')[0], 'p5:' + x.id)).join('')}</div>
    <h2>Part 7 유형별</h2><div class="card">${Object.entries(P7_TYPES).map(([k, v]) => row(v.name, 'p7:' + k)).join('')}</div>
    <h2>Day별 점수</h2>
    <div class="card">${Object.entries(g.plan || {}).sort((a, b) => a[0] - b[0]).map(([n, s]) => `<div class="row small" style="padding:4px 0;border-bottom:1px solid var(--border)"><b>Day ${n}</b><span>단어 ${s.vocabTest ?? '-'}</span><span>듣기 ${s.listen ?? '-'}</span><span>실전 ${s.practice ?? '-'}</span><span class="spacer"></span><span class="muted">${s.doneAt ? '✅ ' + s.doneAt : ''}</span></div>`).join('') || '<p class="muted small">아직 기록이 없어요.</p>'}</div>
    <p class="small muted" style="margin-top:20px">마지막 동기화: ${g.syncedAt ? new Date(String(g.syncedAt).replace(' ', 'T') + (/[zZ+]|\d-\d\d:\d\d$/.test(String(g.syncedAt)) ? '' : 'Z')).toLocaleString() : '-'}
      ${link ? ` · <a href="javascript:void 0" id="tUnlink">이 학생과 연결 끊기</a>` : ''}</p>`;
  document.getElementById('tUnlink')?.addEventListener('click', async () => { if (confirm('이 학생과 연결을 끊을까요?')) { await Cloud.removeLink(link.id); go('#/teacher'); } });
});

/* =========================================================
 * 최고 관리자: 강사 가입 승인 · 전체 강사/학생 현황 · 회원 삭제
 * ========================================================= */
const STATUS_BADGE = { active: '<span class="badge green">승인됨</span>', pending: '<span class="badge">승인 대기</span>', rejected: '<span class="badge red">거절됨</span>' };
const fmtDate = d => { if (!d) return '-'; const x = new Date(String(d).replace(' ', 'T') + (/[zZ]|[+-]\d\d:?\d\d$/.test(String(d)) ? '' : 'Z')); return isNaN(x) ? '-' : x.toLocaleDateString(); };

on('/admin', async () => {
  if (!Cloud.profile || Cloud.profile.role !== 'admin') return go('#/');
  $app().innerHTML = `${header('🛡️ 관리자')}<div class="empty">불러오는 중…</div>`;
  let d;
  try { d = await Cloud.adminOverview(); }
  catch (e) { $app().innerHTML = `${header('🛡️ 관리자')}<div class="card">불러오기 실패: ${U.esc(Cloud.errorText(e))}</div>`; return; }
  if (location.hash !== '#/admin') return;
  const q = (Cloud._adminQ || '').toLowerCase();
  const users = d.users, byId = new Map(users.map(u => [u.id, u]));
  const match = u => !q || u.name.toLowerCase().includes(q) || u.username.toLowerCase().includes(q);
  const teachers = users.filter(u => u.role === 'teacher');
  const students = users.filter(u => u.role === 'student');
  const pending = teachers.filter(u => u.status === 'pending');
  const linksOf = tid => d.links.filter(l => l.teacher_id === tid && l.status !== 'rejected');
  const linkedIds = new Set(d.links.filter(l => l.status === 'accepted').map(l => l.student_id));
  const loose = students.filter(s => !linkedIds.has(s.id));

  const studentRow = (st, link) => {
    const g = st.summary && st.summary.today ? st.summary : null;
    const lastN = g && g.lastActive ? U.dayDiff(g.lastActive, U.today()) : 99;
    return `<tr>
      <td><a href="#/teacher/student/${st.id}"><b>${U.esc(st.name)}</b></a><div class="small muted">@${U.esc(st.username)}</div></td>
      <td>${link ? (link.status === 'accepted' ? '<span class="badge green">연결됨</span>' : '<span class="badge">수락 대기</span>') : '<span class="badge">강사 없음</span>'}</td>
      <td>${g ? `${g.doneDays}/100일 · Day ${g.currentDay}` : '<span class="muted small">기록 없음</span>'}</td>
      <td>${g ? `<span class="badge ${lastN <= 1 ? 'green' : lastN <= 3 ? 'blue' : 'red'}">${relDay(g.lastActive)}</span>` : '-'}</td>
      <td>${g && g.total ? U.pct(g.correct, g.total) + '% <span class="small muted">(' + g.total + ')</span>' : '-'}</td>
      <td class="small muted">${fmtDate(st.createdAt)}</td>
      <td style="white-space:nowrap"><a class="btn sm" href="#/teacher/student/${st.id}">상세</a> <button class="btn sm ghost" data-del="${st.id}">삭제</button></td></tr>`;
  };
  const table = rows => `<div style="overflow-x:auto"><table class="data-table"><thead><tr><th>학생</th><th>연결</th><th>100일 진도</th><th>마지막 학습</th><th>정답률</th><th>가입일</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;

  const shownTeachers = teachers.filter(t => t.status !== 'pending').filter(t => match(t) || linksOf(t.id).some(l => match(byId.get(l.student_id) || {name:'',username:''})));
  $app().innerHTML = `
    ${header('🛡️ 관리자', '강사 가입 승인 · 전체 강사와 학생 현황 · 회원 삭제')}
    <div class="grid grid-4">
      <div class="card"><div class="muted small">강사</div><div class="stat-num">${teachers.filter(t => t.status === 'active').length}</div></div>
      <div class="card"><div class="muted small">학생</div><div class="stat-num">${students.length}</div></div>
      <div class="card"><div class="muted small">승인 대기</div><div class="stat-num" style="${pending.length ? 'color:var(--bad)' : ''}">${pending.length}</div></div>
      <div class="card"><div class="muted small">강사 없는 학생</div><div class="stat-num">${loose.length}</div></div>
    </div>
    <h2>📬 강사 가입 승인 대기 (${pending.length})</h2>
    ${pending.length ? `<div class="card">${pending.map(t => `
      <div class="row" style="padding:8px 0;border-bottom:1px solid var(--border)"><div><b>${U.esc(t.name)}</b> <span class="small muted">@${U.esc(t.username)} · 가입 ${fmtDate(t.createdAt)}</span></div><span class="spacer"></span>
      <button class="btn sm ok" data-approve="${t.id}">승인</button><button class="btn sm ghost" data-reject="${t.id}">거절</button><button class="btn sm ghost" data-del="${t.id}">삭제</button></div>`).join('')}</div>`
      : '<p class="muted small">승인을 기다리는 강사가 없어요.</p>'}
    <div class="row" style="margin-top:18px;gap:8px"><input type="search" id="adQ" style="flex:1;max-width:320px" placeholder="이름 / 아이디 검색" value="${U.esc(Cloud._adminQ || '')}"><button class="btn" id="adRefresh">🔄 새로고침</button></div>
    <h2>👩‍🏫 강사별 학생 (${shownTeachers.length})</h2>
    ${shownTeachers.map(t => {
      const ls = linksOf(t.id).filter(l => !q || match(t) || match(byId.get(l.student_id)));
      const acc = linksOf(t.id).filter(l => l.status === 'accepted').length;
      return `<div class="card" style="margin-bottom:12px">
        <div class="row"><div style="font-size:1.6rem">👩‍🏫</div><div><b style="font-size:1.05rem">${U.esc(t.name)}</b> <span class="small muted">@${U.esc(t.username)}</span> ${STATUS_BADGE[t.status] || ''}
          <div class="small muted">학생 ${acc}명${linksOf(t.id).length > acc ? ` · 수락 대기 ${linksOf(t.id).length - acc}명` : ''} · 가입 ${fmtDate(t.createdAt)}</div></div>
          <span class="spacer"></span>
          ${t.status === 'rejected' ? `<button class="btn sm ok" data-approve="${t.id}">승인</button>` : ''}
          <button class="btn sm ghost" data-del="${t.id}">강사 삭제</button></div>
        ${ls.length ? table(ls.map(l => byId.get(l.student_id) ? studentRow(byId.get(l.student_id), l) : '').join('')) : '<p class="muted small" style="margin:8px 0 0">연결된 학생이 없어요.</p>'}
      </div>`;
    }).join('') || '<div class="empty">강사가 없어요.</div>'}
    <h2>🎓 강사와 연결되지 않은 학생 (${loose.filter(match).length})</h2>
    ${loose.filter(match).length ? `<div class="card">${table(loose.filter(match).map(st => studentRow(st, d.links.find(l => l.student_id === st.id && l.status === 'pending'))).join(''))}</div>` : '<p class="muted small">없어요.</p>'}`;

  const qi = document.getElementById('adQ');
  qi.addEventListener('change', () => { Cloud._adminQ = qi.value.trim(); route(); });
  document.getElementById('adRefresh').addEventListener('click', () => route());
  const act = (sel, fn) => $app().querySelectorAll(sel).forEach(b => b.addEventListener('click', async () => {
    try { if (await fn(b) !== false) route(); } catch (e) { U.toast(Cloud.errorText(e)); }
  }));
  act('[data-approve]', b => Cloud.adminSetStatus(b.dataset.approve, 'approve').then(() => U.toast('강사 가입을 승인했어요')));
  act('[data-reject]', b => confirm('이 강사의 가입을 거절할까요?') ? Cloud.adminSetStatus(b.dataset.reject, 'reject') : false);
  act('[data-del]', b => {
    const u = byId.get(+b.dataset.del);
    if (!u || !confirm(`${u.name}(@${u.username}) ${ROLE_KO[u.role]} 계정을 삭제할까요?\n학습 기록과 강사·학생 연결이 모두 지워지고 되돌릴 수 없어요.`)) return false;
    return Cloud.adminDeleteUser(u.id).then(() => U.toast('계정을 삭제했어요'));
  });
});

on('/app', () => renderAppPage(false));

/* ---------- 시작 ---------- */
// 로그인과 콘텐츠 불러오기가 끝난 뒤 실행된다. 첫 화면 그리기는 cloud.js 가 route() 로 한다.
