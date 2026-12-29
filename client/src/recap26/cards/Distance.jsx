import Card, { Bars } from '../Card';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes distance-pop{0%{transform:scale(0)}65%{transform:scale(1.12)}100%{transform:none}}
@keyframes distance-nudge{from{transform:rotate(-7deg) scale(.96)}to{transform:rotate(-7deg) scale(1.06)}}
.r26 button:focus-visible{outline:4px solid #17131a;outline-offset:-6px;border-radius:24px}
@keyframes distance-lap{0%{transform:translate(69.9px,-17.4px) rotate(-28deg) scale(0.86,0.860);z-index:5}4.17%{transform:translate(66.2px,-21.8px) rotate(0deg) scale(-0.808,0.808);z-index:2}8.33%{transform:translate(58.1px,-24.8px) rotate(-2deg) scale(-0.76,0.760);z-index:2}12.5%{transform:translate(46.0px,-26.0px) rotate(-4deg) scale(-0.719,0.719);z-index:2}16.67%{transform:translate(30.7px,-25.5px) rotate(-7deg) scale(-0.687,0.687);z-index:2}20.83%{transform:translate(13.4px,-23.3px) rotate(-10deg) scale(-0.667,0.667);z-index:2}25%{transform:translate(-4.8px,-19.4px) rotate(-14deg) scale(-0.66,0.660);z-index:2}29.17%{transform:translate(-22.8px,-14.2px) rotate(-18deg) scale(-0.667,0.667);z-index:2}33.33%{transform:translate(-39.1px,-8.1px) rotate(-21deg) scale(-0.687,0.687);z-index:2}37.5%{transform:translate(-52.8px,-1.4px) rotate(-24deg) scale(-0.719,0.719);z-index:2}41.67%{transform:translate(-62.9px,5.4px) rotate(-26deg) scale(-0.76,0.760);z-index:2}45.83%{transform:translate(-68.7px,11.8px) rotate(-28deg) scale(-0.808,0.808);z-index:2}50%{transform:translate(-69.9px,17.4px) rotate(0deg) scale(0.86,0.860);z-index:5}54.17%{transform:translate(-66.2px,21.8px) rotate(0deg) scale(0.912,0.912);z-index:5}58.33%{transform:translate(-58.1px,24.8px) rotate(-2deg) scale(0.96,0.960);z-index:5}62.5%{transform:translate(-46.0px,26.0px) rotate(-4deg) scale(1.001,1.001);z-index:5}66.67%{transform:translate(-30.7px,25.5px) rotate(-7deg) scale(1.033,1.033);z-index:5}70.83%{transform:translate(-13.4px,23.3px) rotate(-10deg) scale(1.053,1.053);z-index:5}75%{transform:translate(4.8px,19.4px) rotate(-14deg) scale(1.06,1.060);z-index:5}79.17%{transform:translate(22.8px,14.2px) rotate(-18deg) scale(1.053,1.053);z-index:5}83.33%{transform:translate(39.1px,8.1px) rotate(-21deg) scale(1.033,1.033);z-index:5}87.5%{transform:translate(52.8px,1.4px) rotate(-24deg) scale(1.001,1.001);z-index:5}91.67%{transform:translate(62.9px,-5.4px) rotate(-26deg) scale(0.96,0.960);z-index:5}95.83%{transform:translate(68.7px,-11.8px) rotate(-28deg) scale(0.912,0.912);z-index:5}100%{transform:translate(69.9px,-17.4px) rotate(-28deg) scale(0.86,0.860);z-index:5}}
@keyframes distance-half{0%{transform:translate(-69.9px,17.4px) rotate(0deg) scale(0.86,0.860);z-index:5}8.33%{transform:translate(-66.2px,21.8px) rotate(0deg) scale(0.912,0.912);z-index:5}16.67%{transform:translate(-58.1px,24.8px) rotate(-2deg) scale(0.96,0.960);z-index:5}25%{transform:translate(-46.0px,26.0px) rotate(-4deg) scale(1.001,1.001);z-index:5}33.33%{transform:translate(-30.7px,25.5px) rotate(-7deg) scale(1.033,1.033);z-index:5}41.67%{transform:translate(-13.4px,23.3px) rotate(-10deg) scale(1.053,1.053);z-index:5}50%{transform:translate(4.8px,19.4px) rotate(-14deg) scale(1.06,1.060);z-index:5}58.33%{transform:translate(22.8px,14.2px) rotate(-18deg) scale(1.053,1.053);z-index:5}66.67%{transform:translate(39.1px,8.1px) rotate(-21deg) scale(1.033,1.033);z-index:5}75%{transform:translate(52.8px,1.4px) rotate(-24deg) scale(1.001,1.001);z-index:5}83.33%{transform:translate(62.9px,-5.4px) rotate(-26deg) scale(0.96,0.960);z-index:5}91.67%{transform:translate(68.7px,-11.8px) rotate(-28deg) scale(0.912,0.912);z-index:5}100%{transform:translate(69.9px,-17.4px) rotate(-28deg) scale(0.86,0.860);z-index:5}}
@keyframes distance-plant{0%{transform:translateY(300px)}65%{transform:translateY(-10px)}100%{transform:none}}
input[type=range]::-webkit-slider-thumb{width:112px;height:90px}
input[type=range]::-moz-range-thumb{width:112px;height:90px}
@keyframes distance-nudge{0%,62%,100%{translate:0;rotate:0deg}14%{translate:26px;rotate:5deg}28%{translate:-7px;rotate:-4deg}42%{translate:15px;rotate:3deg}54%{translate:-2px;rotate:-1deg}}
@keyframes distance-ticket{0%{transform:translateY(230px) rotate(7deg)}65%{transform:translateY(-10px) rotate(-1.5deg)}100%{transform:none}}
@keyframes distance-flight{0%{transform:translate(-230px,40px) rotate(-14deg) scale(.8)}60%{transform:translate(6px,-14px) rotate(-6deg) scale(1.1)}100%{transform:none}}
@keyframes distance-fall{0%{transform:translateY(-420px) rotate(-220deg)}62%{transform:none}78%{transform:translateY(-34px) rotate(14deg)}100%{transform:none}}
@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

export default class Distance extends Card {
  constructor(props) {
    super(props);
    this.state = { val: 0, touched: false, done: false };
  }
  // 눈금 칸 수. 끝은 실제 거리 바로 위의 100, 1,000, 10,000, 100,000 중 하나
  steps(km) {
    return Math.max(1, Math.min(4, Math.ceil(Math.log10(Math.max(km, 1)) - 1e-9) - 1));
  }
  // 손잡이 위치(0부터 1000)를 거리로. 눈금은 모두 같은 간격
  toKm(v, n) {
    const p = (v / 1000) * n;
    if (p <= 1) return Math.round(p * 20) * 5;
    const k = Math.pow(10, 1 + p);
    const u = Math.pow(10, Math.floor(Math.log10(k) + 1e-9) - 1);
    return Math.round(k / u) * u;
  }
  // 실제 거리가 어느 정도인지
  compare(km) {
    const PLACES = [['인천', 27], ['수원', 34], ['이천', 52], ['천안', 84], ['충주', 105], ['대전', 140], ['전주', 194], ['대구', 238], ['부산', 325], ['제주', 454], ['히로시마', 606], ['오사카', 829], ['도쿄', 1149], ['타이베이', 1485], ['홍콩', 2092], ['하노이', 2742], ['방콕', 3722], ['싱가포르', 4672], ['뭄바이', 5595], ['두바이', 6783], ['시드니', 8329], ['파리', 8966], ['LA', 9586], ['뉴욕', 11053], ['멕시코시티', 12052], ['케이프타운', 13714], ['리마', 16306], ['상파울루', 18342]];
    const HALF = 20037;
    const compare = km => {
      if (km < 20) return { from: '우리 동네', to: '한 바퀴', text: '동네를 한 바퀴 도는 거리예요' };
      const best = PLACES.reduce((a, b) => (Math.abs(Math.log(km / b[1])) < Math.abs(Math.log(km / a[1])) ? b : a));
      const end = (far, same, r) => (r > 1.07 ? far : r < 0.93 ? '거의 ' + same : same);
      if (km / HALF > 1 || Math.log(HALF / km) < Math.abs(Math.log(km / best[1]))) {
        const h = Math.max(1, Math.round(km / HALF));
        const n = h === 1 ? '반 바퀴' : (['', '한', '두', '세', '네', '다섯'][h >> 1] || (h >> 1)) + ' 바퀴' + (h % 2 ? ' 반' : '');
        const r = km / (h * HALF);
        return { from: '지구', to: n, half: h, text: '지구를 ' + (r > 1.07 ? n + ' 돌고도 남는 거리예요' : r < 0.93 ? '거의 ' + n + ' 도는 거리예요' : n + ' 도는 거리예요') };
      }
      const r = km / best[1];
      return { from: '서울', to: best[0], text: '서울에서 ' + best[0] + (r > 1.07 ? '까지 가고도 남는 거리예요' : r < 0.93 ? '까지 거의 다 가는 거리예요' : '까지 가는 거리예요') };
    };
    return compare(km);
  }
  // 어디를 끌어도 운동화가 손가락만큼 움직인다
  dragStart() {
    this.from = this.state.val;
  }
  dragMove(p, p0) {
    if (this.state.done) return;
    this.setState({ val: Math.max(0, Math.min(1000, Math.round(this.from + (p.x - p0.x) * 1000 / 276))), touched: true });
  }
  // 답을 찍기 전에는 좌우를 눌러도 안 넘어간다
  lock() {
    return !this.state.done;
  }
  ready() {
    return this.state.done;
  }
  cardVals() {
    const { val, touched, done } = this.state;
    const KM = 3420;
    const n = this.steps(KM);
    const km = this.toKm(val, n);
    const c = this.compare(KM);
    const cx = 70 + 276 * val / 1000;
    const h = c.half || 0; // 반 바퀴가 몇 번인지
    const LAP = 0.7;
    const size = t => (t.length < 3 ? 40 : t.length < 4 ? 34 : t.length < 5 ? 27 : t.includes(' ') ? 24 : 22) + 'px';
    return {
      val,
      km: km.toLocaleString('ko-KR'),
      gs: (km < 10000 ? 74 : km < 100000 ? 64 : 58) + 'px',
      real: KM.toLocaleString('ko-KR'),
      rs: (KM < 10000 ? 78 : KM < 100000 ? 62 : 54) + 'px',
      from: c.from,
      to: c.to,
      text: c.text,
      globe: c.from === '지구',
      flat: c.from !== '지구',
      hp: c.from === '지구' ? '176px' : '14px',
      orbit: (h % 2 ? 'distance-half ' + LAP / 2 + 's 1.4s linear both' : '') + (h > 1 ? (h % 2 ? ', ' : '') + 'distance-lap ' + LAP + 's ' + (1.4 + (h % 2) * LAP / 2) + 's linear ' + (h >> 1) + ' ' + (h % 2 ? 'forwards' : 'both') : ''),
      land: 'distance-pop .35s ' + (1.4 + h * LAP / 2).toFixed(2) + 's ease-out both',
      gt: (c.to.length < 6 ? 32 : c.to.length < 7 ? 29 : 25) + 'px',
      fs: size(c.from),
      ts: size(c.to),
      guess: !done,
      done,
      fresh: !touched && !done,
      // 건드리기 전에는 앞뒤로 조금씩 움직여서 끌 수 있다고 알려준다
      nudge: !touched && !done ? 'distance-nudge 2.6s .9s ease-in-out infinite' : 'none',
      t1: done ? '이만큼' : '얼마나 멀리',
      t2: done ? '다녔어요!' : '다녔을까?',
      btn: touched ? '이만큼!' : '바로 보기',
      px: 70 + 276 * Math.min(1, (KM <= 100 ? KM / 100 : Math.log10(KM) - 1) / n) - 30 + 'px',
      l0: 70 + 276 * 1 / n - 38 + 'px',
      d0: 0 < n ? 'flex' : 'none',
      l1: 70 + 276 * 2 / n - 38 + 'px',
      d1: 1 < n ? 'flex' : 'none',
      l2: 70 + 276 * 3 / n - 38 + 'px',
      d2: 2 < n ? 'flex' : 'none',
      l3: 70 + 276 * 4 / n - 38 + 'px',
      d3: 3 < n ? 'flex' : 'none',
      tf: n > 3 ? '12px' : '14px',
      mx: Math.max(4, Math.min(216, cx - 85)) + 'px',
      sx: cx - 56 + 'px',
      rot: Math.sin(val / 16) * 7 + 'deg',
      so: done && !touched ? 0 : 1,
      set: e => this.setState({ val: Number(e.target.value), touched: true }),
      go: () => this.setState({ done: true }),
    };
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, t1, t2, guess, gs, km, done, rs, real, l0, d0, tf, l1, d1, l2, d2, l3, d3, px, mx, so, text, hp, flat, fs, from, ts, to, globe, orbit, gt, land, sx, rot, nudge, fresh, val, set, go, btn, goPrev, goNext, goClose } = v;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pan-y pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', background: 'radial-gradient(circle at 50% 28%, rgba(255,255,255,.6), transparent 46%), linear-gradient(transparent 30%, rgba(60,110,0,.3) 60%), repeating-linear-gradient(45deg, #abd324 0 14px, #b6dd32 14px 40px)', backgroundOrigin: 'border-box', fontFamily: 'Pretendard, \'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <h1 style={{ position: 'absolute', left: '0', right: '0', top: '50px', margin: '0', textAlign: 'center', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '30px', lineHeight: 1.16 }}>{t1}<br />{t2}</h1>
          <img src="/assets/r26/sign.webp" alt="도로 표지판" style={{ position: 'absolute', left: '9px', top: '136px', width: '372px', height: '362px', transformOrigin: '50% 100%', animation: 'distance-plant .6s ease-out' }} />
          {guess && (
            <div style={{ position: 'absolute', left: '24px', top: '150px', width: '342px', height: '146px', display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '5px', lineHeight: '146px', whiteSpace: 'nowrap', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, color: '#ffffff', fontSize: gs }}><span style={{ fontVariantNumeric: 'tabular-nums' }}>{km}</span><span style={{ fontSize: '36px' }}>km</span></div>
          )}
          {done && (
            <div role="status" style={{ position: 'absolute', left: '24px', top: '150px', width: '342px', height: '146px', display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '5px', lineHeight: '146px', whiteSpace: 'nowrap', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, color: '#ffe14a', fontSize: rs, animation: 'distance-pop .45s ease-out' }}><span style={{ fontSize: '32px' }}>약</span>{real}<span style={{ fontSize: '36px' }}>km</span></div>
          )}
          <div aria-hidden="true" style={{ position: 'absolute', left: '-42.5px', right: '-42.5px', top: '484px', height: '64px', background: 'linear-gradient(#4a474d, #2c2a30 30%, #242227)', borderTop: '3px solid #d9d5cc', boxSizing: 'border-box', display: 'flex', alignItems: 'center' }}>
            <div style={{ flex: 1, height: '6px', background: 'repeating-linear-gradient(90deg, #ffffff 0 22px, transparent 22px 40px)' }} />
          </div>
          <div style={{ position: 'absolute', left: '-42.5px', right: '-42.5px', top: '548px', height: '296px', background: 'linear-gradient(#e2558f, #ff77b1 22%, #fb6aa7)' }} />
          <div style={{ position: 'absolute', left: l0, top: '548px', width: '76px', display: d0, flexDirection: 'column', alignItems: 'center' }}><span style={{ width: '4px', height: '16px', background: '#17131a' }} /><span style={{ padding: '3px 5px', background: '#ffffff', border: '2px solid #17131a', fontSize: tf, lineHeight: '17px', fontWeight: 900, textAlign: 'center' }}>100<br /><span style={{ fontSize: '13px' }}>km</span></span></div>
          <div style={{ position: 'absolute', left: l1, top: '548px', width: '76px', display: d1, flexDirection: 'column', alignItems: 'center' }}><span style={{ width: '4px', height: '16px', background: '#17131a' }} /><span style={{ padding: '3px 5px', background: '#ffffff', border: '2px solid #17131a', fontSize: tf, lineHeight: '17px', fontWeight: 900, textAlign: 'center' }}>1,000<br /><span style={{ fontSize: '13px' }}>km</span></span></div>
          <div style={{ position: 'absolute', left: l2, top: '548px', width: '76px', display: d2, flexDirection: 'column', alignItems: 'center' }}><span style={{ width: '4px', height: '16px', background: '#17131a' }} /><span style={{ padding: '3px 5px', background: '#ffffff', border: '2px solid #17131a', fontSize: tf, lineHeight: '17px', fontWeight: 900, textAlign: 'center' }}>10,000<br /><span style={{ fontSize: '13px' }}>km</span></span></div>
          <div style={{ position: 'absolute', left: l3, top: '548px', width: '76px', display: d3, flexDirection: 'column', alignItems: 'center' }}><span style={{ width: '4px', height: '16px', background: '#17131a' }} /><span style={{ padding: '3px 5px', background: '#ffffff', border: '2px solid #17131a', fontSize: tf, lineHeight: '17px', fontWeight: 900, textAlign: 'center' }}>100,000<br /><span style={{ fontSize: '13px' }}>km</span></span></div>
          {done && (<>
            <img src="/assets/r26/star.webp" alt="실제 거리" style={{ position: 'absolute', left: px, top: '486px', width: '60px', height: '60px', zIndex: 2, filter: 'drop-shadow(0 6px 4px rgba(0,0,0,.5))', animation: 'distance-fall .7s ease-in both' }} />
            <div style={{ position: 'absolute', left: mx, top: '404px', width: '170px', textAlign: 'center', opacity: so, animation: 'distance-pop .35s ease-out' }}><span style={{ display: 'inline-block', padding: '4px 10px', background: '#17131a', color: '#ffffff', fontSize: '15px', lineHeight: '20px', fontWeight: 900, whiteSpace: 'nowrap' }}>내가 찍은 {km}km</span></div>
            <div role="status" aria-label={text} style={{ position: 'absolute', left: '18px', top: '634px', width: '354px', height: '186px', filter: 'drop-shadow(0 9px 8px rgba(110,0,50,.45))', animation: 'distance-ticket .6s .75s ease-out both' }}>
              <div style={{ position: 'absolute', inset: '0', borderRadius: '10px', background: 'linear-gradient(170deg, #fffdf5, #f5ecd9)', WebkitMask: 'radial-gradient(circle 10px at 300px 0, transparent 9.5px, #000000 10px) top / 100% 51% no-repeat, radial-gradient(circle 10px at 300px 100%, transparent 9.5px, #000000 10px) bottom / 100% 51% no-repeat', mask: 'radial-gradient(circle 10px at 300px 0, transparent 9.5px, #000000 10px) top / 100% 51% no-repeat, radial-gradient(circle 10px at 300px 100%, transparent 9.5px, #000000 10px) bottom / 100% 51% no-repeat', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', left: '0', right: '0', top: '0', height: '34px', paddingLeft: hp, background: '#1b78d0', color: '#ffffff', fontFamily: '\'Do Hyeon\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '21px', lineHeight: '34px' }}>2026 QWER</div>
                <div style={{ position: 'absolute', left: '299px', top: '14px', bottom: '14px', borderLeft: '3px dashed #c9bda4' }} />
                <div style={{ position: 'absolute', left: '313px', top: '46px', width: '28px', bottom: '16px', background: 'repeating-linear-gradient(#17131a 0 2px, transparent 2px 5px, #17131a 5px 9px, transparent 9px 11px, #17131a 11px 12px, transparent 12px 16px)' }} />
                <div style={{ position: 'absolute', left: '12px', right: '66px', top: '128px', height: '46px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderTop: '2px solid #17131a', fontSize: '16px', fontWeight: 900, letterSpacing: '-.4px', whiteSpace: 'nowrap' }}>{text}</div>
              </div>
              {flat && (<>
                <div style={{ position: 'absolute', left: '6px', top: '40px', width: '92px', height: '82px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Do Hyeon\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: fs, whiteSpace: 'nowrap' }}>{from}</div>
                <div style={{ position: 'absolute', left: '186px', top: '40px', width: '110px', height: '82px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Do Hyeon\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: ts, whiteSpace: 'nowrap', color: '#e8327f', animation: 'distance-pop .35s 2s ease-out both' }}>{to}</div>
                <img src="/assets/r26/toyplane.webp" alt="" style={{ position: 'absolute', left: '86px', top: '40px', width: '112px', height: '75px', filter: 'drop-shadow(3px 7px 4px rgba(60,40,0,.35))', animation: 'distance-flight 1.1s 1.1s cubic-bezier(.3,.6,.3,1) both' }} />
              </>)}
              {globe && (<>
                <div aria-hidden="true" style={{ position: 'absolute', left: '0', top: '0', width: '170px', height: '126px' }}>
                  <svg width="170" height="126" viewBox="0 0 170 126" style={{ position: 'absolute', left: '0', top: '0', zIndex: 1 }}><g transform="rotate(-14 82 62)"><path d="M10 62A72 20 0 0 1 154 62" fill="none" stroke="#e8327f" strokeWidth="3" strokeDasharray="6 5" /></g></svg>
                  <img src="/assets/r26/globe.webp" alt="" style={{ position: 'absolute', left: '30px', top: '10px', width: '104px', height: '104px', zIndex: 3, filter: 'drop-shadow(4px 8px 5px rgba(60,40,0,.42))', animation: 'distance-pop .45s .9s ease-out both' }} />
                  <svg width="170" height="126" viewBox="0 0 170 126" style={{ position: 'absolute', left: '0', top: '0', zIndex: 4 }}><g transform="rotate(-14 82 62)"><path d="M10 62A72 20 0 0 0 154 62" fill="none" stroke="#e8327f" strokeWidth="3" strokeDasharray="6 5" /></g></svg>
                  <img src="/assets/r26/toyplane.webp" alt="" style={{ position: 'absolute', left: '46px', top: '38px', width: '72px', height: '48px', filter: 'drop-shadow(2px 5px 3px rgba(60,40,0,.4))', animation: orbit }} />
                </div>
                <div style={{ position: 'absolute', left: '164px', top: '40px', width: '132px', height: '82px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Do Hyeon\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: gt, whiteSpace: 'nowrap', color: '#e8327f', animation: land }}>{to}</div>
              </>)}
            </div>
          </>)}
          <img src="/assets/r26/sneaker.webp" alt="" style={{ position: 'absolute', left: '0', top: '446px', width: '112px', height: '75px', filter: 'drop-shadow(0 7px 4px rgba(0,0,0,.5))', transform: `translateX(${sx}) rotate(${rot})`, transformOrigin: '50% 90%', opacity: so, animation: nudge }} />
          {fresh && (
            <div aria-hidden="true" style={{ position: 'absolute', left: '158px', top: '436px', display: 'flex', alignItems: 'center', gap: '6px', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '20px' }}>끌어보세요<svg width="34" height="26" viewBox="0 0 34 26"><path d="M2 13h26M19 3l11 10-11 10" fill="none" stroke="#17131a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
          )}
          {guess && (<>
            <input type="range" min="0" max="1000" step="1" value={val} aria-valuetext={`${km}km`} onInput={set} onChange={set} aria-label="다닌 거리 맞히기, 킬로미터" style={{ position: 'absolute', left: '14px', top: '440px', width: '388px', height: '90px', margin: '0', opacity: 0, pointerEvents: 'none' }} />
            <button type="button" onClick={go} style={{ position: 'absolute', left: '-12px', right: '-12px', top: '754px', height: '60px', border: '0', borderRadius: '999px', background: '#17131a', color: '#ffffff', fontSize: '17px', fontWeight: 700 }}>{btn}</button>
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
