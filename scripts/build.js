// Vercel 빌드: 공개해도 되는 파일만 public/ 으로 복사한다.
// 학습 콘텐츠(js/data/*)는 복사하지 않는다 → 로그인한 회원만 /api/content 로 받을 수 있다.
import fs from 'node:fs';
import path from 'node:path';
import { PUBLIC_FILES, isPrivate } from '../server/static.js';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(root, 'public');
fs.rmSync(out, { recursive: true, force: true });
let n = 0;
const copy = (rel) => {
  const src = path.join(root, rel);
  if (!fs.existsSync(src)) return;
  if (fs.statSync(src).isDirectory()) return fs.readdirSync(src).forEach((f) => copy(path.posix.join(rel, f)));
  if (isPrivate('/' + rel)) return;
  fs.mkdirSync(path.dirname(path.join(out, rel)), { recursive: true });
  fs.copyFileSync(src, path.join(out, rel));
  n++;
};
PUBLIC_FILES.forEach(copy);
console.log(`public/ 에 ${n}개 파일 복사 (회원 전용 콘텐츠 제외)`);
