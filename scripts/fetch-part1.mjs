// Part 1 사진 내려받기: PIXABAY_API_KEY 환경 변수가 필요해요.
//   node scripts/fetch-part1.mjs "office worker typing" 20   → img/p1/cand/ 에 후보 저장 + 목록 출력
import fs from 'node:fs';
const key = process.env.PIXABAY_API_KEY;
if (!key) { console.error('PIXABAY_API_KEY 환경 변수가 없어요.'); process.exit(1); }
const [q, n = '20'] = process.argv.slice(2);
const url = `https://pixabay.com/api/?key=${encodeURIComponent(key)}&q=${encodeURIComponent(q)}&image_type=photo&orientation=horizontal&safesearch=true&per_page=${Math.min(200, Math.max(3, +n))}`;
const r = await fetch(url);
if (!r.ok) { console.error('Pixabay 오류', r.status, await r.text()); process.exit(1); }
const { hits } = await r.json();
fs.mkdirSync('img/p1/cand', { recursive: true });
for (const h of hits) {
  const f = `img/p1/cand/px${h.id}.jpg`;
  if (!fs.existsSync(f)) fs.writeFileSync(f, Buffer.from(await (await fetch(h.webformatURL)).arrayBuffer()));
  console.log(f, h.pageURL, h.tags);
}
