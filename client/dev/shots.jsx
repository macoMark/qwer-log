// 저장할 이미지 시험. /shots-dev.html?case=L23|Few|Many : 모두 만들어 window.shots에 담는다
import '../src/recap26/recap26.css';
import { shoot, startShots } from '../src/recap26/save';
import { createRoot } from 'react-dom/client';
import { createElement } from 'react';
import { buildRecap } from '../src/recap26/calc';
import rows from 'virtual:events26';

const q = new URLSearchParams(location.search), c = q.get('case') || 'L23';
const find = s => { const [d, t = ''] = s.split(' '); return rows.find(e => e.date.endsWith(d) && e.title.includes(t)).id; };
const L23 = ['03-20', '03-21', '04-05', '04-19', '04-25', '04-27', '05-02 사전', '05-06', '05-15', '05-17 연세', '05-21 경성', '05-23 PEAK', '06-06 Weverse', '07-31', '08-08', '08-14', '09-12', '09-13', '09-19', '10-17', '11-20', '11-22', '12-22'];
const ids = c === 'Many' ? rows.map(e => e.id) : c === 'Few' ? [find('09-12')] : c === 'L23' ? L23.map(find) : c.split(',').map(Number);
const d = buildRecap(rows, ids, { sido: '서울', name: '서초구', lat: 37.483574, lng: 127.032661 });
const plan = startShots(d);
plan.stop();
const uri = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });
window.list = plan.list.map(s => s.id);
// 캔버스 결과
window.make = async id => {
  const s = plan.list.find(p => p.id === id), t = performance.now(), b = await shoot(s.C, d, s.page);
  return { ms: Math.round(performance.now() - t), kb: Math.round(b.size / 1024), uri: await uri(b) };
};
// 같은 카드를 화면에 그대로
window.show = id => {
  const s = plan.list.find(p => p.id === id), box = document.getElementById('root');
  box.className = 'r26 r26-still';
  box.style.display = 'block';
  createRoot(box).render(createElement(s.C, { d, still: true, page: s.page }));
};
// 리캡을 보는 동안처럼 천천히: 카드를 하나씩 지난 것으로 하고 화면이 얼마나 끊기는지 잰다
window.slow = async () => {
  const p = startShots({ ...d }), gaps = [], t0 = performance.now();
  let last = t0, on = true;
  const tick = t => { gaps.push([t - last, p.list.find(s => !s.file)?.id]); last = t; if (on) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  for (const c of new Set(p.list.map(s => s.card))) p.passed(c);
  while (!p.done) await new Promise(r => setTimeout(r, 50));
  on = false;
  const ms = Math.round(performance.now() - t0), n = p.list.length, dist = p.list.find(s => s.id === 'distance'), url = dist?.url;
  if (dist) { p.passed('distance'); while (!dist.file && !dist.failed) await new Promise(r => setTimeout(r, 50)); }
  const redo = dist && url !== dist.url && p.list.filter(s => s.file).length === n;
  p.stop();
  gaps.sort((a, b) => b[0] - a[0]);
  return { ms, n, redo, over50: gaps.filter(g => g[0] > 50).length, worst: gaps.slice(0, 12).map(g => Math.round(g[0]) + ' ' + g[1]) };
};
