// 2026 리캡에 나오는 모든 숫자와 이름을 출석 기록으로 계산한다. 화면을 그리는 코드는 여기에 넣지 않는다
import { KEY, CNT } from './keyrings.js';
import { isPrivate } from '../components/eventTypes.js';

const live = e => e.tags.includes('live_ok'); // 라이브로 봐도 출석인 일정
const is = (...t) => e => t.includes(e.type);
const has = r => e => r.test(e.title);
const tagged = t => e => e.tags.includes(t);
const month = e => +e.date.slice(5, 7);
const dayNo = e => Date.parse(e.date) / 864e5;
const dow = e => new Date(e.date + 'T00:00:00Z').getUTCDay();
const weekday = e => dow(e) > 0 && dow(e) < 6;
const kday = e => `${month(e)}월 ${+e.date.slice(8, 10)}일`;
const DOW = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

export const TYPE_NAME = {
  concert: '콘서트', festival: '페스티벌', overseas: '해외', fansign: '팬싸인회', broadcast: '방송', univ_festival: '대학축제', sponsor: '행사',
  anniversary: '생일카페', self_planned: '자체 이벤트', popup: '팝업', awards: '시상식', individual: '개인 활동', showcase: '쇼케이스',
};

// 도시: [이름, 권역이나 나라, 장소에서 찾는 말]. 앞에서부터 찾는다
const CITY = [
  ['제주', '제주', /제주|서귀포/], ['가오슝', '대만', /가오슝/], ['타오위안', '대만', /타오위안/], ['타이베이', '대만', /타이베이/], ['마카오', '마카오', /마카오/],
  ['쿠알라룸푸르', '말레이시아', /쿠알라룸푸르/], ['홍콩', '홍콩', /홍콩/], ['후쿠오카', '일본', /후쿠오카/], ['오사카', '일본', /오사카/], ['도쿄', '일본', /도쿄/],
  ['요코하마', '일본', /요코하마/], ['싱가포르', '싱가포르', /싱가포르/], ['하노이', '베트남', /하노이/], ['방콕', '태국', /방콕/], ['라스베이거스', '미국', /라스베이거스/],
  ['인천', '수도권', /인천/], ['수원', '수도권', /수원/], ['고양', '수도권', /고양|일산/], ['과천', '수도권', /과천/], ['안성', '수도권', /안성/],
  ['원주', '강원', /원주/], ['대전', '충청', /대전/], ['세종', '충청', /세종/], ['전주', '전라', /전주/], ['영암', '전라', /영암/], ['여수', '전라', /여수/],
  ['창원', '경상', /창원/], ['포항', '경상', /포항/], ['경산', '경상', /경산/], ['부산', '경상', /부산/], ['진주', '경상', /진주/], ['서울', '수도권', /서울|여의도/],
];
const AREA = {
  서울: '수도권', 경기: '수도권', 인천: '수도권', 강원: '강원', 대전: '충청', 세종: '충청', 충북: '충청', 충남: '충청',
  전북: '전라', '광주 전남': '전라', 부산: '경상', 대구: '경상', 울산: '경상', 경북: '경상', 경남: '경상', 제주: '제주',
};
// 캐리어에 붙는 순서. 색과 모양이 비슷한 스티커가 붙어 있지 않게 정했다
const CITY_ORDER = ['서울', '창원', '부산', '타이베이', '전주', '도쿄', '인천', '싱가포르', '진주', '고양', '과천', '홍콩', '수원', '오사카', '포항', '하노이', '마카오', '원주', '후쿠오카', '쿠알라룸푸르', '영암', '대전', '방콕', '안성', '여수', '라스베이거스', '경산', '요코하마', '세종', '가오슝', '타오위안', '제주'];
const SEOUL = { lat: 37.5665, lng: 126.978 };

export const cityOf = e => (e.location && CITY.find(c => c[2].test(e.location))) || null;
// 장소가 적혀 있고 현장에 갔다고 볼 수 있는 일정
const went = e => !live(e) && e.lat != null && e.lng != null;

const arc = (a, b) => {
  const r = Math.PI / 180, x = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lng - a.lng) * r / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
};

