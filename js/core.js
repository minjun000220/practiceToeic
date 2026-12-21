/* =========================================================
 * core.js — 저장소(Store), 음성(TTS), 공용 유틸
 * ========================================================= */

/* ---------- 유틸 ---------- */
const U = {
  esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },
  today() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  },
  dayDiff(a, b) { // b - a (일 단위), 'YYYY-MM-DD'
    return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000);
  },
  addDays(dateStr, n) {
    const d = new Date(dateStr + 'T00:00:00');
    d.setDate(d.getDate() + n);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  },
  hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  },
  rng(seed) { // mulberry32
    let a = typeof seed === 'number' ? seed : U.hash(String(seed));
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  },
  shuffle(arr, rand = Math.random) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  },
  sample(arr, n, rand = Math.random) { return U.shuffle(arr, rand).slice(0, n); },
  pct(c, t) { return t ? Math.round(c / t * 100) : 0; },
  fmtTime(sec) { const m = Math.floor(sec / 60), s = sec % 60; return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; },
  toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(U._t); U._t = setTimeout(() => el.classList.remove('show'), 1800);
  },
  stripTags(s) { return String(s).replace(/<[^>]+>/g, ''); },
};

/* ---------- 저장소 (localStorage) ---------- */
const Store = {
  BASE: 'toeic-practice-v1',
  KEY: 'toeic-practice-v1',
  data: null,
  defaults() {
    return {
      stats: {},        // cat -> {c, t}
      history: {},      // 'YYYY-MM-DD' -> 푼 문제 수
      activeDays: {},   // 'YYYY-MM-DD' -> true (학습한 날 → 연속 학습일)
      wrong: {},        // qid -> 문제 스냅샷
      plan: {},         // dayN -> {words, listen, quiz, score, doneAt}
      srs: {},          // word -> {box, due}
      starred: {},      // word -> true
      grammarKnown: {}, // 'topic:i' -> true
      settings: { theme: '', rate: 0.9, voice: '', accent: 'en-US', level: 0, mockInPractice: true },
      mocks: {},        // 모의고사 회차별 기록
      vtest: {},        // Day별 단어 시험 기록 (100일 플랜과 별개)
      startDate: null,
    };
  },
  load() {
    try { this.data = Object.assign(this.defaults(), JSON.parse(localStorage.getItem(this.KEY) || '{}')); }
    catch (e) { this.data = this.defaults(); }
    this.data.settings = Object.assign(this.defaults().settings, this.data.settings);
  },
  /** 저장 + (로그인 상태면) 클라우드 동기화 예약 */
  save() {
    this.data.updatedAt = Date.now();
    this.saveLocal();
    if (window.Cloud && Cloud.user && Cloud.profile && Cloud.schedulePush) Cloud.schedulePush();
  },
  saveLocal() { try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); } catch (e) { console.warn(e); } },
  /** 로그인한 사용자별로 기록 분리. 로그인 전 이 기기의 기록은 처음 로그인한 계정으로 옮김 */
  useUser(uid) {
    if (!uid) { this.KEY = this.BASE; this.load(); return; }
    this.KEY = this.BASE + ':' + uid;
    const anon = localStorage.getItem(this.BASE);
    if (!localStorage.getItem(this.KEY) && anon) { localStorage.setItem(this.KEY, anon); localStorage.removeItem(this.BASE); }
    this.load();
  },
  replace(data) {
    this.data = Object.assign(this.defaults(), data);
    this.data.settings = Object.assign(this.defaults().settings, this.data.settings);
    this.saveLocal();
  },
  markActive() { this.data.activeDays[U.today()] = true; if (!this.data.startDate) this.data.startDate = U.today(); },
  /** 문제 결과 기록. q: 문제 객체(스냅샷 저장용) */
  record(q, correct) {
    const d = this.data;
    const cat = q.cat || 'etc';
    d.stats[cat] = d.stats[cat] || { c: 0, t: 0 };
    d.stats[cat].t++; if (correct) d.stats[cat].c++;
    d.history[U.today()] = (d.history[U.today()] || 0) + 1;
    this.markActive();
    if (q.id) {
      if (!correct) {
        d.wrong[q.id] = Object.assign({}, q, {
          _set: undefined, _fromReview: undefined,
          passages: q._set ? q._set.passages : q.passages,
          audio: q._set ? q._set.audio : q.audio,
          wrongAt: U.today(), wrongCount: ((d.wrong[q.id] || {}).wrongCount || 0) + 1,
        });
      } else if (d.wrong[q.id] && q._fromReview) {
        delete d.wrong[q.id];
      }
      const ids = Object.keys(d.wrong); // 오답노트는 최근 400문제까지
      if (ids.length > 400) ids.slice(0, ids.length - 400).forEach(k => delete d.wrong[k]);
    }
    this.save();
  },
  streak() {
    const days = this.data.activeDays;
    let n = 0, cur = U.today();
    if (!days[cur]) cur = U.addDays(cur, -1);
    while (days[cur]) { n++; cur = U.addDays(cur, -1); }
    return n;
  },
  /* ----- SRS (라이트너 상자) ----- */
  SRS_INTERVALS: [0, 1, 2, 4, 7, 15, 30],
  srsAdd(word) {
    if (!this.data.srs[word]) this.data.srs[word] = { box: 0, due: U.today() };
  },
  srsGrade(word, known) {
    const s = this.data.srs[word] || { box: 0, due: U.today() };
    s.box = known ? Math.min(s.box + 1, this.SRS_INTERVALS.length - 1) : 0;
    s.due = U.addDays(U.today(), known ? this.SRS_INTERVALS[s.box] : 0);
    this.data.srs[word] = s;
    this.markActive();
    this.save();
  },
  srsDue() {
    const t = U.today();
    return Object.keys(this.data.srs).filter(w => this.data.srs[w].due <= t);
  },
};
Store.load();
window.Cloud = window.Cloud || { enabled: true, user: null, profile: null, links: [] }; // cloud.js 에서 채움
// 시작 화면에서도 다크 모드 적용
document.documentElement.setAttribute('data-theme', Store.data.settings.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

/* ---------- 음성 (Web Speech API) ---------- */
const TTS = {
  voices: [],
  supported: 'speechSynthesis' in window,
  init() {
    if (!this.supported) return;
    const load = () => { this.allVoices = speechSynthesis.getVoices(); this.voices = this.allVoices.filter(v => /^en[-_]/i.test(v.lang)); };
    this.allVoices = [];
    load();
    speechSynthesis.onvoiceschanged = load;
  },
  pickVoice(alt = 0, accent) {
    const s = Store.data.settings;
    const acc = (accent || s.accent || 'en-US').toLowerCase().replace('_', '-');
    if (acc.startsWith('ko')) {
      return this.allVoices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith('ko')) || null;
    }
    let pool = this.voices.filter(v => v.lang.toLowerCase().replace('_', '-') === acc);
    if (!pool.length) pool = this.voices.filter(v => v.lang.toLowerCase().startsWith('en'));
    if (!pool.length) return null;
    if (s.voice && alt === 0 && !accent) {
      const chosen = this.voices.find(v => v.name === s.voice);
      if (chosen) return chosen;
    }
    // 자연스러운 음성 우선(Google / Natural / Premium)
    pool = pool.slice().sort((a, b) => (/(natural|google|premium|enhanced)/i.test(b.name) ? 1 : 0) - (/(natural|google|premium|enhanced)/i.test(a.name) ? 1 : 0));
    return pool[alt % pool.length];
  },
  stop() { if (this.supported) speechSynthesis.cancel(); },
  /** text 하나 읽기 */
  speak(text, opts = {}) {
    return this.seq([{ text, voice: opts.voice || 0, accent: opts.accent }], opts);
  },
  /** 여러 줄을 순서대로. lines: [{text, voice:번호, accent, pause}] */
  seq(lines, opts = {}) {
    if (!this.supported) { U.toast('이 브라우저는 음성 재생을 지원하지 않아요 (Chrome/Edge/Safari 권장)'); return Promise.resolve(); }
    this.stop();
    const rate = opts.rate || Store.data.settings.rate || 0.9;
    return new Promise(resolve => {
      let i = 0;
      const next = () => {
        if (i >= lines.length) { resolve(); return; }
        const ln = lines[i++];
        if (!ln.text) { setTimeout(next, ln.pause || 400); return; }
        const u = new SpeechSynthesisUtterance(ln.text);
        const v = this.pickVoice(ln.voice || 0, ln.accent);
        if (v) { u.voice = v; u.lang = v.lang; }
        else if (ln.accent && ln.accent.startsWith('ko')) u.lang = 'ko-KR';
        else u.lang = 'en-US';
        u.rate = rate;
        u.onend = () => setTimeout(next, ln.pause ?? 350);
        u.onerror = () => setTimeout(next, 50);
        speechSynthesis.speak(u);
      };
      next();
    });
  },
};
TTS.init();

/* 전역 위임: data-say 속성을 가진 버튼은 클릭 시 읽어줌 */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (b) { e.preventDefault(); e.stopPropagation(); TTS.speak(b.getAttribute('data-say')); }
});
function sayBtn(text, title = '듣기') {
  return `<button class="speak" data-say="${U.esc(text)}" title="${title}" aria-label="${title}">🔊</button>`;
}
