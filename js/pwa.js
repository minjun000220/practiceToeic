/* =========================================================
 * pwa.js — 앱 설치 (홈 화면에 추가) · 설치 안내 페이지 #/app
 * ========================================================= */
const AppInstall = {
  prompt: null,       // Android/PC Chrome·Edge의 설치 이벤트
  installed: false,

  isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  },
  platform() {
    const ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Android/.test(ua)) return 'android';
    return 'desktop';
  },
  inAppBrowser() {
    const ua = navigator.userAgent;
    if (/KAKAOTALK/i.test(ua)) return '카카오톡';
    if (/NAVER\(inapp/i.test(ua)) return '네이버';
    if (/Instagram/i.test(ua)) return '인스타그램';
    if (/FBAN|FBAV/i.test(ua)) return '페이스북';
    if (/Line\//i.test(ua)) return '라인';
    return '';
  },
  siteUrl() { return location.origin + '/'; },

  /** 설치 버튼: 바로 설치 가능하면 설치 창, 아니면 안내 페이지 */
  async install() {
    if (this.prompt) {
      const p = this.prompt; this.prompt = null;
      p.prompt();
      const { outcome } = await p.userChoice.catch(() => ({}));
      if (outcome !== 'accepted') U.toast('언제든 다시 설치할 수 있어요');
      this.refresh();
      return;
    }
    location.hash = '#/app';
  },
  /** 상단 버튼 표시 여부 (로그인 후 이름 옆) */
  refresh() {
    const btn = document.getElementById('appBtn');
    if (!btn) return;
    const loggedIn = !!(window.Cloud && Cloud.user && Cloud.profile);
    btn.hidden = this.isStandalone() || this.installed || !loggedIn;
  },
};

window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); AppInstall.prompt = e; AppInstall.refresh(); if (location.hash === '#/app' && typeof route === 'function') route(); });
window.addEventListener('appinstalled', () => { AppInstall.installed = true; AppInstall.prompt = null; AppInstall.refresh(); U.toast('📱 앱이 설치됐어요! 홈 화면에서 열어 보세요'); });

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

document.addEventListener('click', e => {
  if (e.target.closest('#appBtn, [data-app-install]')) { e.preventDefault(); AppInstall.install(); }
});

/* ---------- 설치 안내 페이지 ---------- */
function qrSvg(text) {
  if (typeof qrcode !== 'function') return '';
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  return q.createSvgTag({ cellSize: 5, margin: 2, scalable: true, alt: '앱 주소 QR 코드' });
}