// 집에서 나가 집으로 돌아오는 직선거리. 국내는 같은 날끼리, 해외는 3일 안에 이어진 일정끼리 한 번에 다녀온 것으로 묶는다
export function distance(list, home) {
  const at = list.filter(went), trips = [];
  for (const [g, gap] of [[at.filter(e => e.type !== 'overseas'), 0], [at.filter(is('overseas')), 3]]) {
    g.forEach((e, i) => (i && dayNo(e) - dayNo(g[i - 1]) <= gap ? trips.at(-1).push(e) : trips.push([e])));
  }
  return Math.round(trips.reduce((sum, t) => {
    const p = [home, ...t, home];
    return sum + p.slice(1).reduce((s, q, i) => s + arc(p[i], q), 0);
  }, 0));
}

const most = (list, key) => {
  const c = new Map();
  list.forEach(e => c.set(key(e), (c.get(key(e)) || 0) + 1));
  return [...c].sort((a, b) => b[1] - a[1] || (a[0] > b[0] ? 1 : -1))[0]; // 같으면 앞선 것
};
const uniq = a => [...new Set(a)];
const farthest = (list, from) => list.filter(went).reduce((m, e) => (!m || arc(from, e) > arc(from, m) ? e : m), null);

// 연속: 못 간 팬싸와 해외는 건너뛰고, 가면 센다. 그 밖의 일정을 못 가면 끊긴다. 가장 긴 기록이 여럿이면 나중 것
export function streak(events, on) {
  let cur = [], best = [];
  events.forEach((e, i) => {
    if (on(e)) {
      cur.push(i);
      if (cur.length >= best.length) best = [...cur];
    } else if (e.type !== 'fansign' && e.type !== 'overseas') cur = [];
  });
  return best;
}

// 종류마다 [이름, 일정 고르기]
const KEYS = far => [
  ['home', has(/ENCORE in 서울/)], ['launcher', has(/2ND WORLD TOUR 'ROCKATION' in 서울/)], ['guitar', tagged('rockfest')], ['wrist', is('festival')],
  ['cap', is('univ_festival')], ['suitcase', is('overseas')], ['album', e => e.type === 'fansign' || e.tags.includes('over_fansign')], ['camera', tagged('sanok')],
  ['burger', has(/'행복해져라' 사전녹화/)], ['tv', live], ['mega', e => e.type === 'self_planned' && !live(e)], ['jeju', has(/제주 버스킹/)], ['cake', is('anniversary')],
  ['bag', e => e.type === 'popup' || e.tags.includes('popup')], ['clover', tagged('draw')],
  ['pad', has(/TFT|지스타|Riot/)], ['ball', has(/시구/)], ['cal', e => weekday(e) && !live(e)], ['bus', far],
];

// 하루 두 탕: 온라인 본방, 며칠씩 여는 팝업과 생일카페는 빼고, 음악중심 사녹과 미니 팬미팅은 하나로 센다
function doubles(list) {
  const day = {};
  list.filter(e => !live(e) && e.type !== 'popup' && e.type !== 'anniversary'
    && !(/미니 팬미팅/.test(e.title) && list.some(o => o.date === e.date && /음악중심 사전녹화/.test(o.title))))
    .forEach(e => { day[e.date] = (day[e.date] || 0) + 1; });
  return Object.values(day).filter(n => n > 1).length;
}

// 받은 키링. 종류마다 가장 높은 버전 하나만 준다. 오프 횟수가 맨 앞, 개근상이 그다음이다
export function keyrings(list, events, far, metro) {
  const out = [], ONE = { jeju: '제주 버스킹', burger: '행복해져라 사녹' };
  const add = (k, n, all) => {
    const q = KEY[k === 'bus' && !metro ? 'busFar' : k], whole = q.all && n >= all;
    const [, label, ver, tone] = whole ? [0, q.all, '-a', 2] : q.steps.findLast(s => n >= s[0]);
    out.push({ img: 'k-' + k + ver, label, tone, crit: ONE[k] || n + (whole ? '번 모두' : '번'), wide: k === 'home' });
  };
  // 시구: 야구만 가면 야구공, 배구만 가면 배구공, 둘 다 가면 작은 공 두 개
  const ball = got => {
    const volley = got.filter(has(/GS칼텍스/)).length;
    if (volley && volley < got.length) out.push({ img: 'k-balls', label: '시구 올출', tone: 2, crit: got.length + '번 모두', wide: false });
    else out.push({ img: volley ? 'k-volleyball' : 'k-baseball', label: '시구 봄', tone: 0, crit: got.length + '번', wide: false });
  };
  for (const [k, pick] of KEYS(far)) {
    const got = list.filter(pick), n = got.length;
    if (n && k === 'ball') ball(got);
    else if (n) add(k, n, events.filter(pick).length);
  }
  const two = doubles(list);
  if (two) add('two', two);
  // 개근상 키링은 팬 유형과 달리 기념카페만 간 달도 출석으로 친다
  const months = uniq(list.map(month));
  if (uniq(events.map(month)).every(m => months.includes(m))) out.unshift({ img: 'k-medal', label: '모든 달 출석', tone: 2, crit: '개근상', wide: false });
  const c = CNT.findLast(q => list.length >= q[1]);
  if (c) out.unshift({ img: 'k-' + c[0], label: c[2], tone: c[3], crit: '오프 총 ' + list.length + '번', wide: false });
  return out;
}

