import Card, { Bars } from '../Card';
import { NUM, NAME } from '../cardText';
import { img } from '../img';
import { LOGO } from '../logo';
import { TYPE_ART, typeSpots } from '../typeArt';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes type-pop{0%{transform:scale(0)}65%{transform:scale(1.12)}100%{transform:none}}
@keyframes type-nudge{from{transform:rotate(-7deg) scale(.96)}to{transform:rotate(-7deg) scale(1.06)}}
.r26 button:focus-visible{outline:4px solid #17131a;outline-offset:-6px;border-radius:24px}
@keyframes type-rub{from{transform:translate(-46px,10px) rotate(-10deg)}to{transform:translate(46px,-10px) rotate(8deg)}}
@keyframes type-wob{0%{transform:scale(.9) rotate(-4deg)}35%{transform:scale(1.1) rotate(5deg)}60%{transform:scale(.98) rotate(-3deg)}100%{transform:none}}
@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

// 은박에 깔리는 로고의 자리와 색
const LOGOS = Array.from({ length: 9 }, (_, r) => Array.from({ length: 4 }, (_, c) => [c * 156 + (r % 2 ? -39 : 39), r * 104 + 22, r % 2 ? '#eceef4' : '#9ca1b1'])).flat().filter(q => q[0] < 440);
// 이름이 길면 줄이고, 줄인 만큼 내려서 가운데를 맞춘다
const title = (text, top, size) => {
  const s = text.length > 5 ? Math.round(size * 0.86) : size;
  return { text, top: top + Math.round((size - s) * 0.55), size: s };
};

export default class Type extends Card {
  static pics(d) {
    return [...typeSpots(d.types.keys).map(([k]) => img('y-' + TYPE_ART[k].art)), img('bigcoin')];
  }
  constructor(props) {
    super(props);
    this.state = { path: '', step: props.still ? 2 : 0 };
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
    const { keys, names, n } = this.props.d.types;
    const one = keys.length === 1, many = keys.length > 2, art = TYPE_ART[one ? keys[0] : 'festival'];
    return {
      bg: art.bg,
      dot: art.dot,
      ink: art.num || '#ffe14a',
      titles: one ? [title(names[0], 142, 76)] : many ? [title('골고루', 136, 76)] : [title(names[0], 136, 58), title(names[1], 200, 58)],
      tags: many ? names : [],
      spots: typeSpots(keys),
      count: n,
      unit: one ? '번' : '번씩',
      path: path || 'M-99 -99',
      foil: step < 2,
      fresh: step === 0 && !path,
      wait: step === 0,
      op: step ? 0 : 1,
      wob: step ? 'type-wob .6s ease-out' : 'none',
      num: step ? 'type-pop .45s ease-out' : 'none',
      open: () => this.open(),
    };
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, bg, dot, ink, titles, tags, spots, count, unit, wob, num, foil, op, path, fresh, wait, open, goPrev, goNext, goClose } = v;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', background: `radial-gradient(circle at 50% 46%, rgba(255,255,255,.5), transparent 48%), linear-gradient(transparent 60%, rgba(20,0,60,.2)), radial-gradient(circle, ${dot} 19px, transparent 19.6px) 0 0 / 98px 98px, radial-gradient(circle, ${dot} 19px, transparent 19.6px) 49.0px 49.0px / 98px 98px, linear-gradient(${bg}, ${bg})`, backgroundOrigin: 'border-box' }}>
          <div style={{ position: 'absolute', left: '0', right: '0', top: '104px', textAlign: 'center' }}><span style={{ display: 'inline-block', padding: '4px 12px', background: '#17131a', color: '#ffffff', fontSize: '18px', lineHeight: '26px', fontWeight: 900 }}>제일 많이 간 오프</span></div>
          {titles.map(t => (
            <div key={t.text} style={{ position: 'absolute', left: '0', right: '0', top: t.top, textAlign: 'center', ...NAME, fontSize: t.size, lineHeight: 1.1, color: '#ffffff', WebkitTextStroke: '10px #17131a', paintOrder: 'stroke fill' }}>{t.text}</div>
          ))}
          {tags.length > 0 && (
            <div style={{ position: 'absolute', left: '14px', right: '14px', top: '230px', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px' }}>
              {tags.map(t => <span key={t} style={{ padding: '3px 9px', background: '#ffffff', border: '2px solid #17131a', fontSize: '15px', lineHeight: '20px', fontWeight: 900 }}>{t}</span>)}
            </div>
          )}
          <div style={{ position: 'absolute', inset: '0', transformOrigin: '195px 410px', animation: wob }}>
            {spots.map(([k, x, y, w]) => (
              <img key={k} src={img('y-' + TYPE_ART[k].art)} alt={TYPE_ART[k].alt} style={{ position: 'absolute', left: x - w / 2, top: y - w * 0.4722, width: w, height: w * 0.9444, filter: 'drop-shadow(8px 14px 11px rgba(30,0,50,.36))' }} />
            ))}
          </div>
          <div style={{ position: 'absolute', left: '0', right: '0', top: '588px', textAlign: 'center', ...NUM, fontSize: '128px', lineHeight: 1.1, color: ink, WebkitTextStroke: '12px #17131a', paintOrder: 'stroke fill', animation: num }}>{count}<span style={{ fontSize: '72px' }}>{unit}</span></div>
          {foil && (<>
            <div style={{ position: 'absolute', inset: '0', touchAction: 'none', cursor: 'grab', userSelect: 'none', opacity: op, transition: 'opacity .35s' }}>
              <svg width="475" height="844" viewBox="-42.5 0 475 844" role="img" aria-label="은박으로 가려진 복권. 내가 제일 많이 간 오프 유형은 뭘까요?" style={{ display: 'block', marginLeft: '-42.5px' }}>
                <defs>
                  <linearGradient id="type-fg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d3d6de" /><stop offset=".3" stopColor="#b9bdc9" /><stop offset=".5" stopColor="#e6e8ee" /><stop offset=".72" stopColor="#b4b8c5" /><stop offset="1" stopColor="#cfd2db" /></linearGradient>
                  <mask id="type-fm" maskUnits="userSpaceOnUse" x="-42.5" y="0" width="475" height="844"><rect x="-42.5" width="475" height="844" fill="#ffffff" /><path d={path} fill="none" stroke="#000000" strokeWidth="112" strokeLinecap="round" strokeLinejoin="round" /></mask>
                  <path id="type-ql" d={LOGO} />
                </defs>
                <g mask="url(#type-fm)">
                  <rect x="-42.5" width="475" height="844" fill="url(#type-fg)" />
                  {LOGOS.map(([x, y, c]) => <use key={x + ',' + y} href="#type-ql" transform={`translate(${x} ${y}) rotate(-14) scale(.62)`} fill={c} />)}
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
          <button type="button" data-ui data-nav="prev" onClick={goPrev} aria-label="이전 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '-42.5px', top: '70px', width: '172.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-ui data-nav="next" onClick={goNext} aria-label="다음 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '130px', top: '70px', width: '302.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-ui aria-label="닫기" style={{ position: 'absolute', zIndex: 5, right: '-42px', top: '18px', width: '60px', height: '60px', border: '0', padding: '0', background: 'transparent', color: '#17131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={goClose}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
        </div></div>
      </>
    );
  }
}
