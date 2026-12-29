// 사는 곳은 서버로 보내지 않고 이 브라우저에만 저장한다
import { local } from '../store';
import SIDO from './sigungu.json';

// 한 기기를 여럿이 쓸 수 있으므로 사람마다 따로 기억한다
const keyOf = user => 'recap26_home_' + user.id;

export { SIDO };

// { sido, name, lat, lng } 또는 해외에 살거나 고르지 않은 사람은 { none: true }. 아직 안 골랐으면 null
export function loadHome(user) {
  try {
    const v = JSON.parse(local.get(keyOf(user)));
    if (!v) return null;
    if (v.none) return { none: true };
    const row = SIDO.find(s => s[0] === v.sido)?.[1].find(g => g[0] === v.name);
    return row ? { sido: v.sido, name: row[0], lat: row[1], lng: row[2] } : null;
  } catch {
    return null;
  }
}

export function saveHome(user, home) {
  local.set(keyOf(user), JSON.stringify(home.none ? { none: true } : { sido: home.sido, name: home.name }));
}
