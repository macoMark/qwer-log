// node --test client/test/recap26.test.mjs : 리캡 계산이 확정한 규칙대로 나오는지 확인한다
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { buildRecap, streak, cityOf } from '../src/recap26/calc.js';

const E = createRequire(import.meta.url)('../../server/data/qwer_schedule_2026.js').map((e, i) => ({ ...e, id: i + 1, tags: JSON.stringify(e.tags) }));
const HOME = { sido: '서울', name: '서초구', lat: 37.483574, lng: 127.032661 };
const pick = list => list.map(q => {
  const [d, t = ''] = q.split(' '), m = E.filter(e => e.date.endsWith(d) && e.title.includes(t));
  assert.equal(m.length, 1, q);
  return m[0].id;
});
const L23 = pick(['03-20', '03-21', '04-05', '04-19', '04-25', '04-27', '05-02 사전', '05-06', '05-15', '05-17 연세', '05-21 경성', '05-23 PEAK', '06-06 위버스콘', '07-31', '08-08', '08-14', '09-12', '09-13', '09-19', '10-17', '11-20', '11-22', '12-22']);
const run = (ids, home = HOME) => buildRecap(E, ids, home);
const names = d => d.keys.map(k => `${k.label} ${k.crit}`);

test('23번 간 팬: 시안과 같은 숫자', () => {
  const d = run(L23);
  assert.deepEqual([d.n, d.hours, d.rate, d.bestMonth, d.streak.length, d.types.title, d.types.n], [23, 26, 32, { m: 5, n: 6 }, 4, '페스티벌', 9]);
  assert.deepEqual([...d.cities].sort(), ['서울', '창원', '부산', '전주', '도쿄', '인천', '진주', '고양', '과천'].sort());
  assert.deepEqual(names(d), ['큐떱 많이 봄 오프 총 23번', '앵콜콘 두 번 감 2번', '로켓런치 올출 2번 모두', '락페 여러번 감 4번', '페스티벌 많이 감 9번', '대학축제 여러번 감 3번', '해외도 감 1번', '사녹 감 1번', '자체 이벤트 감 1번', '추첨 오프 여러번 감 4번', '게임 행사 감 1번', '시구 봄 1번', '평일 여러번 출석 9번', '먼 지역 많이 감 5번']);
});

test('1번 간 팬', () => {
  const d = run(pick(['09-12']));
  assert.deepEqual([d.n, d.hours, d.rate, d.km, d.streak.length, d.fan.key], [1, 3, 1, 24, 1, 'few']);
  assert.deepEqual(d.fan.rows, [['첫 만남', '9월 12일'], ['그날의 오프', '콘서트'], ['그날의 요일', '토요일']]);
  assert.deepEqual(names(d), ['큐떱 봄 오프 총 1번', '로켓런치 감 1번']);
});

test('모두 간 팬', () => {
  const d = run(E.map(e => e.id));
  assert.deepEqual([d.n, d.hours, d.rate, d.km, d.streak.length, d.cities.length, d.keys.length, d.types.n], [114, 115, 100, 105276, 114, 32, 22, 27]);
  assert.deepEqual(d.fan.rows, [['만난 횟수', '114번'], ['가장 오래 못 본 기간', '41일'], ['한 달 최고 기록', '34번']]);
  assert.deepEqual(names(d), ['쌉고인물 오프 총 114번', '모든 달 출석 개근상', '앵콜콘 올출 3번 모두', '로켓런치 올출 2번 모두', '락페 올출 5번 모두', '페스티벌 올출 18번 모두', '대학축제 올출 9번 모두', '해외 올출 27번 모두', '팬싸 올출 17번 모두', '사녹 올출 4번 모두', '유일한 햄부기 사녹 행복해져라 사녹', '본방 다 봄 7번 모두', '자체 이벤트 올출 3번 모두', '낭만의 제주 제주 버스킹', '생일카페 올출 5번 모두', '팝업 올출 4번 모두', '추첨 오프 올출 29번 모두', '게임 행사 올출 5번 모두', '시구 올출 2번 모두', '평일 진짜 많이 출석 47번', '먼 지역 진짜 많이 감 15번', '두 탕 많이 뜀 7번']);
});

test('일정마다 도시를 찾는다', () => E.filter(e => e.lat).forEach(e => assert.ok(cityOf(e), e.title)));

test('받을 수 있는 키링 그림이 모두 있다', () => {
  for (let n = 1; n <= E.length; n++) for (const k of run(E.slice(0, n).map(e => e.id)).keys) assert.ok(existsSync(new URL(`../public/assets/r26/${k.img}.webp`, import.meta.url)), k.img);
});

