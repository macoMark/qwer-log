// 팬 유형 11개의 이름, 그림, 카드 위쪽 배경. 어떤 유형인지와 아래 세 줄은 calc.js가 정한다
const stripe = (a, b, w = 18) => `repeating-linear-gradient(135deg, ${a} 0 ${w}px, ${b} ${w}px ${w * 2}px)`;
const bands = (a, b, w = 20) => `repeating-linear-gradient(90deg, ${a} 0 ${w}px, ${b} ${w}px ${w * 2}px)`;
const check = (a, b, w = 48) => `repeating-conic-gradient(${a} 0 25%, ${b} 0 50%) 0 0 / ${w}px ${w}px`;
const dots = (a, b, w = 30) => `radial-gradient(${b} 5px, transparent 5.6px) 0 0 / ${w}px ${w}px, linear-gradient(${a}, ${a})`;
const grid = (a, b, w = 28) => `linear-gradient(${b} 2px, transparent 2px) 0 0 / ${w}px ${w}px, linear-gradient(90deg, ${b} 2px, transparent 2px) 0 0 / ${w}px ${w}px, linear-gradient(${a}, ${a})`;

// size: 이름 글자 크기. 카드 폭에 맞춘다
export const FAN = {
  staff: { name: '사실상 스태프', size: 41, pic: 'x-pass', alt: '스태프 목걸이', bg: dots('#ffd21f', '#ffb800') },
  medal: { name: 'QWER 개근상', size: 41, pic: 'x-medal', alt: '개근상 메달', bg: check('#ff8fb8', '#ff9fc3') },
  allround: { name: '오프 올라운더', size: 41, pic: 'x-allround', alt: '육각형 판에 둘러 붙은 오프 물건들', bg: check('#4cc9b0', '#5fd4bc', 40) },
  trip: { name: '해외 원정대', size: 43, pic: 'x-trip', alt: '여행 가방과 비행기', bg: check('#ffb347', '#ffc266') },
  sign: { name: '팬싸 단골', size: 48, pic: 'x-autograph', alt: '사인지와 펜', bg: dots('#b79bff', '#a283f7') },
  bus: { name: '고속도로 VIP', size: 41, pic: 'x-bus', alt: '고속버스', bg: stripe('#9bd53a', '#8bc92a', 24) },
  univ: { name: '큐떱대 3학년', size: 43, pic: 'x-books', alt: '학사모와 책 3권', bg: grid('#ffe58a', '#ffd04a') },
  work: { name: '평일 출근 도장', size: 41, pic: 'x-stamp', alt: '출근 카드와 도장', bg: bands('#7cc8ff', '#6bbcf7') },
  few: { name: '소수정예', size: 48, pic: 'x-jar', alt: '유리 돔 안의 별', bg: dots('#ff9ec4', '#ff86b4') },
  bolt: { name: '벼락치기', size: 48, pic: 'x-bolt', alt: '번개', bg: stripe('#5b58d6', '#6865e2') },
  pace: { name: '마이페이스', size: 48, pic: 'x-turtle', alt: '태엽 거북이', bg: bands('#ffb3a0', '#ffa48e', 26) },
};
