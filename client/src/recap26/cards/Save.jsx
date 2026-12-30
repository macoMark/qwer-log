import Card, { Bars } from '../Card';
import { startShots } from '../save';
import { saveWay, download, inline } from '../save/device';

const JALNAN = "'QL Jalnan', 'Noto Sans KR', sans-serif";
const TILT = [-1.6, 1.2, -0.8, 1.4, -1.1, 0.9, -0.7, 1.5, -1.3, 1.1, -1.2];

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes save-deal{0%{transform:translate(var(--fx),var(--fy)) rotate(var(--fr))}70%{transform:translate(var(--ox),var(--oy)) scale(1.04)}100%{transform:none}}
@keyframes save-svfade{from{opacity:1}to{opacity:0}}
@keyframes save-svup{0%{transform:translateY(24px);opacity:0}100%{transform:none;opacity:1}}
@keyframes save-tick{0%{transform:scale(.3)}60%{transform:scale(1.25)}100%{transform:none}}
@keyframes save-wait{from{opacity:.05}to{opacity:.3}}
.r26 button:focus-visible{outline:3px solid #ffffff;outline-offset:3px}
.r26 button:disabled{cursor:default}
@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

// 사진 놓는 자리. 9장까지는 한 줄에 3장, 그보다 많으면 4장
function layout(n) {
  const many = n > 9, cols = many ? 4 : 3, step = many ? 108 : 136, w = many ? 92 : 106, h = Math.round(w * 16 / 9), top = many ? 152 : 138, row = h + (many ? 34 : 18);
  return Array.from({ length: n }, (_, i) => {
    const r = Math.floor(i / cols), m = Math.min(cols, n - r * cols), x = 195 + (i % cols - (m - 1) / 2) * step - w / 2, y = top + r * row;
    // 앞 장의 흰 상자가 사진 크기로 줄어든 자리(195, 422)에서 퍼져 나온다
    const cx = x + w / 2 - 195, cy = y + h / 2 - 422;
    return { x, y, w, h, tilt: TILT[i], from: { '--fx': -cx + 'px', '--fy': -cy + 'px', '--fr': (i % 2 ? 5 : -4) + 'deg', '--ox': cx * 0.03 + 'px', '--oy': cy * 0.03 + 'px' } };
  });
}

const BUSY = '저장하는 중';

export default class Save extends Card {
  constructor(props) {
    super(props);
    this.shots = startShots(props.d);
    this.spots = layout(this.shots.list.length);
    this.state = { on: this.shots.list.map(() => false), msg: '', big: null };
  }
  componentDidMount() {
    this.shots = startShots(this.props.d);
    this.shots.hurry();
    this.off = this.shots.on(() => this.forceUpdate());
  }
  componentWillUnmount() {
    clearTimeout(this.timer);
    this.off();
    this.off = null;
    this.shots.calm();
  }
  // 크게 띄운 창이 있으면 그것부터 닫는다
  esc() {
    if (!this.state.big) return false;
    this.setState({ big: null });
    return true;
  }
  back() {
    return this.esc();
  }
  // 하나라도 고르면 시간이 멈춘다. 모두 해제하면 처음부터 다시 세고, 저장하면 3초 뒤에 닫는다
  ready() {
    const { on, msg, big } = this.state, some = on.some(Boolean);
    if (this.had && !some) this.props.nav.again = true;
    this.had = some;
    return (this.saved || (!some && this.shots.done)) && !big && msg !== BUSY;
  }
  pick(i) {
    if (this.state.msg === BUSY) return;
    clearTimeout(this.timer);
    this.saved = false;
    const ok = this.shots.list.map(s => !s.failed);
    this.setState(s => {
      const all = ok.every((v, k) => !v || s.on[k]);
      return { on: s.on.map((v, k) => (i === undefined ? ok[k] && !all : k === i ? !v : v)), msg: '' };
    });
  }
  // 저장하는 동안과 저장한 뒤에는 다시 눌러도 또 받지 않는다. 다른 이미지를 고르면 다시 저장할 수 있다
  async save() {
    const on = this.state.on, list = this.shots.list.filter((s, i) => on[i] && !s.failed);
    if (!list.length || this.busy || this.saved) return;
    this.busy = true;
    clearTimeout(this.timer);
    // 아직 만들고 있는 사진을 골랐으면 기다린다
    if (!list.every(s => s.file)) {
      this.setState({ msg: BUSY });
      while (this.off && !list.every(s => s.file || s.failed)) await new Promise(r => setTimeout(r, 100));
    }
    if (!this.off) return;
    const got = list.filter(s => s.file), files = got.map(s => s.file);
    let msg = got.length ? '저장했어요' : '다시 눌러주세요', kept = got.length > 0;
    if (kept) {
      try {
        const way = saveWay(files);
        if (way === 'download') {
          this.setState({ msg: BUSY });
          await download(got);
        } else if (way === 'share') {
          await navigator.share({ files });
        } else {
          await this.enlarge(got);
          msg = '';
          kept = false;
        }
      } catch (err) {
        kept = false;
        // 공유 창을 그냥 닫은 것은 오류가 아니다. 누른 지 오래돼서 막혔으면 다시 누르게 하고, 그 밖에는 크게 띄운다
        msg = err.name === 'NotAllowedError' ? '다시 눌러주세요' : '';
        if (!/^(Abort|NotAllowed|InvalidState)Error$/.test(err.name)) await this.enlarge(got);
      }
    }
    this.busy = false;
    if (!this.off) return;
    // 공유 창을 그냥 닫았거나, 저장하지 못했거나, 그사이 다른 이미지를 골랐으면 그대로 멈춰 있는다
    this.saved = kept && this.state.on === on;
    if (this.saved) this.props.nav.left = 3;
    this.setState({ msg });
    if (msg && !this.saved) this.timer = setTimeout(() => this.setState({ msg: '' }), 2000);
  }
  // 앱 안 브라우저: 이미지를 크게 띄워 길게 눌러 저장하게 한다
  async enlarge(list) {
    const big = { list: await Promise.all(list.map(async s => ({ name: s.name, src: await inline(s.file) }))), i: 0 };
    this.setState({ msg: '', big });
  }
  turn(k) {
    this.setState(s => ({ big: s.big && { ...s.big, i: Math.min(s.big.list.length - 1, Math.max(0, s.big.i + k)) } }));
  }
  cardVals() {
    const { on, msg, big } = this.state, n = on.filter(Boolean).length, can = this.shots.list.filter(s => !s.failed).length;
    return {
      n,
      big,
      allText: n && n >= can ? '모두 해제' : '모두 선택',
      saveText: msg || (n ? n + '장 저장' : '저장'),
    };
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, goPrev, goClose, n, big, allText, saveText } = v;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', background: 'radial-gradient(circle at 30% 10%, rgba(255,255,255,.22), transparent 55%), linear-gradient(rgba(255,255,255,.34) 0 1.5px, transparent 1.5px) 0 14px / 100% 100px, linear-gradient(90deg, rgba(255,255,255,.34) 0 1.5px, transparent 1.5px) 44px 0 / 100px 100%, linear-gradient(rgba(255,255,255,.13) 0 1px, transparent 1px) 0 14px / 100% 20px, linear-gradient(90deg, rgba(255,255,255,.13) 0 1px, transparent 1px) 4px 0 / 20px 100%, linear-gradient(160deg, #1d9a6c, #0d7550)', backgroundOrigin: 'border-box', fontFamily: 'Pretendard, \'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <h1 style={{ position: 'absolute', left: '0', right: '0', top: '48px', margin: '0', textAlign: 'center', fontFamily: JALNAN, fontWeight: 400, fontSize: '29px', lineHeight: 1.2, color: '#ffffff', animation: 'save-svup .35s .35s ease-out both' }}>저장할 이미지를<br />골라주세요</h1>
          {this.shots.list.map((s, i) => {
            const p = this.spots[i], on = this.state.on[i];
            return (
              <button key={s.id} type="button" role="checkbox" aria-checked={on} aria-label={s.name} disabled={s.failed} onClick={() => this.pick(i)} style={{ position: 'absolute', left: p.x + 'px', top: p.y + 'px', width: p.w + 'px', height: p.h + 'px', padding: '0', border: '0', background: 'transparent', ...p.from, animation: `save-deal .45s ${(0.12 + i * 0.05).toFixed(2)}s cubic-bezier(.3,0,.3,1) both` }}>
                <span style={{ position: 'absolute', inset: '0', display: 'block', transform: `rotate(${p.tilt}deg)` }}>
                  <span style={{ position: 'absolute', inset: '0', display: 'block', boxSizing: 'border-box', border: '3px solid #ffffff', background: s.tone, boxShadow: `0 0 0 ${on ? 4 : 0}px #ffe14a, 3px 5px 6px rgba(0,30,15,.45)` }}>
                    {s.url ? <img src={s.url} alt="" style={{ display: 'block', width: '100%', height: '100%' }} /> : !s.failed && <span style={{ display: 'block', width: '100%', height: '100%', background: '#ffffff', opacity: 0, animation: 'save-wait .7s ease-in-out infinite alternate' }} />}
                  </span>
                  {!s.failed && (
                    <span key={on} style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: on ? '#ffe14a' : '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: on ? 'save-tick .2s ease-out' : 'none' }}>
                      {on && <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#17131a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 9.5l4 4 7-8.5" /></svg>}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
          <div aria-hidden="true" style={{ position: 'absolute', left: '142px', top: '328px', width: '106px', height: '188px', background: '#ffffff', transform: 'rotate(-2deg)', pointerEvents: 'none', opacity: 0, animation: 'save-svfade .18s .04s both' }} />
          <button type="button" onClick={() => this.pick()} style={{ position: 'absolute', left: '-14px', top: '764px', width: '132px', height: '60px', border: '0', borderRadius: '999px', background: '#ffffff', color: '#17131a', fontSize: '19px', fontWeight: 900, animation: 'save-svup .35s .45s ease-out both' }}>{allText}</button>
          <button type="button" onClick={() => this.save()} disabled={!n} aria-disabled={this.saved || undefined} style={{ position: 'absolute', left: '130px', right: '-14px', top: '764px', height: '60px', border: '0', borderRadius: '999px', background: '#17131a', color: n ? '#ffffff' : 'rgba(255,255,255,0.45)', fontSize: '20px', fontWeight: 900, animation: 'save-svup .35s .5s ease-out both' }}><span role="status">{saveText}</span></button>
          <Bars nav={this.props.nav} on="#ffffff" off="rgba(255,255,255,0.35)" z={5} />
          <button type="button" aria-label="이전 카드로" onClick={goPrev} style={{ position: 'absolute', zIndex: 5, left: '-42px', top: '18px', width: '60px', height: '60px', border: '0', padding: '0', background: 'transparent', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4l-7 7 7 7" /></svg></button>
          <button type="button" data-nav="prev" tabIndex={-1} aria-hidden="true" onClick={goPrev} style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '-42.5px', top: '70px', width: '172.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" aria-label="닫기" style={{ position: 'absolute', zIndex: 5, right: '-42px', top: '18px', width: '60px', height: '60px', border: '0', padding: '0', background: 'transparent', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={goClose}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
          {big && this.hold(big)}
        </div></div>
      </>
    );
  }

  hold({ list, i }) {
    const stop = e => e.stopPropagation(), arrow = (to, off, name, d) => (
      <button type="button" aria-label={name} disabled={off} onClick={() => this.turn(to)} style={{ width: '60px', height: '60px', padding: '0', border: '0', borderRadius: '50%', background: '#ffffff', color: '#17131a', opacity: off ? 0.35 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg></button>
    );
    return (
      <div role="dialog" aria-label="이미지 저장" onPointerDown={stop} onClick={stop} style={{ position: 'absolute', left: '-42.5px', right: '-42.5px', top: '0', bottom: '0', zIndex: 9, background: '#0d5f42', touchAction: 'manipulation' }}>
        <h2 style={{ position: 'absolute', left: '60px', right: '60px', top: '32px', margin: '0', textAlign: 'center', fontFamily: JALNAN, fontWeight: 400, fontSize: '24px', lineHeight: '36px', color: '#ffffff' }}>이미지를 길게 눌러 저장</h2>
        <button type="button" aria-label="이미지 닫기" onClick={() => this.setState({ big: null })} style={{ position: 'absolute', right: '8px', top: '26px', width: '44px', height: '44px', border: '0', padding: '0', background: 'transparent', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
        <img src={list[i].src} alt={list[i].name} style={{ position: 'absolute', left: '57.5px', top: '90px', width: '360px', height: '640px', boxSizing: 'border-box', border: '4px solid #ffffff', userSelect: 'text', WebkitUserSelect: 'text' }} data-hold />
        {list.length > 1 && (
          <div style={{ position: 'absolute', left: '0', right: '0', top: '752px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '28px', color: '#ffffff', fontSize: '20px', fontWeight: 900 }}>
            {arrow(-1, i === 0, '이전 이미지', 'M14 4l-7 7 7 7')}
            <span role="status" style={{ minWidth: '60px', textAlign: 'center' }}>{i + 1} / {list.length}</span>
            {arrow(1, i === list.length - 1, '다음 이미지', 'M8 4l7 7-7 7')}
          </div>
        )}
      </div>
    );
  }
}
