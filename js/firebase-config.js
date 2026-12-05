/* =========================================================
 * Firebase 설정 — 로그인 · 강사/학생 연결 · 기기 간 동기화
 *
 * 1) https://console.firebase.google.com 에서 프로젝트를 만들고
 * 2) 웹 앱을 추가해 받은 설정값을 아래 null 자리에 붙여 넣으세요.
 *    (자세한 순서는 README.md 의 "로그인 기능 설정" 참고)
 *
 * null 로 두면 로그인 없이 이 브라우저에만 기록이 저장되는 "개인 모드"로 동작합니다.
 * ※ Firebase 웹 설정값은 공개되어도 괜찮은 값입니다. 데이터 보호는 firestore.rules 가 담당해요.
 * ========================================================= */
window.FIREBASE_CONFIG = null;

/* 예시)
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "my-toeic.firebaseapp.com",
  projectId: "my-toeic",
  appId: "1:1234567890:web:abcdef",
};
*/
