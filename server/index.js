// 로컬 / 자체 서버 실행용 진입점 (Vercel 에서는 api/index.js 를 쓴다).
// API + 공개 정적 파일을 함께 서빙한다. 회원 전용 콘텐츠(js/data)는 정적으로 내보내지 않는다.
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import app from './app.js';
import { getDb } from './db.js';
import { PUBLIC_FILES, isPrivate } from './static.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = process.env.PORT || 3000;

const web = express();
web.use(app);
web.use((req, res, next) => {
  const top = req.path.split('/')[1] || 'index.html';
  if (isPrivate(req.path) || !PUBLIC_FILES.includes(top)) return res.status(404).send('Not found');
  next();
});
web.use(express.static(root, { index: 'index.html' }));

getDb()
  .then((db) => web.listen(PORT, () => console.log(`TOEIC King http://localhost:${PORT} (db: ${db.kind})`)))
  .catch((e) => {
    console.error('DB 초기화 실패:', e);
    process.exit(1);
  });
