/* =========================================================
 * cloud.js — Firebase 로그인 · 강사/학생 연결 · 동기화
 * (ES 모듈. FIREBASE_CONFIG가 없으면 아무것도 하지 않음)
 * ========================================================= */
const cfg = window.FIREBASE_CONFIG;
const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
const Cloud = window.Cloud;

const ERR = {
  'auth/invalid-email': '이메일 형식이 올바르지 않아요.',
  'auth/missing-password': '비밀번호를 입력해 주세요.',
  'auth/weak-password': '비밀번호는 6자 이상이어야 해요.',
  'auth/email-already-in-use': '이미 가입된 이메일이에요. 로그인해 주세요.',
  'auth/invalid-credential': '이메일 또는 비밀번호가 맞지 않아요.',
  'auth/wrong-password': '이메일 또는 비밀번호가 맞지 않아요.',
  'auth/user-not-found': '가입되지 않은 이메일이에요.',
  'auth/too-many-requests': '시도가 너무 많아요. 잠시 후 다시 해 주세요.',
  'auth/popup-closed-by-user': '로그인 창이 닫혔어요.',
  'auth/unauthorized-domain': '이 주소는 Firebase 승인 도메인에 등록되지 않았어요. (README 참고)',
  'auth/network-request-failed': '네트워크 연결을 확인해 주세요.',
  'permission-denied': '권한이 없어요.',
};
const msg = e => ERR[e && e.code] || (e && e.message) || String(e);

