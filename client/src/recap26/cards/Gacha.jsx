import Card, { Bars } from '../Card';
import { img } from '../img';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes gacha-shakeGacha{0%,100%{transform:none}15%{transform:rotate(-1.6deg)}30%{transform:rotate(1.8deg)}45%{transform:rotate(-1.8deg)}60%{transform:rotate(1.6deg)}78%{transform:scale(1.03,.97)}}
@keyframes gacha-enterGacha{0%{transform:translateY(560px) rotate(-9deg)}55%{transform:translateY(-26px) rotate(4deg)}78%{transform:translateY(8px) rotate(-1.5deg)}100%{transform:none}}
@keyframes gacha-hint{0%,15%{transform:rotate(-28deg)}65%,100%{transform:rotate(34deg)}}
@keyframes gacha-turn{0%{transform:rotate(0)}18%{transform:rotate(-24deg)}100%{transform:rotate(360deg)}}
@keyframes gacha-shade{from{opacity:0}to{opacity:1}}
@keyframes gacha-pop{0%{transform:scale(0)}65%{transform:scale(1.12)}100%{transform:none}}
.go:focus-visible{outline:4px solid #17131a;outline-offset:-6px;border-radius:24px}
@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

const COLOR = ['red', 'blue', 'lime', 'pink', 'yellow'];
// 쌓인 통. 아래층부터 채우고, 위층은 아래 두 개 사이에 얹힌다. 조금씩 어긋나고 앞에 있는 통이 뒤를 가린다. 같은 개수면 늘 같은 모양이다
function pile(n) {
  let seed = n * 131 + 7;
  const about = a => ((seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1) * a;
  const size = n < 3 ? 112 : n < 6 ? 92 : n < 11 ? 74 : n < 16 ? 66 : 59;
  let base = 1;
  while (base * (base + 1) / 2 < n) base++;
  if (n > 10) base = Math.min(base + 1, 7);
  const gap = Math.min(size * 0.9, (384 - size) / (base - 1 || 1)), out = [];
  for (let left = n, r = 0; left; r++) {
    const c = Math.min(base - r, left), shift = c < base - r ? about(size * 0.35) : 0;
    for (let i = 0; i < c; i++) {
      out.push({
        r,
        size: size * (1 + about(0.045)),
        x: 195 + shift + (i - (c - 1) / 2) * gap + about(size * 0.09),
        y: 834 - size / 2 - r * size * 0.63 - (r ? 0 : Math.abs(about(size * 0.16))) + about(size * 0.05),
        spin: about(75),
      });
    }
    left -= c;
  }
  // 두 개는 서로 기댄다
  if (n === 2) {
    Object.assign(out[0], { x: 140, y: 779, spin: -18 });
    Object.assign(out[1], { x: 226, y: 766, spin: 38 });
  }
  // 붙어 있는 통끼리는 색이 다르다
  out.forEach((p, i) => {
    const near = out.slice(0, i).filter(q => Math.hypot(q.x - p.x, q.y - p.y) < p.size * 1.15).map(q => q.color);
    p.i = i;
    p.color = [0, 1, 2, 3, 4].map(k => COLOR[(i * 2 + k) % 5]).find(c => !near.includes(c)) || COLOR[i % 5];
  });
  return out;
}
// 기계 입구에서 튀어나와 구르며 자리를 잡는다
const drop = ({ i, r, x, y, spin }) => {
  const dx = 195 - x, dy = 598 - y, roll = k => (spin + (i % 2 ? -360 : 360) * (k - 1)).toFixed(1) + 'deg';
  return `@keyframes gacha-drop${i}{0%{transform:translate(${dx}px,${dy}px) rotate(${roll(0)}) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(${dx * 0.45}px,${Math.min(dy, -40) - 34 - i % 3 * 16}px) rotate(${roll(0.4)}) scale(.85);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(${roll(0.85)});animation-timing-function:ease-out}82%{transform:translate(0,${r ? -9 : -14}px) rotate(${roll(0.95)});animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(${roll(1)});opacity:1}}`;
};

export default class Gacha extends Card {
  static pics = () => ['machine', 'knob', ...COLOR.map(c => 'cap-' + c)].map(img);

  constructor(props) {
    super(props);
    this.state = { step: 0 };
    const caps = pile(props.d.keys.length), left = Math.min(...caps.map(c => c.x - c.size / 2)), right = Math.max(...caps.map(c => c.x + c.size / 2));
    this.css = CSS + caps.map(drop).join('');
    this.shade = { left: left - 16 + 'px', width: right - left + 32 + 'px' };
    // 위층과 뒤에 있는 통부터 그린다
    this.caps = caps.sort((a, b) => b.r - a.r || a.y - b.y);
  }
  componentWillUnmount() {
    clearTimeout(this.a);
    clearTimeout(this.b);
  }
  turn() {
    if (this.state.step !== 0) return;
    this.setState({ step: 1 });
    this.a = setTimeout(() => this.setState({ step: 2 }), 850);
    this.b = setTimeout(() => this.finish(), 2400);
  }
  finish() {
    this.endAt = Date.now();
    this.setState({ step: 3 });
  }
  // 손가락으로 기계를 돌리듯 밀어도 돌아간다
  dragStart(p) {
    if (p.y >= 118) this.turn();
  }
  dragMove() {}
  // 기계를 누르면 왼쪽이라도 이전 화면으로 가지 않는다. 뽑기 전에는 돌리고, 도는 동안은 그대로 두고, 캡슐이 나오면 바로 결과.
  // 결과가 막 나왔을 때 이어서 누른 것과 손잡이를 다시 누른 것도 무시한다. 뒤로 가기는 제목 쪽 왼쪽을 누르거나, 결과가 나온 뒤 왼쪽 끝을 누른다
  lock(p) {
    const s = this.state.step;
    if (s === 3) return Date.now() - this.endAt < 700 || (p.y >= 118 && p.x >= 60 && p.x < 130);
    if (p.y < 118) return false;
    if (s !== 1) this.fwd();
    return true;
  }
  // 톡 누르면: 처음에는 돌리고, 도는 중이면 바로 결과
  fwd() {
    const s = this.state.step;
    if (s >= 3) return false;
    if (s === 0) this.turn();
    else {
      clearTimeout(this.a);
      clearTimeout(this.b);
      this.finish();
    }
    return true;
  }
  ready() {
    return this.state.step >= 3;
  }
  cardVals() {
    const step = this.state.step;
    return {
      idle: step === 0,
      before: step < 3,
      out: step >= 2,
      done: step === 3,
      shakeGacha: step === 1 ? 'gacha-shakeGacha 0.9s ease-in-out' : 'none',
      turn: step >= 1 ? 'gacha-turn 0.9s cubic-bezier(.5,0,.3,1) both' : 'none',
      go: () => this.turn(),
    };
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, before, done, shakeGacha, turn, idle, out, go, goPrev, goNext, goClose } = v;
    return (
      <>
        <style>{this.css}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', background: 'radial-gradient(circle at 50% 38%, rgba(255,255,255,.6), transparent 52%), linear-gradient(transparent 55%, rgba(214,120,0,.35)), repeating-linear-gradient(90deg, #ffd22e 0 39px, #ffc713 39px 78px)', backgroundOrigin: 'border-box', fontFamily: '\'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <div aria-hidden="true" style={{ position: 'absolute', left: '-42.5px', right: '-42.5px', bottom: '0', height: '236px', background: 'linear-gradient(#0d8fd0, #2fb9f5 45%, #1aa3e4)' }} />
          <div aria-hidden="true" style={{ position: 'absolute', left: '-14px', top: '618px', width: '418px', height: '66px', background: 'radial-gradient(closest-side, rgba(35,12,0,0.6), rgba(35,12,0,0.27) 55%, transparent)' }} />
          {before && (
            <h1 style={{ position: 'absolute', left: '0', right: '0', top: '50px', margin: '0', textAlign: 'center', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '30px', lineHeight: 1.16 }}>키링 선물이<br />도착했어요!</h1>
          )}
          {done && (
            <h1 role="status" style={{ position: 'absolute', left: '0', right: '0', top: '50px', margin: '0', textAlign: 'center', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '30px', lineHeight: 1.16, animation: 'gacha-pop 0.35s ease-out' }}>키링 {this.props.d.keys.length}개가<br />나왔어요!</h1>
          )}
          <div data-machine style={{ position: 'absolute', left: '9px', top: '118px', width: '372px', height: '563px', touchAction: 'none', animation: 'gacha-enterGacha 0.8s ease-out', transformOrigin: '50% 100%' }}>
            <div style={{ position: 'absolute', inset: '0', transformOrigin: '50% 100%', animation: shakeGacha }}>
              <img src="/assets/r26/machine.webp" alt="키링이 든 뽑기 기계" style={{ position: 'absolute', inset: '0', width: '372px', height: '563px' }} />
              <img src="/assets/r26/knob.webp" alt="" style={{ position: 'absolute', left: '69.8px', top: '322.5px', width: '118px', height: '118px', animation: turn }} />
            </div>
            {idle && (<>
              <svg aria-hidden="true" width="168" height="168" viewBox="-84 -84 168 168" style={{ position: 'absolute', left: '44.8px', top: '297.5px', animation: 'gacha-hint 1.3s ease-in-out infinite' }}><path d="M-58 -35A68 68 0 0 1 64 -23" fill="none" stroke="#17131a" strokeWidth="17" strokeLinecap="round" /><path d="M80 -34L70 2L42 -20z" fill="#ffe14a" stroke="#17131a" strokeWidth="5" strokeLinejoin="round" /><path d="M-58 -35A68 68 0 0 1 62 -27" fill="none" stroke="#ffe14a" strokeWidth="9" strokeLinecap="round" /></svg>
              <span aria-hidden="true" style={{ position: 'absolute', left: '206px', top: '408px', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '28px', lineHeight: '40px', color: '#ffe14a', WebkitTextStroke: '8px #17131a', paintOrder: 'stroke fill', whiteSpace: 'nowrap' }}>돌리기</span>
            </>)}
          </div>
          {out && (<>
            <div aria-hidden="true" style={{ position: 'absolute', ...this.shade, top: '806px', height: '40px', background: 'radial-gradient(closest-side, rgba(0,30,60,.5), rgba(0,30,60,.24) 60%, transparent)', animation: 'gacha-shade .4s .5s ease-out both' }} />
            {this.caps.map(c => (
              <img key={c.i} src={img('cap-' + c.color)} alt="" style={{ position: 'absolute', left: c.x - c.size / 2 + 'px', top: c.y - c.size / 2 + 'px', width: c.size + 'px', height: c.size + 'px', animation: `gacha-drop${c.i} 0.85s ${(c.i * Math.min(0.11, 0.7 / this.caps.length)).toFixed(2)}s both` }} />
            ))}
          </>)}
          {idle && (
            <button type="button" className="go" onClick={go} aria-label="손잡이 돌려서 키링 뽑기" style={{ position: 'absolute', left: '0', top: '120px', width: '390px', height: '724px', border: '0', background: 'transparent', pointerEvents: 'none' }} />
          )}
          <Bars nav={this.props.nav} on="#17131a" off="rgba(23,19,26,0.25)" z={5} />
          <button type="button" data-nav="prev" onClick={goPrev} aria-label="이전 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '-42.5px', top: '70px', width: '172.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-nav="next" onClick={goNext} aria-label="다음 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '130px', top: '70px', width: '302.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-ui aria-label="닫기" style={{ position: 'absolute', zIndex: 5, right: '-42px', top: '18px', width: '60px', height: '60px', border: '0', padding: '0', background: 'transparent', color: '#17131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={goClose}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
        </div></div>
      </>
    );
  }
}
