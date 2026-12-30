export const F = v => Math.round(v * 10) / 10;

// 한 화면의 배치. 타공판 구멍마다 나무 막대를 박고 키링을 건다. 1개는 조금 크게, 4개까지 두 줄, 9개까지 한 줄에 3개씩
// hole: 구멍 간격, k: 키링 크기, gap: 줄 사이 구멍 수, side: 가운데에서 옆 칸까지 구멍 수, name과 crit: [글자 크기, 줄 높이]
export const board = n => {
  const [hole, k, cols, gap, side, name, crit] = n < 2 ? [36, 1.52, 1, 9, 0, [21, 29], [14, 21]] : n < 3 ? [28, 1.2, 2, 10, 4, [17, 23], [14, 21]] : n < 5 ? [31, 1.36, 2, 10, 4, [17, 23], [14, 21]] : [124 / 6, 0.92, 3, 11, 7, [17, 22], [14.5, 20]];
  const q = k * 120 / 320, rows = Math.ceil(n / cols), up = 0.27 * hole + 21 * q;
  const span = k * 187 + name[1] + crit[1] + 11; // 키링 하나와 글자까지의 높이
  const y0 = (rows > 2 ? 116 : 90) + ((rows > 2 ? 712 : 754) - (rows - 1) * gap * hole - span) / 2 + up;
  const spots = Array.from({ length: n }, (_, i) => {
    const r = Math.floor(i / cols), m = Math.min(cols, n - r * cols), c = i % cols;
    const x = m === 3 ? (c - 1) * side : m === 2 ? (c ? 1 : -1) * (cols === 3 ? 4 : side) : 0;
    return { x: 195 + x * hole, y: y0 + r * gap * hole };
  });
  const dot = 2.9 * hole / 26, at = `${F(195 - hole / 2 - Math.floor(195 / hole) * hole)}px ${F(y0 - hole / 2 - Math.floor(y0 / hole) * hole)}px / ${hole.toFixed(3)}px ${hole.toFixed(3)}px`;
  return {
    hole, k, q, up, name, crit, spots,
    wall: `radial-gradient(circle at 30% 12%, rgba(255,255,255,.75), transparent 60%), radial-gradient(circle at 50% 50%, #6d4215 ${F(dot)}px, transparent ${F(dot + 0.7)}px) ${at}, radial-gradient(circle at 53% 54%, rgba(255,244,220,.5) ${F(dot + 0.3)}px, transparent ${F(dot + 1.1)}px) ${at}, linear-gradient(160deg, #e9c893, #cf9f60)`,
  };
};

// 한 줄에 3개일 때는 긴 이름을 옆 칸과 겹치지 않게 줄인다. [글자 크기, 옆 여백]
export const fit = (text, px, n) => {
  const em = [...text].reduce((a, c) => a + (c === ' ' ? 0.24 : 0.92), 0);
  return n < 5 || px * em + 20 <= 140 ? [px, 10] : [Math.min(px, Math.floor(130 / em * 2) / 2), 5];
};