const SHOW = ['concert', 'showcase', 'festival', 'univ_festival', 'self_planned', 'sponsor'];

// 팬 유형 하나와 카드에 적는 세 줄. 위에서부터 처음 맞는 유형을 준다
export function fanType(list, events, home, far, title) {
  const n = list.length, rate = (a, b) => (b ? a / b : 0), pct = a => Math.max(1, Math.round(a / n * 100)) + '%';
  const [bm, bn] = most(list, month), from = home.none ? SEOUL : home;
  if (n >= 55) {
    const d = uniq(list.map(dayNo)), gap = Math.max(...d.slice(1).map((v, i) => v - d[i]));
    return { key: 'staff', rows: [['만난 횟수', n + '번'], ['가장 오래 못 본 기간', gap + '일'], ['한 달 최고 기록', bn + '번']] };
  }
  // 개근: 기념카페(생일, 데뷔)만 간 달은 개근으로 치지 않는다
  const need = uniq(events.filter(e => !['overseas', 'fansign', 'anniversary'].includes(e.type) && !live(e)).map(month)), got = uniq(list.filter(e => e.type !== 'anniversary').map(month));
  if (need.every(m => got.includes(m))) {
    return { key: 'medal', rows: [['개근한 달', need.length + '개월'], ['한 달 평균', (n / need.length).toFixed(1).replace('.0', '') + '번'], ['제일 많이 만난 달', bm + '월']] };
  }
  const real = list.filter(e => !live(e));
  if (SHOW.every(t => real.some(is(t))) && real.some(tagged('sanok'))) {
    return { key: 'allround', rows: [['콘서트, 쇼케, 페벌, 대축, 사녹 등\n공연 유형 각 1회 이상 참석'], ['제일 많이 간 유형', title], ['가 본 오프 유형', uniq(list.map(e => e.type)).length + '가지']] };
  }
  const over = list.filter(is('overseas')), sign = list.filter(is('fansign')), road = home.none ? [] : list.filter(far), univ = list.filter(is('univ_festival')), work = real.filter(weekday);
  const all = f => events.filter(f).length;
  const top = [
    ['trip', over.length >= 3, rate(over.length, all(is('overseas'))) * 1.5],
    ['sign', sign.length >= 3, rate(sign.length, all(is('fansign'))) * 1.5],
    ['bus', road.length >= 4, Math.min(1, road.length / 15)],
    ['univ', univ.length >= 4, rate(univ.length, all(is('univ_festival')))],
    ['work', work.length >= 8, rate(work.length, all(e => weekday(e) && !live(e)))],
  ].filter(q => q[1]).reduce((m, q) => (m && q[2] < m[2] + 1e-9 ? m : q), null)?.[0];
  const city = e => (e ? cityOf(e)[0] : '');
  if (top === 'trip') return { key: top, rows: [['해외', over.length + '번'], ['다녀온 나라', uniq(over.filter(went).map(e => cityOf(e)[1])).length + '곳'], ['제일 먼 원정', city(farthest(over, from))]] };
  if (top === 'sign') return { key: top, rows: [['팬싸', sign.length + '번'], ['전체 중 팬싸', pct(sign.length)], ['팬싸 제일 많이 간 달', most(sign, month)[0] + '월']] };
  if (top === 'bus') return { key: top, rows: [['먼 지역 방문', road.length + '번'], ['찾아간 도시', uniq(road.map(city)).length + '곳'], ['제일 먼 곳', city(farthest(road, from))]] };
  if (top === 'univ') return { key: top, rows: [['대학축제', univ.length + '번'], ['첫 등교', univ[0].title.split(' ')[0]], ['제일 먼 캠퍼스', farthest(univ, from).title.split(' ')[0]]] };
  if (top === 'work') return { key: top, rows: [['평일에 만난 횟수', work.length + '번'], ['전체 중 평일', pct(work.length)], ['제일 자주 간 요일', DOW[most(work, dow)[0]]]] };
  if (n <= 3) return { key: 'few', rows: [['첫 만남', kday(list[0])], ['그날의 오프', TYPE_NAME[list[0].type]], ['그날의 요일', DOW[dow(list[0])]]] };
  if (bn / n >= 0.4) return { key: 'bolt', rows: [['몰아친 달', bm + '월'], ['그달에 만난 횟수', bn + '번'], ['전체 중', pct(bn)]] };
  const season = [['봄', [3, 4, 5]], ['여름', [6, 7, 8]], ['가을', [9, 10, 11]], ['겨울', [12, 1, 2]]].filter(s => s[1].some(m => got.includes(m))).map(s => s[0]);
  return { key: 'pace', rows: [['첫 만남', kday(list[0])], ['함께한 계절', season.length > 3 ? '사계절' : season.join(', ')], ['자주 만난 요일', DOW[most(list, dow)[0]]]] };
}