/** 로그인 전(시작 페이지의 링크)에도 볼 수 있는 페이지. 로그인 후에는 accounts.js 가 #/app 라우트로 등록 */
function renderAppPage(guest) {
  document.body.classList.toggle('auth-only', !!guest);
  const $app = () => document.getElementById('app');
  const A = AppInstall, pf = A.platform(), url = A.siteUrl(), inApp = A.inAppBrowser();
  const secure = location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname);
  const step = (icon, title, items, key) => `
    <div class="card install-card ${pf === key ? 'mine' : ''}">
      <h3>${icon} ${title} ${pf === key ? '<span class="badge blue">지금 기기</span>' : ''}</h3>
      <ol class="install-steps">${items.map(s => `<li>${s}</li>`).join('')}</ol>
    </div>`;

  let main;
  if (A.isStandalone()) {
    main = `<div class="banner ok">✅ 지금 앱으로 실행 중이에요. 홈 화면의 <b>TOEIC 연습실</b> 아이콘으로 언제든 열 수 있어요.</div>`;
  } else if (inApp) {
    const kakao = inApp === '카카오톡';
    main = `<div class="banner warn">⚠️ <b>${inApp}</b> 안의 브라우저에서는 앱을 설치할 수 없어요.<br>
      ${pf === 'ios' ? '오른쪽 아래 <b>⋯ 또는 공유 버튼 → "Safari로 열기"</b>를 누른 뒤 다시 시도해 주세요.' : '오른쪽 위 <b>⋮ → "다른 브라우저로 열기"</b>를 누른 뒤 다시 시도해 주세요.'}
      ${kakao ? `<div style="margin-top:10px"><a class="btn primary" href="kakaotalk://web/openExternal?url=${encodeURIComponent(url + '#/app')}">🌐 외부 브라우저로 열기</a></div>` : ''}</div>`;
  } else if (A.prompt) {
    main = `<div class="install-cta card"><div><b>버튼 한 번이면 설치 끝!</b><p class="muted small" style="margin:4px 0 0">설치하면 홈 화면·바탕화면에 아이콘이 생겨요.</p></div>
      <button class="btn primary big" data-app-install>📲 지금 설치하기</button></div>`;
  } else if (pf === 'ios') {
    main = `<div class="install-cta card"><div><b>아이폰·아이패드는 Safari에서 3단계로 설치해요</b>
      <p class="muted small" style="margin:4px 0 0">아래 <b>📱 아이폰 · 아이패드</b> 안내를 따라 해 주세요.</p></div></div>`;
  } else {
    main = `<div class="install-cta card"><div><b>브라우저 메뉴에서 설치할 수 있어요</b>
      <p class="muted small" style="margin:4px 0 0">설치 버튼이 안 보이면 아래 안내를 따라 하거나, 이미 설치되어 있는지 확인해 주세요.</p></div></div>`;
  }

  $app().innerHTML = `
    ${guest ? '<p><a href="#/">← 로그인 화면으로</a></p>' : ''}
    <div class="app-hero">
      <img src="icons/icon-192.png" alt="" width="84" height="84">
      <div><h1 style="margin:0">📱 TOEIC 연습실 앱</h1>
      <p class="muted" style="margin:4px 0 0">휴대폰·태블릿·PC에 앱으로 설치하고 홈 화면에서 바로 공부하세요. 무료 · 앱스토어 필요 없음</p></div>
    </div>
    ${!secure ? '<div class="banner warn">⚠️ 앱 설치는 <b>https://</b> 주소(GitHub Pages 등)에서 열었을 때만 동작해요.</div>' : ''}
    ${main}
    <div class="grid grid-2" style="margin-top:16px">
      <div class="card qr-card">
        <h3>📷 휴대폰으로 열기</h3>
        <p class="muted small">PC에서 보고 있다면 휴대폰 카메라로 QR을 찍어 열고, 아래 방법으로 설치하세요.</p>
        <div class="qr-box">${qrSvg(url)}</div>
        <div class="url-box" id="appUrl">${U.esc(url)}</div>
        <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
          <button class="btn" id="appCopy">📋 링크 복사</button>
          ${navigator.share ? '<button class="btn" id="appShare">📤 공유하기</button>' : ''}
        </div>
      </div>
      <div class="card">
        <h3>✨ 앱으로 쓰면 좋은 점</h3>
        <ul class="install-perks">
          <li>🏠 홈 화면 아이콘으로 바로 실행 — 주소 입력 필요 없음</li>
          <li>🖥️ 주소창 없는 전체 화면으로 문제 풀이에 집중</li>
          <li>✈️ 한 번 열어 두면 인터넷이 없어도 단어·문제 학습 가능</li>
          <li>🔐 로그인 유지 · 진도는 계정에 자동 동기화 (웹과 앱 어디서든 이어서)</li>
          <li>⚡ 업데이트 자동 반영 — 따로 다운로드할 필요 없음</li>
        </ul>
      </div>
    </div>
    <h2 style="margin-top:24px">설치 방법</h2>
    <div class="grid grid-2">
      ${step('🤖', '안드로이드 (갤럭시 등)', [
        '<b>Chrome</b> 또는 <b>삼성 인터넷</b>으로 이 사이트를 열어요',
        'Chrome: 오른쪽 위 <b>⋮</b> → <b>앱 설치</b> (또는 <b>홈 화면에 추가</b>)<br>삼성 인터넷: 아래 <b>≡</b> → <b>현재 페이지 추가 → 홈 화면</b>',
        '<b>설치</b>를 누르면 홈 화면에 아이콘이 생겨요'], 'android')}
      ${step('📱', '아이폰 · 아이패드', [
        '<b>Safari</b>로 이 사이트를 열어요 (카카오톡 등에서 열었다면 “Safari로 열기”)',
        '아래쪽(아이패드는 위쪽) <b>공유 버튼 <span class="ios-share">⬆︎</span></b>을 눌러요',
        '목록에서 <b>홈 화면에 추가</b> → 오른쪽 위 <b>추가</b>'], 'ios')}
      ${step('💻', 'PC (윈도우 · 맥)', [
        '<b>Chrome</b> 또는 <b>Edge</b>로 이 사이트를 열어요',
        '주소창 오른쪽의 <b>설치 아이콘 ⊕</b>을 누르거나, 메뉴 <b>⋮ → 저장 및 공유 → 앱 설치</b> (Edge: <b>⋯ → 앱 → 이 사이트를 앱으로 설치</b>)',
        '바탕화면·시작 메뉴에 <b>TOEIC 연습실</b>이 생겨요'], 'desktop')}
      <div class="card install-card">
        <h3>❓ 자주 묻는 질문</h3>
        <p class="small"><b>앱스토어·플레이스토어에 있나요?</b><br>스토어 없이 위 방법으로 바로 설치하는 웹앱이에요. 기능과 기록은 웹과 똑같아요.</p>
        <p class="small"><b>설치 메뉴가 안 보여요.</b><br>이미 설치되어 있거나, 카카오톡 등 앱 안 브라우저일 수 있어요. Chrome·Safari로 다시 열어 주세요.</p>
        <p class="small" style="margin-bottom:0"><b>지우려면?</b><br>일반 앱처럼 아이콘을 길게 눌러 삭제하면 돼요. 로그인했다면 기록은 계정에 남아 있어요.</p>
      </div>
    </div>`;

  document.getElementById('appCopy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(url); U.toast('링크를 복사했어요'); }
    catch { const r = document.createRange(); r.selectNodeContents(document.getElementById('appUrl')); getSelection().removeAllRanges(); getSelection().addRange(r); U.toast('링크를 선택했어요 — 복사해 주세요'); }
  });
  document.getElementById('appShare')?.addEventListener('click', () => navigator.share({ title: 'TOEIC 연습실', text: '100일 토익 연습 앱', url }).catch(() => {}));
}
