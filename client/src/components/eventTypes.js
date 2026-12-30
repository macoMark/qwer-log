const TYPES = {
  concert: ['콘서트', '#be185d', '#fce7f3'],
  festival: ['페스티벌', '#3f6212', '#ecfccb'],
  rock_fest: ['락페', '#3f6212', '#ecfccb'],
  univ_festival: ['대학축제', '#1d4ed8', '#dbeafe'],
  univ_fest: ['대학축제', '#1d4ed8', '#dbeafe'],
  broadcast: ['방송', '#c2410c', '#ffedd5'],
  sponsor: ['행사', '#0f766e', '#ccfbf1'],
  awards: ['시상식', '#92400e', '#fef3c7'],
  showcase: ['쇼케이스', '#7e22ce', '#f3e8ff'],
  self_planned: ['자체 이벤트', '#be123c', '#ffe4e6'],
  busking: ['버스킹', '#be123c', '#ffe4e6'],
  popup: ['팝업', '#a21caf', '#fae8ff'],
  individual: ['개인', '#475569', '#e2e8f0'],
  anniversary: ['기념', '#b91c1c', '#fee2e2'],
  fansign: ['팬싸', '#0e7490', '#cffafe'],
  overseas: ['해외', '#4338ca', '#e0e7ff'],
}

// [이름, 글자색, 배경색]
export const typeOf = event => TYPES[event.type] || [event.type, '#475569', '#e2e8f0']

// 비공개 스케줄은 ASML 사내 행사 이틀뿐이다
export const isPrivate = event => /^2026-asml-/.test(event.event_code)
