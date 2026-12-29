import Card, { Bars } from '../Card';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes gacha-drop0{0%{transform:translate(155.1px,-148.6px) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(69.795px,-182.6px) scale(.85) rotate(136deg);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(289deg);animation-timing-function:ease-out}82%{transform:translate(0,-15px) rotate(323deg);animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(340deg);opacity:1}}
@keyframes gacha-drop1{0%{transform:translate(103.4px,-155.6px) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(46.53px,-205.6px) scale(.85) rotate(-139.6deg);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(-296.65deg);animation-timing-function:ease-out}82%{transform:translate(0,-15px) rotate(-331.55deg);animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(-349deg);opacity:1}}
@keyframes gacha-drop2{0%{transform:translate(51.7px,-148.6px) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(23.265px,-214.6px) scale(.85) rotate(143.20000000000002deg);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(304.3deg);animation-timing-function:ease-out}82%{transform:translate(0,-15px) rotate(340.09999999999997deg);animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(358deg);opacity:1}}
@keyframes gacha-drop3{0%{transform:translate(0px,-155.6px) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(0px,-189.6px) scale(.85) rotate(-146.8deg);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(-311.95deg);animation-timing-function:ease-out}82%{transform:translate(0,-15px) rotate(-348.65deg);animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(-367deg);opacity:1}}
@keyframes gacha-drop4{0%{transform:translate(-51.7px,-148.6px) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(-23.265px,-198.6px) scale(.85) rotate(150.4deg);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(319.59999999999997deg);animation-timing-function:ease-out}82%{transform:translate(0,-15px) rotate(357.2deg);animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(376deg);opacity:1}}
@keyframes gacha-drop5{0%{transform:translate(-103.4px,-155.6px) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(-46.53px,-221.6px) scale(.85) rotate(-154deg);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(-327.25deg);animation-timing-function:ease-out}82%{transform:translate(0,-15px) rotate(-365.75deg);animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(-385deg);opacity:1}}
@keyframes gacha-drop6{0%{transform:translate(-155.1px,-148.6px) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(-69.795px,-182.6px) scale(.85) rotate(157.60000000000002deg);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(334.9deg);animation-timing-function:ease-out}82%{transform:translate(0,-15px) rotate(374.29999999999995deg);animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(394deg);opacity:1}}
@keyframes gacha-drop7{0%{transform:translate(155.1px,-195px) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(69.795px,-245px) scale(.85) rotate(136deg);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(289deg);animation-timing-function:ease-out}82%{transform:translate(0,-15px) rotate(323deg);animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(340deg);opacity:1}}
@keyframes gacha-drop8{0%{transform:translate(103.4px,-202px) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(46.53px,-268px) scale(.85) rotate(-139.6deg);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(-296.65deg);animation-timing-function:ease-out}82%{transform:translate(0,-15px) rotate(-331.55deg);animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(-349deg);opacity:1}}
@keyframes gacha-drop9{0%{transform:translate(51.7px,-195px) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(23.265px,-229px) scale(.85) rotate(143.20000000000002deg);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(304.3deg);animation-timing-function:ease-out}82%{transform:translate(0,-15px) rotate(340.09999999999997deg);animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(358deg);opacity:1}}
@keyframes gacha-drop10{0%{transform:translate(0px,-202px) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(0px,-252px) scale(.85) rotate(-146.8deg);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(-311.95deg);animation-timing-function:ease-out}82%{transform:translate(0,-15px) rotate(-348.65deg);animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(-367deg);opacity:1}}
@keyframes gacha-drop11{0%{transform:translate(-51.7px,-195px) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(-23.265px,-261px) scale(.85) rotate(150.4deg);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(319.59999999999997deg);animation-timing-function:ease-out}82%{transform:translate(0,-15px) rotate(357.2deg);animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(376deg);opacity:1}}
@keyframes gacha-drop12{0%{transform:translate(-103.4px,-202px) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(-46.53px,-236px) scale(.85) rotate(-154deg);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(-327.25deg);animation-timing-function:ease-out}82%{transform:translate(0,-15px) rotate(-365.75deg);animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(-385deg);opacity:1}}
@keyframes gacha-drop13{0%{transform:translate(-155.1px,-195px) scale(.2);opacity:0;animation-timing-function:ease-out}12%{opacity:1}38%{transform:translate(-69.795px,-245px) scale(.85) rotate(157.60000000000002deg);animation-timing-function:ease-in}68%{transform:translate(0,0) rotate(334.9deg);animation-timing-function:ease-out}82%{transform:translate(0,-15px) rotate(374.29999999999995deg);animation-timing-function:ease-in}100%{transform:translate(0,0) rotate(394deg);opacity:1}}
@keyframes gacha-shakeGacha{0%,100%{transform:none}15%{transform:rotate(-1.6deg)}30%{transform:rotate(1.8deg)}45%{transform:rotate(-1.8deg)}60%{transform:rotate(1.6deg)}78%{transform:scale(1.03,.97)}}
@keyframes gacha-enterGacha{0%{transform:translateY(560px) rotate(-9deg)}55%{transform:translateY(-26px) rotate(4deg)}78%{transform:translateY(8px) rotate(-1.5deg)}100%{transform:none}}
@keyframes gacha-nudge{from{transform:rotate(-7deg) scale(.96)}to{transform:rotate(-7deg) scale(1.06)}}
@keyframes gacha-hint{0%,15%{transform:rotate(-28deg)}65%,100%{transform:rotate(34deg)}}
@keyframes gacha-turn{0%{transform:rotate(0)}18%{transform:rotate(-24deg)}100%{transform:rotate(360deg)}}
@keyframes gacha-pop{0%{transform:scale(0)}65%{transform:scale(1.12)}100%{transform:none}}
.go:focus-visible{outline:4px solid #17131a;outline-offset:-6px;border-radius:24px}
@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

export default class Gacha extends Card {
  constructor(props) {
    super(props);
    this.state = { step: 0 };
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
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pan-y pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', background: 'radial-gradient(circle at 50% 38%, rgba(255,255,255,.6), transparent 52%), linear-gradient(transparent 55%, rgba(214,120,0,.35)), repeating-linear-gradient(90deg, #ffd22e 0 39px, #ffc713 39px 78px)', backgroundOrigin: 'border-box', fontFamily: 'Pretendard, \'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <div aria-hidden="true" style={{ position: 'absolute', left: '-42.5px', right: '-42.5px', bottom: '0', height: '236px', background: 'linear-gradient(#0d8fd0, #2fb9f5 45%, #1aa3e4)' }} />
          <div aria-hidden="true" style={{ position: 'absolute', left: '-14px', top: '618px', width: '418px', height: '66px', background: 'radial-gradient(closest-side, rgba(35,12,0,0.6), rgba(35,12,0,0.27) 55%, transparent)' }} />
          {before && (
            <h1 style={{ position: 'absolute', left: '0', right: '0', top: '50px', margin: '0', textAlign: 'center', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '30px', lineHeight: 1.16 }}>키링 선물이<br />도착했어요!</h1>
          )}
          {done && (
            <h1 role="status" style={{ position: 'absolute', left: '0', right: '0', top: '50px', margin: '0', textAlign: 'center', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '30px', lineHeight: 1.16, animation: 'gacha-pop 0.35s ease-out' }}>키링 14개가<br />나왔어요!</h1>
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
            <img src="/assets/r26/cap-lime.webp" alt="" style={{ position: 'absolute', left: '10.9px', top: '717.6px', width: '58px', height: '58px', animation: 'gacha-drop0 0.85s 0.00s both' }} />
            <img src="/assets/r26/cap-pink.webp" alt="" style={{ position: 'absolute', left: '62.6px', top: '724.6px', width: '58px', height: '58px', animation: 'gacha-drop1 0.85s 0.05s both' }} />
            <img src="/assets/r26/cap-yellow.webp" alt="" style={{ position: 'absolute', left: '114.3px', top: '717.6px', width: '58px', height: '58px', animation: 'gacha-drop2 0.85s 0.10s both' }} />
            <img src="/assets/r26/cap-red.webp" alt="" style={{ position: 'absolute', left: '166px', top: '724.6px', width: '58px', height: '58px', animation: 'gacha-drop3 0.85s 0.15s both' }} />
            <img src="/assets/r26/cap-blue.webp" alt="" style={{ position: 'absolute', left: '217.7px', top: '717.6px', width: '58px', height: '58px', animation: 'gacha-drop4 0.85s 0.20s both' }} />
            <img src="/assets/r26/cap-lime.webp" alt="" style={{ position: 'absolute', left: '269.4px', top: '724.6px', width: '58px', height: '58px', animation: 'gacha-drop5 0.85s 0.25s both' }} />
            <img src="/assets/r26/cap-pink.webp" alt="" style={{ position: 'absolute', left: '321.1px', top: '717.6px', width: '58px', height: '58px', animation: 'gacha-drop6 0.85s 0.30s both' }} />
            <img src="/assets/r26/cap-red.webp" alt="" style={{ position: 'absolute', left: '10.9px', top: '764px', width: '58px', height: '58px', animation: 'gacha-drop7 0.85s 0.35s both' }} />
            <img src="/assets/r26/cap-blue.webp" alt="" style={{ position: 'absolute', left: '62.6px', top: '771px', width: '58px', height: '58px', animation: 'gacha-drop8 0.85s 0.40s both' }} />
            <img src="/assets/r26/cap-lime.webp" alt="" style={{ position: 'absolute', left: '114.3px', top: '764px', width: '58px', height: '58px', animation: 'gacha-drop9 0.85s 0.45s both' }} />
            <img src="/assets/r26/cap-pink.webp" alt="" style={{ position: 'absolute', left: '166px', top: '771px', width: '58px', height: '58px', animation: 'gacha-drop10 0.85s 0.50s both' }} />
            <img src="/assets/r26/cap-yellow.webp" alt="" style={{ position: 'absolute', left: '217.7px', top: '764px', width: '58px', height: '58px', animation: 'gacha-drop11 0.85s 0.55s both' }} />
            <img src="/assets/r26/cap-red.webp" alt="" style={{ position: 'absolute', left: '269.4px', top: '771px', width: '58px', height: '58px', animation: 'gacha-drop12 0.85s 0.60s both' }} />
            <img src="/assets/r26/cap-blue.webp" alt="" style={{ position: 'absolute', left: '321.1px', top: '764px', width: '58px', height: '58px', animation: 'gacha-drop13 0.85s 0.65s both' }} />
          </>)}
          {idle && (
            <button type="button" className="go" onClick={go} aria-label="손잡이 돌려서 키링 뽑기" style={{ position: 'absolute', left: '0', top: '120px', width: '390px', height: '724px', border: '0', background: 'transparent', pointerEvents: 'none' }} />
          )}
          <Bars nav={this.props.nav} on="#17131a" off="rgba(23,19,26,0.25)" z={5} />
          <button type="button" data-nav="prev" onClick={goPrev} aria-label="이전 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '-42.5px', top: '70px', width: '172.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-nav="next" onClick={goNext} aria-label="다음 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '130px', top: '70px', width: '302.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" aria-label="닫기" style={{ position: 'absolute', zIndex: 5, right: '-34px', top: '26px', width: '44px', height: '44px', border: '0', padding: '0', background: 'transparent', color: '#17131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={goClose}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
        </div></div>
      </>
    );
  }
}
