// 최애 오프: 유형마다 그림, 그림 설명, 바탕색, 물방울색. dy는 그림을 옮기는 만큼, num은 숫자 색
export const TYPE_ART = {
  concert: { art: 'concert', alt: '마이크와 음표', bg: '#2f86f6', dot: '#549dfa' },
  festival: { art: 'festival', alt: '기타와 입장 팔찌', bg: '#ff66a8', dot: '#ff86bb' },
  overseas: { art: 'overseas', alt: '여권과 비행기', bg: '#3fc0f5', dot: '#68cff8' },
  fansign: { art: 'fansign', alt: '사인 앨범과 펜', bg: '#f2483f', dot: '#f76a61' },
  broadcast: { art: 'broadcast', alt: '방송 카메라', bg: '#a5d61f', dot: '#b9e24a' },
  univ_festival: { art: 'univ', alt: '학사모와 졸업장', bg: '#ff9a2e', dot: '#ffae55' },
  sponsor: { art: 'sponsor', alt: '꽃가루 폭죽', bg: '#8b5cf6', dot: '#a17bf8' },
  anniversary: { art: 'anniversary', alt: '케이크', bg: '#26bfa5', dot: '#4fcfb8', dy: -14 },
  self_planned: { art: 'self', alt: '확성기', bg: '#ffc51f', dot: '#ffd24d', num: '#ffffff' },
  popup: { art: 'popup', alt: '쇼핑백', bg: '#ff8fc0', dot: '#ffa8cf' },
  awards: { art: 'awards', alt: '트로피', bg: '#d92d6f', dot: '#e5518a' },
  individual: { art: 'individual', alt: '별 조명', bg: '#ff7a59', dot: '#ff9478' },
  showcase: { art: 'showcase', alt: '커튼이 열린 무대', bg: '#4a4fd0', dot: '#6569dc' },
};

const ROWS = { 3: [1, 2], 4: [2, 2], 5: [2, 3], 6: [3, 3], 7: [2, 3, 2], 8: [3, 2, 3], 9: [3, 3, 3] };

// 유형 그림의 자리 [유형, 가운데 x, 가운데 y, 폭]. 하나는 크게, 둘은 비스듬히, 셋부터는 줄을 나눠 최대 9개
export function typeSpots(keys) {
  if (keys.length === 1) return [[keys[0], 195, 410 + (TYPE_ART[keys[0]].dy || 0), 366]];
  if (keys.length === 2) return [[keys[0], 120, 390, 232], [keys[1], 270, 480, 232]];
  const top = 236 + Math.ceil(keys.length / 4) * 36, list = keys.slice(0, 9), rows = ROWS[list.length], h = (584 - top) / rows.length;
  const w = Math.min(h * 1.16 / 0.9444, rows.some(q => q > 2) ? 152 : 200);
  let i = 0;
  return rows.flatMap((q, k) => Array.from({ length: q }, (_, j) => [list[i++], 195 + (j - (q - 1) / 2) * (q > 2 ? 122 : w > 152 ? 172 : 140), top + h * (k + 0.5), w]));
}
