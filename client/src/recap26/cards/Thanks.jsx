import Card, { Bars } from '../Card';
import { img } from '../img';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes thanks-thhole{from{clip-path:circle(0 at 237.5px 422px)}to{clip-path:circle(640px at 237.5px 422px)}}
@keyframes thanks-thrush{0%{transform:none;opacity:1}65%{opacity:1}100%{transform:scale(3.6);opacity:0}}
@keyframes thanks-thbox{0%{transform:scale(0)}65%{transform:scale(1.07)}100%{transform:none}}
@keyframes thanks-thpic{0%{left:24px;top:338px;width:342px;height:168px;border-color:#17131a;transform:none}100%{left:142px;top:328px;width:106px;height:188px;border-color:#ffffff;transform:rotate(-2deg)}}
@keyframes thanks-thshow{from{opacity:0}to{opacity:1}}
@keyframes thanks-thhide{from{opacity:1}to{opacity:0}}
@keyframes thanks-thfly0{0%{transform:translate3d(-130px,-160px,-1900px) rotate(6deg);opacity:0}4%{opacity:1}35%{transform:translate3d(-130px,-160px,305px) rotate(-20deg);opacity:1}36%,100%{transform:translate3d(-130px,-160px,305px);opacity:0}}
@keyframes thanks-thfly1{0%{transform:translate3d(140px,225px,-1900px) rotate(-9deg);opacity:0}4%{opacity:1}35%{transform:translate3d(140px,225px,305px) rotate(27deg);opacity:1}36%,100%{transform:translate3d(140px,225px,305px);opacity:0}}
@keyframes thanks-thfly2{0%{transform:translate3d(150px,-135px,-1900px) rotate(12deg);opacity:0}4%{opacity:1}35%{transform:translate3d(150px,-135px,305px) rotate(-34deg);opacity:1}36%,100%{transform:translate3d(150px,-135px,305px);opacity:0}}
@keyframes thanks-thfly3{0%{transform:translate3d(-150px,150px,-1900px) rotate(-15deg);opacity:0}4%{opacity:1}35%{transform:translate3d(-150px,150px,305px) rotate(41deg);opacity:1}36%,100%{transform:translate3d(-150px,150px,305px);opacity:0}}
@keyframes thanks-thfly4{0%{transform:translate3d(70px,-235px,-1900px) rotate(6deg);opacity:0}4%{opacity:1}35%{transform:translate3d(70px,-235px,305px) rotate(-23deg);opacity:1}36%,100%{transform:translate3d(70px,-235px,305px);opacity:0}}
@keyframes thanks-thfly5{0%{transform:translate3d(140px,130px,-1900px) rotate(-9deg);opacity:0}4%{opacity:1}35%{transform:translate3d(140px,130px,305px) rotate(30deg);opacity:1}36%,100%{transform:translate3d(140px,130px,305px);opacity:0}}
@keyframes thanks-thfly6{0%{transform:translate3d(-155px,-95px,-1900px) rotate(12deg);opacity:0}4%{opacity:1}35%{transform:translate3d(-155px,-95px,305px) rotate(-37deg);opacity:1}36%,100%{transform:translate3d(-155px,-95px,305px);opacity:0}}
@keyframes thanks-thfly7{0%{transform:translate3d(-110px,240px,-1900px) rotate(-15deg);opacity:0}4%{opacity:1}35%{transform:translate3d(-110px,240px,305px) rotate(44deg);opacity:1}36%,100%{transform:translate3d(-110px,240px,305px);opacity:0}}
@keyframes thanks-thfly8{0%{transform:translate3d(155px,-85px,-1900px) rotate(6deg);opacity:0}4%{opacity:1}35%{transform:translate3d(155px,-85px,305px) rotate(-26deg);opacity:1}36%,100%{transform:translate3d(155px,-85px,305px);opacity:0}}
@keyframes thanks-thfly9{0%{transform:translate3d(-95px,-170px,-1900px) rotate(-9deg);opacity:0}4%{opacity:1}35%{transform:translate3d(-95px,-170px,305px) rotate(33deg);opacity:1}36%,100%{transform:translate3d(-95px,-170px,305px);opacity:0}}
@keyframes thanks-thfly10{0%{transform:translate3d(150px,200px,-1900px) rotate(12deg);opacity:0}4%{opacity:1}35%{transform:translate3d(150px,200px,305px) rotate(-40deg);opacity:1}36%,100%{transform:translate3d(150px,200px,305px);opacity:0}}
@keyframes thanks-thfly11{0%{transform:translate3d(-150px,110px,-1900px) rotate(-15deg);opacity:0}4%{opacity:1}35%{transform:translate3d(-150px,110px,305px) rotate(22deg);opacity:1}36%,100%{transform:translate3d(-150px,110px,305px);opacity:0}}
@keyframes thanks-thfly12{0%{transform:translate3d(115px,-165px,-1900px) rotate(6deg);opacity:0}4%{opacity:1}35%{transform:translate3d(115px,-165px,305px) rotate(-29deg);opacity:1}36%,100%{transform:translate3d(115px,-165px,305px);opacity:0}}
@keyframes thanks-thfly13{0%{transform:translate3d(-70px,240px,-1900px) rotate(-9deg);opacity:0}4%{opacity:1}35%{transform:translate3d(-70px,240px,305px) rotate(36deg);opacity:1}36%,100%{transform:translate3d(-70px,240px,305px);opacity:0}}
@keyframes thanks-thfly14{0%{transform:translate3d(-140px,-235px,-1900px) rotate(12deg);opacity:0}4%{opacity:1}35%{transform:translate3d(-140px,-235px,305px) rotate(-43deg);opacity:1}36%,100%{transform:translate3d(-140px,-235px,305px);opacity:0}}
@keyframes thanks-thfly15{0%{transform:translate3d(150px,246px,-1900px) rotate(-15deg);opacity:0}4%{opacity:1}35%{transform:translate3d(150px,246px,305px) rotate(25deg);opacity:1}36%,100%{transform:translate3d(150px,246px,305px);opacity:0}}
@keyframes thanks-thfly16{0%{transform:translate3d(130px,-317px,-1900px) rotate(6deg);opacity:0}4%{opacity:1}35%{transform:translate3d(130px,-317px,305px) rotate(-32deg);opacity:1}36%,100%{transform:translate3d(130px,-317px,305px);opacity:0}}
@keyframes thanks-thfly17{0%{transform:translate3d(-140px,268px,-1900px) rotate(-9deg);opacity:0}4%{opacity:1}35%{transform:translate3d(-140px,268px,305px) rotate(39deg);opacity:1}36%,100%{transform:translate3d(-140px,268px,305px);opacity:0}}
@keyframes thanks-thfly18{0%{transform:translate3d(110px,-279px,-1900px) rotate(12deg);opacity:0}4%{opacity:1}35%{transform:translate3d(110px,-279px,305px) rotate(-21deg);opacity:1}36%,100%{transform:translate3d(110px,-279px,305px);opacity:0}}
@keyframes thanks-thfly19{0%{transform:translate3d(95px,350px,-1900px) rotate(-15deg);opacity:0}4%{opacity:1}35%{transform:translate3d(95px,350px,305px) rotate(28deg);opacity:1}36%,100%{transform:translate3d(95px,350px,305px);opacity:0}}
@media (prefers-reduced-motion:reduce){.mv{animation:none !important}.only{display:none !important}.still{display:block !important}}
.still{display:none}`;

export default class Thanks extends Card {
  static pics = () => ['w-bigcoin', 'w-c-lime', 'w-c-pink', 'w-cap-blue', 'w-cap-lime', 'w-heart', 'w-k-star', 'w-luggage', 'w-machine', 'w-megaphone', 'w-pack', 'w-slot', 'w-sneaker', 'w-toyplane'].map(img);

  constructor(props) {
    super(props);
    // 저장 화면으로 넘어가는 중인지
    this.state = { out: false };
  }
  componentWillUnmount() {
    clearTimeout(this.timer);
  }
  fwd() {
    return this.leave();
  }
  leave() {
    if (!this.state.out) {
      this.setState({ out: true });
      // 앞 카드가 아직 걷히지 않았으면 넘어가지 못하므로 될 때까지 다시 부른다
      const next = () => {
        this.timer = setTimeout(next, 100);
        this.props.nav.next();
      };
      this.timer = setTimeout(next, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 800);
    }
    return true;
  }
  cardVals() {
    const out = this.state.out;
    const v = {
      out,
      show: out ? 'none' : 'thanks-thshow .12s linear both',
      rush: out ? 'thanks-thrush .78s cubic-bezier(.5,0,1,.6) both' : 'none',
      box: out ? 'thanks-thpic .5s .28s cubic-bezier(.5,0,.3,1) both' : 'thanks-thbox .4s .25s ease-out both',
      words: out ? 'thanks-thhide .14s .2s both' : 'none',
      note: out ? 'thanks-thhide .14s both' : 'thanks-thshow .4s 1.7s both',
    };
    return v;
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, out, rush, note, box, words, show, goPrev, goNext, goClose } = v;
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', backgroundColor: '#ffd21f', backgroundImage: 'conic-gradient(#ffc60a 25%, transparent 0 50%, #ffc60a 0 75%, transparent 0)', backgroundSize: '78px 78px', backgroundOrigin: 'border-box', fontFamily: '\'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <div data-warp aria-hidden="true" className="only" style={{ position: 'absolute', inset: '0 -42.5px', border: '0 solid transparent', borderWidth: '0 42.5px', background: 'radial-gradient(circle at 50% 26%, rgba(255,220,200,.5), transparent 50%), linear-gradient(transparent 50%, rgba(120,0,0,.3)), repeating-conic-gradient(#f8432f 0 25%, #ef3522 0 50%) 0 0 / 78px 78px', backgroundOrigin: 'border-box' }} />
          <div aria-hidden="true" className="only" style={{ position: 'absolute', inset: '0 -42.5px', border: '0 solid transparent', borderWidth: '0 42.5px', background: '#00a9f0', backgroundOrigin: 'border-box', animation: 'thanks-thhole .8s 0.05s cubic-bezier(.6,0,.9,.5) both' }} />
          <div aria-hidden="true" className="only" style={{ position: 'absolute', inset: '0 -42.5px', border: '0 solid transparent', borderWidth: '0 42.5px', background: '#b4dc2c', backgroundOrigin: 'border-box', animation: 'thanks-thhole .8s 0.7s cubic-bezier(.6,0,.9,.5) both' }} />
          <div aria-hidden="true" className="only" style={{ position: 'absolute', inset: '0 -42.5px', border: '0 solid transparent', borderWidth: '0 42.5px', background: '#ff8a1f', backgroundOrigin: 'border-box', animation: 'thanks-thhole .8s 1.35s cubic-bezier(.6,0,.9,.5) both' }} />
          <div aria-hidden="true" className="only" style={{ position: 'absolute', inset: '0 -42.5px', border: '0 solid transparent', borderWidth: '0 42.5px', background: '#00a9f0', backgroundOrigin: 'border-box', animation: 'thanks-thhole .8s 2s cubic-bezier(.6,0,.9,.5) both' }} />
          <div aria-hidden="true" className="only" style={{ position: 'absolute', inset: '0 -42.5px', border: '0 solid transparent', borderWidth: '0 42.5px', background: '#ffd21f', backgroundOrigin: 'border-box', animation: 'thanks-thhole .8s 2.65s cubic-bezier(.6,0,.9,.5) both' }} />
          <div aria-hidden="true" className="only" style={{ position: 'absolute', inset: '0 -42.5px', border: '0 solid transparent', borderWidth: '0 42.5px', background: '#ff6fae', backgroundOrigin: 'border-box', animation: 'thanks-thhole .8s 3.3s cubic-bezier(.6,0,.9,.5) both' }} />
          {out && (
            <div aria-hidden="true" className="mv" style={{ position: 'absolute', inset: '0 -42.5px', border: '0 solid transparent', borderWidth: '0 42.5px', background: 'radial-gradient(circle at 30% 10%, rgba(255,255,255,.22), transparent 55%), linear-gradient(rgba(255,255,255,.34) 0 1.5px, transparent 1.5px) 0 14px / 100% 100px, linear-gradient(90deg, rgba(255,255,255,.34) 0 1.5px, transparent 1.5px) 44px 0 / 100px 100%, linear-gradient(rgba(255,255,255,.13) 0 1px, transparent 1px) 0 14px / 100% 20px, linear-gradient(90deg, rgba(255,255,255,.13) 0 1px, transparent 1px) 4px 0 / 20px 100%, linear-gradient(160deg, #1d9a6c, #0d7550)', backgroundOrigin: 'border-box', animation: 'thanks-thhole .8s cubic-bezier(.6,0,.9,.5) both' }} />
          )}
          <div aria-hidden="true" className="only" style={{ position: 'absolute', inset: '0', perspective: '380px', perspectiveOrigin: '195px 422px', transformOrigin: '195px 422px', animation: rush }}>
            <img src="/assets/r26/w-pack.webp" alt="" style={{ position: 'absolute', left: '136px', top: '330px', width: '118px', height: '184px', animation: 'thanks-thfly19 3.6s 3.42s linear infinite backwards' }} />
            <img src="/assets/r26/w-toyplane.webp" alt="" style={{ position: 'absolute', left: '100px', top: '358.5px', width: '190px', height: '127px', animation: 'thanks-thfly18 3.6s 3.24s linear infinite backwards' }} />
            <img src="/assets/r26/w-megaphone.webp" alt="" style={{ position: 'absolute', left: '110px', top: '342px', width: '170px', height: '160px', animation: 'thanks-thfly17 3.6s 3.06s linear infinite backwards' }} />
            <img src="/assets/r26/w-machine.webp" alt="" style={{ position: 'absolute', left: '136px', top: '327px', width: '118px', height: '190px', animation: 'thanks-thfly16 3.6s 2.88s linear infinite backwards' }} />
            <img src="/assets/r26/w-luggage.webp" alt="" style={{ position: 'absolute', left: '135px', top: '327px', width: '120px', height: '190px', animation: 'thanks-thfly15 3.6s 2.7s linear infinite backwards' }} />
            <img src="/assets/r26/w-sneaker.webp" alt="" style={{ position: 'absolute', left: '101px', top: '359px', width: '188px', height: '126px', animation: 'thanks-thfly14 3.6s 2.52s linear infinite backwards' }} />
            <img src="/assets/r26/w-cap-lime.webp" alt="" style={{ position: 'absolute', left: '139px', top: '366px', width: '112px', height: '112px', animation: 'thanks-thfly13 3.6s 2.34s linear infinite backwards' }} />
            <img src="/assets/r26/w-slot.webp" alt="" style={{ position: 'absolute', left: '120px', top: '357px', width: '150px', height: '130px', animation: 'thanks-thfly12 3.6s 2.16s linear infinite backwards' }} />
            <img src="/assets/r26/w-c-lime.webp" alt="" style={{ position: 'absolute', left: '120px', top: '366px', width: '150px', height: '112px', animation: 'thanks-thfly11 3.6s 1.98s linear infinite backwards' }} />
            <img src="/assets/r26/w-bigcoin.webp" alt="" style={{ position: 'absolute', left: '139px', top: '366px', width: '112px', height: '112px', animation: 'thanks-thfly10 3.6s 1.8s linear infinite backwards' }} />
            <img src="/assets/r26/w-pack.webp" alt="" style={{ position: 'absolute', left: '136px', top: '330px', width: '118px', height: '184px', animation: 'thanks-thfly9 3.6s 1.62s linear infinite backwards' }} />
            <img src="/assets/r26/w-heart.webp" alt="" style={{ position: 'absolute', left: '138px', top: '365px', width: '114px', height: '114px', animation: 'thanks-thfly8 3.6s 1.44s linear infinite backwards' }} />
            <img src="/assets/r26/w-toyplane.webp" alt="" style={{ position: 'absolute', left: '100px', top: '358.5px', width: '190px', height: '127px', animation: 'thanks-thfly7 3.6s 1.26s linear infinite backwards' }} />
            <img src="/assets/r26/w-k-star.webp" alt="" style={{ position: 'absolute', left: '136px', top: '330px', width: '118px', height: '184px', animation: 'thanks-thfly6 3.6s 1.08s linear infinite backwards' }} />
            <img src="/assets/r26/w-megaphone.webp" alt="" style={{ position: 'absolute', left: '110px', top: '342px', width: '170px', height: '160px', animation: 'thanks-thfly5 3.6s 0.9s linear infinite backwards' }} />
            <img src="/assets/r26/w-cap-blue.webp" alt="" style={{ position: 'absolute', left: '139px', top: '366px', width: '112px', height: '112px', animation: 'thanks-thfly4 3.6s 0.72s linear infinite backwards' }} />
            <img src="/assets/r26/w-luggage.webp" alt="" style={{ position: 'absolute', left: '135px', top: '327px', width: '120px', height: '190px', animation: 'thanks-thfly3 3.6s 0.54s linear infinite backwards' }} />
            <img src="/assets/r26/w-c-pink.webp" alt="" style={{ position: 'absolute', left: '120px', top: '366px', width: '150px', height: '112px', animation: 'thanks-thfly2 3.6s 0.36s linear infinite backwards' }} />
            <img src="/assets/r26/w-sneaker.webp" alt="" style={{ position: 'absolute', left: '101px', top: '359px', width: '188px', height: '126px', animation: 'thanks-thfly1 3.6s 0.18s linear infinite backwards' }} />
            <img src="/assets/r26/w-machine.webp" alt="" style={{ position: 'absolute', left: '136px', top: '327px', width: '118px', height: '190px', animation: 'thanks-thfly0 3.6s 0s linear infinite backwards' }} />
          </div>
          <div aria-hidden="true" className="still" style={{ position: 'absolute', inset: '0' }}>
            <img src="/assets/r26/w-machine.webp" alt="" style={{ position: 'absolute', left: '40px', top: '110px', width: '118px', height: '190px', transform: 'rotate(-8deg)' }} />
            <img src="/assets/r26/w-sneaker.webp" alt="" style={{ position: 'absolute', left: '186px', top: '150px', width: '188px', height: '126px', transform: 'rotate(10deg)' }} />
            <img src="/assets/r26/w-luggage.webp" alt="" style={{ position: 'absolute', left: '34px', top: '560px', width: '120px', height: '190px', transform: 'rotate(-6deg)' }} />
            <img src="/assets/r26/w-megaphone.webp" alt="" style={{ position: 'absolute', left: '196px', top: '572px', width: '170px', height: '160px', transform: 'rotate(8deg)' }} />
          </div>
          <p className="mv" style={{ position: 'absolute', left: '0', right: '0', top: '776px', margin: '0', textAlign: 'center', fontSize: '17px', lineHeight: '22px', fontWeight: 700, animation: note }}>다음 페이지에서 자랑용 이미지를 다운받을 수 있어요</p>
          <div className="mv" style={{ position: 'absolute', left: '24px', top: '338px', width: '342px', height: '168px', boxSizing: 'border-box', background: '#ffffff', border: '3px solid #17131a', overflow: 'hidden', animation: box }}>
            <div className="mv" style={{ position: 'absolute', left: '50%', top: '50%', width: '336px', height: '162px', margin: '-81px 0 0 -168px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', textAlign: 'center', whiteSpace: 'nowrap', animation: words }}>
              <h1 aria-label="즐겨주셔서 감사합니다" style={{ margin: '0', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '33px', lineHeight: '40px' }}><span aria-hidden="true"><span className="mv" style={{ animation: show, animationDelay: '0.45s' }}>즐</span><span className="mv" style={{ animation: show, animationDelay: '0.49s' }}>겨</span><span className="mv" style={{ animation: show, animationDelay: '0.52s' }}>주</span><span className="mv" style={{ animation: show, animationDelay: '0.56s' }}>셔</span><span className="mv" style={{ animation: show, animationDelay: '0.59s' }}>서</span>{" "}<span className="mv" style={{ animation: show, animationDelay: '0.67s' }}>감</span><span className="mv" style={{ animation: show, animationDelay: '0.7s' }}>사</span><span className="mv" style={{ animation: show, animationDelay: '0.74s' }}>합</span><span className="mv" style={{ animation: show, animationDelay: '0.77s' }}>니</span><span className="mv" style={{ animation: show, animationDelay: '0.81s' }}>다</span></span></h1>
              <p aria-label="2027년도 QWER과 함께 재밌게 놀아요!" style={{ margin: '0', fontFamily: '\'QL Jalnan\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '22px', lineHeight: '32px' }}><span aria-hidden="true"><span className="mv" style={{ animation: show, animationDelay: '0.85s' }}>2</span><span className="mv" style={{ animation: show, animationDelay: '0.88s' }}>0</span><span className="mv" style={{ animation: show, animationDelay: '0.92s' }}>2</span><span className="mv" style={{ animation: show, animationDelay: '0.95s' }}>7</span><span className="mv" style={{ animation: show, animationDelay: '0.99s' }}>년</span><span className="mv" style={{ animation: show, animationDelay: '1.03s' }}>도</span>{" "}<span className="mv" style={{ animation: show, animationDelay: '1.1s' }}>Q</span><span className="mv" style={{ animation: show, animationDelay: '1.13s' }}>W</span><span className="mv" style={{ animation: show, animationDelay: '1.17s' }}>E</span><span className="mv" style={{ animation: show, animationDelay: '1.21s' }}>R</span><span className="mv" style={{ animation: show, animationDelay: '1.24s' }}>과</span>{" "}<span className="mv" style={{ animation: show, animationDelay: '1.31s' }}>함</span><span className="mv" style={{ animation: show, animationDelay: '1.35s' }}>께</span><br /><span className="mv" style={{ animation: show, animationDelay: '1.39s' }}>재</span><span className="mv" style={{ animation: show, animationDelay: '1.42s' }}>밌</span><span className="mv" style={{ animation: show, animationDelay: '1.46s' }}>게</span>{" "}<span className="mv" style={{ animation: show, animationDelay: '1.53s' }}>놀</span><span className="mv" style={{ animation: show, animationDelay: '1.57s' }}>아</span><span className="mv" style={{ animation: show, animationDelay: '1.6s' }}>요</span><span className="mv" style={{ animation: show, animationDelay: '1.64s' }}>!</span></span></p>
            </div>
          </div>
          <Bars nav={this.props.nav} on="#17131a" off="rgba(23,19,26,0.25)" z={5} />
          <button type="button" data-nav="prev" onClick={goPrev} aria-label="이전 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '-42.5px', top: '70px', width: '172.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-nav="next" onClick={goNext} aria-label="다음 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '130px', top: '70px', width: '302.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" aria-label="닫기" style={{ position: 'absolute', zIndex: 5, right: '-42px', top: '18px', width: '60px', height: '60px', border: '0', padding: '0', background: 'transparent', color: '#17131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={goClose}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
        </div></div>
      </>
    );
  }
}
