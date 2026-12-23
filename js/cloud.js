/* =========================================================
 * cloud.js — 회원 로그인 · 시작 페이지 · 회원 전용 콘텐츠 불러오기 · 동기화
 *
 * 로그인 전에는 이 파일과 core.js · pwa.js 만 실행된다.
 * 학습 콘텐츠(문법·단어·문제)는 서버(/api/content)가 로그인한 회원에게만 내려주고,
 * 앱 화면 스크립트도 로그인한 뒤에 불러온다.
 * ========================================================= */
(function () {
  const SESSION_KEY = 'toeic-session-v2';               // 오프라인 실행용 마지막 로그인 정보
  const CONTENT = ['grammar', 'grammar2a', 'grammar2b', 'vocab1', 'vocab2', 'vocab3', 'vocab4', 'vocab5', 'part5a', 'part5b', 'part5c', 'part5d', 'typeq5a', 'typeq5b', 'typeq5c', 'typeq5t', 'typeq2a', 'typeq2b', 'typeq2c', 'typeq2d', 'typeq2e', 'typeq6a', 'typeq6b','typeq7a','typeq7b','typeq7c','typeq7d','typeq7e','typeq3a','typeq3b','typeq3c','typeq3d','typeq3e','typeq4a','typeq4b','typeq4c','typeq4d','typeq4e', 'xbase', 'xtq5a', 'xtq5b', 'xtq5c', 'xtq2a', 'xtq2b', 'xtq2c', 'xtq2d', 'xtq2e', 'xtq6a', 'xtq6b','xtq7a','xtq7b','xtq7c','xtq7d','xtq7e','xtq3a','xtq3b','xtq3c','xtq3d','xtq3e','xtq4a','xtq4b','xtq4c','xtq4d','xtq4e', 'part6', 'part7', 'listening', 'part1', 'strategy1', 'strategy2',
    'mock1', 'mock2', 'mock3', 'mock4', 'mock5', 'hard1', 'hard2', 'hard3', 'xp5pos', 'xp5agree', 'xp5tense', 'xp5voice', 'xp5verbal', 'xp5participle', 'xp5pronoun', 'xp5relative', 'xp5conj', 'xp5nounclause', 'xp5compare', 'xp5subjunctive', 'xp5adverb', 'xp5prep', 'xp5coord', 'xp5det', 'xgq1', 'xgq2', 'xlsp2', 'xls34', 'xlsp6', 'xlsp7', 'xm1l', 'xm1r', 'xm2l', 'xm2r', 'xm3l', 'xm3r', 'xm4l', 'xm4r', 'xm5l', 'xm5r', 'xh1l', 'xh1r', 'xh2l', 'xh2r', 'xh3l', 'xh3r', 'xgram1', 'xgram2', 'xstrat1', 'xstrat2', 'xguide'];
  const APP_JS = ['js/quiz.js', 'js/plan.js', 'js/bank.js', 'js/app.js', 'js/practice.js', 'js/strategy.js', 'js/vtest.js', 'js/accounts.js'];

  const appEl = () => document.getElementById('app');
  const esc = s => U.esc(s);
  let pushTimer = null, appLoaded = false;

  async function api(method, url, body) {
    const res = await fetch(url, {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      credentials: 'same-origin',
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data) {
      const err = new Error((data && data.error) || (res.status === 404 ? '로그인 서버(API)를 찾을 수 없어요.' : `요청 실패 (${res.status})`));
      err.status = res.status;
      throw err;
    }
    return data;
  }

  /* ---------- 링크(친구) 모양을 화면에서 쓰기 좋게 ---------- */
  function mapLink(l) {
    const teacherView = Cloud.profile.role !== 'student';
    return {
      id: l.id, status: l.status, message: l.message || '',
      instructorName: teacherView ? Cloud.profile.name : l.other_name,
      instructorUsername: teacherView ? Cloud.profile.username : l.other_username,
      studentName: teacherView ? l.other_name : Cloud.profile.name,
      studentUsername: teacherView ? l.other_username : Cloud.profile.username,
      studentUid: String(l.student_id),
      summary: l.summary || null, syncedAt: l.synced_at || null,
    };
  }
  const saveSession = () => {
    try { localStorage.setItem(SESSION_KEY, JSON.stringify({ user: { id: Cloud.user.id, ...Cloud.profile }, links: Cloud.links })); } catch (e) { /* 저장 공간 부족 */ }
  };

  const Cloud = window.Cloud = {
    enabled: true, ready: true, authKnown: false, offline: false,
    user: null, profile: null, links: [], lastPush: null, initError: '',
    errorText: e => (e && e.message) || String(e),

    async signIn(username, password) { await Cloud.afterLogin((await api('POST', '/api/auth/login', { username, password })).user, true); },
    async signUp(form) { await Cloud.afterLogin((await api('POST', '/api/auth/signup', form)).user, true); },
    async signOut() {
      await Cloud.push(true).catch(() => {});
      await api('POST', '/api/auth/logout').catch(() => {});
      localStorage.removeItem(SESSION_KEY);
      // 이 기기에 캐시된 회원 전용 콘텐츠 지우기
      try {
        for (const k of await caches.keys()) {
          const c = await caches.open(k);
          for (const r of await c.keys()) if (new URL(r.url).pathname.startsWith('/api/')) await c.delete(r);
        }
      } catch (e) { /* caches 미지원 */ }
      location.replace(location.pathname);
    },
    async updateName(name) {
      const d = await api('PATCH', '/api/auth/me', { name });
      Cloud.profile.name = d.user.name; saveSession();
      Cloud.push(true).catch(() => {});
    },
    async changePassword(current, next) { await api('POST', '/api/auth/password', { current, next }); },

    /* ----- 강사 ↔ 학생 연결 ----- */
    async loadLinks() {
      Cloud.links = (await api('GET', '/api/links')).links.map(mapLink);
      saveSession();
      return Cloud.links;
    },
    async requestInstructor(username, message = '') {
      const u = String(username || '').trim().replace(/^@/, '');
      if (!u) throw new Error('강사님 아이디를 입력해 주세요.');
      const d = await api('POST', '/api/links', { teacherUsername: u, message });
      await Cloud.loadLinks();
      Cloud.push(true).catch(() => {});
      return d.teacher;
    },
    async acceptLink(id) { await api('POST', `/api/links/${id}/accept`); await Cloud.loadLinks(); },
    async rejectLink(id) { await api('POST', `/api/links/${id}/reject`); await Cloud.loadLinks(); },
    async removeLink(id) { await api('DELETE', `/api/links/${id}`); await Cloud.loadLinks(); },
    /* ----- 최고 관리자 ----- */
    adminOverview() { return api('GET', '/api/admin/overview'); },
    adminSetStatus(id, action) { return api('POST', `/api/admin/users/${id}/${action}`); },
    adminDeleteUser(id) { return api('DELETE', `/api/admin/users/${id}`); },
    async getProgress(uid) { return (await api('GET', `/api/students/${encodeURIComponent(uid)}/progress`)).progress; },

    /* ----- 학습 기록 동기화 ----- */
    schedulePush() {
      clearTimeout(pushTimer);
      pushTimer = setTimeout(() => Cloud.push(true).catch(() => {}), 2500);
    },
    async push(now) {
      if (!Cloud.user || !Cloud.profile || !appLoaded) return;
      if (!now) return Cloud.schedulePush();
      clearTimeout(pushTimer);
      const summary = window.buildProgressSummary ? window.buildProgressSummary() : {};
      await api('PUT', '/api/data', { data: Store.data, updatedAt: Store.data.updatedAt || Date.now(), summary });
      Cloud.lastPush = new Date();
    },

    /** 로그인 성공 → 기록 동기화 → 회원 전용 콘텐츠와 앱 불러오기 */
    async afterLogin(user, fresh) {
      Cloud.user = { uid: String(user.id), id: user.id, username: user.username };
      Cloud.profile = { name: user.name, role: user.role, username: user.username, status: user.status || 'active' };
      // 관리자 승인 전(또는 거절된) 강사: 학습 자료를 불러오지 않고 안내 화면만
      if (Cloud.profile.status !== 'active') { Cloud.authKnown = true; localStorage.removeItem(SESSION_KEY); return renderPending(); }
      Store.useUser('u' + user.id); // 계정별 기록 키 (v2: 별도 회원 DB)
      if (!Cloud.offline) {
        try {
          const remote = await api('GET', '/api/data');
          const localAt = Store.data.updatedAt || 0;
          if (remote.data && remote.updatedAt > localAt) Store.replace(remote.data);
        } catch (e) { console.warn('sync', e); }
        await Cloud.loadLinks().catch(e => console.warn('links', e));
      }
      saveSession();
      await loadApp();
      Cloud.authKnown = true;
      if (fresh) { location.hash = '#/'; }
      if (typeof route === 'function') route();
      // 이 기기 기록이 더 최신이면 서버에 올리기
      if (!Cloud.offline) Cloud.push(true).catch(() => {});
    },
  };

  /* ---------- 회원 전용 스크립트 불러오기 ---------- */
  function loadScript(src) {
    return new Promise((ok, fail) => {
      const s = document.createElement('script');
      s.src = src; s.async = false;
      s.onload = ok; s.onerror = () => fail(new Error('파일을 불러오지 못했어요: ' + src));
      document.body.appendChild(s);
    });
  }
  async function loadApp() {
    if (appLoaded) return;
    appEl().innerHTML = '<div class="landing-loading"><div class="spinner"></div><p>학습 자료를 불러오는 중…</p></div>';
    try {
      // 콘텐츠는 병렬로 받고(캐시), 실행은 순서대로
      await Promise.all(CONTENT.map(n => fetch(`/api/content/${n}.js`, { credentials: 'same-origin' }).catch(() => null)));
      // 추가 문제 파일(part5a~d, part1)은 없어도 앱이 동작하므로 실패해도 건너뜀
      const OPTIONAL = /^(part5[a-d]|part1|typeq\w+|grammar2\w|x\w+)$/;
      for (const n of CONTENT) {
        try { await loadScript(`/api/content/${n}.js`); }
        catch (e) { if (OPTIONAL.test(n)) console.warn('건너뜀:', n); else throw e; }
      }
      for (const src of APP_JS) await loadScript(src);
      appLoaded = true;
    } catch (e) {
      appEl().innerHTML = `<div class="auth-card card" style="margin:60px auto"><h2>⚠️ 불러오기 실패</h2><p>${esc(e.message)}</p>
        <p class="muted small">인터넷 연결을 확인하고 다시 시도해 주세요.</p><button class="btn primary" onclick="location.reload()">다시 시도</button></div>`;
      throw e;
    }
  }

  /* =========================================================
   * 시작 페이지 (로그인 · 회원가입)
   * ========================================================= */
  function renderLanding(mode = 'login') {
    if (location.hash === '#/app' && window.renderAppPage) { document.body.classList.add('auth-only'); document.body.classList.remove('landing'); renderAppPage(true); return; }
    document.body.classList.add('landing', 'auth-only');
    const signup = mode === 'signup';
    appEl().innerHTML = `
      <div class="landing-wrap">
        <section class="landing-hero">
          <div class="landing-logo"><img src="icons/icon-192.png" width="44" height="44" alt=""><span><b>TOEIC</b> King</span></div>
          <h1>토익 점수,<br>100일 루틴으로 탄탄하게.</h1>
          <p>매일 정해진 단어·듣기·실전 문제를 풀고, 담당 강사님이 내 진도와 약한 유형을 함께 확인해요.</p>
          <ul>
            <li>100일 플랜 · 매일 단어 암기(SRS)와 듣기·받아쓰기</li>
            <li>Part 5 문법 유형별 · Part 7 문제 유형별 · 난이도별 연습</li>
            <li>실전 모의고사 5회 + 고난도 3회 (LC·RC 200문항 구성)</li>
            <li>강사님께 친구 요청 → 진도·점수·오답을 강사님이 확인</li>
          </ul>
          <div class="landing-install">
            <button class="btn soft" type="button" data-app-install>📲 앱 설치</button>
            <a class="muted small" href="#/app">설치 방법 보기</a>
          </div>
          <p class="landing-note">🔒 학습 자료는 회원에게만 공개돼요. 로그인하거나 가입해 주세요.</p>
        </section>
        <form class="landing-card" id="authForm" autocomplete="on">
          <h2>${signup ? '계정 만들기' : '로그인'}</h2>
          ${signup ? `
          <div class="seg" role="radiogroup" aria-label="가입 유형">
            <button type="button" data-role="student" class="on">🎓 학생</button>
            <button type="button" data-role="teacher">👩‍🏫 강사</button>
          </div>
          <p class="muted small seg-help" id="roleHelp">가입 후 강사님 아이디로 친구 요청을 보내요.</p>
          <label class="fld">이름<input type="text" id="aName" maxlength="40" placeholder="홍길동" required></label>` : ''}
          <label class="fld">아이디<input type="text" id="aUser" maxlength="30" placeholder="영문/숫자 3~30자" autocomplete="username" autocapitalize="off" spellcheck="false" required></label>
          <label class="fld">비밀번호<input type="password" id="aPw" placeholder="${signup ? '6자 이상' : ''}" autocomplete="${signup ? 'new-password' : 'current-password'}" required></label>
          <div class="auth-err" id="aErr" hidden></div>
          <button class="btn primary block" id="aSubmit">${signup ? '가입하기' : '로그인'}</button>
          <p class="muted center small" style="margin:0">
            ${signup ? '이미 계정이 있나요? <a href="javascript:void 0" data-mode="login">로그인</a>' : '처음이신가요? <a href="javascript:void 0" data-mode="signup">회원가입</a>'}
          </p>
        </form>
      </div>`;
    let role = 'student';
    appEl().querySelectorAll('[data-mode]').forEach(a => a.addEventListener('click', () => renderLanding(a.dataset.mode)));
    appEl().querySelectorAll('[data-role]').forEach(b => b.addEventListener('click', () => {
      role = b.dataset.role;
      appEl().querySelectorAll('[data-role]').forEach(x => x.classList.toggle('on', x === b));
      document.getElementById('roleHelp').textContent = role === 'teacher'
        ? '강사 계정은 관리자 승인 후 사용할 수 있어요. 승인되면 학생의 친구 요청을 받아 진도를 확인해요.'
        : '가입 후 강사님 아이디로 친구 요청을 보내요.';
    }));
    const err = document.getElementById('aErr');
    document.getElementById('authForm').addEventListener('submit', async e => {
      e.preventDefault(); err.hidden = true;
      const btn = document.getElementById('aSubmit');
      btn.disabled = true; btn.textContent = '잠시만요…';
      const username = document.getElementById('aUser').value.trim(), password = document.getElementById('aPw').value;
      try {
        if (signup) await Cloud.signUp({ role, username, password, name: document.getElementById('aName').value.trim() });
        else await Cloud.signIn(username, password);
      } catch (ex) {
        if (!appLoaded) { err.textContent = Cloud.errorText(ex); err.hidden = false; btn.disabled = false; btn.textContent = signup ? '가입하기' : '로그인'; }
      }
    });
    if (window.AppInstall) AppInstall.refresh();
  }

  /* 강사 가입 후 관리자 승인 대기 · 거절 화면 */
  function renderPending() {
    document.body.classList.add('landing', 'auth-only');
    const rejected = Cloud.profile.status === 'rejected';
    appEl().innerHTML = `<div class="landing-wrap single"><div class="landing-card">
      <div style="font-size:2.4rem">${rejected ? '🚫' : '⏳'}</div>
      <h2>${rejected ? '가입이 승인되지 않았어요' : '관리자 승인을 기다리는 중이에요'}</h2>
      <p>${esc(Cloud.profile.name)} 강사님(@${esc(Cloud.profile.username)}), ${rejected
        ? '관리자가 강사 계정 가입을 승인하지 않았어요. 자세한 내용은 관리자에게 문의해 주세요.'
        : '강사 계정은 <b>관리자가 승인한 뒤</b>에 사용할 수 있어요. 승인되면 이 화면에서 바로 시작할 수 있어요.'}</p>
      ${rejected ? '' : '<button class="btn primary block" id="pdCheck">🔄 승인되었는지 확인</button>'}
      <button class="btn block" id="pdOut">로그아웃</button></div></div>`;
    document.getElementById('pdCheck')?.addEventListener('click', async e => {
      e.target.disabled = true; e.target.textContent = '확인 중…';
      try {
        const me = await api('GET', '/api/auth/me');
        if (me.user && (me.user.status || 'active') === 'active') return Cloud.afterLogin(me.user, true);
        U.toast('아직 승인되지 않았어요');
      } catch (ex) { U.toast(Cloud.errorText(ex)); }
      e.target.disabled = false; e.target.textContent = '🔄 승인되었는지 확인';
    });
    document.getElementById('pdOut').addEventListener('click', () => Cloud.signOut());
  }

  function renderError(title, text) {
    document.body.classList.add('landing', 'auth-only');
    appEl().innerHTML = `<div class="landing-wrap single"><div class="landing-card"><h2>${title}</h2><p>${text}</p>
      <button class="btn primary block" onclick="location.reload()">다시 시도</button></div></div>`;
  }

  /* ---------- 시작 ---------- */
  async function start() {
    localStorage.removeItem('toeic-session'); // 이전 버전 로그인 정보 정리
    document.body.classList.add('auth-only');
    appEl().innerHTML = '<div class="landing-loading"><div class="spinner"></div><p>로그인 정보를 확인하는 중…</p></div>';
    let me;
    try {
      me = await api('GET', '/api/auth/me');
    } catch (e) {
      if (e.status === 503) return renderError('⚠️ 서버 설정이 필요해요', esc(e.message) + '<br><span class="muted small">관리자: Vercel에 데이터베이스(DATABASE_URL)를 연결해 주세요. README 참고.</span>');
      if (e.status) return renderError('⚠️ 로그인 서버에 연결하지 못했어요', esc(e.message));
      // 네트워크 없음: 이 기기에서 로그인했던 회원이면 오프라인으로 실행
      const cached = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
      if (cached && cached.user) {
        Cloud.offline = true;
        Cloud.links = cached.links || [];
        return Cloud.afterLogin(cached.user).catch(() => {});
      }
      return renderError('📶 인터넷에 연결되어 있지 않아요', '처음 로그인할 때는 인터넷 연결이 필요해요.');
    }
    if (me.user) return Cloud.afterLogin(me.user).catch(() => {});
    localStorage.removeItem(SESSION_KEY);
    Cloud.authKnown = true;
    renderLanding();
  }

  // 로그인 전: #/app(설치 안내) ↔ 시작 페이지
  window.addEventListener('hashchange', () => { if (!appLoaded && Cloud.authKnown && !Cloud.user) renderLanding(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') Cloud.push(true).catch(() => {}); });
  start();
})();
