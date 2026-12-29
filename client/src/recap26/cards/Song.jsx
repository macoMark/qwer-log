import Card, { Bars } from '../Card';

const CSS = `@keyframes song-eq{from{transform:scaleY(.18)}to{transform:scaleY(1)}}
@keyframes song-noise{from{transform:translateY(0)}to{transform:translateY(39px)}}
@keyframes song-sgt{0%{transform:scale(.5);opacity:0}60%{transform:scale(1.07);opacity:1}100%{transform:none}}
@keyframes song-sgtv{0.00%{transform:translateY(-560px) rotate(-5deg);animation-timing-function:cubic-bezier(.333,0,.667,.333)}36.48%{transform:rotate(-1.2deg);animation-timing-function:ease-out}40.02%{transform:rotate(0deg) scale(1.054,0.91);animation-timing-function:ease-in}43.06%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.333,.667,.667,1)}55.20%{transform:translateY(-62px) rotate(2.2deg);animation-timing-function:cubic-bezier(.333,0,.667,.333)}67.33%{transform:rotate(0.7deg);animation-timing-function:ease-out}70.88%{transform:rotate(0deg) scale(1.024,0.96);animation-timing-function:ease-in}73.92%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.333,.667,.667,1)}79.48%{transform:translateY(-13px) rotate(-0.7deg);animation-timing-function:cubic-bezier(.333,0,.667,.333)}85.04%{transform:rotate(-0.2deg);animation-timing-function:ease-out}88.58%{transform:rotate(0deg) scale(1.009,0.985);animation-timing-function:ease-in}91.62%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.333,.667,.667,1)}94.29%{transform:translateY(-3px) rotate(0.2deg);animation-timing-function:cubic-bezier(.333,0,.667,.333)}96.96%{transform:rotate(0deg);animation-timing-function:ease-out}100.00%{transform:none;animation-timing-function:linear}}
@keyframes song-sgon{0%{transform:scale(0,.015);filter:brightness(0) invert(1)}38%{transform:scale(1,.015);filter:brightness(0) invert(1);animation-timing-function:cubic-bezier(.2,.8,.3,1)}72%{transform:scale(1,1.06);filter:brightness(1.7) saturate(.5)}100%{transform:none;filter:none}}
@keyframes song-sgl{0%{transform:translate(-270px,-46px) rotate(-250deg)}100%{transform:none}}
@keyframes song-sgr{0%{transform:translate(270px,-46px) rotate(250deg)}100%{transform:none}}
@keyframes song-sgb{0%{transform:translateY(110px)}65%{transform:translateY(-9px)}100%{transform:none}}
.r26 button{font-family:inherit;cursor:pointer}
@media (prefers-reduced-motion:reduce){.r26 *{animation:none !important;transition:none !important}}`;

