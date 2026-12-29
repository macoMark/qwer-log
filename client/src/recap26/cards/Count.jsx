import Card, { Bars } from '../Card';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes count-pop{0%{transform:scale(0)}65%{transform:scale(1.12)}100%{transform:none}}
@keyframes count-nudge{from{transform:rotate(-7deg) scale(.96)}to{transform:rotate(-7deg) scale(1.06)}}
.r26 button:focus-visible{outline:4px solid #17131a;outline-offset:-6px;border-radius:24px}
@keyframes count-enterCount{0%{transform:translateY(620px) rotate(9deg)}55%{transform:translateY(-24px) rotate(-3deg)}78%{transform:translateY(7px) rotate(1deg)}100%{transform:none}}
@keyframes count-shakeCount{0%,30%,100%{transform:none}40%{transform:scale(1.02,.98)}52%{transform:rotate(-1deg)}64%{transform:rotate(1deg)}76%{transform:rotate(-1deg)}88%{transform:rotate(1deg)}}
@keyframes count-shake2{0%,30%,100%{transform:none}40%{transform:scale(1.02,.98)}52%{transform:rotate(-1deg)}64%{transform:rotate(1deg)}76%{transform:rotate(-1deg)}88%{transform:rotate(1deg)}}
@keyframes count-tip{from{transform:translateY(-5px)}to{transform:translateY(5px)}}
@keyframes count-rod{0%,100%{transform:scaleY(1)}42%,55%{transform:scaleY(-.72)}}
@keyframes count-rod2{0%,100%{transform:scaleY(1)}42%,55%{transform:scaleY(-.72)}}
@keyframes count-ball{0%,100%{transform:none}21%{transform:translateY(100px) scale(1.16)}42%,55%{transform:translateY(203px) scale(1.06)}}
@keyframes count-ball2{0%,100%{transform:none}21%{transform:translateY(100px) scale(1.16)}42%,55%{transform:translateY(203px) scale(1.06)}}
@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

export default class Count extends Card {
  constructor(props) {
    super(props);
    this.state = { step: 0 };
    this.timers = [];
  }
  componentWillUnmount() {
    this.timers.forEach(clearTimeout);
  }
  pull() {
    if (this.state.step !== 0) return;
    this.setState({ step: 1 });
    // 2, 3: 횟수가 돌고 멈춘다. 4: 레버가 저절로 한 번 더. 5, 6: 시간이 돌고 멈춘다
    [[2, 280], [3, 1720], [4, 2700], [5, 2980], [6, 4430]].forEach(([n, t]) => {
      this.timers.push(setTimeout(() => this.setState({ step: n }), t));
    });
  }
  // 톡 누르면: 처음에는 당기고, 도는 중이면 바로 결과
  fwd() {
    const s = this.state.step;
    if (s >= 6) return false;
    if (s === 0) this.pull();
    else {
      this.timers.forEach(clearTimeout);
      this.setState({ step: 6 });
    }
    return true;
  }
  ready() {
    return this.state.step >= 6;
  }
  cardVals() {
    const s = this.state.step;
    const cell = 83.3;
    const row = s < 2 ? 0 : s < 5 ? 7 : 15;
    return {
      idle: s === 0,
      r1: s >= 3,
      r2: s >= 6,
      done: s >= 6,
      y: -row * cell + 'px',
      sign: s === 0 ? '2026 QWER' : s < 4 ? '만난 횟수' : '함께한 시간',
      shakeCount: s >= 1 && s < 3 ? 'count-shakeCount .9s ease-in-out' : s >= 4 && s < 6 ? 'count-shake2 .9s ease-in-out' : 'none',
      rod: s >= 1 && s < 4 ? 'count-rod .75s ease-in-out both' : s >= 4 && s < 6 ? 'count-rod2 .75s ease-in-out both' : 'none',
      ball: s >= 1 && s < 4 ? 'count-ball .75s ease-in-out both' : s >= 4 && s < 6 ? 'count-ball2 .75s ease-in-out both' : 'none',
      go: () => this.pull(),
    };
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, shakeCount, sign, y, rod, ball, idle, r1, r2, go, goPrev, goNext, goClose } = v;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pan-y pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', background: 'radial-gradient(circle at 50% 40%, rgba(255,255,255,.62), transparent 50%), linear-gradient(transparent 50%, rgba(0,60,130,.35)), linear-gradient(to bottom right, #2bb8f9 25%, transparent 25.4%) 0 0 / 78px 104px, linear-gradient(to bottom left, #2bb8f9 25%, transparent 25.4%) 0 0 / 78px 104px, linear-gradient(to top right, #2bb8f9 25%, transparent 25.4%) 0 0 / 78px 104px, linear-gradient(to top left, #2bb8f9 25%, #10a4ec 25.4%) 0 0 / 78px 104px', backgroundOrigin: 'border-box', fontFamily: 'Pretendard, \'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <div aria-hidden="true" style={{ position: 'absolute', left: '-42.5px', right: '-42.5px', bottom: '0', height: '270px', background: 'linear-gradient(#e0a20c, #ffd23c 42%, #f7c01f)' }} />
          <div aria-hidden="true" style={{ position: 'absolute', left: '-16px', top: '586px', width: '420px', height: '66px', background: 'radial-gradient(closest-side, rgba(35,12,0,0.62), rgba(35,12,0,0.28) 55%, transparent)' }} />
          <h1 style={{ position: 'absolute', left: '0', right: '0', top: '50px', margin: '0', textAlign: 'center', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '30px', lineHeight: 1.16 }}>우리 몇 번<br />만났을까?</h1>
          <div style={{ position: 'absolute', left: '2px', top: '138px', width: '372px', height: '489.47368421052636px', transformOrigin: '50% 100%', animation: 'count-enterCount .8s ease-out' }}>
            <div style={{ position: 'absolute', inset: '0', transformOrigin: '50% 100%', animation: shakeCount }}>
              <img src="/assets/r26/slot.webp" alt="슬롯머신" style={{ position: 'absolute', left: '0', top: '0', width: '372px', height: '489.47368421052636px' }} />
              <div style={{ position: 'absolute', left: '78.1px', top: '84.2px', width: '215.9px', height: '36.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3a1408', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '23px' }}>{sign}</div>
              <div style={{ position: 'absolute', left: '80.0px', top: '160.3px', width: '212.0px', height: '91.3px' }}>
                <div style={{ position: 'absolute', left: '4.0px', top: '4px', width: '65.3px', height: '83.3px', overflow: 'hidden', borderRadius: '3px', background: '#f8f4ea' }}>
                  <div style={{ transform: `translateY(${y})`, transition: 'transform 0.8s cubic-bezier(.2,.7,.25,1.04)' }}>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/star.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>7</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/heart.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>3</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/c-pink.webp" alt="" style={{ width: '68px', height: '47px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>0</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/star.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/star.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>4</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/heart.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>8</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/c-pink.webp" alt="" style={{ width: '68px', height: '47px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>1</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/star.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>5</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/star.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                  </div>
                  <div style={{ position: 'absolute', inset: '0', background: 'linear-gradient(rgba(30,16,10,.72), rgba(30,16,10,.12) 24%, transparent 42%, transparent 60%, rgba(30,16,10,.14) 78%, rgba(30,16,10,.66))' }} />
                </div>
                <div style={{ position: 'absolute', left: '73.3px', top: '4px', width: '65.3px', height: '83.3px', overflow: 'hidden', borderRadius: '3px', background: '#f8f4ea' }}>
                  <div style={{ transform: `translateY(${y})`, transition: 'transform 1.1s cubic-bezier(.2,.7,.25,1.04)' }}>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/heart.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>1</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/star.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>9</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/c-pink.webp" alt="" style={{ width: '68px', height: '47px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>5</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/heart.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>2</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>6</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/star.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>0</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/heart.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>7</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/c-pink.webp" alt="" style={{ width: '68px', height: '47px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>2</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>4</div>
                  </div>
                  <div style={{ position: 'absolute', inset: '0', background: 'linear-gradient(rgba(30,16,10,.72), rgba(30,16,10,.12) 24%, transparent 42%, transparent 60%, rgba(30,16,10,.14) 78%, rgba(30,16,10,.66))' }} />
                </div>
                <div style={{ position: 'absolute', left: '142.7px', top: '4px', width: '65.3px', height: '83.3px', overflow: 'hidden', borderRadius: '3px', background: '#f8f4ea' }}>
                  <div style={{ transform: `translateY(${y})`, transition: 'transform 1.4s cubic-bezier(.2,.7,.25,1.04)' }}>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/c-pink.webp" alt="" style={{ width: '68px', height: '47px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>8</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/heart.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>4</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/star.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>6</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/c-pink.webp" alt="" style={{ width: '68px', height: '47px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>3</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>0</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/c-pink.webp" alt="" style={{ width: '68px', height: '47px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>5</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/star.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>9</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}><img src="/assets/r26/heart.webp" alt="" style={{ width: '58px', height: '58px' }} /></div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>6</div>
                    <div style={{ height: '83.3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: 1 }}>1</div>
                  </div>
                  <div style={{ position: 'absolute', inset: '0', background: 'linear-gradient(rgba(30,16,10,.72), rgba(30,16,10,.12) 24%, transparent 42%, transparent 60%, rgba(30,16,10,.14) 78%, rgba(30,16,10,.66))' }} />
                </div>
              </div>
              <div aria-hidden="true" style={{ position: 'absolute', left: '330.3px', top: '131.9px', width: '17px', height: '118px', background: 'url(/assets/r26/rod.webp) center / 100% 100%', transformOrigin: '50% 100%', animation: rod }} />
              <img src="/assets/r26/ball.webp" alt="" style={{ position: 'absolute', left: '315.8px', top: '108.9px', width: '46px', height: '46px', animation: ball }} />
            </div>
            {idle && (
              <div aria-hidden="true" style={{ position: 'absolute', left: '282px', top: '44px', width: '92px', animation: 'count-tip .5s ease-in-out infinite alternate' }}>
                <div style={{ background: '#17131a', color: '#ffffff', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '22px', lineHeight: '38px', textAlign: 'center', borderRadius: '6px' }}>당기기</div>
                <svg width="26" height="15" viewBox="0 0 26 15" style={{ display: 'block', margin: '-1px 0 0 44px' }}><path d="M0 0h26L13 15z" fill="#17131a" /></svg>
              </div>
            )}
          </div>
          {r1 && (
            <div role="status" style={{ position: 'absolute', left: '22px', top: '672px', width: '166px', animation: 'count-pop .35s ease-out' }}>
              <div style={{ display: 'inline-block', padding: '3px 9px', background: '#17131a', color: '#ffffff', fontSize: '15px', lineHeight: '20px', fontWeight: 900 }}>만난 횟수</div>
              <div style={{ background: '#ffffff', border: '3px solid #17131a', height: '92px', display: 'flex', alignItems: 'baseline', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: '88px', gap: '3px' }}>23<span style={{ fontSize: '28px' }}>번</span></div>
            </div>
          )}
          {r2 && (
            <div role="status" style={{ position: 'absolute', left: '202px', top: '672px', width: '166px', animation: 'count-pop .35s ease-out' }}>
              <div style={{ display: 'inline-block', padding: '3px 9px', background: '#17131a', color: '#ffffff', fontSize: '15px', lineHeight: '20px', fontWeight: 900 }}>함께한 시간</div>
              <div style={{ background: '#ffffff', border: '3px solid #17131a', height: '92px', display: 'flex', alignItems: 'baseline', justifyContent: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '66px', lineHeight: '88px', gap: '3px' }}>41<span style={{ fontSize: '28px' }}>시간</span></div>
            </div>
          )}
          {idle && (
            <button type="button" onClick={go} aria-label="레버 당기기" style={{ position: 'absolute', left: '0', top: '120px', width: '390px', height: '724px', border: '0', background: 'transparent', pointerEvents: 'none' }} />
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
