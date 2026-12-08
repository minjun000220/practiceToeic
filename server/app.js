// TOEIC King API (Express)
//  - 아이디/비밀번호 회원가입·로그인 (JWT 를 httpOnly 쿠키에 저장)
//  - 학생 → 강사 친구 요청, 강사 수락/거절
//  - 학습 기록 동기화, 강사의 학생 진도 조회
//  - 회원 전용 학습 콘텐츠(js/data/*.js) 제공: 로그인하지 않으면 받을 수 없다.
import express from 'express';
import cookieParser from 'cookie-parser';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getDb, DATA_DIR, DATABASE_URL } from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CONTENT_DIR = path.resolve(__dirname, '../js/data');

// JWT 비밀키
//  1) JWT_SECRET 환경변수 (권장)
//  2) Postgres 사용 시: DB 접속 주소에서 파생 (서버리스라 파일 저장 불가)
//  3) 로컬 SQLite: data 폴더에 한 번 만들어 저장
function loadSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  if (DATABASE_URL) return crypto.createHash('sha256').update(`toeic-practice-v2:${DATABASE_URL}`).digest('hex');
  const file = path.join(DATA_DIR, '.jwt_secret');
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8');
  const s = crypto.randomBytes(48).toString('hex');
  fs.writeFileSync(file, s, { mode: 0o600 });
  return s;
}
const SECRET = loadSecret();
const COOKIE = 'toeic_sid'; // 이전(오픽 DB와 섞였던) 로그인 쿠키는 무효

export const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '4mb' }));
app.use(cookieParser());

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// 모든 라우트는 async: 에러를 Express 에러 핸들러로 넘긴다.
const routes = express.Router();
for (const m of ['get', 'post', 'put', 'patch', 'delete']) {
  const orig = routes[m].bind(routes);
  routes[m] = (p, ...handlers) =>
    orig(p, ...handlers.map((h) => (req, res, next) => Promise.resolve(h(req, res, next)).catch(next)));
}

// API 응답은 브라우저·CDN 에 캐시하지 않는다.
app.use('/api', (_req, res, next) => {
  res.set('Cache-Control', 'private, no-store');
  next();
});

// 최고 관리자 계정: 비밀번호는 코드에 두지 않고 서버 환경 변수(ADMIN_PASSWORD)로만 받아요.
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'minjun0220';
let adminReady = null;
async function ensureAdmin(db) {
  const pw = process.env.ADMIN_PASSWORD, hash = process.env.ADMIN_PASSWORD_HASH;
  const u = await db.get('SELECT * FROM toeic_users WHERE lower(username) = lower(?)', ADMIN_USERNAME);
  if (u && Number(u.is_admin)) return; // 이미 관리자 (비밀번호를 바꿨어도 덮어쓰지 않음)
  if (!pw && !hash) { console.warn('ADMIN_PASSWORD 환경 변수가 없어 관리자 계정을 만들지 않았어요.'); return; }
  const ph = hash || await bcrypt.hash(pw, 10);
  if (u) {
    // 같은 아이디로 가입된 일반 계정이 있으면 관리자로 바꾸고 비밀번호를 환경 변수 값으로 바꿈
    await db.run("UPDATE toeic_users SET is_admin = 1, status = 'active', role = 'teacher', password_hash = ? WHERE id = ?", ph, u.id);
  } else {
    await db.run("INSERT INTO toeic_users (role, username, password_hash, name, status, is_admin) VALUES ('teacher', ?, ?, '관리자', 'active', 1)", ADMIN_USERNAME, ph);
  }
}

// 요청마다 DB 준비
app.use('/api', async (req, _res, next) => {
  try {
    req.db = await getDb();
    if (!adminReady) adminReady = ensureAdmin(req.db).catch((e) => { adminReady = null; throw e; });
    await adminReady;
    next();
  } catch (e) {
    console.error('DB 연결 실패:', e);
    next(new HttpError(503, '데이터베이스에 연결하지 못했어요. 서버 설정(DATABASE_URL)을 확인해 주세요.'));
  }
});

// role: student · teacher · admin(최고 관리자)   status: active · pending(승인 대기) · rejected
const isAdmin = (u) => !!(u && Number(u.is_admin));
const publicUser = (u) => u && { id: u.id, role: isAdmin(u) ? 'admin' : u.role, username: u.username, name: u.name, status: u.status || 'active' };
const str = (v, max = 20000) => (typeof v === 'string' ? v.slice(0, max) : '');
const parse = (s) => { try { return JSON.parse(s); } catch { return null; } };

function setSession(req, res, user) {
  const token = jwt.sign({ uid: user.id }, SECRET, { expiresIn: '30d' });
  res.cookie(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: req.secure,
    maxAge: 30 * 24 * 3600 * 1000,
    path: '/',
  });
}

