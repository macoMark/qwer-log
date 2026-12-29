import Card, { Bars } from '../Card';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes keys-hookin{0%{transform:scale(0)}65%{transform:scale(1.15)}100%{transform:none}}
@keyframes keys-hang{0%{transform:translateY(-9.2px) rotate(5deg) scale(1.4);opacity:0;animation-timing-function:ease-out}38%{transform:translateY(-6.4px) rotate(5deg);opacity:1;animation-timing-function:ease-in}50%{transform:rotate(4deg)}68%{transform:rotate(-8deg)}84%{transform:rotate(5deg)}100%{transform:rotate(-2deg)}}
@keyframes keys-sway{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}
@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

export default class Keys extends Card {
  constructor(props) {
    super(props);
    // 키링은 한 화면에 9개까지. 넘으면 다음 쪽에 이어서 건다
    this.pages = 2;
    this.state = { p: 0 };
  }
  page() {
    return this.state.p;
  }
  // 톡 누르면 다음 쪽으로. 마지막 쪽이면 다음 카드로 넘어간다
  fwd() {
    if (this.state.p + 1 >= this.pages) return false;
    this.setState(s => ({ p: s.p + 1 }));
    return true;
  }
  // 뒤쪽에서 왼쪽을 누르면 이전 카드가 아니라 앞쪽으로
  lock(p) {
    if (p.x >= 130 || !this.state.p) return false;
    this.setState(s => ({ p: s.p - 1 }));
    return true;
  }
  cardVals() {
    const p = this.state.p;
    return { p1: p === 0, p2: p === 1, page: p + 1 };
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, p1, p2, page, goPrev, goNext, goClose } = v;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pan-y pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', background: 'radial-gradient(circle at 30% 12%, rgba(255,255,255,.75), transparent 60%), radial-gradient(circle at 50% 50%, #6d4215 2.3px, transparent 3px) -1.3px -6px / 20.667px 20.667px, radial-gradient(circle at 53% 54%, rgba(255,244,220,.5) 2.6px, transparent 3.4px) -1.3px -6px / 20.667px 20.667px, linear-gradient(160deg, #e9c893, #cf9f60)', backgroundOrigin: 'border-box, padding-box, padding-box, padding-box', fontFamily: 'Pretendard, \'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          {p1 && (
            <div style={{ position: 'absolute', inset: '0 -42.5px', border: '0 solid transparent', borderWidth: '0 42.5px', background: 'radial-gradient(circle at 30% 12%, rgba(255,255,255,.75), transparent 60%), radial-gradient(circle at 50% 50%, #6d4215 2.3px, transparent 3px) -1.3px -6px / 20.667px 20.667px, radial-gradient(circle at 53% 54%, rgba(255,244,220,.5) 2.6px, transparent 3.4px) -1.3px -6px / 20.667px 20.667px, linear-gradient(160deg, #e9c893, #cf9f60)', backgroundOrigin: 'border-box, padding-box, padding-box, padding-box' }}>
              <ul style={{ listStyle: 'none', margin: '0', padding: '0' }}>
                <li>
                  <img src="/assets/r26/k-n20.webp" alt="" style={{ position: 'absolute', left: '-5.4px', top: '136.1px', width: '110.4px', height: '172.5px', transformOrigin: '55.7px 4.2%', filter: 'drop-shadow(5.5px 9.2px 4.6px rgba(60,28,0,.42))', animation: 'keys-hang .8s 0.4s both, keys-sway 1.9s 1.20s ease-in-out infinite alternate' }} />
                  <img src="/assets/r26/dowel.webp" alt="" style={{ position: 'absolute', left: '42.0px', top: '140.7px', width: '16.5px', height: '16.5px', filter: 'drop-shadow(2.4px 4px 2px rgba(60,28,0,.55))', animation: 'keys-hookin .3s 0.10s ease-out both' }} />
                  <div style={{ position: 'absolute', left: '-39.7px', top: '308.2px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ padding: '4px 10px', background: '#17131a', color: '#ffffff', fontSize: '17px', lineHeight: '22px', fontWeight: 900, whiteSpace: 'nowrap' }}>큐떱 많이 봄</span>
                    <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: '14.5px', lineHeight: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>오프 총 20번 이상</span>
                  </div>
                </li>
                <li>
                  <img src="/assets/r26/k-home-g.webp" alt="" style={{ position: 'absolute', left: '120.0px', top: '136.1px', width: '149px', height: '172.5px', transformOrigin: '75px 4.2%', filter: 'drop-shadow(5.5px 9.2px 4.6px rgba(60,28,0,.42))', animation: 'keys-hang .8s 0.53s both, keys-sway 1.9s 1.33s ease-in-out infinite alternate' }} />
                  <img src="/assets/r26/dowel.webp" alt="" style={{ position: 'absolute', left: '186.7px', top: '140.7px', width: '16.5px', height: '16.5px', filter: 'drop-shadow(2.4px 4px 2px rgba(60,28,0,.55))', animation: 'keys-hookin .3s 0.16s ease-out both' }} />
                  <div style={{ position: 'absolute', left: '105.0px', top: '308.2px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ padding: '4px 10px', background: '#17131a', color: '#ffffff', fontSize: '17px', lineHeight: '22px', fontWeight: 900, whiteSpace: 'nowrap' }}>앵콜콘 두 번 감</span>
                    <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: '14.5px', lineHeight: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>2번 이상</span>
                  </div>
                </li>
                <li>
                  <img src="/assets/r26/k-launcher-a.webp" alt="" style={{ position: 'absolute', left: '284.0px', top: '136.1px', width: '110.4px', height: '172.5px', transformOrigin: '55.7px 4.2%', filter: 'drop-shadow(5.5px 9.2px 4.6px rgba(60,28,0,.42))', animation: 'keys-hang .8s 0.66s both, keys-sway 1.9s 1.46s ease-in-out infinite alternate' }} />
                  <img src="/assets/r26/dowel.webp" alt="" style={{ position: 'absolute', left: '331.4px', top: '140.7px', width: '16.5px', height: '16.5px', filter: 'drop-shadow(2.4px 4px 2px rgba(60,28,0,.55))', animation: 'keys-hookin .3s 0.22s ease-out both' }} />
                  <div style={{ position: 'absolute', left: '249.7px', top: '308.2px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ padding: '4px 10px', background: '#ffd21f', color: '#17131a', fontSize: '17px', lineHeight: '22px', fontWeight: 900, whiteSpace: 'nowrap' }}>로켓런처 올출</span>
                    <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: '14.5px', lineHeight: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>2번 모두</span>
                  </div>
                </li>
                <li>
                  <img src="/assets/r26/k-guitar-g.webp" alt="" style={{ position: 'absolute', left: '-5.4px', top: '363.5px', width: '110.4px', height: '172.5px', transformOrigin: '55.7px 4.2%', filter: 'drop-shadow(5.5px 9.2px 4.6px rgba(60,28,0,.42))', animation: 'keys-hang .8s 0.79s both, keys-sway 1.9s 1.59s ease-in-out infinite alternate' }} />
                  <img src="/assets/r26/dowel.webp" alt="" style={{ position: 'absolute', left: '42.0px', top: '368px', width: '16.5px', height: '16.5px', filter: 'drop-shadow(2.4px 4px 2px rgba(60,28,0,.55))', animation: 'keys-hookin .3s 0.28s ease-out both' }} />
                  <div style={{ position: 'absolute', left: '-39.7px', top: '535.5px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ padding: '4px 10px', background: '#17131a', color: '#ffffff', fontSize: '17px', lineHeight: '22px', fontWeight: 900, whiteSpace: 'nowrap' }}>락페 많이 감</span>
                    <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: '14.5px', lineHeight: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>2번 이상</span>
                  </div>
                </li>
                <li>
                  <img src="/assets/r26/k-wrist-g.webp" alt="" style={{ position: 'absolute', left: '139.3px', top: '363.5px', width: '110.4px', height: '172.5px', transformOrigin: '55.7px 4.2%', filter: 'drop-shadow(5.5px 9.2px 4.6px rgba(60,28,0,.42))', animation: 'keys-hang .8s 0.92s both, keys-sway 1.9s 1.72s ease-in-out infinite alternate' }} />
                  <img src="/assets/r26/dowel.webp" alt="" style={{ position: 'absolute', left: '186.7px', top: '368px', width: '16.5px', height: '16.5px', filter: 'drop-shadow(2.4px 4px 2px rgba(60,28,0,.55))', animation: 'keys-hookin .3s 0.34s ease-out both' }} />
                  <div style={{ position: 'absolute', left: '105.0px', top: '535.5px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ padding: '4px 10px', background: '#17131a', color: '#ffffff', fontSize: '17px', lineHeight: '22px', fontWeight: 900, whiteSpace: 'nowrap' }}>페스티벌 많이 감</span>
                    <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: '14.5px', lineHeight: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>7번 이상</span>
                  </div>
                </li>
                <li>
                  <img src="/assets/r26/k-cap.webp" alt="" style={{ position: 'absolute', left: '284.0px', top: '363.5px', width: '110.4px', height: '172.5px', transformOrigin: '55.7px 4.2%', filter: 'drop-shadow(5.5px 9.2px 4.6px rgba(60,28,0,.42))', animation: 'keys-hang .8s 1.05s both, keys-sway 1.9s 1.85s ease-in-out infinite alternate' }} />
                  <img src="/assets/r26/dowel.webp" alt="" style={{ position: 'absolute', left: '331.4px', top: '368px', width: '16.5px', height: '16.5px', filter: 'drop-shadow(2.4px 4px 2px rgba(60,28,0,.55))', animation: 'keys-hookin .3s 0.40s ease-out both' }} />
                  <div style={{ position: 'absolute', left: '249.7px', top: '535.5px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ padding: '4px 10px', background: '#ffffff', color: '#17131a', fontSize: '17px', lineHeight: '22px', fontWeight: 900, whiteSpace: 'nowrap' }}>대학축제 감</span>
                    <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: '14.5px', lineHeight: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>1번 이상</span>
                  </div>
                </li>
                <li>
                  <img src="/assets/r26/k-suitcase.webp" alt="" style={{ position: 'absolute', left: '-5.4px', top: '590.8px', width: '110.4px', height: '172.5px', transformOrigin: '55.7px 4.2%', filter: 'drop-shadow(5.5px 9.2px 4.6px rgba(60,28,0,.42))', animation: 'keys-hang .8s 1.18s both, keys-sway 1.9s 1.98s ease-in-out infinite alternate' }} />
                  <img src="/assets/r26/dowel.webp" alt="" style={{ position: 'absolute', left: '42.0px', top: '595.4px', width: '16.5px', height: '16.5px', filter: 'drop-shadow(2.4px 4px 2px rgba(60,28,0,.55))', animation: 'keys-hookin .3s 0.46s ease-out both' }} />
                  <div style={{ position: 'absolute', left: '-39.7px', top: '762.9px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ padding: '4px 10px', background: '#ffffff', color: '#17131a', fontSize: '17px', lineHeight: '22px', fontWeight: 900, whiteSpace: 'nowrap' }}>해외도 감</span>
                    <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: '14.5px', lineHeight: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>1번 이상</span>
                  </div>
                </li>
                <li>
                  <img src="/assets/r26/k-camera.webp" alt="" style={{ position: 'absolute', left: '139.3px', top: '590.8px', width: '110.4px', height: '172.5px', transformOrigin: '55.7px 4.2%', filter: 'drop-shadow(5.5px 9.2px 4.6px rgba(60,28,0,.42))', animation: 'keys-hang .8s 1.31s both, keys-sway 1.9s 2.11s ease-in-out infinite alternate' }} />
                  <img src="/assets/r26/dowel.webp" alt="" style={{ position: 'absolute', left: '186.7px', top: '595.4px', width: '16.5px', height: '16.5px', filter: 'drop-shadow(2.4px 4px 2px rgba(60,28,0,.55))', animation: 'keys-hookin .3s 0.52s ease-out both' }} />
                  <div style={{ position: 'absolute', left: '105.0px', top: '762.9px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ padding: '4px 10px', background: '#ffffff', color: '#17131a', fontSize: '17px', lineHeight: '22px', fontWeight: 900, whiteSpace: 'nowrap' }}>사녹 감</span>
                    <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: '14.5px', lineHeight: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>1번 이상</span>
                  </div>
                </li>
                <li>
                  <img src="/assets/r26/k-mega.webp" alt="" style={{ position: 'absolute', left: '284.0px', top: '590.8px', width: '110.4px', height: '172.5px', transformOrigin: '55.7px 4.2%', filter: 'drop-shadow(5.5px 9.2px 4.6px rgba(60,28,0,.42))', animation: 'keys-hang .8s 1.44s both, keys-sway 1.9s 2.24s ease-in-out infinite alternate' }} />
                  <img src="/assets/r26/dowel.webp" alt="" style={{ position: 'absolute', left: '331.4px', top: '595.4px', width: '16.5px', height: '16.5px', filter: 'drop-shadow(2.4px 4px 2px rgba(60,28,0,.55))', animation: 'keys-hookin .3s 0.58s ease-out both' }} />
                  <div style={{ position: 'absolute', left: '249.7px', top: '762.9px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ padding: '4px 10px', background: '#ffffff', color: '#17131a', fontSize: '17px', lineHeight: '22px', fontWeight: 900, whiteSpace: 'nowrap' }}>자체 이벤트 감</span>
                    <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: '14.5px', lineHeight: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>1번 이상</span>
                  </div>
                </li>
              </ul>
            </div>
          )}
          {p2 && (
            <div style={{ position: 'absolute', inset: '0 -42.5px', border: '0 solid transparent', borderWidth: '0 42.5px', background: 'radial-gradient(circle at 30% 12%, rgba(255,255,255,.75), transparent 60%), radial-gradient(circle at 50% 50%, #6d4215 2.3px, transparent 3px) -1.3px -0.7px / 20.667px 20.667px, radial-gradient(circle at 53% 54%, rgba(255,244,220,.5) 2.6px, transparent 3.4px) -1.3px -0.7px / 20.667px 20.667px, linear-gradient(160deg, #e9c893, #cf9f60)', backgroundOrigin: 'border-box, padding-box, padding-box, padding-box' }}>
              <ul style={{ listStyle: 'none', margin: '0', padding: '0' }}>
                <li>
                  <img src="/assets/r26/k-clover-g.webp" alt="" style={{ position: 'absolute', left: '-5.4px', top: '244.8px', width: '110.4px', height: '172.5px', transformOrigin: '55.7px 4.2%', filter: 'drop-shadow(5.5px 9.2px 4.6px rgba(60,28,0,.42))', animation: 'keys-hang .8s 0.4s both, keys-sway 1.9s 1.20s ease-in-out infinite alternate' }} />
                  <img src="/assets/r26/dowel.webp" alt="" style={{ position: 'absolute', left: '42.0px', top: '249.4px', width: '16.5px', height: '16.5px', filter: 'drop-shadow(2.4px 4px 2px rgba(60,28,0,.55))', animation: 'keys-hookin .3s 0.10s ease-out both' }} />
                  <div style={{ position: 'absolute', left: '-39.7px', top: '416.9px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ padding: '4px 10px', background: '#17131a', color: '#ffffff', fontSize: '17px', lineHeight: '22px', fontWeight: 900, whiteSpace: 'nowrap' }}>자주 당첨됨</span>
                    <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: '14.5px', lineHeight: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>3번 이상</span>
                  </div>
                </li>
                <li>
                  <img src="/assets/r26/k-pad.webp" alt="" style={{ position: 'absolute', left: '139.3px', top: '244.8px', width: '110.4px', height: '172.5px', transformOrigin: '55.7px 4.2%', filter: 'drop-shadow(5.5px 9.2px 4.6px rgba(60,28,0,.42))', animation: 'keys-hang .8s 0.53s both, keys-sway 1.9s 1.33s ease-in-out infinite alternate' }} />
                  <img src="/assets/r26/dowel.webp" alt="" style={{ position: 'absolute', left: '186.7px', top: '249.4px', width: '16.5px', height: '16.5px', filter: 'drop-shadow(2.4px 4px 2px rgba(60,28,0,.55))', animation: 'keys-hookin .3s 0.16s ease-out both' }} />
                  <div style={{ position: 'absolute', left: '105.0px', top: '416.9px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ padding: '4px 10px', background: '#ffffff', color: '#17131a', fontSize: '17px', lineHeight: '22px', fontWeight: 900, whiteSpace: 'nowrap' }}>게임 행사 감</span>
                    <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: '14.5px', lineHeight: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>1번 이상</span>
                  </div>
                </li>
                <li>
                  <img src="/assets/r26/k-baseball.webp" alt="" style={{ position: 'absolute', left: '284.0px', top: '244.8px', width: '110.4px', height: '172.5px', transformOrigin: '55.7px 4.2%', filter: 'drop-shadow(5.5px 9.2px 4.6px rgba(60,28,0,.42))', animation: 'keys-hang .8s 0.66s both, keys-sway 1.9s 1.46s ease-in-out infinite alternate' }} />
                  <img src="/assets/r26/dowel.webp" alt="" style={{ position: 'absolute', left: '331.4px', top: '249.4px', width: '16.5px', height: '16.5px', filter: 'drop-shadow(2.4px 4px 2px rgba(60,28,0,.55))', animation: 'keys-hookin .3s 0.22s ease-out both' }} />
                  <div style={{ position: 'absolute', left: '249.7px', top: '416.9px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ padding: '4px 10px', background: '#ffffff', color: '#17131a', fontSize: '17px', lineHeight: '22px', fontWeight: 900, whiteSpace: 'nowrap' }}>시구 봄</span>
                    <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: '14.5px', lineHeight: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>1번 이상</span>
                  </div>
                </li>
                <li>
                  <img src="/assets/r26/k-cal.webp" alt="" style={{ position: 'absolute', left: '56.6px', top: '472.1px', width: '110.4px', height: '172.5px', transformOrigin: '55.7px 4.2%', filter: 'drop-shadow(5.5px 9.2px 4.6px rgba(60,28,0,.42))', animation: 'keys-hang .8s 0.79s both, keys-sway 1.9s 1.59s ease-in-out infinite alternate' }} />
                  <img src="/assets/r26/dowel.webp" alt="" style={{ position: 'absolute', left: '104.0px', top: '476.7px', width: '16.5px', height: '16.5px', filter: 'drop-shadow(2.4px 4px 2px rgba(60,28,0,.55))', animation: 'keys-hookin .3s 0.28s ease-out both' }} />
                  <div style={{ position: 'absolute', left: '22.3px', top: '644.2px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ padding: '4px 10px', background: '#ffffff', color: '#17131a', fontSize: '17px', lineHeight: '22px', fontWeight: 900, whiteSpace: 'nowrap' }}>평일도 출석</span>
                    <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: '14.5px', lineHeight: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>1번 이상</span>
                  </div>
                </li>
                <li>
                  <img src="/assets/r26/k-bus-g.webp" alt="" style={{ position: 'absolute', left: '222.0px', top: '472.1px', width: '110.4px', height: '172.5px', transformOrigin: '55.7px 4.2%', filter: 'drop-shadow(5.5px 9.2px 4.6px rgba(60,28,0,.42))', animation: 'keys-hang .8s 0.92s both, keys-sway 1.9s 1.72s ease-in-out infinite alternate' }} />
                  <img src="/assets/r26/dowel.webp" alt="" style={{ position: 'absolute', left: '269.4px', top: '476.7px', width: '16.5px', height: '16.5px', filter: 'drop-shadow(2.4px 4px 2px rgba(60,28,0,.55))', animation: 'keys-hookin .3s 0.34s ease-out both' }} />
                  <div style={{ position: 'absolute', left: '187.7px', top: '644.2px', width: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ padding: '4px 10px', background: '#17131a', color: '#ffffff', fontSize: '17px', lineHeight: '22px', fontWeight: 900, whiteSpace: 'nowrap' }}>먼 지역 많이 감</span>
                    <span style={{ marginTop: '3px', padding: '0 7px', borderRadius: '10px', background: 'rgba(255,246,226,.9)', color: '#17131a', fontSize: '14.5px', lineHeight: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>5번 이상</span>
                  </div>
                </li>
              </ul>
            </div>
          )}
          <h1 style={{ position: 'absolute', left: '0', right: '0', top: '48px', margin: '0', textAlign: 'center', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '33px', lineHeight: 1.16 }}>받은 키링 14개</h1>
          <span role="status" aria-label={`2쪽 가운데 ${page}쪽`} style={{ position: 'absolute', left: '175px', width: '40px', top: '90px', textAlign: 'center', borderRadius: '999px', background: '#17131a', color: '#ffffff', fontSize: '15px', lineHeight: '20px', fontWeight: 900 }}>{page}/2</span>
          <Bars nav={this.props.nav} on="#17131a" off="rgba(23,19,26,0.25)" z={5} />
          <button type="button" data-nav="prev" onClick={goPrev} aria-label="이전 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '-42.5px', top: '70px', width: '172.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-nav="next" onClick={goNext} aria-label="다음 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '130px', top: '70px', width: '302.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" aria-label="닫기" style={{ position: 'absolute', zIndex: 5, right: '-34px', top: '26px', width: '44px', height: '44px', border: '0', padding: '0', background: 'transparent', color: '#17131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={goClose}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
        </div></div>
      </>
    );
  }
}
