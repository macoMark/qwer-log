import Card, { Bars } from '../Card';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes type-pop{0%{transform:scale(0)}65%{transform:scale(1.12)}100%{transform:none}}
@keyframes type-nudge{from{transform:rotate(-7deg) scale(.96)}to{transform:rotate(-7deg) scale(1.06)}}
.r26 button:focus-visible{outline:4px solid #17131a;outline-offset:-6px;border-radius:24px}
@keyframes type-rub{from{transform:translate(-46px,10px) rotate(-10deg)}to{transform:translate(46px,-10px) rotate(8deg)}}
@keyframes type-wob{0%{transform:scale(.9) rotate(-4deg)}35%{transform:scale(1.1) rotate(5deg)}60%{transform:scale(.98) rotate(-3deg)}100%{transform:none}}
@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

export default class Type extends Card {
  constructor(props) {
    super(props);
    this.state = { path: '', step: 0 };
    this.hit = new Set();
    this.drag = false;
  }
  componentWillUnmount() {
    clearTimeout(this.t);
  }
  // 끌면 긁힌다
  dragStart(p) {
    if (this.state.step) return;
    const a = [Math.round(p.x), Math.round(p.y)];
    this.drag = true;
    this.last = a;
    this.mark(a, a);
    this.setState(s => ({ path: s.path + 'M' + a[0] + ' ' + a[1] + 'l0 .1' }));
  }
  dragMove(p) {
    if (!this.drag || this.state.step) return;
    const a = [Math.round(p.x), Math.round(p.y)];
    this.mark(this.last, a);
    this.last = a;
    this.setState(s => ({ path: s.path + 'L' + a[0] + ' ' + a[1] }));
    if (this.hit.size > 13 * 28 * 0.42) this.open();
  }
  dragEnd() {
    this.drag = false;
  }
  // 다 긁기 전에는 좌우를 눌러도 안 넘어간다. 누른 자리만 긁힌다
  lock(p) {
    if (this.state.step === 2) return false;
    this.dragStart(p);
    this.dragEnd();
    return true;
  }
  ready() {
    return this.state.step === 2;
  }
  mark(a, b) {
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 15));
    for (let i = 0; i <= n; i++) {
      const x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n;
      for (let c = 0; c < 13; c++) for (let r = 0; r < 28; r++) {
        if (Math.hypot(c * 30 + 15 - x, r * 30 + 15 - y) < 56) this.hit.add(c + ',' + r);
      }
    }
  }
  open() {
    if (this.state.step) return;
    this.drag = false;
    this.setState({ step: 1 });
    this.t = setTimeout(() => this.setState({ step: 2 }), 380);
  }
  cardVals() {
    const { path, step } = this.state;
    return {
      path: path || 'M-99 -99',
      foil: step < 2,
      fresh: step === 0 && !path,
      wait: step === 0,
      done: step === 2,
      op: step ? 0 : 1,
      wob: step ? 'type-wob .6s ease-out' : 'none',
      num: step ? 'type-pop .45s ease-out' : 'none',
      open: () => this.open(),
    };
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, wob, num, foil, op, path, fresh, wait, open, goPrev, goNext, goClose } = v;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pan-y pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', background: 'radial-gradient(circle at 50% 46%, rgba(255,255,255,.5), transparent 48%), linear-gradient(transparent 60%, rgba(20,0,60,.2)), radial-gradient(circle, #ff86bb 19px, transparent 19.6px) 0 0 / 98px 98px, radial-gradient(circle, #ff86bb 19px, transparent 19.6px) 49.0px 49.0px / 98px 98px, linear-gradient(#ff66a8, #ff66a8)', backgroundOrigin: 'border-box' }}>
          <div style={{ position: 'absolute', left: '0', right: '0', top: '104px', textAlign: 'center' }}><span style={{ display: 'inline-block', padding: '4px 12px', background: '#17131a', color: '#ffffff', fontSize: '18px', lineHeight: '26px', fontWeight: 900 }}>제일 많이 간 오프</span></div>
          <div style={{ position: 'absolute', left: '0', right: '0', top: '142px', textAlign: 'center', fontFamily: '\'Gasoek One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '76px', lineHeight: 1.1, color: '#ffffff', WebkitTextStroke: '10px #17131a', paintOrder: 'stroke fill' }}>페스티벌</div>
          <div style={{ position: 'absolute', inset: '0', transformOrigin: '195px 410px', animation: wob }}>
            <img src="/assets/r26/y-festival.webp" alt="기타와 입장 팔찌" style={{ position: 'absolute', left: '12px', top: '237.2px', width: '366px', height: '345.7px', filter: 'drop-shadow(8px 14px 11px rgba(30,0,50,.36))' }} />
          </div>
          <div style={{ position: 'absolute', left: '0', right: '0', top: '588px', textAlign: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '128px', lineHeight: 1.1, color: '#ffe14a', WebkitTextStroke: '12px #17131a', paintOrder: 'stroke fill', animation: num }}>9<span style={{ fontSize: '72px' }}>번</span></div>
          {foil && (<>
            <div style={{ position: 'absolute', inset: '0', touchAction: 'none', cursor: 'grab', userSelect: 'none', opacity: op, transition: 'opacity .35s' }}>
              <svg width="475" height="844" viewBox="-42.5 0 475 844" role="img" aria-label="은박으로 가려진 복권. 내가 제일 많이 간 오프 유형은 뭘까요?" style={{ display: 'block', marginLeft: '-42.5px' }}>
                <defs>
                  <linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d3d6de" /><stop offset=".3" stopColor="#b9bdc9" /><stop offset=".5" stopColor="#e6e8ee" /><stop offset=".72" stopColor="#b4b8c5" /><stop offset="1" stopColor="#cfd2db" /></linearGradient>
                  <mask id="fm" maskUnits="userSpaceOnUse" x="-42.5" y="0" width="475" height="844"><rect x="-42.5" width="475" height="844" fill="#ffffff" /><path d={path} fill="none" stroke="#000000" strokeWidth="112" strokeLinecap="round" strokeLinejoin="round" /></mask>
                  <path id="ql" d="M-10.2 -8.5C-9.6 -7.9 -8.9 -7.4 -8.3 -6.8C-7.1 -7.7 -5.9 -8.9 -4.8 -10C-5.4 -10.9 -6.1 -11.7 -6.8 -12.5C-6.1 -14.6 -5.3 -16.7 -5 -19C-3.6 -30.8 -11 -43.2 -21.7 -48.1C-25 -49.6 -28.6 -50.4 -32.3 -49.7C-35.4 -49.1 -38.1 -47.5 -40 -44.9C-42.7 -41.4 -43.5 -36.7 -43.1 -32.4C-42.4 -24.7 -38.5 -17.4 -32.9 -12.1C-26.4 -5.9 -18.1 -3.6 -10.2 -8.5ZM-10.7 -17C-10.9 -17.1 -11.1 -17.2 -11.5 -17.5C-12.1 -17.9 -12.6 -18.6 -13.1 -19.1C-14.4 -18.3 -15.5 -17.1 -16.7 -16C-16.5 -15.7 -16.5 -15.4 -16.3 -15.1C-15.7 -14.4 -14.9 -13.8 -14.3 -13.1C-14 -12.6 -13.9 -12.4 -13.9 -12.3C-19 -9 -25.6 -12.1 -29.6 -16C-34.3 -20.5 -37.7 -26.8 -38.1 -33.3C-39.4 -53.5 -13.4 -44.7 -10.3 -25.7C-9.9 -22.8 -9.8 -19.7 -10.7 -17ZM0.4 -43.8C0.3 -43.5 0.2 -43.3 0.1 -42.9C-0.1 -40.8 0.5 -37.5 0.6 -35.3C0.8 -32.4 0.9 -29.5 1.1 -26.7C1.3 -24.4 1.6 -22.1 1.4 -19.8C0.7 -10.8 -3.9 -3.3 -13.1 -1.2C-23.3 1 -30 -3.8 -37.3 -10C-38.5 -9 -39.6 -7.9 -40.8 -6.7C-39.2 -4.7 -37.1 -3 -35 -1.5C-25.6 5.1 -12.5 6.9 -2.9 -0.4C-0.3 -2.3 1.2 -4.7 3 -7.3C3.2 -7.7 3.5 -7.9 3.5 -8C4.8 -5.2 5.8 -2.4 7.8 -0C9.8 2.3 12.6 3.6 15.6 3.7C27.6 4.1 36 -15 39.7 -24.3C40.7 -26.8 43.6 -33.1 44 -35.4C44.1 -35.7 44 -36 44 -36.3C42.6 -36.8 41.2 -37.3 39.7 -37.8C39.6 -37.5 39.3 -37.3 39.2 -37C38.2 -35.1 37.3 -31.8 36.5 -29.7C33.9 -23.4 31.3 -17.2 27.8 -11.4C25.4 -7.5 21 -1.2 15.9 -1.4C3.9 -1.6 6.8 -36 4.9 -44C3.5 -44 1.9 -43.9 0.4 -43.8ZM-1.8 8.9C-1.3 10.1 -0.7 11.2 -0.2 12.3C2.7 19.8 4.7 29.8 5.4 37.7C5.7 41.3 5.4 46.2 5.9 49.3C7.4 49.4 8.9 49.5 10.5 49.5C10.5 49.2 10.7 49 10.7 48.6C11 46.8 10.8 44.8 10.8 43C10.5 31.7 8.1 23.5 5.3 12.8C9.5 11.6 22.5 9.7 26.6 10.6C29 11.2 31.2 12.5 32.5 14.6C37.3 22.6 22.4 24.2 17.8 24.7C17.7 25 17.5 25.2 17.5 25.6C17.3 27.2 17.6 29.1 17.9 30.6C22.8 32.7 27.9 34.4 33 36.4C36.6 37.8 40.3 39.4 44 40.5C44.7 39.1 45.2 37.5 45.8 36C43.8 34.8 41.3 34.1 39 33.3C35 31.8 30.8 30.4 26.8 28.6C27.1 28.4 27.2 28.3 27.5 28.2C30.4 26.9 33.3 26.4 35.7 23.9C37.5 22 38.4 19.7 38.3 17.1C38.2 10.6 32.3 6.5 26.5 5.5C25.4 5.3 24.2 5.1 23 5.2C17.7 5.3 11.2 6.6 5.9 7.5C3.4 7.9 0.7 8.1 -1.8 8.9ZM-30.6 24.7C-30.9 24.7 -31.1 24.9 -31.5 24.9C-32 24.9 -32.5 24.7 -33 24.6C-34.9 24.5 -36.9 24.7 -38.7 25.4C-51.5 30.2 -46.3 50.1 -28.9 50C-26.9 50 -24.1 49.9 -22.2 49C-21.9 48.8 -21.7 48.5 -21.5 48.4C-22.1 46.9 -22.6 45.4 -23.3 43.9C-26.9 44.4 -30.3 45.1 -34 43.9C-42.2 41.2 -43.5 29.1 -33.1 30C-29.8 30.3 -26.8 31.7 -23.8 33C-23.5 32.7 -23.3 32.6 -23 32.4C-22 31.4 -21.2 30 -20.4 28.9C-20.6 28.6 -20.7 28.4 -20.9 28.1C-21.4 27.5 -22.1 26.9 -22.7 26.3C-24.5 24.5 -26.2 22.3 -27.1 19.9C-28 17.7 -28.2 15 -26.6 13.2C-23.2 9.2 -15.3 12.6 -12 15.1C-9.4 17 -7.5 19.7 -5.2 21.9C-4.1 21.3 -2.8 20.5 -1.8 19.5C-1.5 19.2 -1.4 19 -1.2 18.7C-3.8 15.6 -6.4 12.5 -9.8 10.2C-14.3 7.1 -21 4.8 -26.4 6.8C-34.4 9.7 -34.2 18.5 -30.6 24.7Z" />
                </defs>
                <g mask="url(#fm)">
                  <rect x="-42.5" width="475" height="844" fill="url(#fg)" />
                  <use href="#ql" transform="translate(39 22) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <use href="#ql" transform="translate(195 22) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <use href="#ql" transform="translate(351 22) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <use href="#ql" transform="translate(-39 126) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(117 126) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(273 126) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(429 126) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(39 230) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <use href="#ql" transform="translate(195 230) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <use href="#ql" transform="translate(351 230) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <use href="#ql" transform="translate(-39 334) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(117 334) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(273 334) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(429 334) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(39 438) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <use href="#ql" transform="translate(195 438) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <use href="#ql" transform="translate(351 438) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <use href="#ql" transform="translate(-39 542) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(117 542) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(273 542) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(429 542) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(39 646) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <use href="#ql" transform="translate(195 646) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <use href="#ql" transform="translate(351 646) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <use href="#ql" transform="translate(-39 750) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(117 750) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(273 750) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(429 750) rotate(-14) scale(.62)" fill="#eceef4" />
                  <use href="#ql" transform="translate(39 854) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <use href="#ql" transform="translate(195 854) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <use href="#ql" transform="translate(351 854) rotate(-14) scale(.62)" fill="#9ca1b1" />
                  <text x="195" y="252" textAnchor="middle" fontFamily="'QL Jalnan', 'Noto Sans KR', sans-serif" fontSize="42" fill="#17131a">내가 제일 많이</text>
                  <text x="195" y="306" textAnchor="middle" fontFamily="'QL Jalnan', 'Noto Sans KR', sans-serif" fontSize="42" fill="#17131a">간 오프 유형은</text>
                  <text x="195" y="360" textAnchor="middle" fontFamily="'QL Jalnan', 'Noto Sans KR', sans-serif" fontSize="42" fill="#17131a">뭘까요?</text>
                  <text x="195" y="602" textAnchor="middle" fontFamily="'QL Jalnan', 'Noto Sans KR', sans-serif" fontSize="27" fill="#17131a">동전으로 긁어보세요</text>
                </g>
              </svg>
            </div>
            {fresh && (
              <img src="/assets/r26/bigcoin.webp" alt="" style={{ position: 'absolute', left: '130px', top: '420px', width: '130px', height: '130px', pointerEvents: 'none', filter: 'drop-shadow(8px 12px 7px rgba(40,40,60,.45))', animation: 'type-rub .42s ease-in-out infinite alternate' }} />
            )}
            {wait && (
              <button type="button" onClick={open} style={{ position: 'absolute', left: '125px', top: '762px', width: '140px', height: '48px', border: '2px solid #17131a', borderRadius: '999px', background: '#ffffff', color: '#17131a', fontSize: '16px', fontWeight: 700 }}>바로 보기</button>
            )}
          </>)}
          <Bars nav={this.props.nav} on="#17131a" off="rgba(23,19,26,0.25)" z={5} />
          <button type="button" data-nav="prev" onClick={goPrev} aria-label="이전 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '-42.5px', top: '70px', width: '172.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-nav="next" onClick={goNext} aria-label="다음 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '130px', top: '70px', width: '302.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" aria-label="닫기" style={{ position: 'absolute', zIndex: 5, right: '-34px', top: '26px', width: '44px', height: '44px', border: '0', padding: '0', background: 'transparent', color: '#17131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={goClose}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
        </div></div>
      </>
    );
  }
}