export default class Song extends Card {
  constructor(props) {
    super(props);
    this.state = { picked: null, flip: false };
    // 처음 열 때만 사물이 등장한다. 노래를 멈춰 화면이 다시 켜질 때는 기다리지 않는다
    this.enter = this.state.picked === null;
  }
  componentWillUnmount() {
    clearTimeout(this.flipEnd);
  }
  // 테이프를 누르면 바로 그 노래를 튼다. 플레이어는 하나뿐이라 새 노래를 틀면 듣던 노래는 저절로 멈춘다.
  // 실제 화면에서는 여기서 유튜브 플레이어의 loadVideoById를 부른다. 듣던 테이프를 다시 누르면 멈춘다
  play(i) {
    clearTimeout(this.flipEnd);
    this.used = true;
    const stop = this.state.picked === i;
    this.setState({ picked: stop ? null : i, flip: !stop });
    if (!stop) this.flipEnd = setTimeout(() => this.setState({ flip: false }), 320);
  }
  ready() {
    return false;
  }
  cardVals() {
    const picked = this.state.picked;
    const songs = ['소년만화', '피카레스크', '세레머니', 'SHOW DOWN'];
    const v = { idle: picked === null, playing: picked !== null, song: picked === null ? '' : songs[picked], flip: this.state.flip, tint: ['#ffffff', '#ff6fae', '#00a9f0', '#b4dc2c'][picked || 0] };
    const come = a => (this.enter ? a + ' both' : 'none');
    v.inTitle = come('song-sgt .35s ease-out');
    v.inTv = come('song-sgtv 0.987s .15s');
    v.inScreen = this.used ? 'song-sgon .34s both' : come('song-sgon .42s 1s');
    v.inBtn = this.used ? 'none' : come('song-sgb .4s 1.35s ease-out');
    for (let i = 0; i < 4; i++) {
      v['in' + i] = come((i % 2 ? 'sgr' : 'sgl') + ' .6s ' + (0.56 + i * 0.1).toFixed(2) + 's cubic-bezier(.12,.62,.35,1)');
      v['nm' + i] = come('song-sgt .24s ' + (1 + i * 0.1).toFixed(2) + 's ease-out');
      const on = picked === i;
      v['on' + i] = on;
      v['pick' + i] = () => this.play(i);
      v['lift' + i] = on ? 'translateY(-6px) scale(1.12)' : 'none';
      v['bg' + i] = on ? '#17131a' : 'transparent';
      v['fg' + i] = on ? '#ffffff' : '#17131a';
    }
    return v;
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, inTitle, inTv, idle, inScreen, playing, tint, song, flip, pick0, on0, in0, lift0, nm0, bg0, fg0, pick1, on1, in1, lift1, nm1, bg1, fg1, pick2, on2, in2, lift2, nm2, bg2, fg2, pick3, on3, in3, lift3, nm3, bg3, fg3, navNext, inBtn, goPrev, goNext, goClose } = v;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pan-y pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', backgroundColor: '#ffd52b', backgroundImage: 'radial-gradient(#ffc400 5px, transparent 5.5px)', backgroundSize: '26px 26px', backgroundOrigin: 'border-box', fontFamily: 'Pretendard, \'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <h1 style={{ position: 'absolute', left: '0', right: '0', top: '54px', margin: '0', textAlign: 'center', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '29px', lineHeight: 1.18, animation: inTitle }}>노래 하나 들으면서<br />시작할까요?</h1>
          <div style={{ position: 'absolute', inset: '0', transformOrigin: '195px 484px', pointerEvents: 'none', animation: inTv }}>
            <img src="/assets/r26/tv.webp" alt="" style={{ position: 'absolute', left: '16px', top: '124px', width: '358px', height: '362px' }} />
            {idle && (
              <div aria-hidden="true" style={{ position: 'absolute', left: '57px', top: '202px', width: '276px', height: '203px', borderRadius: '27px', overflow: 'hidden', background: '#17131a' }}><div style={{ width: '100%', height: '100%', display: 'flex', animation: inScreen }}>
                  <span style={{ flex: 1, background: '#ffffff' }} />
                  <span style={{ flex: 1, background: '#ff6fae' }} />
                  <span style={{ flex: 1, background: '#00a9f0' }} />
                  <span style={{ flex: 1, background: '#b4dc2c' }} />
                </div></div>
            )}
            {playing && (
              <div style={{ position: 'absolute', left: '57px', top: '202px', width: '276px', height: '203px', borderRadius: '27px', overflow: 'hidden', background: '#17131a', color: '#ffffff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                <div aria-hidden="true" style={{ height: '64px', display: 'flex', alignItems: 'flex-end', gap: '7px' }}>
                  <span style={{ width: '13px', height: '64px', borderRadius: '3px', background: tint, transformOrigin: '50% 100%', animation: 'song-eq 0.52s ease-in-out -0.1s infinite alternate' }} />
                  <span style={{ width: '13px', height: '64px', borderRadius: '3px', background: tint, transformOrigin: '50% 100%', animation: 'song-eq 0.41s ease-in-out -0.35s infinite alternate' }} />
                  <span style={{ width: '13px', height: '64px', borderRadius: '3px', background: tint, transformOrigin: '50% 100%', animation: 'song-eq 0.63s ease-in-out -0.5s infinite alternate' }} />
                  <span style={{ width: '13px', height: '64px', borderRadius: '3px', background: tint, transformOrigin: '50% 100%', animation: 'song-eq 0.46s ease-in-out -0.2s infinite alternate' }} />
                  <span style={{ width: '13px', height: '64px', borderRadius: '3px', background: tint, transformOrigin: '50% 100%', animation: 'song-eq 0.57s ease-in-out -0.42s infinite alternate' }} />
                </div>
                <span role="status" style={{ fontSize: '18px', fontWeight: 900 }}>{song}</span>
              </div>
            )}
            {flip && (
              <div aria-hidden="true" style={{ position: 'absolute', left: '57px', top: '202px', width: '276px', height: '203px', borderRadius: '27px', overflow: 'hidden', background: '#3a3a40' }}><div style={{ position: 'absolute', left: '0', right: '0', top: '-60px', height: '330px', background: 'repeating-linear-gradient(#d9d9de 0 2px, #55555c 2px 5px, #f4f4f6 5px 6px, #26262b 6px 11px, #8c8c94 11px 13px)', animation: 'song-noise 0.09s steps(3) infinite' }} /></div>
            )}
          </div>
          <div role="group" aria-label="노래 고르기" style={{ position: 'absolute', left: '2px', right: '2px', top: '488px', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '6px 10px' }}>
            <button type="button" onClick={pick0} aria-pressed={on0} style={{ border: '0', padding: '0', background: 'transparent', color: '#17131a', height: '114px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
              <span style={{ display: 'block', width: '124px', height: '85px', animation: in0 }}><img src="/assets/r26/c-white.webp" alt="" style={{ width: '124px', height: '85px', transform: lift0, transition: 'transform 0.18s' }} /></span>
              <span style={{ animation: nm0, padding: '2px 9px', borderRadius: '4px', fontSize: '17px', lineHeight: '22px', fontWeight: 700, background: bg0, color: fg0 }}>소년만화</span>
            </button>
            <button type="button" onClick={pick1} aria-pressed={on1} style={{ border: '0', padding: '0', background: 'transparent', color: '#17131a', height: '114px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
              <span style={{ display: 'block', width: '124px', height: '85px', animation: in1 }}><img src="/assets/r26/c-pink.webp" alt="" style={{ width: '124px', height: '85px', transform: lift1, transition: 'transform 0.18s' }} /></span>
              <span style={{ animation: nm1, padding: '2px 9px', borderRadius: '4px', fontSize: '17px', lineHeight: '22px', fontWeight: 700, background: bg1, color: fg1 }}>피카레스크</span>
            </button>
            <button type="button" onClick={pick2} aria-pressed={on2} style={{ border: '0', padding: '0', background: 'transparent', color: '#17131a', height: '114px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
              <span style={{ display: 'block', width: '124px', height: '85px', animation: in2 }}><img src="/assets/r26/c-blue.webp" alt="" style={{ width: '124px', height: '85px', transform: lift2, transition: 'transform 0.18s' }} /></span>
              <span style={{ animation: nm2, padding: '2px 9px', borderRadius: '4px', fontSize: '17px', lineHeight: '22px', fontWeight: 700, background: bg2, color: fg2 }}>세레머니</span>
            </button>
            <button type="button" onClick={pick3} aria-pressed={on3} style={{ border: '0', padding: '0', background: 'transparent', color: '#17131a', height: '114px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
              <span style={{ display: 'block', width: '124px', height: '85px', animation: in3 }}><img src="/assets/r26/c-lime.webp" alt="" style={{ width: '124px', height: '85px', transform: lift3, transition: 'transform 0.18s' }} /></span>
              <span style={{ animation: nm3, padding: '2px 9px', borderRadius: '4px', fontSize: '17px', lineHeight: '22px', fontWeight: 700, background: bg3, color: fg3 }}>SHOW DOWN</span>
            </button>
          </div>
          {idle && (
            <button type="button" onClick={navNext} style={{ animation: inBtn, position: 'absolute', left: '-12px', right: '-12px', top: '750px', height: '60px', border: '2px solid #17131a', borderRadius: '999px', background: '#ffffff', color: '#17131a', fontSize: '19px', fontWeight: 700 }}>노래 없이 볼게요</button>
          )}
          {playing && (
            <button type="button" onClick={navNext} style={{ position: 'absolute', left: '-12px', right: '-12px', top: '750px', height: '60px', border: '0', borderRadius: '999px', background: '#17131a', color: '#ffffff', fontSize: '19px', fontWeight: 700 }}>이 노래로 시작</button>
          )}
          <Bars nav={this.props.nav} on="#17131a" off="rgba(23,19,26,0.25)" z={5} />
          <button type="button" data-nav="prev" onClick={goPrev} aria-label="이전 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '-42.5px', top: '70px', width: '172.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-nav="next" onClick={goNext} aria-label="다음 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '130px', top: '70px', width: '302.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" aria-label="닫기" style={{ position: 'absolute', right: '-34px', top: '26px', width: '44px', height: '44px', border: '0', padding: '0', background: 'transparent', color: '#17131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={goClose}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
        </div></div>
      </>
    );
  }
}
