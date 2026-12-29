import Card, { Bars } from '../Card';
import { img } from '../img';
import { loadYouTube } from '../youtube';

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

// [제목, 유튜브 영상, 테이프 그림, 색]
const SONGS = [
  ['소년만화', '62qQxaFZFZo', 'c-white', '#ffffff'],
  ['피카레스크', '6LqPvN7syds', 'c-pink', '#ff6fae'],
  ['세레머니', 'uXgk1YLRIN0', 'c-blue', '#00a9f0'],
  ['SHOW DOWN', 'uqPtMoO6POs', 'c-lime', '#b4dc2c'],
];
// 유튜브가 권하는 200x200px보다 작아지지 않게 되도록 크게 잡는다
const SCREEN = { position: 'absolute', left: '57px', top: '186px', width: '276px', height: '264px', borderRadius: '27px', overflow: 'hidden' };
const EQ = [[.52, .1], [.41, .35], [.63, .5], [.46, .2], [.57, .42]];

// 노래를 고르면 카드를 넘겨도 계속 나오도록 재생기가 이 카드를 지우지 않고 밑에 깔아 둔다
export default class Song extends Card {
  static pics = () => ['tv', ...SONGS.map(s => s[2])].map(img);

  constructor(props) {
    super(props);
    // picked: 고른 노래. show: 영상이 보이는지. flip: 채널이 바뀌는 지지직
    // run: 소리가 나오고 있거나 곧 나온다
    this.state = { picked: null, show: false, flip: false, run: false };
    this.box = el => { this.el = el; };
  }

  // 누르는 순간 바로 재생해야 휴대폰에서 소리가 나므로, 플레이어는 카드가 열릴 때 미리 만든다. 하나만 쓴다
  componentDidMount() {
    this.open();
  }

  componentWillUnmount() {
    this.shut();
    clearTimeout(this.flipEnd);
    clearTimeout(this.wait);
  }

  open() {
    const turn = this.turn = {};
    loadYouTube().then(YT => {
      if (this.turn !== turn) return;
      const at = document.createElement('div');
      this.el.replaceChildren(at);
      this.player = new YT.Player(at, {
        width: '276', height: '264', videoId: SONGS[0][1],
        playerVars: { playsinline: 1, rel: 0, origin: location.origin },
        events: {
          onReady: () => {
            if (this.turn !== turn) return;
            this.live = true;
            if (this.state.picked === null) return;
            // 준비되기 전에 고른 노래. 누른 순간이 지나서 저절로 재생되지 않을 수 있으니 영상을 곧 보여준다
            this.player.loadVideoById(SONGS[this.state.picked][1]);
            clearTimeout(this.wait);
            this.wait = setTimeout(() => this.setState({ show: true }), 1500);
          },
          onStateChange: e => {
            if (this.turn !== turn || this.state.picked === null) return;
            this.setState({ run: e.data === YT.PlayerState.PLAYING || e.data === YT.PlayerState.BUFFERING });
            if (e.data === YT.PlayerState.PLAYING) {
              clearTimeout(this.wait);
              this.setState({ show: true });
            }
            if (e.data === YT.PlayerState.ENDED) this.stop();
          },
          onError: () => this.turn === turn && this.stop(),
        },
      });
    }, () => this.turn === turn && this.stop());
  }

  shut() {
    this.turn = null;
    this.live = false;
    this.player?.destroy?.();
    this.player = null;
    this.el?.replaceChildren();
  }

  // 듣던 노래를 멈추고 처음 화면으로. 재생에 실패했을 때도 같다. 노래 없이 계속 볼 수 있다
  stop() {
    clearTimeout(this.flipEnd);
    clearTimeout(this.wait);
    if (this.live) this.player.stopVideo();
    this.setState({ picked: null, show: false, flip: false, run: false });
  }

  // 테이프를 누르면 바로 그 노래를 튼다. 다른 테이프를 누르면 바뀌고, 듣던 테이프를 다시 누르면 멈춘다
  play(i) {
    this.used = true;
    if (this.state.picked === i) {
      this.stop();
      return;
    }
    clearTimeout(this.flipEnd);
    clearTimeout(this.wait);
    if (this.live) this.player.loadVideoById(SONGS[i][1]);
    else if (!this.player) this.open();
    this.setState({ picked: i, show: false, flip: true, run: false });
    this.flipEnd = setTimeout(() => this.setState({ flip: false }), 320);
    // 저절로 재생되지 않는 브라우저에서는 영상을 보여줘서 직접 누를 수 있게 한다. 영상을 아예 못 받았으면 멈춘다
    this.wait = setTimeout(() => (this.live ? this.setState({ show: true }) : this.stop()), this.live ? 1500 : 8000);
  }

  // 저절로 재생되지 않았으면 넘어가기 전에 영상을 보여줘서 직접 누를 수 있게 한다
  fwd() {
    const { picked, run, show } = this.state;
    if (picked === null || !this.live || run || show) return false;
    clearTimeout(this.wait);
    this.setState({ show: true });
    return true;
  }

  // 다른 카드로 가도 남겨 둘지. 고른 노래가 없으면 유튜브를 치운다
  get stay() {
    return this.state.picked !== null;
  }

  ready() {
    return false;
  }