async function currentUser(req) {
  const token = req.cookies[COOKIE];
  if (!token) return null;
  try {
    const { uid } = jwt.verify(token, SECRET);
    return (await req.db.get('SELECT * FROM toeic_users WHERE id = ?', uid)) || null;
  } catch {
    return null;
  }
}

async function auth(req, _res, next) {
  const user = await currentUser(req);
  if (!user) throw new HttpError(401, '로그인이 필요해요.');
  req.user = user;
  next();
}

function teacherOnly(req, _res, next) {
  if (req.user.role !== 'teacher') throw new HttpError(403, '강사만 할 수 있어요.');
  next();
}

// 승인된 계정만 (관리자 승인 대기 중인 강사는 학습 자료·친구 기능 사용 불가)
function activeOnly(req, _res, next) {
  const st = req.user.status || 'active';
  if (st === 'pending') throw new HttpError(403, '관리자 승인을 기다리는 중이에요.');
  if (st !== 'active') throw new HttpError(403, '가입이 승인되지 않은 계정이에요.');
  next();
}

function adminOnly(req, _res, next) {
  if (!isAdmin(req.user)) throw new HttpError(403, '관리자만 할 수 있어요.');
  next();
}

// ---------- 회원 ----------
routes.post('/auth/signup', async (req, res) => {
  const role = req.body.role === 'teacher' ? 'teacher' : 'student';
  const username = str(req.body.username, 40).trim();
  const name = str(req.body.name, 40).trim();
  const password = str(req.body.password, 200);
  if (!/^[a-zA-Z0-9_.-]{3,30}$/.test(username)) throw new HttpError(400, '아이디는 영문/숫자 3~30자로 입력해 주세요.');
  if (username.toLowerCase() === ADMIN_USERNAME.toLowerCase()) throw new HttpError(409, '이미 사용 중인 아이디예요.');
  if (!name) throw new HttpError(400, '이름을 입력해 주세요.');
  if (password.length < 6) throw new HttpError(400, '비밀번호는 6자 이상이어야 해요.');
  if (await req.db.get('SELECT 1 AS x FROM toeic_users WHERE lower(username) = lower(?)', username)) {
    throw new HttpError(409, '이미 사용 중인 아이디예요.');
  }
  const hash = await bcrypt.hash(password, 10);
  // 강사는 관리자 승인 후 사용 가능, 학생은 바로 사용
  const user = await req.db.get(
    'INSERT INTO toeic_users (role, username, password_hash, name, status) VALUES (?, ?, ?, ?, ?) RETURNING *',
    role, username, hash, name, role === 'teacher' ? 'pending' : 'active',
  );
  setSession(req, res, user);
  res.json({ user: publicUser(user) });
});

routes.post('/auth/login', async (req, res) => {
  const user = await req.db.get('SELECT * FROM toeic_users WHERE lower(username) = lower(?)', str(req.body.username, 40).trim());
  if (!user || !(await bcrypt.compare(str(req.body.password, 200), user.password_hash))) {
    throw new HttpError(401, '아이디 또는 비밀번호가 올바르지 않아요.');
  }
  setSession(req, res, user);
  res.json({ user: publicUser(user) });
});

routes.post('/auth/logout', async (_req, res) => {
  res.clearCookie(COOKIE, { path: '/' });
  res.json({ ok: true });
});

routes.get('/auth/me', async (req, res) => {
  res.json({ user: publicUser(await currentUser(req)) || null });
});

routes.patch('/auth/me', auth, async (req, res) => {
  const name = str(req.body.name, 40).trim();
  if (!name) throw new HttpError(400, '이름을 입력해 주세요.');
  await req.db.run('UPDATE toeic_users SET name = ? WHERE id = ?', name, req.user.id);
  res.json({ user: publicUser({ ...req.user, name }) });
});

routes.post('/auth/password', auth, async (req, res) => {
  const next = str(req.body.next, 200);
  if (!(await bcrypt.compare(str(req.body.current, 200), req.user.password_hash))) throw new HttpError(400, '현재 비밀번호가 맞지 않아요.');
  if (next.length < 6) throw new HttpError(400, '새 비밀번호는 6자 이상이어야 해요.');
  await req.db.run('UPDATE toeic_users SET password_hash = ? WHERE id = ?', await bcrypt.hash(next, 10), req.user.id);
  res.json({ ok: true });
});

