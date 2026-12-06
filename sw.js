/* 서비스 워커 — 앱 설치 + 오프라인 지원
 * 같은 출처 파일: 네트워크 우선(항상 최신) → 실패하면 캐시 (오프라인)
 * Firebase SDK(gstatic, 버전 고정 URL): 캐시 우선
 * 파일을 추가했다면 아래 ASSETS에도 넣고 VERSION을 올려 주세요. */
const VERSION = 'toeic-v1';
const ASSETS = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png',
  'js/firebase-config.js', 'js/core.js', 'js/quiz.js', 'js/plan.js', 'js/bank.js', 'js/app.js', 'js/practice.js',
  'js/accounts.js', 'js/cloud.js', 'js/pwa.js', 'js/vendor/qrcode.js',
  'js/data/grammar.js', 'js/data/vocab1.js', 'js/data/vocab2.js', 'js/data/vocab3.js', 'js/data/vocab4.js', 'js/data/vocab5.js',
  'js/data/part6.js', 'js/data/part7.js', 'js/data/listening.js',
  'js/data/mock1.js', 'js/data/mock2.js', 'js/data/mock3.js', 'js/data/mock4.js', 'js/data/mock5.js',
  'js/data/hard1.js', 'js/data/hard2.js', 'js/data/hard3.js',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
    return;
  }

  if (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    })));
  }
  // 그 밖의 외부 요청(Firebase 인증·DB)은 서비스 워커가 관여하지 않음
});
