// 데이터베이스 어댑터
//  - DATABASE_URL / POSTGRES_URL 이 있으면 Postgres (Vercel + Neon 등 배포용)
//  - 없으면 로컬 SQLite 파일 (개발/자체 서버용, Node 22.13+ 내장 node:sqlite)
// 쿼리는 ? 자리표시자로 작성하고, 두 DB 에서 모두 동작하는 SQL 만 사용한다.
//
// 사용법: await db.all(sql, ...params) / db.get / db.run

import path from 'node:path';
import fs from 'node:fs';

export const DATABASE_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
export const DATA_DIR = process.env.DATA_DIR || path.resolve('data');

const PG_SCHEMA = `
CREATE TABLE IF NOT EXISTS toeic_users (
  id SERIAL PRIMARY KEY,
  role TEXT NOT NULL CHECK (role IN ('teacher','student')),
  username TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS toeic_users_username_lower ON toeic_users (lower(username));

CREATE TABLE IF NOT EXISTS toeic_links (
  id SERIAL PRIMARY KEY,
  teacher_id INTEGER NOT NULL REFERENCES toeic_users(id) ON DELETE CASCADE,
  student_id INTEGER NOT NULL REFERENCES toeic_users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','accepted','rejected')),
  message TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  accepted_at TIMESTAMPTZ,
  UNIQUE (teacher_id, student_id)
);
CREATE INDEX IF NOT EXISTS idx_toeic_links_student ON toeic_links(student_id);

CREATE TABLE IF NOT EXISTS toeic_userdata (
  user_id INTEGER PRIMARY KEY REFERENCES toeic_users(id) ON DELETE CASCADE,
  data TEXT NOT NULL DEFAULT '{}',
  summary TEXT NOT NULL DEFAULT '{}',
  client_updated BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
`;

// 나중에 추가된 컬럼 (기존 회원은 기본값 = 승인됨, 일반 회원)
//  status: active(승인됨) · pending(관리자 승인 대기 — 새로 가입한 강사) · rejected(승인 거절)
//  is_admin: 최고 관리자
const MIGRATIONS = [
  "ALTER TABLE toeic_users ADD COLUMN status TEXT NOT NULL DEFAULT 'active'",
  'ALTER TABLE toeic_users ADD COLUMN is_admin INTEGER NOT NULL DEFAULT 0',
];

const SQLITE_SCHEMA = PG_SCHEMA
  .replace(/SERIAL PRIMARY KEY/g, 'INTEGER PRIMARY KEY AUTOINCREMENT')
  .replace(/TIMESTAMPTZ/g, 'TEXT');

function toPg(sql) {
  let i = 0;
  return sql.replace(/\?/g, () => `$${++i}`);
}

async function makePg() {
  const { default: pg } = await import('pg');
  const local = /localhost|127\.0\.0\.1/.test(DATABASE_URL);
  const pool = new pg.Pool({
    connectionString: DATABASE_URL,
    ssl: local || /sslmode=disable/.test(DATABASE_URL) ? false : { rejectUnauthorized: false },
    max: 3,
  });
  await pool.query(PG_SCHEMA + MIGRATIONS.map((m) => m.replace('ADD COLUMN', 'ADD COLUMN IF NOT EXISTS')).join(';\n') + ';');
  return {
    kind: 'postgres',
    all: async (sql, ...p) => (await pool.query(toPg(sql), p)).rows,
    get: async (sql, ...p) => (await pool.query(toPg(sql), p)).rows[0],
    run: async (sql, ...p) => ({ changes: (await pool.query(toPg(sql), p)).rowCount }),
  };
}

async function makeSqlite() {
  const { DatabaseSync } = await import('node:sqlite');
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const raw = new DatabaseSync(path.join(DATA_DIR, 'toeic.db'));
  raw.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  raw.exec(SQLITE_SCHEMA);
  for (const sql of MIGRATIONS) {
    const [, table, col] = sql.match(/ALTER TABLE (\w+) ADD COLUMN (\w+)/);
    if (!raw.prepare(`PRAGMA table_info(${table})`).all().some((c) => c.name === col)) raw.exec(sql);
  }
  return {
    kind: 'sqlite',
    all: async (sql, ...p) => raw.prepare(sql).all(...p),
    get: async (sql, ...p) => raw.prepare(sql).get(...p),
    run: async (sql, ...p) => ({ changes: Number(raw.prepare(sql).run(...p).changes) }),
  };
}

let ready = null;
export function getDb() {
  if (!ready) {
    ready = (DATABASE_URL ? makePg() : makeSqlite()).catch((e) => {
      ready = null; // 다음 요청에서 다시 시도
      throw e;
    });
  }
  return ready;
}