const tidy = e => ({ ...e, tags: Array.isArray(e.tags) ? e.tags : JSON.parse(e.tags || '[]'), runtime: Number(e.runtime) || 0 });
export const byDate = (a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id);

// rows: /api/events?year=2026 의 일정, ids: 출석한 일정 번호, home: loadHome()
export function buildRecap(rows, ids, home) {
  const events = rows.map(tidy).sort(byDate), on = new Set(ids), list = events.filter(e => on.has(e.id)), n = list.length;
  if (!n) return null;
  const area = home.none ? '' : AREA[home.sido];
  const far = e => !home.none && went(e) && e.type !== 'overseas' && cityOf(e)?.[1] !== area;
  const min = list.reduce((s, e) => s + e.runtime, 0);
  const count = {};
  list.forEach(e => { count[e.type] = (count[e.type] || 0) + 1; });
  const tn = Math.max(...Object.values(count)), types = Object.keys(TYPE_NAME).filter(t => count[t] === tn);
  const cities = uniq(list.filter(went).map(e => cityOf(e)?.[0]).filter(Boolean)).sort((a, b) => CITY_ORDER.indexOf(a) - CITY_ORDER.indexOf(b));
  const title = types.length > 2 ? '골고루' : types.map(t => TYPE_NAME[t]).join(', ');
  // 출석률에서는 팬싸, 해외, 비공개 스케줄을 뺀다
  const counted = events.filter(e => e.type !== 'fansign' && e.type !== 'overseas' && !isPrivate(e));
  const [bm, bn] = most(list, month), km = home.none || !cities.length ? 0 : Math.max(1, distance(list, home));
  return {
    n,
    hours: min ? Math.max(1, Math.round(min / 60)) : 0,
    // 출석판: 일정 하나에 구멍 하나. { m: 달, i: 그달의 몇 번째(0부터), on: 갔는지 }
    seats: events.map((e, k) => ({ m: month(e), i: events.slice(0, k).filter(q => month(q) === month(e)).length, on: on.has(e.id) })),
    rate: Math.round(counted.filter(e => on.has(e.id)).length / counted.length * 100),
    bestMonth: { m: bm, n: bn },
    streak: streak(events, e => on.has(e.id)), // seats의 몇 번째인지
    // 제일 많이 간 유형. 하나, 동점 둘, 셋 이상(골고루)
    types: { keys: types, names: types.map(t => TYPE_NAME[t]), n: tn, title },
    cities,
    km,
    // 다닌 거리는 출발지와 장소가 모두 있어야 나온다
    hasDistance: !home.none && cities.length > 0,
    fan: fanType(list, events, home, far, title),
    keys: keyrings(list, events, far, area === '수도권'),
  };
}