// ---------- 친구 요청 (학생 → 강사) ----------
routes.get('/links', auth, activeOnly, async (req, res) => {
  const u = req.user;
  const rows =
    u.role === 'teacher'
      ? await req.db.all(`
          SELECT l.id, l.status, l.message, l.created_at, l.accepted_at, l.student_id, l.teacher_id,
                 s.name AS other_name, s.username AS other_username, d.summary, d.updated_at AS synced_at
          FROM toeic_links l JOIN toeic_users s ON s.id = l.student_id
          LEFT JOIN toeic_userdata d ON d.user_id = l.student_id
          WHERE l.teacher_id = ? AND l.status <> 'rejected'
          ORDER BY CASE WHEN l.status = 'pending' THEN 0 ELSE 1 END, s.name`, u.id)
      : await req.db.all(`
          SELECT l.id, l.status, l.message, l.created_at, l.accepted_at, l.student_id, l.teacher_id,
                 t.name AS other_name, t.username AS other_username
          FROM toeic_links l JOIN toeic_users t ON t.id = l.teacher_id
          WHERE l.student_id = ?
          ORDER BY l.created_at DESC`, u.id);
  for (const r of rows) {
    // 수락한 학생의 진도만 강사에게 보여 준다.
    if ('summary' in r) r.summary = r.status === 'accepted' ? parse(r.summary) : null;
  }
  res.json({ links: rows });
});

routes.post('/links', auth, activeOnly, async (req, res) => {
  if (req.user.role !== 'student') throw new HttpError(403, '학생 계정만 강사에게 요청할 수 있어요.');
  const teacher = await req.db.get(
    "SELECT * FROM toeic_users WHERE lower(username) = lower(?) AND role = 'teacher' AND status = 'active' AND is_admin = 0",
    str(req.body.teacherUsername, 40).trim().replace(/^@/, ''),
  );
  if (!teacher) throw new HttpError(404, '해당 아이디의 강사를 찾을 수 없어요. 아이디를 다시 확인해 주세요.');
  const existing = await req.db.get('SELECT * FROM toeic_links WHERE teacher_id = ? AND student_id = ?', teacher.id, req.user.id);
  const message = str(req.body.message, 200);
  if (existing) {
    if (existing.status === 'accepted') throw new HttpError(409, '이미 연결된 강사예요.');
    await req.db.run("UPDATE toeic_links SET status = 'pending', message = ?, created_at = CURRENT_TIMESTAMP WHERE id = ?", message, existing.id);
  } else {
    await req.db.run('INSERT INTO toeic_links (teacher_id, student_id, message) VALUES (?, ?, ?)', teacher.id, req.user.id, message);
  }
  res.json({ ok: true, teacher: { name: teacher.name, username: teacher.username } });
});

routes.post('/links/:id/:action(accept|reject)', auth, activeOnly, teacherOnly, async (req, res) => {
  const link = await req.db.get('SELECT * FROM toeic_links WHERE id = ? AND teacher_id = ?', Number(req.params.id) || 0, req.user.id);
  if (!link) throw new HttpError(404, '요청을 찾을 수 없어요.');
  if (req.params.action === 'accept') {
    await req.db.run("UPDATE toeic_links SET status = 'accepted', accepted_at = CURRENT_TIMESTAMP WHERE id = ?", link.id);
  } else {
    await req.db.run("UPDATE toeic_links SET status = 'rejected' WHERE id = ?", link.id);
  }
  res.json({ ok: true });
});

routes.delete('/links/:id', auth, activeOnly, async (req, res) => {
  const link = await req.db.get('SELECT * FROM toeic_links WHERE id = ?', Number(req.params.id) || 0);
  if (!link || (link.teacher_id !== req.user.id && link.student_id !== req.user.id)) throw new HttpError(404, '연결을 찾을 수 없어요.');
  await req.db.run('DELETE FROM toeic_links WHERE id = ?', link.id);
  res.json({ ok: true });
});

// ---------- 학습 기록 동기화 ----------
routes.get('/data', auth, activeOnly, async (req, res) => {
  const row = await req.db.get('SELECT data, client_updated FROM toeic_userdata WHERE user_id = ?', req.user.id);
  res.json({ data: row ? parse(row.data) : null, updatedAt: row ? Number(row.client_updated) : 0 });
});

routes.put('/data', auth, activeOnly, async (req, res) => {
  const data = req.body.data && typeof req.body.data === 'object' ? JSON.stringify(req.body.data) : null;
  if (!data) throw new HttpError(400, '저장할 기록이 없어요.');
  const summary = JSON.stringify(req.body.summary && typeof req.body.summary === 'object' ? req.body.summary : {});
  const at = Math.max(0, Math.floor(Number(req.body.updatedAt) || Date.now()));
  await req.db.run(
    `INSERT INTO toeic_userdata (user_id, data, summary, client_updated, updated_at) VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
     ON CONFLICT (user_id) DO UPDATE SET data = excluded.data, summary = excluded.summary,
       client_updated = excluded.client_updated, updated_at = CURRENT_TIMESTAMP`,
    req.user.id, data, summary, at,
  );
  res.json({ ok: true });
});

