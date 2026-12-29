import Card, { Bars } from '../Card';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes month-pop{0%{transform:scale(0)}65%{transform:scale(1.12)}100%{transform:none}}
@keyframes month-nudge{from{transform:rotate(-7deg) scale(.96)}to{transform:rotate(-7deg) scale(1.06)}}
.r26 button:focus-visible{outline:4px solid #17131a;outline-offset:-6px;border-radius:24px}
@keyframes month-enterMonth{0%{transform:translateY(-640px) rotate(5deg)}65%{transform:translateY(12px) rotate(-1deg)}100%{transform:none}}
@keyframes month-plug{0%{transform:scale(2.8) rotate(-50deg);opacity:0}60%{transform:scale(.82) rotate(8deg);opacity:1}100%{transform:none}}
@keyframes month-hop{0%,100%{transform:none}45%{transform:translateY(-7px) scale(1.35) rotate(18deg)}}
@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

export default class Month extends Card {
  constructor(props) {
    super(props);
    this.state = { done: false };
  }
  componentDidMount() {
    this.t = setTimeout(() => this.setState({ done: true }), 6005);
  }
  componentWillUnmount() {
    clearTimeout(this.t);
  }
  ready() {
    return this.state.done;
  }
  cardVals() {
    return { done: this.state.done };
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, goPrev, goNext, goClose } = v;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pan-y pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', background: 'radial-gradient(circle at 50% 40%, rgba(255,255,255,.4), transparent 60%), linear-gradient(transparent 60%, rgba(170,50,0,.3)), repeating-linear-gradient(90deg, #ff9430 0 39px, #ff8a1f 39px 78px)', backgroundOrigin: 'border-box', fontFamily: 'Pretendard, \'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <h1 style={{ position: 'absolute', left: '0', right: '0', top: '50px', margin: '0', textAlign: 'center', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '30px', lineHeight: 1.16 }}>나의 출석판</h1>
          <div role="img" aria-label="출석률 20%, 1월 5번 중 0번, 2월 10번 중 0번, 3월 4번 중 2번, 4월 9번 중 4번, 5월 34번 중 6번, 6월 8번 중 1번, 7월 2번 중 1번, 8월 9번 중 2번, 9월 6번 중 3번, 10월 10번 중 1번, 11월 8번 중 2번, 12월 9번 중 1번" style={{ position: 'absolute', left: '0px', top: '98px', width: '390px', height: '532px', animation: 'month-enterMonth .6s ease-out' }}>
            <img src="/assets/r26/board.webp" alt="" style={{ position: 'absolute', inset: '0', width: '390px', height: '532px', filter: 'drop-shadow(0 12px 10px rgba(120,40,0,.45))' }} />
            <div aria-hidden="true" style={{ position: 'absolute', left: '144.1px', top: '443px', width: '224px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '9px', whiteSpace: 'nowrap', color: '#ff2f7d', textShadow: '0 1px 0 #ffffff, 0 -1px 0 rgba(120,30,40,.45)', animation: 'month-pop .4s 2.96s ease-out both' }}><span style={{ fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '23px', lineHeight: '50px' }}>출석률</span><span style={{ fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '42px', lineHeight: '50px' }}>20%</span></div>
            <div style={{ position: 'absolute', left: '21px', top: '27px', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '20px', lineHeight: '26px', color: '#17131a' }}>1월</div>
            <div style={{ position: 'absolute', left: '143.1px', top: '27px', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '20px', lineHeight: '26px', color: '#17131a' }}>2월</div>
            <div style={{ position: 'absolute', left: '265.2px', top: '27px', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '20px', lineHeight: '26px', color: '#17131a' }}>3월</div>
            <div style={{ position: 'absolute', left: '21px', top: '116.4px', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '20px', lineHeight: '26px', color: '#17131a' }}>4월</div>
            <div style={{ position: 'absolute', left: '143.1px', top: '116.4px', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '20px', lineHeight: '26px', color: '#17131a' }}><span style={{ position: 'absolute', left: '-5px', top: '0', padding: '0 9px', height: '26px', background: '#17131a', color: '#ffe14a', whiteSpace: 'nowrap', animation: 'month-pop .35s 3.96s ease-out both' }}>5월</span>5월</div>
            <div style={{ position: 'absolute', left: '21px', top: '252.2px', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '20px', lineHeight: '26px', color: '#17131a' }}>6월</div>
            <div style={{ position: 'absolute', left: '143.1px', top: '252.2px', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '20px', lineHeight: '26px', color: '#17131a' }}>7월</div>
            <div style={{ position: 'absolute', left: '265.2px', top: '252.2px', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '20px', lineHeight: '26px', color: '#17131a' }}>8월</div>
            <div style={{ position: 'absolute', left: '21px', top: '341.6px', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '20px', lineHeight: '26px', color: '#17131a' }}>9월</div>
            <div style={{ position: 'absolute', left: '143.1px', top: '341.6px', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '20px', lineHeight: '26px', color: '#17131a' }}>10월</div>
            <div style={{ position: 'absolute', left: '265.2px', top: '341.6px', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '20px', lineHeight: '26px', color: '#17131a' }}>11월</div>
            <div style={{ position: 'absolute', left: '21px', top: '431px', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '20px', lineHeight: '26px', color: '#17131a' }}>12월</div>
            <div aria-hidden="true" style={{ position: 'absolute', left: '99.6px', top: '278.8px', width: '28px', height: '28px', boxSizing: 'border-box', border: '3px solid #17131a', borderRadius: '14px', background: '#ffd21f', animation: 'month-pop .35s 5.21s ease-out both' }} />
            <div aria-hidden="true" style={{ position: 'absolute', left: '160.6px', top: '278.8px', width: '28px', height: '28px', boxSizing: 'border-box', border: '3px solid #17131a', borderRadius: '14px', background: '#ffd21f', animation: 'month-pop .35s 5.33s ease-out both' }} />
            <div aria-hidden="true" style={{ position: 'absolute', left: '262.4px', top: '278.8px', width: '48.4px', height: '28px', boxSizing: 'border-box', border: '3px solid #17131a', borderRadius: '14px', background: '#ffd21f', animation: 'month-pop .35s 5.45s ease-out both' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '263.9px', top: '55.1px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 0.70s ease-out both' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '284.2px', top: '55.1px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 0.78s ease-out both' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '40px', top: '144.5px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 0.87s ease-out both' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '80.7px', top: '144.5px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 0.95s ease-out both' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '101.1px', top: '144.5px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 1.04s ease-out both' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '19.7px', top: '167.7px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 1.13s ease-out both' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '162.1px', top: '144.5px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 1.21s ease-out both, month-hop .5s 3.96s ease-in-out' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '263.9px', top: '144.5px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 1.29s ease-out both, month-hop .5s 4.01s ease-in-out' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '243.5px', top: '167.7px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 1.38s ease-out both, month-hop .5s 4.08s ease-in-out' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '162.1px', top: '190.9px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 1.46s ease-out both, month-hop .5s 4.13s ease-in-out' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '263.9px', top: '190.9px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 1.55s ease-out both, month-hop .5s 4.20s ease-in-out' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '304.6px', top: '190.9px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 1.64s ease-out both, month-hop .5s 4.25s ease-in-out' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '101.1px', top: '280.3px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 1.72s ease-out both, month-hop .5s 5.21s ease-in-out' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '162.1px', top: '280.3px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 1.80s ease-out both, month-hop .5s 5.33s ease-in-out' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '263.9px', top: '280.3px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 1.89s ease-out both, month-hop .5s 5.45s ease-in-out' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '284.2px', top: '280.3px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 1.98s ease-out both, month-hop .5s 5.57s ease-in-out' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '60.4px', top: '369.7px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 2.06s ease-out both' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '80.7px', top: '369.7px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 2.15s ease-out both' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '101.1px', top: '369.7px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 2.23s ease-out both' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '182.5px', top: '392.9px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 2.32s ease-out both' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '263.9px', top: '392.9px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 2.40s ease-out both' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '304.6px', top: '392.9px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 2.49s ease-out both' }} />
            <img src="/assets/r26/peg.webp" alt="" style={{ position: 'absolute', left: '19.7px', top: '482.3px', width: '25px', height: '25px', filter: 'drop-shadow(1px 2px 1.5px rgba(70,20,0,.5))', animation: 'month-plug .32s 2.57s ease-out both' }} />
          </div>
          <div style={{ position: 'absolute', left: '20px', top: '660px', width: '168px', animation: 'month-pop .35s 4.30s ease-out both' }}>
            <div style={{ display: 'inline-block', padding: '3px 9px', background: '#17131a', color: '#ffffff', fontSize: '15px', lineHeight: '20px', fontWeight: 900 }}>제일 많이 만난 달</div>
            <div style={{ background: '#ffffff', border: '3px solid #17131a', height: '86px', display: 'flex', alignItems: 'baseline', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '54px', lineHeight: '82px', gap: '3px' }}>5월<span style={{ fontSize: '27px' }}>6번</span></div>
          </div>
          <div style={{ position: 'absolute', left: '202px', top: '660px', width: '168px', animation: 'month-pop .35s 5.55s ease-out both' }}>
            <div style={{ display: 'inline-block', padding: '3px 9px', background: '#17131a', color: '#ffffff', fontSize: '15px', lineHeight: '20px', fontWeight: 900 }}>연속으로 만난 횟수</div>
            <div style={{ background: '#ffffff', border: '3px solid #17131a', height: '86px', display: 'flex', alignItems: 'baseline', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '54px', lineHeight: '82px', gap: '3px' }}>4<span style={{ fontSize: '27px' }}>번</span></div>
          </div>
          <Bars nav={this.props.nav} on="#17131a" off="rgba(23,19,26,0.25)" z={5} />
          <button type="button" data-nav="prev" onClick={goPrev} aria-label="이전 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '-42.5px', top: '70px', width: '172.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-nav="next" onClick={goNext} aria-label="다음 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '130px', top: '70px', width: '302.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" aria-label="닫기" style={{ position: 'absolute', zIndex: 5, right: '-34px', top: '26px', width: '44px', height: '44px', border: '0', padding: '0', background: 'transparent', color: '#17131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={goClose}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
        </div></div>
      </>
    );
  }
}