  cardVals() {
    // 처음 열 때만 사물이 등장한다. 노래를 멈춰 화면이 다시 켜질 때는 기다리지 않는다
    return { inScreen: this.used ? 'song-sgon .34s both' : 'song-sgon .42s 1s both', inBtn: this.used ? 'none' : 'song-sgb .4s 1.35s ease-out both' };
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, inScreen, inBtn, goPrev, goNext, goClose } = v;
    const { picked, show, flip, run } = this.state;
    const idle = picked === null;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', backgroundColor: '#ffd52b', backgroundImage: 'radial-gradient(#ffc400 5px, transparent 5.5px)', backgroundSize: '26px 26px', backgroundOrigin: 'border-box', fontFamily: '\'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <h1 style={{ position: 'absolute', left: '0', right: '0', top: '43px', margin: '0', textAlign: 'center', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '29px', lineHeight: 1.18, animation: 'song-sgt .35s ease-out both' }}>노래 하나 들으면서<br />시작할까요?</h1>
          <div style={{ position: 'absolute', inset: '0', transformOrigin: '195px 529px', pointerEvents: 'none', animation: 'song-sgtv 0.987s .15s both' }}>
            <img src={img('tv')} alt="" style={{ position: 'absolute', left: '16px', top: '108px', width: '358px', height: '423px' }} />
            {idle && (
              <div aria-hidden="true" style={{ ...SCREEN, background: '#17131a' }}><div style={{ width: '100%', height: '100%', display: 'flex', animation: inScreen }}>
                {SONGS.map(s => <span key={s[0]} style={{ flex: 1, background: s[3] }} />)}
              </div></div>
            )}
            {!idle && (
              <div style={{ ...SCREEN, background: '#17131a', color: '#ffffff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                <div aria-hidden="true" style={{ height: '64px', display: 'flex', alignItems: 'flex-end', gap: '7px' }}>
                  {EQ.map(([t, d]) => <span key={t} style={{ width: '13px', height: '64px', borderRadius: '3px', background: SONGS[picked][3], transformOrigin: '50% 100%', animation: `song-eq ${t}s ease-in-out -${d}s infinite alternate`, animationPlayState: run ? 'running' : 'paused' }} />)}
                </div>
                <span role="status" style={{ fontSize: '18px', fontWeight: 900 }}>{SONGS[picked][0]}</span>
              </div>
            )}
            <div ref={this.box} inert={!show} style={{ ...SCREEN, background: '#000000', visibility: show ? 'visible' : 'hidden', pointerEvents: show ? 'auto' : 'none' }} />
            {flip && (
              <div aria-hidden="true" style={{ ...SCREEN, background: '#3a3a40' }}><div style={{ position: 'absolute', left: '0', right: '0', top: '-60px', height: '390px', background: 'repeating-linear-gradient(#d9d9de 0 2px, #55555c 2px 5px, #f4f4f6 5px 6px, #26262b 6px 11px, #8c8c94 11px 13px)', animation: 'song-noise 0.09s steps(3) infinite' }} /></div>
            )}
          </div>
          <div role="group" aria-label="노래 고르기" style={{ position: 'absolute', left: '2px', right: '2px', top: '529px', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '2px 10px' }}>
            {SONGS.map(([name, , pic], i) => {
              const on = picked === i;
              return (
                <button key={name} type="button" onClick={() => this.play(i)} aria-pressed={on} style={{ border: '0', padding: '0', background: 'transparent', color: '#17131a', height: '106px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
                  <span style={{ display: 'block', width: '114px', height: '78px', animation: `song-sg${i % 2 ? 'r' : 'l'} .6s ${(0.56 + i * 0.1).toFixed(2)}s cubic-bezier(.12,.62,.35,1) both` }}><img src={img(pic)} alt="" style={{ width: '114px', height: '78px', transform: on ? 'translateY(-4px) scale(1.12)' : 'none', transition: 'transform 0.18s' }} /></span>
                  <span style={{ animation: `song-sgt .24s ${(1 + i * 0.1).toFixed(2)}s ease-out both`, padding: '2px 9px', borderRadius: '4px', fontSize: '17px', lineHeight: '22px', fontWeight: 700, background: on ? '#17131a' : 'transparent', color: on ? '#ffffff' : '#17131a' }}>{name}</span>
                </button>
              );
            })}
          </div>
          {idle
            ? <button type="button" onClick={goNext} style={{ animation: inBtn, position: 'absolute', left: '-12px', right: '-12px', top: '760px', height: '60px', border: '2px solid #17131a', borderRadius: '999px', background: '#ffffff', color: '#17131a', fontSize: '19px', fontWeight: 700 }}>노래 없이 볼게요</button>
            : <button type="button" onClick={() => this.fwd() || goNext()} style={{ position: 'absolute', left: '-12px', right: '-12px', top: '760px', height: '60px', border: '0', borderRadius: '999px', background: '#17131a', color: '#ffffff', fontSize: '19px', fontWeight: 700 }}>이 노래로 시작</button>}
          <Bars nav={this.props.nav} on="#17131a" off="rgba(23,19,26,0.25)" z={5} />
          <button type="button" data-nav="prev" onClick={goPrev} aria-label="이전 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '-42.5px', top: '70px', width: '172.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-nav="next" onClick={goNext} aria-label="다음 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '130px', top: '70px', width: '302.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-ui aria-label="닫기" style={{ position: 'absolute', right: '-42px', top: '18px', width: '60px', height: '60px', border: '0', padding: '0', background: 'transparent', color: '#17131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={goClose}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
        </div></div>
      </>
    );
  }
}