test('연속: 팬싸와 해외는 끊지 않는다', () => {
  const t = (on, ty) => streak(ty.map((type, i) => ({ type, i })), e => !!on[e.i]).join();
  assert.equal(t([1, 0, 1], ['festival', 'fansign', 'festival']), '0,2');
  assert.equal(t([1, 0, 1], ['festival', 'overseas', 'festival']), '0,2');
  assert.equal(t([1, 0, 1], ['festival', 'festival', 'festival']), '2');
  assert.equal(t([1, 1, 0, 1], ['fansign', 'overseas', 'festival', 'festival']), '0,1');
});

test('사는 곳을 안 고르면 거리와 장거리 키링, 고속도로 VIP가 없다', () => {
  const d = run(E.map(e => e.id), { none: true });
  assert.equal(d.hasDistance, false);
  assert.ok(!d.keys.some(k => k.img.startsWith('k-bus')));
  const road = E.filter(e => /부산|포항|원주|대전|세종/.test(e.location || '')).map(e => e.id);
  assert.equal(run(road).fan.key, 'bus');
  assert.notEqual(run(road, { none: true }).fan.key, 'bus');
});

test('비율이 같으면 해외, 팬싸 순서로 준다', () => {
  const T = t => E.filter(e => e.type === t).map(e => e.id);
  assert.equal(run([...T('overseas').slice(0, 14), ...T('univ_festival').slice(0, 7)]).fan.key, 'trip');
});

test('집 바로 옆만 다녀와도 0km가 아니다', () => {
  const song = { sido: '서울', name: '송파구', lat: 37.51461, lng: 127.10596 };
  assert.ok(run(pick(['05-11']), song).km >= 1);
});

test('먼 지역은 사는 권역을 뺀 나머지다', () => {
  const busan = { sido: '부산', name: '해운대구', lat: 35.1631, lng: 129.1635 };
  assert.ok(!run(pick(['05-21 경성']), busan).keys.some(k => k.img.startsWith('k-bus')));
  assert.ok(run(pick(['09-12']), busan).keys.some(k => k.img === 'k-bus'));
});

test('하루 두 탕: 음악중심 사녹과 미니 팬미팅은 하나', () => {
  const two = ids => run(ids).keys.find(k => k.img.startsWith('k-two'))?.img;
  assert.equal(two(pick(['05-02 사전', '05-02 미니'])), undefined);
  assert.equal(two(pick(['05-02 사전', '05-02 팬사인회'])), 'k-two');
  assert.equal(two(pick(['06-02 카페', '06-02 대학'])), undefined);
});

test('팬 유형은 위에서부터 하나', () => {
  const by = f => run(E.filter(f).map(e => e.id)).fan;
  assert.equal(by(e => e.type === 'overseas').key, 'trip');
  assert.equal(by(e => e.type === 'fansign').key, 'sign');
  assert.equal(by(e => e.type === 'univ_festival').key, 'univ');
  const first = new Map();
  E.filter(e => !['overseas', 'fansign', 'anniversary'].includes(e.type) && !e.tags.includes('live_ok')).forEach(e => first.has(e.date.slice(5, 7)) || first.set(e.date.slice(5, 7), e.id));
  assert.equal(run([...first.values()]).fan.key, 'medal');
});

test('어떤 조합이어도 빈 값이 나오지 않는다', () => {
  let s = 7;
  const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 3000; i++) {
    const p = rnd() ** 2, ids = E.filter(() => rnd() < p).map(e => e.id), d = run(ids, i % 5 ? HOME : { none: true });
    if (!ids.length) { assert.equal(d, null); continue; }
    assert.ok(!/undefined|NaN|null|Infinity/.test(JSON.stringify(d)), JSON.stringify(d));
    assert.equal(d.fan.rows.length, 3);
    assert.ok(d.fan.rows.every(r => r.every(Boolean)), JSON.stringify(d.fan));
    assert.ok(d.keys.length >= 1 && d.keys.length <= 22);
  }
});

test('출석률은 팬싸, 해외, 비공개 스케줄을 뺀 69개로 센다', () => {
  const T = f => E.filter(f).map(e => e.id), out = e => ['fansign', 'overseas'].includes(e.type) || /ASML/.test(e.title);
  assert.equal(T(e => !out(e)).length, 69);
  assert.equal(run(T(e => !out(e))).rate, 100);
  assert.equal(run(T(out)).rate, 0);
});

