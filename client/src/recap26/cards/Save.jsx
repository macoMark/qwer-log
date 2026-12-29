import Card, { Bars } from '../Card';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes save-svdeal0{0%{transform:translate(136.0px,190.0px) rotate(-4deg)}70%{transform:translate(-4.1px,-5.7px) scale(1.04)}100%{transform:none}}
@keyframes save-svdeal1{0%{transform:translate(0.0px,190.0px) rotate(5deg)}70%{transform:translate(0.0px,-5.7px) scale(1.04)}100%{transform:none}}
@keyframes save-svdeal2{0%{transform:translate(-136.0px,190.0px) rotate(-4deg)}70%{transform:translate(4.1px,-5.7px) scale(1.04)}100%{transform:none}}
@keyframes save-svdeal3{0%{transform:translate(136.0px,-16.0px) rotate(5deg)}70%{transform:translate(-4.1px,0.5px) scale(1.04)}100%{transform:none}}
@keyframes save-svdeal4{0%{transform:translate(0.0px,-16.0px) rotate(-4deg)}70%{transform:translate(0.0px,0.5px) scale(1.04)}100%{transform:none}}
@keyframes save-svdeal5{0%{transform:translate(-136.0px,-16.0px) rotate(5deg)}70%{transform:translate(4.1px,0.5px) scale(1.04)}100%{transform:none}}
@keyframes save-svdeal6{0%{transform:translate(136.0px,-222.0px) rotate(-4deg)}70%{transform:translate(-4.1px,6.7px) scale(1.04)}100%{transform:none}}
@keyframes save-svdeal7{0%{transform:translate(0.0px,-222.0px) rotate(5deg)}70%{transform:translate(0.0px,6.7px) scale(1.04)}100%{transform:none}}
@keyframes save-svdeal8{0%{transform:translate(-136.0px,-222.0px) rotate(-4deg)}70%{transform:translate(4.1px,6.7px) scale(1.04)}100%{transform:none}}
@keyframes save-svfade{from{opacity:1}to{opacity:0}}
@keyframes save-svup{0%{transform:translateY(24px);opacity:0}100%{transform:none;opacity:1}}
@keyframes save-tick{0%{transform:scale(.3)}60%{transform:scale(1.25)}100%{transform:none}}
button:focus-visible{outline:3px solid #ffffff;outline-offset:3px}
button:disabled{cursor:default}
@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

export default class Save extends Card {
  constructor(props) {
    super(props);
    this.pics = [
      ['만난 횟수', '/assets/r26/save/count.webp'],
      ['출석판', '/assets/r26/save/month.webp'],
      ['최애 오프', '/assets/r26/save/type.webp'],
      ['다녀온 도시', '/assets/r26/save/city.webp'],
      ['다닌 거리', '/assets/r26/save/distance.webp'],
      ['팬 유형', '/assets/r26/save/fan.webp'],
      ['받은 키링', '/assets/r26/save/keys1.webp'],
      ['받은 키링 2', '/assets/r26/save/keys2.webp'],
      ['마무리', '/assets/r26/save/end.webp'],
    ];
    this.state = { on: this.pics.map(() => false), msg: '' };
  }
  componentWillUnmount() {
    clearTimeout(this.timer);
  }
  // 하나라도 고르면 시간이 멈춘다. 모두 해제하면 처음부터 다시 센다
  ready() {
    const some = this.state.on.some(Boolean);
    if (this.had && !some && this.props.nav) this.props.nav.again = true;
    this.had = some;
    return !some && this.state.msg !== '저장하는 중';
  }
  pick(i) {
    clearTimeout(this.timer);
    this.setState(s => ({ on: s.on.map((v, k) => (i === undefined ? !s.on.every(Boolean) : k === i ? !v : v)), msg: '' }));
  }
  // 휴대폰은 공유 창을 열어 사진첩에 담고, 컴퓨터는 파일로 내려받는다
  async save() {
    const list = this.pics.filter((_, i) => this.state.on[i]);
    if (!list.length || this.state.msg === '저장하는 중') return;
    this.setState({ msg: '저장하는 중' });
    let msg = '저장했어요';
    try {
      const files = await Promise.all(list.map(async ([name, src]) => {
        const r = await fetch(src);
        if (!r.ok) throw new Error(r.status);
        return new File([await r.blob()], '2026 QWER 리캡 ' + name + '.jpg', { type: 'image/jpeg' });
      }));
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files })) {
        await navigator.share({ files });
      } else {
        for (const f of files) {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(f);
          a.download = f.name;
          a.click();
          await new Promise(r => setTimeout(r, 250));
          URL.revokeObjectURL(a.href);
        }
      }
    } catch (err) {
      msg = err.name === 'AbortError' ? '' : '다시 눌러주세요';
    }
    this.setState({ msg });
    this.timer = setTimeout(() => this.setState({ msg: '' }), 2000);
  }
  cardVals() {
    const { on, msg } = this.state, n = on.filter(Boolean).length;
    const v = {
      all: () => this.pick(),
      allText: n === on.length ? '모두 해제' : '모두 선택',
      back: e => this.hop(e.currentTarget, 'prev'),
      save: () => this.save(),
      saveText: msg || (n ? n + '장 저장' : '저장'),
      none: !n,
      ink: n ? '#ffffff' : 'rgba(255,255,255,0.45)',
    };
    on.forEach((c, i) => {
      v['c' + i] = c;
      v['o' + i] = !c;
      v['e' + i] = c ? '4px' : '0px';
      v['t' + i] = () => this.pick(i);
    });
    return v;
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, c0, t0, e0, o0, c1, t1, e1, o1, c2, t2, e2, o2, c3, t3, e3, o3, c4, t4, e4, o4, c5, t5, e5, o5, c6, t6, e6, o6, c7, t7, e7, o7, c8, t8, e8, o8, all, allText, save, none, ink, saveText, back, goPrev, goClose } = v;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pan-y pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', background: 'radial-gradient(circle at 30% 10%, rgba(255,255,255,.22), transparent 55%), linear-gradient(rgba(255,255,255,.34) 0 1.5px, transparent 1.5px) 0 14px / 100% 100px, linear-gradient(90deg, rgba(255,255,255,.34) 0 1.5px, transparent 1.5px) 44px 0 / 100px 100%, linear-gradient(rgba(255,255,255,.13) 0 1px, transparent 1px) 0 14px / 100% 20px, linear-gradient(90deg, rgba(255,255,255,.13) 0 1px, transparent 1px) 4px 0 / 20px 100%, linear-gradient(160deg, #1d9a6c, #0d7550)', backgroundOrigin: 'border-box', fontFamily: 'Pretendard, \'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <h1 style={{ position: 'absolute', left: '0', right: '0', top: '48px', margin: '0', textAlign: 'center', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '29px', lineHeight: 1.2, color: '#ffffff', animation: 'save-svup .35s .35s ease-out both' }}>저장할 이미지를<br />골라주세요</h1>
          <button type="button" role="checkbox" aria-checked={c0} aria-label="만난 횟수" onClick={t0} style={{ position: 'absolute', left: '6.0px', top: '138.0px', width: '106px', height: '188px', padding: '0', border: '0', background: 'transparent', animation: 'save-svdeal0 .45s 0.12s cubic-bezier(.3,0,.3,1) both' }}>
            <span style={{ position: 'absolute', inset: '0', display: 'block', transform: 'rotate(-1.6deg)' }}>
              <img src="/assets/r26/save/count.webp" alt="" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', boxSizing: 'border-box', border: '3px solid #ffffff', boxShadow: `0 0 0 ${e0} #ffe14a, 3px 5px 6px rgba(0,30,15,.45)` }} />
              {c0 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffe14a', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'save-tick .2s ease-out' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#17131a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 9.5l4 4 7-8.5" /></svg></span>
              )}
              {o0 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffffff' }} />
              )}
            </span>
          </button>
          <button type="button" role="checkbox" aria-checked={c1} aria-label="출석판" onClick={t1} style={{ position: 'absolute', left: '142.0px', top: '138.0px', width: '106px', height: '188px', padding: '0', border: '0', background: 'transparent', animation: 'save-svdeal1 .45s 0.17s cubic-bezier(.3,0,.3,1) both' }}>
            <span style={{ position: 'absolute', inset: '0', display: 'block', transform: 'rotate(1.2deg)' }}>
              <img src="/assets/r26/save/month.webp" alt="" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', boxSizing: 'border-box', border: '3px solid #ffffff', boxShadow: `0 0 0 ${e1} #ffe14a, 3px 5px 6px rgba(0,30,15,.45)` }} />
              {c1 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffe14a', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'save-tick .2s ease-out' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#17131a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 9.5l4 4 7-8.5" /></svg></span>
              )}
              {o1 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffffff' }} />
              )}
            </span>
          </button>
          <button type="button" role="checkbox" aria-checked={c2} aria-label="최애 오프" onClick={t2} style={{ position: 'absolute', left: '278.0px', top: '138.0px', width: '106px', height: '188px', padding: '0', border: '0', background: 'transparent', animation: 'save-svdeal2 .45s 0.22s cubic-bezier(.3,0,.3,1) both' }}>
            <span style={{ position: 'absolute', inset: '0', display: 'block', transform: 'rotate(-0.8deg)' }}>
              <img src="/assets/r26/save/type.webp" alt="" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', boxSizing: 'border-box', border: '3px solid #ffffff', boxShadow: `0 0 0 ${e2} #ffe14a, 3px 5px 6px rgba(0,30,15,.45)` }} />
              {c2 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffe14a', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'save-tick .2s ease-out' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#17131a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 9.5l4 4 7-8.5" /></svg></span>
              )}
              {o2 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffffff' }} />
              )}
            </span>
          </button>
          <button type="button" role="checkbox" aria-checked={c3} aria-label="다녀온 도시" onClick={t3} style={{ position: 'absolute', left: '6.0px', top: '344.0px', width: '106px', height: '188px', padding: '0', border: '0', background: 'transparent', animation: 'save-svdeal3 .45s 0.27s cubic-bezier(.3,0,.3,1) both' }}>
            <span style={{ position: 'absolute', inset: '0', display: 'block', transform: 'rotate(1.4deg)' }}>
              <img src="/assets/r26/save/city.webp" alt="" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', boxSizing: 'border-box', border: '3px solid #ffffff', boxShadow: `0 0 0 ${e3} #ffe14a, 3px 5px 6px rgba(0,30,15,.45)` }} />
              {c3 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffe14a', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'save-tick .2s ease-out' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#17131a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 9.5l4 4 7-8.5" /></svg></span>
              )}
              {o3 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffffff' }} />
              )}
            </span>
          </button>
          <button type="button" role="checkbox" aria-checked={c4} aria-label="다닌 거리" onClick={t4} style={{ position: 'absolute', left: '142.0px', top: '344.0px', width: '106px', height: '188px', padding: '0', border: '0', background: 'transparent', animation: 'save-svdeal4 .45s 0.32s cubic-bezier(.3,0,.3,1) both' }}>
            <span style={{ position: 'absolute', inset: '0', display: 'block', transform: 'rotate(-1.1deg)' }}>
              <img src="/assets/r26/save/distance.webp" alt="" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', boxSizing: 'border-box', border: '3px solid #ffffff', boxShadow: `0 0 0 ${e4} #ffe14a, 3px 5px 6px rgba(0,30,15,.45)` }} />
              {c4 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffe14a', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'save-tick .2s ease-out' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#17131a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 9.5l4 4 7-8.5" /></svg></span>
              )}
              {o4 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffffff' }} />
              )}
            </span>
          </button>
          <button type="button" role="checkbox" aria-checked={c5} aria-label="팬 유형" onClick={t5} style={{ position: 'absolute', left: '278.0px', top: '344.0px', width: '106px', height: '188px', padding: '0', border: '0', background: 'transparent', animation: 'save-svdeal5 .45s 0.37s cubic-bezier(.3,0,.3,1) both' }}>
            <span style={{ position: 'absolute', inset: '0', display: 'block', transform: 'rotate(0.9deg)' }}>
              <img src="/assets/r26/save/fan.webp" alt="" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', boxSizing: 'border-box', border: '3px solid #ffffff', boxShadow: `0 0 0 ${e5} #ffe14a, 3px 5px 6px rgba(0,30,15,.45)` }} />
              {c5 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffe14a', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'save-tick .2s ease-out' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#17131a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 9.5l4 4 7-8.5" /></svg></span>
              )}
              {o5 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffffff' }} />
              )}
            </span>
          </button>
          <button type="button" role="checkbox" aria-checked={c6} aria-label="받은 키링" onClick={t6} style={{ position: 'absolute', left: '6.0px', top: '550.0px', width: '106px', height: '188px', padding: '0', border: '0', background: 'transparent', animation: 'save-svdeal6 .45s 0.42s cubic-bezier(.3,0,.3,1) both' }}>
            <span style={{ position: 'absolute', inset: '0', display: 'block', transform: 'rotate(-0.7deg)' }}>
              <img src="/assets/r26/save/keys1.webp" alt="" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', boxSizing: 'border-box', border: '3px solid #ffffff', boxShadow: `0 0 0 ${e6} #ffe14a, 3px 5px 6px rgba(0,30,15,.45)` }} />
              {c6 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffe14a', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'save-tick .2s ease-out' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#17131a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 9.5l4 4 7-8.5" /></svg></span>
              )}
              {o6 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffffff' }} />
              )}
            </span>
          </button>
          <button type="button" role="checkbox" aria-checked={c7} aria-label="받은 키링 2" onClick={t7} style={{ position: 'absolute', left: '142.0px', top: '550.0px', width: '106px', height: '188px', padding: '0', border: '0', background: 'transparent', animation: 'save-svdeal7 .45s 0.47s cubic-bezier(.3,0,.3,1) both' }}>
            <span style={{ position: 'absolute', inset: '0', display: 'block', transform: 'rotate(1.5deg)' }}>
              <img src="/assets/r26/save/keys2.webp" alt="" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', boxSizing: 'border-box', border: '3px solid #ffffff', boxShadow: `0 0 0 ${e7} #ffe14a, 3px 5px 6px rgba(0,30,15,.45)` }} />
              {c7 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffe14a', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'save-tick .2s ease-out' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#17131a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 9.5l4 4 7-8.5" /></svg></span>
              )}
              {o7 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffffff' }} />
              )}
            </span>
          </button>
          <button type="button" role="checkbox" aria-checked={c8} aria-label="마무리" onClick={t8} style={{ position: 'absolute', left: '278.0px', top: '550.0px', width: '106px', height: '188px', padding: '0', border: '0', background: 'transparent', animation: 'save-svdeal8 .45s 0.52s cubic-bezier(.3,0,.3,1) both' }}>
            <span style={{ position: 'absolute', inset: '0', display: 'block', transform: 'rotate(-1.3deg)' }}>
              <img src="/assets/r26/save/end.webp" alt="" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', boxSizing: 'border-box', border: '3px solid #ffffff', boxShadow: `0 0 0 ${e8} #ffe14a, 3px 5px 6px rgba(0,30,15,.45)` }} />
              {c8 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffe14a', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'save-tick .2s ease-out' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#17131a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 9.5l4 4 7-8.5" /></svg></span>
              )}
              {o8 && (
                <span style={{ position: 'absolute', right: '-11px', bottom: '-9px', width: '32px', height: '32px', boxSizing: 'border-box', borderRadius: '50%', border: '3px solid #17131a', background: '#ffffff' }} />
              )}
            </span>
          </button>
          <div aria-hidden="true" className="gone" style={{ position: 'absolute', left: '142px', top: '328px', width: '106px', height: '188px', background: '#ffffff', transform: 'rotate(-2deg)', pointerEvents: 'none', opacity: 0, animation: 'save-svfade .18s .04s both' }} />
          <button type="button" onClick={all} style={{ position: 'absolute', left: '-14px', top: '764px', width: '132px', height: '60px', border: '0', borderRadius: '999px', background: '#ffffff', color: '#17131a', fontSize: '19px', fontWeight: 900, animation: 'save-svup .35s .45s ease-out both' }}>{allText}</button>
          <button type="button" onClick={save} disabled={none} style={{ position: 'absolute', left: '130px', right: '-14px', top: '764px', height: '60px', border: '0', borderRadius: '999px', background: '#17131a', color: ink, fontSize: '20px', fontWeight: 900, animation: 'save-svup .35s .5s ease-out both' }}><span role="status">{saveText}</span></button>
          <Bars nav={this.props.nav} on="#ffffff" off="rgba(255,255,255,0.35)" z={5} />
          <button type="button" aria-label="이전 카드로" onClick={back} style={{ position: 'absolute', zIndex: 5, left: '-34px', top: '26px', width: '44px', height: '44px', border: '0', padding: '0', background: 'transparent', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4l-7 7 7 7" /></svg></button>
          <button type="button" data-nav="prev" onClick={goPrev} aria-label="이전 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '-42.5px', top: '70px', width: '172.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" aria-label="닫기" style={{ position: 'absolute', zIndex: 5, right: '-34px', top: '26px', width: '44px', height: '44px', border: '0', padding: '0', background: 'transparent', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={goClose}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
        </div></div>
      </>
    );
  }
}
