// 개발할 때만 쓰는 시험 화면. 빌드에는 들어가지 않는다.
// /recap-dev.html?case=L23|Few|Many|Tie2|Tie5|None|(번호들 1,2,3) &card=month  그 카드부터 시작
import { createRoot } from 'react-dom/client';
import Player from '../src/recap26/Player';
import { buildRecap } from '../src/recap26/calc';
import rows from 'virtual:events26';

const q = new URLSearchParams(location.search), c = q.get('case') || 'L23';
const find = s => { const [d, t = ''] = s.split(' '); return rows.find(e => e.date.endsWith(d) && e.title.includes(t)).id; };
const SETS = {
  L23: ['03-20', '03-21', '04-05', '04-19', '04-25', '04-27', '05-02 사전', '05-06', '05-15', '05-17 연세', '05-21 경성', '05-23 PEAK', '06-06 Weverse', '07-31', '08-08', '08-14', '09-12', '09-13', '09-19', '10-17', '11-20', '11-22', '12-22'],
  Few: ['09-12'], Tie2: ['05-15', '05-17 연세', '04-25', '08-08', '04-27'], Tie5: ['09-12', '04-25', '05-15', '05-02 사전', '05-03'], None: ['05-03', '05-05'],
};
const ids = c === 'Many' ? rows.map(e => e.id) : SETS[c] ? SETS[c].map(find) : c.split(',').map(Number);
const home = q.get('home') === 'none' ? { none: true } : { sido: '서울', name: '서초구', lat: 37.483574, lng: 127.032661 };
const d = buildRecap(rows, ids, home);
window.recap = d;
const order = ['warp', 'song', 'count', 'month', 'type', 'city', 'distance', 'fan', 'gacha', 'keys', 'end', 'thanks', 'save'].filter(k => (k !== 'city' || d.cities.length) && (k !== 'distance' || d.hasDistance));
createRoot(document.getElementById('root')).render(<Player d={d} start={Math.max(0, order.indexOf(q.get('card')))} onClose={() => { document.title = '닫힘'; document.getElementById('root').hidden = true; }} />);
