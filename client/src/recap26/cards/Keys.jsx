import { Fragment } from 'react';
import Card, { Bars } from '../Card';
import { img } from '../img';
import { TONE } from '../keyrings';
import { F, board, fit } from '../keysBoard';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes keys-hookin{0%{transform:scale(0)}65%{transform:scale(1.15)}100%{transform:none}}
@keyframes keys-hang{0%{transform:translateY(calc(var(--k) * -10px)) rotate(5deg) scale(1.4);opacity:0;animation-timing-function:ease-out}38%{transform:translateY(calc(var(--k) * -7px)) rotate(5deg);opacity:1;animation-timing-function:ease-in}50%{transform:rotate(4deg)}68%{transform:rotate(-8deg)}84%{transform:rotate(5deg)}100%{transform:rotate(-2deg)}}
@keyframes keys-sway{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}
@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

const PER = 9; // 한 화면에 거는 개수

function sheet(keys) {
  const b = board(keys.length), { hole, k, q } = b, u = hole / 26;
  return (
    <div style={{ position: 'absolute', inset: '0 -42.5px', border: '0 solid transparent', borderWidth: '0 42.5px', background: b.wall, backgroundOrigin: 'border-box, padding-box, padding-box, padding-box' }}>
      <ul style={{ listStyle: 'none', margin: '0', padding: '0' }}>
        {keys.map((key, i) => {
          const { x, y } = b.spots[i], top = y - b.up, wide = key.wide ? 1.35 : 1, hang = 0.4 + i * 0.13, [size, pad] = fit(key.label, b.name[0], keys.length);
          return (
            <li key={key.img}>
              <img src={img(key.img)} alt="" style={{ '--k': k, position: 'absolute', left: F(x - (160 * wide + 1.5) * q) + 'px', top: F(top) + 'px', width: F(320 * wide * q) + 'px', height: F(500 * q) + 'px', transformOrigin: `${F((160 * wide + 1.5) * q)}px 4.2%`, filter: `drop-shadow(${F(6 * k)}px ${F(10 * k)}px ${F(5 * k)}px rgba(60,28,0,.42))`, animation: `keys-hang .8s ${hang.toFixed(2)}s both, keys-sway 1.9s ${(hang + 0.8).toFixed(2)}s ease-in-out infinite alternate` }} />
              <img src={img('dowel')} alt="" style={{ position: 'absolute', left: F(x - 0.4 * hole) + 'px', top: F(y - 0.4 * hole) + 'px', width: F(0.8 * hole) + 'px', height: F(0.8 * hole) + 'px', filter: `drop-shadow(${F(3 * u)}px ${F(5 * u)}px ${F(2.5 * u)}px rgba(60,28,0,.55))`, animation: `keys-hookin .3s ${(0.1 + i * 0.06).toFixed(2)}s ease-out both` }} />
              <div style={{ position: 'absolute', left: F(x - 90) + 'px', top: F(top + k * 187) + 'px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ padding: `4px ${pad}px`, background: TONE[key.tone][0], color: TONE[key.tone][1], fontSize: size + 'px', lineHeight: b.name[1] + 'px', fontWeight: 900, whiteSpace: 'nowrap' }}>{key.label}</span>
                <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: b.crit[0] + 'px', lineHeight: b.crit[1] + 'px', fontWeight: 700, whiteSpace: 'nowrap' }}>{key.crit}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// 받은 키링. 한 화면에 9개까지 걸고, 넘으면 다음 쪽에 이어서 건다. 최대 3쪽
export default class Keys extends Card {
  static pics = d => ['dowel', ...d.keys.map(k => k.img)].map(img);

  constructor(props) {
    super(props);
    this.pages = Math.ceil(props.d.keys.length / PER);
    this.state = { p: 0 };
  }

  page() {
    return this.state.p;
  }

  // 이 쪽에 걸린 개수가 많을수록 오래 머문다. 1~2개 3초, 3~4개 4초, 5~7개 5초, 8~9개 6초
  dwell() {
    const n = Math.min(PER, this.props.d.keys.length - this.state.p * PER);
    return 3 + Math.round((n - 1) * 3 / (PER - 1));
  }

  // 톡 누르면 다음 쪽으로. 마지막 쪽이면 다음 카드로 넘어간다
  fwd() {
    if (this.state.p + 1 >= this.pages) return false;
    this.setState(s => ({ p: s.p + 1 }));
    return true;
  }

  // 뒤쪽에서 왼쪽을 누르면 이전 카드가 아니라 앞쪽으로
  back() {
    if (!this.state.p) return false;
    this.setState(s => ({ p: s.p - 1 }));
    return true;
  }

  cardVals() {
    // 저장용 그림은 몇 쪽인지 밖에서 정한다
    return { p: this.props.still ? this.props.page || 0 : this.state.p };
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, p, goPrev, goNext, goClose } = v;
    const { keys } = this.props.d, sheets = this.pages;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', fontFamily: '\'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <Fragment key={p}>{sheet(keys.slice(p * PER, p * PER + PER))}</Fragment>
          <h1 style={{ position: 'absolute', left: '0', right: '0', top: '48px', margin: '0', textAlign: 'center', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '33px', lineHeight: 1.16 }}>받은 키링 {keys.length}개</h1>
          {sheets > 1 && (
            <span role="status" aria-label={`${sheets}쪽 가운데 ${p + 1}쪽`} style={{ position: 'absolute', left: '175px', width: '40px', top: '90px', textAlign: 'center', borderRadius: '999px', background: '#17131a', color: '#ffffff', fontSize: '15px', lineHeight: '20px', fontWeight: 900 }}>{p + 1}/{sheets}</span>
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
