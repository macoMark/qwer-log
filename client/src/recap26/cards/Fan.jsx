import Card, { Bars } from '../Card';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes fan-pop{0%{transform:scale(0)}65%{transform:scale(1.12)}100%{transform:none}}
@keyframes fan-nudge{from{transform:rotate(-7deg) scale(.96)}to{transform:rotate(-7deg) scale(1.06)}}
.r26 button:focus-visible{outline:4px solid #17131a;outline-offset:-6px;border-radius:24px}
[role=button]:focus-visible{outline:4px solid #ffffff;outline-offset:-6px;border-radius:24px}
@keyframes fan-enterFan{0%{transform:translateY(-640px) rotate(16deg)}60%{transform:translateY(18px) rotate(-4deg)}100%{transform:none}}
@keyframes fan-float{from{transform:translateY(-5px) rotate(-1.6deg)}to{transform:translateY(5px) rotate(1.6deg)}}
@keyframes fan-tear{0%{transform:none;opacity:0}20%{opacity:1}75%{transform:translateX(170px);opacity:1}100%{transform:translateX(190px);opacity:0}}
@keyframes fan-rip{0%{transform:none}35%{transform:rotate(16deg) translate(10px,-8px)}100%{transform:rotate(80deg) translate(-60px,-460px);opacity:1}}
@keyframes fan-drop{0%,42%{transform:none}100%{transform:translateY(860px) rotate(-7deg)}}
@keyframes fan-rise{0%{transform:scale(.78)}45%{transform:translateY(-64px) scale(.84)}100%{transform:none}}
@keyframes fan-spin{0%,45%{transform:rotateY(180deg)}100%{transform:rotateY(360deg)}}
@keyframes fan-glint{0%{background-position:100% 0}45%,100%{background-position:0 0}}
@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

export default class Fan extends Card {
  constructor(props) {
    super(props);
    this.state = { step: 0, pull: 0 };
    this.timers = [];
  }
  componentWillUnmount() {
    this.timers.forEach(clearTimeout);
  }
  // 옆으로 끌면 뜯긴다. 조금만 끌다 놓으면 제자리로
  dragStart(p) {
    this.start = p.x;
  }
  dragMove(p) {
    if (this.start == null || this.state.step) return;
    const d = Math.abs(p.x - this.start);
    if (d > 170) this.tear();
    else this.setState({ pull: d });
  }
  dragEnd() {
    if (this.start == null || this.state.step) return;
    this.start = null;
    if (this.state.pull > 70) this.tear();
    else this.setState({ pull: 0 });
  }
  // 다 뜯기 전에는 좌우를 눌러도 안 넘어간다. 어디를 눌러도 봉지가 뜯긴다
  lock() {
    return this.fwd();
  }
  // 톡 누르면: 처음에는 뜯고, 뜯는 중이면 바로 결과
  fwd() {
    const s = this.state.step;
    if (s >= 3) return false;
    if (s === 0) this.tear();
    else {
      this.timers.forEach(clearTimeout);
      this.setState({ step: 3 });
    }
    return true;
  }
  ready() {
    return this.state.step >= 3;
  }
  tear() {
    if (this.state.step) return;
    this.start = null;
    this.setState({ step: 1 });
    this.timers.push(setTimeout(() => this.setState({ step: 2 }), 1150));
    this.timers.push(setTimeout(() => this.setState({ step: 3 }), 1500));
  }
  cardVals() {
    const { step, pull } = this.state;
    return {
      title: step < 3 ? '나는 어떤 팬일까?' : '나는 이런 팬!',
      fresh: step === 0 && pull < 4,
      pack: step < 2,
      card: step >= 1,
      done: step >= 3,
      idle: step === 0 && pull < 4 ? 'fan-float 1.1s ease-in-out infinite alternate' : 'none',
      top: step === 1 ? 'fan-rip .6s ease-in both' : 'none',
      low: step === 1 ? 'fan-drop 1.1s ease-in both' : 'none',
      peel: 'rotate(' + (pull / 14).toFixed(2) + 'deg)',
      rise: 'fan-rise 1.3s .1s ease-out both',
      spin: 'fan-spin 1.4s .1s ease-in-out both',
      key: e => { if (e.key === 'Enter' || e.key === ' ') this.tear(); },
    };
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, title, card, rise, spin, pack, idle, low, top, peel, fresh, key, goPrev, goNext, goClose } = v;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pan-y pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', background: 'radial-gradient(circle at 50% 48%, rgba(120,130,255,.75), transparent 56%), linear-gradient(transparent 60%, rgba(5,0,40,.5)), radial-gradient(circle, #4a49a8 3.5px, transparent 4.1px) 0 0 / 52px 52px, radial-gradient(circle, #4a49a8 3.5px, transparent 4.1px) 26.0px 26.0px / 52px 52px, linear-gradient(#2b2a78, #2b2a78)', backgroundOrigin: 'border-box', fontFamily: 'Pretendard, \'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <h1 style={{ position: 'absolute', left: '0', right: '0', top: '50px', margin: '0', textAlign: 'center', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '30px', lineHeight: 1.16, color: '#ffffff' }}>{title}</h1>
          {card && (
            <div style={{ position: 'absolute', left: '40px', top: '150px', width: '310px', height: '560px', perspective: '1100px', animation: rise }}>
              <div style={{ position: 'absolute', inset: '0', transformStyle: 'preserve-3d', animation: spin }}>
                <div aria-hidden="true" style={{ position: 'absolute', inset: '0', boxSizing: 'border-box', borderRadius: '16px', padding: '11px', background: 'linear-gradient(135deg, #ffd6ea, #ffe9a8, #c9f7d2, #bfe6ff, #e0cfff, #ffd6ea, #ffe9a8, #c9f7d2, #bfe6ff, #e0cfff, #ffd6ea)', transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}>
                  <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', border: '3px solid #17131a', borderRadius: '9px', background: 'repeating-conic-gradient(#1b78d0 0 25%, #2f8fe6 0 50%) 0 0 / 66px 66px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '82px', color: '#ffe14a', WebkitTextStroke: '12px #17131a', paintOrder: 'stroke fill' }}>QWER</div>
                </div>
                <div style={{ position: 'absolute', inset: '0', backfaceVisibility: 'hidden', boxSizing: 'border-box', borderRadius: '16px', padding: '11px', background: 'linear-gradient(135deg, #ffd6ea, #ffe9a8, #c9f7d2, #bfe6ff, #e0cfff, #ffd6ea, #ffe9a8, #c9f7d2, #bfe6ff, #e0cfff, #ffd6ea)', boxShadow: '0 22px 34px rgba(5,0,35,.55), inset 0 0 0 2px rgba(255,255,255,.75)' }}>
                  <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', border: '3px solid #17131a', borderRadius: '9px', background: '#fffdf6', overflow: 'hidden' }}>
                    <div style={{ position: 'relative', height: '332px', borderBottom: '3px solid #17131a', background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,.6), transparent 62%), repeating-linear-gradient(135deg, #9bd53a 0 24px, #8bc92a 24px 48px)' }}>
                      <img src="/assets/r26/x-bus.webp" alt="고속버스" style={{ position: 'absolute', left: '3px', top: '0', width: '276px', height: '327.3px', filter: 'drop-shadow(6px 10px 7px rgba(30,10,40,.38))' }} />
                    </div>
                    <div style={{ padding: '5px 13px 0' }}>
                      <div style={{ fontFamily: '\'Gasoek One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '41px', lineHeight: '66px', textAlign: 'center', whiteSpace: 'nowrap' }}>고속도로 VIP</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: '2px solid #17131a', padding: '3px 2px 2px' }}><span style={{ fontSize: '15px', fontWeight: 700 }}>먼 지역 방문</span><span style={{ fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '23px', lineHeight: '27px' }}>5번</span></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: '2px solid #17131a', padding: '3px 2px 2px' }}><span style={{ fontSize: '15px', fontWeight: 700 }}>찾아간 도시</span><span style={{ fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '23px', lineHeight: '27px' }}>4곳</span></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: '2px solid #17131a', padding: '3px 2px 2px' }}><span style={{ fontSize: '15px', fontWeight: 700 }}>제일 먼 곳</span><span style={{ fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '23px', lineHeight: '27px' }}>부산</span></div>
                    </div>
                  </div>
                  <div aria-hidden="true" style={{ position: 'absolute', inset: '0', borderRadius: '16px', background: 'linear-gradient(115deg, transparent 38%, rgba(255,255,255,.38) 48%, transparent 58%) 0 0 / 300% 100%', animation: 'fan-glint 3.2s 1.4s ease-in-out infinite both' }} />
                </div>
              </div>
            </div>
          )}
          {pack && (<>
            <div style={{ position: 'absolute', left: '30px', top: '178px', width: '330px', height: '483.2px', animation: 'fan-enterFan .7s ease-out' }}>
              <div style={{ position: 'absolute', inset: '0', animation: idle }}>
                <img src="/assets/r26/pack.webp" alt="카드팩" style={{ position: 'absolute', left: '0', top: '0', width: '330px', height: '483.2px', clipPath: 'polygon(0px 55.9px, 15px 63.9px, 30px 55.9px, 45px 63.9px, 60px 55.9px, 75px 63.9px, 90px 55.9px, 105px 63.9px, 120px 55.9px, 135px 63.9px, 150px 55.9px, 165px 63.9px, 180px 55.9px, 195px 63.9px, 210px 55.9px, 225px 63.9px, 240px 55.9px, 255px 63.9px, 270px 55.9px, 285px 63.9px, 300px 55.9px, 315px 63.9px, 330px 55.9px, 330px 483.2px, 0px 483.2px)', filter: 'drop-shadow(0 18px 16px rgba(5,0,35,.5))', animation: low }} />
                <img src="/assets/r26/pack.webp" alt="" style={{ position: 'absolute', left: '0', top: '0', width: '330px', height: '483.2px', clipPath: 'polygon(0px 0px, 330px 0px, 330px 55.9px, 315px 63.9px, 300px 55.9px, 285px 63.9px, 270px 55.9px, 255px 63.9px, 240px 55.9px, 225px 63.9px, 210px 55.9px, 195px 63.9px, 180px 55.9px, 165px 63.9px, 150px 55.9px, 135px 63.9px, 120px 55.9px, 105px 63.9px, 90px 55.9px, 75px 63.9px, 60px 55.9px, 45px 63.9px, 30px 55.9px, 15px 63.9px, 0px 55.9px)', transformOrigin: '100% 58.9px', animation: top, transform: peel }} />
              </div>
              {fresh && (<>
                <div aria-hidden="true" style={{ position: 'absolute', left: '14px', right: '14px', top: '57.9px', borderTop: '4px dashed #ffffff', filter: 'drop-shadow(0 1px 1px rgba(0,0,0,.6))' }} />
                <div aria-hidden="true" style={{ position: 'absolute', left: '14px', top: '-40px', display: 'flex', alignItems: 'center', gap: '8px', color: '#ffe14a', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '26px', lineHeight: '34px', animation: 'fan-tear 1.1s ease-in-out infinite' }}>뜯기<svg width="44" height="26" viewBox="0 0 44 26"><path d="M2 13h36M28 3l11 10-11 10" fill="none" stroke="#ffe14a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
              </>)}
            </div>
            <div role="button" tabIndex="0" aria-label="카드팩 뜯기" onKeyDown={key} style={{ position: 'absolute', left: '0', top: '110px', width: '390px', height: '734px', pointerEvents: 'none' }} />
          </>)}
          <Bars nav={this.props.nav} on="#ffffff" off="rgba(255,255,255,0.35)" z={5} />
          <button type="button" data-nav="prev" onClick={goPrev} aria-label="이전 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '-42.5px', top: '70px', width: '172.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-nav="next" onClick={goNext} aria-label="다음 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '130px', top: '70px', width: '302.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" aria-label="닫기" style={{ position: 'absolute', zIndex: 5, right: '-34px', top: '26px', width: '44px', height: '44px', border: '0', padding: '0', background: 'transparent', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={goClose}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
        </div></div>
      </>
    );
  }
}
