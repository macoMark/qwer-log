import Card, { Bars } from '../Card';
import { img } from '../img';
import { stickers } from '../cityStickers';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes city-pop{0%{transform:scale(0)}65%{transform:scale(1.12)}100%{transform:none}}
@keyframes city-nudge{from{transform:rotate(-7deg) scale(.96)}to{transform:rotate(-7deg) scale(1.06)}}
.r26 button:focus-visible{outline:4px solid #17131a;outline-offset:-6px;border-radius:24px}
@keyframes city-roll{0%{transform:translateX(-420px) rotate(-9deg)}62%{transform:translateX(12px) rotate(5deg)}82%{transform:rotate(-2deg)}100%{transform:none}}
@keyframes city-bump{0%,100%{transform:none}50%{transform:scale(1.008,.992)}}
@keyframes city-slap{0%{transform:scale(2.4) rotate(18deg);opacity:0}55%{transform:scale(.9) rotate(-3deg);opacity:1}100%{transform:none}}
@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

// 캐리어에서 스티커를 붙일 수 있는 자리
const on = d => stickers(d.cities, 47.6, 118.9, 276.7, 335.3);

// 다녀온 도시. 캐리어에 도시 스티커가 하나씩 모두 붙는다. 도시가 많을수록 스티커가 다 같이 작아진다
export default class City extends Card {
  static pics(d) {
    on(d); // 자리를 정하는 데 시간이 걸려서 리캡을 여는 동안 미리 해 둔다
    return ['luggage', 'tag'].map(img);
  }
  constructor(props) {
    super(props);
    this.state = { step: props.still ? 2 : 0 };
    this.timers = [];
    this.stickers = on(props.d);
  }
  componentDidMount() {
    if (this.props.still) return;
    this.timers.push(setTimeout(() => this.setState({ step: 1 }), 900));
    this.timers.push(setTimeout(() => this.setState({ step: 2 }), 3200));
  }
  componentWillUnmount() {
    this.timers.forEach(clearTimeout);
  }
  ready() {
    return this.state.step >= 2;
  }
  cardVals() {
    const s = this.state.step;
    const gap = Math.min(0.22, 1.9 / this.stickers.length); // 많을수록 빨리 붙여서 모두 2초쯤
    return {
      done: s >= 2,
      bump: s === 1 ? 'city-bump .2s .16s ease-in-out 9' : 'none',
      slap: i => (s >= 1 ? 'city-slap .28s ' + (i * gap).toFixed(2) + 's ease-out both' : 'city-slap .28s ease-out both paused'),
    };
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, bump, slap, done, goPrev, goNext, goClose } = v;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', background: 'radial-gradient(circle at 50% 42%, rgba(255,255,255,.6), transparent 52%), linear-gradient(transparent 50%, rgba(0,80,70,.4)), linear-gradient(#4fd3c4 3px, transparent 3.5px) 0 -2px / 48px 48px, linear-gradient(90deg, #4fd3c4 3px, transparent 3.5px) 1px 0 / 48px 48px, linear-gradient(#22baaa, #22baaa)', backgroundOrigin: 'border-box', fontFamily: 'Pretendard, \'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <div aria-hidden="true" style={{ position: 'absolute', left: '-42.5px', right: '-42.5px', bottom: '0', height: '220px', background: 'linear-gradient(#c94f7f, #ff8fb8 42%, #f77aa8)' }} />
          <div aria-hidden="true" style={{ position: 'absolute', left: '10px', top: '640px', width: '370px', height: '58px', background: 'radial-gradient(closest-side, rgba(35,12,0,0.6), rgba(35,12,0,0.27) 55%, transparent)' }} />
          <h1 style={{ position: 'absolute', left: '0', right: '0', top: '50px', margin: '0', textAlign: 'center', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '30px', lineHeight: 1.16 }}>어디어디<br />다녔을까?</h1>
          <div style={{ position: 'absolute', left: '9px', top: '136px', width: '372px', height: '537.3px', transformOrigin: '50% 100%', animation: 'city-roll .8s ease-out' }}>
            <div style={{ position: 'absolute', inset: '0', transformOrigin: '50% 100%', animation: bump }}>
              <img src="/assets/r26/luggage.webp" alt="캐리어" style={{ position: 'absolute', left: '0', top: '0', width: '372px', height: '537.3px' }} />
              {this.stickers.map(t => (
                <div key={t.name} style={{ position: 'absolute', left: t.x + 'px', top: t.y + 'px', width: t.w + 'px', height: t.h + 'px', animation: slap(t.i) }}><div style={{ transform: `rotate(${t.r}deg)` }}>
                  <svg role="img" aria-label={t.name + ' 스티커'} width={t.w} height={t.h} viewBox={t.box} style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 1.5px 1px rgba(60,25,0,.5))' }} dangerouslySetInnerHTML={{ __html: t.svg }} />
                </div></div>
              ))}
            </div>
          </div>
          {done && (
            <div role="status" style={{ position: 'absolute', left: '41px', top: '684px', width: '300px', height: '150px', animation: 'city-pop .4s ease-out' }}><div style={{ position: 'absolute', inset: '0', transform: 'rotate(-4deg)' }}><img src="/assets/r26/tag.webp" alt="" style={{ position: 'absolute', inset: '0', width: '300px', height: '150px', filter: 'drop-shadow(4px 9px 6px rgba(90,0,40,.45))' }} /><span style={{ position: 'absolute', left: '109px', top: '0', width: '170px', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '\'Do Hyeon\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: this.stickers.length > 9 ? '34px' : '40px', whiteSpace: 'nowrap' }}>도시 {this.stickers.length}곳</span></div></div>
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
