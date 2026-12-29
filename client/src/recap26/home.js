// 사는 곳은 서버로 보내지 않고 이 브라우저에만 저장한다
import SIDO from './sigungu.json';

const KEY = 'recap26_home';

export { SIDO };

// { sido, name, lat, lng } 또는 해외에 살거나 고르지 않은 사람은 { none: true }. 아직 안 골랐으면 null
export function loadHome() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    if (!v) return null;
    if (v.none) return { none: true };
    const row = SIDO.find(s => s[0] === v.sido)?.[1].find(g => g[0] === v.name);
    return row ? { sido: v.sido, name: row[0], lat: row[1], lng: row[2] } : null;
  } catch {
    return null;
  }
}

export function saveHome(home) {
  try {
    localStorage.setItem(KEY, JSON.stringify(home.none ? { none: true } : { sido: home.sido, name: home.name }));
  } catch {
    // 저장이 막힌 브라우저에서는 이번 한 번만 쓴다
  }
}