async function init() {
  const [{ initializeApp }, A, F] = await Promise.all([
    import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js'),
  ]);
  const app = initializeApp(cfg);
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);
  if (cfg.useEmulator) {
    A.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    F.connectFirestoreEmulator(db, '127.0.0.1', 8080);
  }
  const d = (...p) => F.doc(db, ...p);
  let signingUp = false, pushTimer = null;

  const emit = () => window.dispatchEvent(new Event('cloud-auth'));

  async function afterProfile() {
    const uid = Cloud.user.uid;
    Store.useUser(uid);
    // 클라우드 기록과 이 기기 기록 중 최신 것을 사용
    try {
      const snap = await F.getDoc(d('userdata', uid));
      const remote = snap.exists() ? snap.data() : null;
      const localAt = Store.data.updatedAt || 0;
      if (remote && remote.json && (remote.updatedAt || 0) > localAt) {
        Store.replace(JSON.parse(remote.json));
      } else if (localAt) {
        await Cloud.push(true);
      }
    } catch (e) { console.warn('sync', e); }
    await Cloud.loadLinks();
  }

  Object.assign(Cloud, {
    ready: true,
    errorText: msg,

    async signIn(email, pw) { await A.signInWithEmailAndPassword(auth, email.trim(), pw); },
    async signUp(email, pw, name, role) {
      signingUp = true;
      try {
        const cred = await A.createUserWithEmailAndPassword(auth, email.trim(), pw);
        Cloud.user = cred.user;
        await Cloud.createProfile(name, role);
      } finally { signingUp = false; }
      emit();
    },
    async google() { await A.signInWithPopup(auth, new A.GoogleAuthProvider()); },
    async resetPassword(email) { await A.sendPasswordResetEmail(auth, email.trim()); },
    async signOut() {
      await Cloud.push(true).catch(() => {});
      Store.useUser(null);
      await A.signOut(auth);
    },

    /** 프로필 생성 (강사는 친구 코드도 발급) */
    async createProfile(name, role) {
      const u = Cloud.user;
      const profile = { name: name.trim().slice(0, 40), role, email: u.email || '', createdAt: F.serverTimestamp() };
      await F.setDoc(d('users', u.uid), profile);
      if (role === 'instructor') {
        const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        for (let tries = 0; tries < 8; tries++) {
          const code = Array.from({ length: 6 }, () => ABC[Math.floor(Math.random() * ABC.length)]).join('');
          try {
            await F.setDoc(d('codes', code), { uid: u.uid, name: profile.name });
            profile.code = code;
            await F.updateDoc(d('users', u.uid), { code });
            break;
          } catch (e) { if (tries === 7) throw e; } // 이미 있는 코드면 다시 생성
        }
      }
      Cloud.profile = profile;
      await afterProfile();
    },
    async completeProfile(name, role) { await Cloud.createProfile(name, role); emit(); },
    async updateName(name) {
      await F.updateDoc(d('users', Cloud.user.uid), { name: name.trim().slice(0, 40) });
      Cloud.profile.name = name.trim().slice(0, 40);
      Cloud.push(true);
    },

    /* ----- 강사 ↔ 학생 연결 ----- */
    async loadLinks() {
      const field = Cloud.profile.role === 'instructor' ? 'instructorUid' : 'studentUid';
      const qs = await F.getDocs(F.query(F.collection(db, 'links'), F.where(field, '==', Cloud.user.uid)));
      Cloud.links = qs.docs.map(x => ({ id: x.id, ...x.data() }));
      return Cloud.links;
    },
    async requestInstructor(codeRaw) {
      const code = String(codeRaw || '').trim().toUpperCase();
      if (!/^[A-Z0-9]{6}$/.test(code)) throw new Error('강사 코드는 영문·숫자 6자리예요.');
      const c = await F.getDoc(d('codes', code));
      if (!c.exists()) throw new Error('해당 코드의 강사를 찾을 수 없어요. 코드를 다시 확인해 주세요.');
      const inst = c.data();
      const id = Cloud.user.uid + '_' + inst.uid;
      if (Cloud.links.some(l => l.id === id)) throw new Error(`이미 ${inst.name} 강사님께 요청했어요.`);
      await F.setDoc(d('links', id), {
        studentUid: Cloud.user.uid, instructorUid: inst.uid,
        studentName: Cloud.profile.name, studentEmail: Cloud.user.email || '',
        instructorName: inst.name, status: 'pending', createdAt: F.serverTimestamp(),
      });
      await Cloud.loadLinks();
      Cloud.push(true);
      return inst;
    },
    async acceptLink(id) { await F.updateDoc(d('links', id), { status: 'accepted', acceptedAt: F.serverTimestamp() }); await Cloud.loadLinks(); },
    async removeLink(id) { await F.deleteDoc(d('links', id)); await Cloud.loadLinks(); },
    async getProgress(uid) {
      const s = await F.getDoc(d('progress', uid));
      return s.exists() ? s.data() : null;
    },

    /* ----- 동기화 ----- */
    schedulePush() {
      clearTimeout(pushTimer);
      pushTimer = setTimeout(() => Cloud.push(true), 2500);
    },
    async push(now) {
      if (!Cloud.user || !Cloud.profile) return;
      if (!now) return Cloud.schedulePush();
      clearTimeout(pushTimer);
      const uid = Cloud.user.uid;
      const summary = window.buildProgressSummary ? window.buildProgressSummary() : {};
      summary.updatedAt = F.serverTimestamp();
      await Promise.all([
        F.setDoc(d('userdata', uid), { json: JSON.stringify(Store.data), updatedAt: Store.data.updatedAt || Date.now() }),
        F.setDoc(d('progress', uid), summary),
      ]);
      Cloud.lastPush = new Date();
    },
  });

  A.onAuthStateChanged(auth, async user => {
    if (signingUp) return;
    Cloud.user = user; Cloud.profile = null; Cloud.links = [];
    if (user) {
      try {
        const s = await F.getDoc(d('users', user.uid));
        if (s.exists()) { Cloud.profile = s.data(); await afterProfile(); }
      } catch (e) { console.error(e); Cloud.initError = msg(e); }
    }
    emit();
  });

  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') Cloud.push(true).catch(() => {}); });
}

if (cfg) init().catch(e => { console.error(e); Cloud.initError = '로그인 서버(Firebase)에 연결하지 못했어요. 인터넷 연결 또는 설정값을 확인해 주세요.'; window.dispatchEvent(new Event('cloud-auth')); });