// 강사: 수락한 학생의 진도 요약
routes.get('/students/:id/progress', auth, activeOnly, teacherOnly, async (req, res) => {
  const sid = Number(req.params.id) || 0;
  // 관리자는 모든 학생을 볼 수 있음
  const link = isAdmin(req.user)
    ? (await req.db.get("SELECT id FROM toeic_links WHERE student_id = ? AND status = 'accepted' ORDER BY id LIMIT 1", sid)) || { id: null }
    : await req.db.get("SELECT id FROM toeic_links WHERE teacher_id = ? AND student_id = ? AND status = 'accepted'", req.user.id, sid);
  if (!link) throw new HttpError(404, '연결된 학생이 아니에요.');
  const [student, row] = await Promise.all([
    req.db.get('SELECT * FROM toeic_users WHERE id = ?', sid),
    req.db.get('SELECT summary, updated_at FROM toeic_userdata WHERE user_id = ?', sid),
  ]);
  const summary = row ? parse(row.summary) : null;
  res.json({ student: publicUser(student), linkId: link.id, progress: summary && Object.keys(summary).length ? { ...summary, syncedAt: row.updated_at } : null });
});

// ---------- 최고 관리자 ----------
// 전체 강사(승인 상태 포함) · 학생 · 연결 · 학생 진도 요약
routes.get('/admin/overview', auth, adminOnly, async (req, res) => {
  const [users, links, data] = await Promise.all([
    req.db.all('SELECT id, role, username, name, status, is_admin, created_at FROM toeic_users ORDER BY created_at DESC'),
    req.db.all('SELECT id, teacher_id, student_id, status, message, created_at, accepted_at FROM toeic_links'),
    req.db.all('SELECT user_id, summary, updated_at FROM toeic_userdata'),
  ]);
  const sum = new Map(data.map((d) => [d.user_id, { ...(parse(d.summary) || {}), syncedAt: d.updated_at }]));
  res.json({
    users: users.filter((u) => !Number(u.is_admin)).map((u) => ({
      id: u.id, role: u.role, username: u.username, name: u.name, status: u.status || 'active', createdAt: u.created_at,
      summary: u.role === 'student' ? sum.get(u.id) || null : undefined,
    })),
    links,
  });
});

routes.post('/admin/users/:id/:action(approve|reject)', auth, adminOnly, async (req, res) => {
  const u = await req.db.get('SELECT * FROM toeic_users WHERE id = ?', Number(req.params.id) || 0);
  if (!u || isAdmin(u)) throw new HttpError(404, '회원을 찾을 수 없어요.');
  await req.db.run('UPDATE toeic_users SET status = ? WHERE id = ?', req.params.action === 'approve' ? 'active' : 'rejected', u.id);
  res.json({ ok: true });
});

// 회원 삭제 (연결·학습 기록도 함께 삭제됨)
routes.delete('/admin/users/:id', auth, adminOnly, async (req, res) => {
  const u = await req.db.get('SELECT * FROM toeic_users WHERE id = ?', Number(req.params.id) || 0);
  if (!u) throw new HttpError(404, '회원을 찾을 수 없어요.');
  if (isAdmin(u)) throw new HttpError(400, '관리자 계정은 삭제할 수 없어요.');
  await req.db.run('DELETE FROM toeic_links WHERE teacher_id = ? OR student_id = ?', u.id, u.id);
  await req.db.run('DELETE FROM toeic_userdata WHERE user_id = ?', u.id);
  await req.db.run('DELETE FROM toeic_users WHERE id = ?', u.id);
  res.json({ ok: true });
});

// ---------- 회원 전용 학습 콘텐츠 ----------
const contentCache = new Map();
routes.get('/content/:name', auth, activeOnly, async (req, res) => {
  const m = /^([a-z0-9]+)\.js$/.exec(req.params.name);
  if (!m) throw new HttpError(404, 'Not found');
  let body = contentCache.get(m[1]);
  if (body === undefined) {
    try { body = fs.readFileSync(path.join(CONTENT_DIR, `${m[1]}.js`), 'utf8'); } catch { body = null; }
    contentCache.set(m[1], body);
  }
  if (body == null) throw new HttpError(404, 'Not found');
  res.type('application/javascript').send(body);
});

routes.get('/health', async (req, res) => {
  await req.db.get('SELECT 1 AS x');
  res.json({ ok: true, db: req.db.kind });
});

app.use('/api', routes);
app.use('/api', (_req, _res, next) => next(new HttpError(404, 'Not found')));

app.use((err, _req, res, _next) => {
  const status = err.status || (err.type === 'entity.too.large' ? 413 : 500);
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status === 500 ? '서버 오류가 발생했어요.' : status === 413 ? '기록이 너무 커서 저장하지 못했어요.' : err.message });
});

export default app;
