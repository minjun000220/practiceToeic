/* 서비스 워커 — 앱 설치 + 오프라인 지원
 * 같은 출처 파일: 네트워크 우선(항상 최신) → 실패하면 캐시 (오프라인)
 * 회원 전용 콘텐츠(/api/content/*): 네트워크 우선 → 오프라인이면 캐시 (로그아웃하면 cloud.js 가 지움)
 * 그 밖의 /api/ 요청(로그인·동기화): 서비스 워커가 건드리지 않음
 * 파일을 추가했다면 아래 ASSETS에도 넣고 VERSION을 올려 주세요. */
const VERSION = 'toeic-v7';
const ASSETS = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png',
  'js/core.js', 'js/quiz.js', 'js/plan.js', 'js/bank.js', 'js/app.js', 'js/practice.js', 'js/strategy.js', 'js/vtest.js',
  'js/accounts.js', 'js/cloud.js', 'js/pwa.js', 'js/vendor/qrcode.js',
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

  if (url.origin === location.origin && url.pathname.startsWith('/api/') && !url.pathname.startsWith('/api/content/')) return;

  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
    return;
  }

  // 외부 요청은 서비스 워커가 관여하지 않음
});
