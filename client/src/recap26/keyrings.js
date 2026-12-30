// 키링마다 [넘어야 하는 횟수, 문구, 그림 버전, 문구 색]. 가장 높은 단계 하나만 준다. 모두 갔으면 all 문구를 쓴다
// 그림 버전: '' 기본, -g 반짝이, -p 핑크 반짝이, -a 올출. 단계가 많은 키링은 그림 하나를 두 단계가 같이 쓰고 문구 색으로 구분한다
const HOW = { 여러번: 5, 많이: 1, '꽤 많이': 4, '진짜 많이': 3, '두 번': 5 };
const kind = (name, steps = [], { verb = '감', first = `${name} ${verb}`, all = `${name} 올출` } = {}) => ({
  steps: [[1, first, '', 0], ...steps.map(([n, how, ver]) => [n, `${name} ${how} ${verb}`, ver, HOW[how]])], all,
});
const twice = [[2, '여러번', '-g']];
// 전체가 15번 안팎이거나 더 많은 키링. 2025년 출석 분포를 보고 단계마다 받는 팬이 고르게 줄도록 정했다
const five = (a, b, c, d) => [[a, '여러번', ''], [b, '많이', '-g'], [c, '꽤 많이', '-g'], [d, '진짜 많이', '-p']];
const FAR = { first: '먼 지역도 감', all: null };
export const KEY = {
  home: kind('앵콜콘', [[2, '두 번', '-g']]),
  launcher: kind('로켓런처'),
  guitar: kind('락페', twice),
  wrist: kind('페스티벌', five(3, 6, 10, 14)),
  cap: kind('대학축제', [[2, '여러번', ''], [4, '많이', '-g'], [7, '꽤 많이', '-p']]),
  suitcase: kind('해외', five(2, 5, 10, 18), { first: '해외도 감' }),
  album: kind('팬싸', five(3, 6, 9, 12)),
  camera: kind('사녹', twice),
  burger: kind('사녹', [], { first: '유일한 햄부기 사녹', all: null }),
  tv: kind('본방', [[3, '여러번', '-g']], { verb: '봄', all: '본방 다 봄' }),
  mega: kind('자체 이벤트', twice),
  jeju: kind('제주', [], { first: '낭만의 제주', all: null }),
  cake: kind('생일카페', twice),
  bag: kind('팝업', twice),
  clover: kind('추첨 오프', five(3, 5, 10, 15)),
  pad: kind('게임 행사', twice),
  cal: kind('평일', five(5, 10, 18, 30), { verb: '출석', first: '평일도 출석', all: null }),
  bus: kind('먼 지역', five(3, 5, 8, 11), FAR),
  busFar: kind('먼 지역', five(5, 10, 18, 30), FAR), // 수도권 밖에 살면 먼 지역 일정이 50번 넘게 있다
  two: kind('두 탕', [[3, '여러번', '-g'], [5, '많이', '-p']], { verb: '뜀', first: '하루 두 탕', all: null }),
};
// 오프 횟수: 1번은 별, 10번부터는 10단위 숫자. [그림, 넘어야 하는 횟수, 문구, 색]
export const CNT = [
  ['star', 1, '큐떱 봄', 0], ['n10', 10, '큐떱 많이 봄', 1], ['n20', 20, '큐떱 많이 봄', 1], ['n30', 30, '큐떱 꽤 많이 봄', 4], ['n40', 40, '큐떱 꽤 많이 봄', 4],
  ['n50-p', 50, '큐떱 진짜 많이 봄', 3], ['n60-p', 60, '큐떱 진짜 많이 봄', 3], ['n70-p', 70, '고인물', 5], ['n80-p', 80, '고인물', 5], ['n90-p', 90, '고인물', 5],
  ['n100-p', 100, '쌉고인물', 2], ['n110-a', 110, '쌉고인물', 2],
];
// 문구 배경과 글자 색. 키링의 tone으로 고른다: 1번 이상, 많이, 전부, 진짜 많이, 꽤 많이, 여러번과 고인물
export const TONE = [['#ffffff', '#17131a'], ['#17131a', '#ffffff'], ['#ffd21f', '#17131a'], ['#ff8fbd', '#17131a'], ['#b9e34a', '#17131a'], ['#7cc8ff', '#17131a']];