test('영상 목록의 일정이 모두 있다', async () => {
  const { videosOf } = await import('../src/videos.js');
  const all = E.map(e => [e, videosOf(e)]).filter(q => q[1].length);
  assert.equal(all.length, 105);
  assert.ok(all.every(([, v]) => v.every(q => /^[\w-]{11}(&t=\d+s)?$/.test(q.id)) && new Set(v.map(q => q.name)).size === v.length && new Set(v.map(q => q.id)).size === v.length));
  assert.deepEqual(videosOf(E.find(e => e.title.includes('컬투쇼'))).map(q => q.name), ['공식 영상', '직캠 영상 1', '직캠 영상 2', '직캠 영상 3']);
});

test('기념카페만 간 달이 있으면 개근상이 아니다', () => {
  const rest = pick(['01-01', '02-11', '03-29', '04-03', '05-12', '06-02 동아방송', '07-31', '08-08', '09-12', '11-22', '12-31']);
  assert.notEqual(run([...rest, ...pick(['10-18'])]).fan.key, 'medal');
  assert.equal(run([...rest, ...pick(['10-15 팝업'])]).fan.key, 'medal');
  assert.equal(run([...rest, ...pick(['10-15 팝업', '10-18'])]).fan.key, 'medal');
});

test('시구 키링: 야구, 배구, 둘 다', () => {
  const ball = (...q) => run(pick(q)).keys.filter(k => /시구/.test(k.label)).map(k => [k.img, k.label, k.crit].join()).join('|');
  assert.equal(ball('08-16'), 'k-baseball,시구 봄,1번');
  assert.equal(ball('12-22'), 'k-volleyball,시구 봄,1번');
  assert.equal(ball('08-16', '12-22'), 'k-balls,시구 올출,2번 모두');
  for (const k of ['baseball', 'volleyball', 'balls', 'medal']) assert.ok(existsSync(new URL(`../public/assets/r26/k-${k}.webp`, import.meta.url)), k);
});

test('개근상 키링은 기념카페만 간 달도 친다', () => {
  const rest = pick(['01-01', '02-11', '03-29', '04-03', '05-12', '06-02 동아방송', '07-31', '08-08', '09-12', '11-22', '12-31']);
  const medal = ids => run(ids).keys.some(k => k.img === 'k-medal');
  assert.equal(medal(rest), false);
  assert.equal(medal([...rest, ...pick(['10-18'])]), true);
  assert.equal(medal([...rest, ...pick(['10-15 팝업'])]), true);
});

test('키링 단계는 계획서의 횟수와 같다', async () => {
  const { KEY } = await import('../src/recap26/keyrings.js');
  const at = k => KEY[k].steps.map(q => q[0]).join();
  assert.deepEqual(Object.keys(KEY).map(k => `${k} ${at(k)}`), ['home 1,2', 'launcher 1', 'guitar 1,2', 'wrist 1,3,6,10,14', 'cap 1,2,4,7', 'suitcase 1,2,5,10,18', 'album 1,3,6,9,12', 'camera 1,2', 'burger 1', 'tv 1,3', 'mega 1,2', 'jeju 1', 'cake 1,2', 'bag 1,2', 'clover 1,3,5,10,15', 'pad 1,2', 'cal 1,5,10,18,30', 'bus 1,3,5,8,11', 'busFar 1,5,10,18,30', 'two 1,3,5']);
  for (const [k, q] of Object.entries(KEY)) for (const [, , ver] of [...q.steps, ...(q.all ? [[0, '', '-a']] : [])]) assert.ok(existsSync(new URL(`../public/assets/r26/k-${k.replace('Far', '')}${ver}.webp`, import.meta.url)), k + ver);
});

test('먼 지역은 수도권 밖에 살면 기준이 높다', () => {
  const busan = { sido: '부산', name: '해운대구', lat: 35.1631, lng: 129.1635 }, bus = (ids, h) => run(ids, h).keys.find(k => k.img.startsWith('k-bus')).label;
  const seoul = E.filter(e => /서울/.test(e.location || '') && e.lat && !e.tags.includes('live_ok')).slice(0, 5).map(e => e.id);
  assert.equal(bus(seoul, busan), '먼 지역 여러번 감');
  assert.equal(bus(E.filter(e => /부산|포항|원주|대전|세종|창원|전주/.test(e.location || '') && e.type !== 'overseas').slice(0, 5).map(e => e.id)), '먼 지역 많이 감');
});

test('사실상 스태프는 55번부터', () => {
  assert.notEqual(run(E.slice(0, 54).map(e => e.id)).fan.key, 'staff');
  assert.equal(run(E.slice(0, 55).map(e => e.id)).fan.key, 'staff');
});
