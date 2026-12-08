// 누구나 받을 수 있는 정적 파일 (로그인 화면·앱 껍데기).
// 학습 콘텐츠(js/data/)는 여기서 빠지고 /api/content 로만 제공된다.
export const PUBLIC_FILES = ['index.html', 'manifest.webmanifest', 'sw.js', 'css', 'icons', 'img', 'js'];
export const isPrivate = (p) => /^\/js\/data(\/|$)/.test(p);
