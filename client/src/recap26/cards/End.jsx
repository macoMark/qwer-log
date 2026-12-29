import Card, { Bars } from '../Card';
import { img } from '../img';

const CSS = `.r26 button{font-family:inherit;cursor:pointer}
@keyframes end-pop{0%{transform:scale(0)}65%{transform:scale(1.12)}100%{transform:none}}
.r26 button:focus-visible{outline:4px solid #17131a;outline-offset:-6px;border-radius:24px}

@media (prefers-reduced-motion:reduce){.r26 *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}}`;

// 키링이 많을수록 작게 건다
const widthOf = n => (n < 3 ? 118 : n < 5 ? 112 : n < 8 ? 104 : n < 13 ? 86 : n < 16 ? 80 : 72);
// 표의 글자 크기. 숫자와 빈칸은 글자의 0.62로 친다
const sizeOf = t => {
  const em = [...t].reduce((a, c) => a + (/[0-9,. ]/.test(c) ? 0.62 : 1), 0);
  return em <= 7.6 ? 35 : em <= 9 ? 28 : 23;
};

export default class End extends Card {
  static pics = d => ['bigring', ...d.keys.map(k => k.img)].map(img);

  constructor(props) {
    super(props);
    this.el = null;
    this.box = el => { this.el = el; };
  }
  componentDidMount() {
    const n = this.props.d.keys.length, W = widthOf(n), S = W / 320;
    // 큰 고리: 중심과 철사 가운데까지의 반지름
    this.C = { x: 193, y: 206, R: 107.5 };
    this.W = W;
    this.S = S;
    this.GAP = W * (n > 12 ? 0.2 : 0.25) / this.C.R; // 작은 고리끼리 철사 위에서 이보다 가까워지지 못한다
    this.BODY = W * (n > 12 ? 0.12 : 0.37); // 몸통끼리는 겹치되 이만큼은 비껴난다
    this.LEN = W * 0.8;             // 거는 점에서 몸통 가운데까지
    const every = n < 8 ? Math.min(0.5, 3.4 / n) : n < 13 ? 0.36 : 0.3; // 하나씩 걸리는 간격(초)
    this.bob = { y: 0, v: 0 };
    this.t = 0;
    this.ks = [...this.el.querySelectorAll('[data-k]')].map((el, i) => ({
      el, back: this.el.querySelector('[data-b="' + i + '"]'), at: 0.45 + i * every, on: 0,
      y: -330, vy: 500, a: Math.PI - 0.1, va: 0, r: (i % 2 ? 1 : -1) * 0.22, vr: 0, cut: null,
      over: this.props.d.keys[i].wide ? 56 * S : 0, // 가로로 넓은 그림은 고리가 그만큼 안쪽에 있다
    }));
    // 저장용 그림은 다 걸리고 멎은 모습을 바로 그린다
    if (this.props.still || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (let i = 0; i < 2400; i++) this.step(1 / 240);
      this.draw();
      return;
    }
    this.draw();
    let last = 0;
    const run = now => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      this.left = (this.left || 0) + dt;
      for (; this.left > 1 / 240; this.left -= 1 / 240) this.step(1 / 240);
      this.draw();
      this.raf = requestAnimationFrame(run);
    };
    this.raf = requestAnimationFrame(run);
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
  }
  step(h) {
    const { R } = this.C, ks = this.ks;
    this.t += h;
    this.bob.v += (-260 * this.bob.y - 13 * this.bob.v) * h;
    this.bob.y += this.bob.v * h;
    ks.forEach((k, i) => {
      if (k.on === 0 && this.t >= k.at) k.on = 1;
      if (k.on === 1) {
        // 위에서 떨어져 12시 자리에 걸린다
        k.vy += 2600 * h;
        k.y += k.vy * h;
        if (k.y >= 0) {
          k.y = 0;
          k.on = 2;
          k.va = -1.6;
          k.vr = (i % 2 ? -1 : 1) * 2;
          this.bob.v += 30;
        }
        return;
      }
      if (k.on !== 2) return;
      // 고리를 타고 아래로. a는 6시에서 잰 각도(오른쪽이 +). 철사에 쓸려서 너무 빨라지지 않는다
      const acc = -17 * Math.sin(k.a) - 3.4 * k.va;
      k.va += acc * h;
      k.a += k.va * h;
      // 몸통은 거는 점에 매달려 흔들리다 멎는다
      const ax = R * (Math.cos(k.a) * acc - Math.sin(k.a) * k.va * k.va);
      k.vr += (-95 * Math.sin(k.r) - 0.4 * ax / this.LEN * Math.cos(k.r) - 6 * k.vr + 0.7 * Math.sin(this.t * 2.6 + i * 0.9)) * h;
      k.r += k.vr * h;
    });
    // 먼저 온 고리는 왼쪽, 나중에 온 고리는 오른쪽. 닿으면 튕기지 않고 함께 밀려난다
    const on = ks.filter(k => k.on === 2), was = on.map(k => k.va);
    for (let n = 0; n < 12; n++) for (let i = 1; i < on.length; i++) {
      const p = on[i - 1], q = on[i], over = this.GAP - (q.a - p.a);
      if (over <= 0) continue;
      p.a -= over / 2;
      q.a += over / 2;
      if (p.va > q.va) p.va = q.va = (p.va + q.va) / 2;
    }
    // 고리가 갑자기 멈추면 몸통은 가던 쪽으로 조금 더 나간다
    on.forEach((k, i) => {
      k.vr -= 0.35 * R * Math.cos(k.a) * (k.va - was[i]) / this.LEN;
    });
    for (let i = 1; i < on.length; i++) {
      const p = on[i - 1], q = on[i];
      // 아래쪽에 모인 몸통끼리만 살짝 비껴난다
      if (Math.cos(p.a) < 0.2 || Math.cos(q.a) < 0.2) continue;
      const d = R * (Math.sin(q.a) - Math.sin(p.a)) + this.LEN * (Math.sin(q.r) - Math.sin(p.r));
      const f = Math.max(0, this.BODY - d) * 3 * h;
      p.vr -= f;
      q.vr += f;
    }
    // 아무리 밀려도 옆으로 눕거나 거꾸로 서지 않는다
    on.forEach(k => {
      if (Math.abs(k.r) < 0.6) return;
      k.r = Math.sign(k.r) * 0.6;
      if (k.r * k.vr > 0) k.vr = 0;
    });
  }
  draw() {
    const { x, y, R } = this.C, S = this.S, px = 161.5 * S, py = 37 * S, cy = 62 * S, rr = 54 * S;
    this.el.style.transform = 'translateY(' + this.bob.y.toFixed(2) + 'px)';
    this.ks.forEach(k => {
      const show = k.on ? 'visible' : 'hidden';
      const at = 'translate(' + (x + Math.sin(k.a) * R * (k.on === 2 ? 1 : 0) - px).toFixed(2) + 'px,' + (y + (k.on === 2 ? Math.cos(k.a) : -1) * R + (k.on === 2 ? 0 : k.y) - py).toFixed(2) + 'px) rotate(' + (-k.r).toFixed(4) + 'rad)';
      k.el.style.visibility = show;
      k.el.style.transform = at;
      k.back.style.visibility = k.on === 2 ? 'visible' : 'hidden';
      k.back.style.transform = at;
      if (k.on !== 2) return;
      // 작은 고리의 한쪽 절반은 큰 고리 뒤로 지나간다
      const dir = Math.atan2(-Math.sin(k.a), Math.cos(k.a)) + k.r;
      if (k.cut !== null && Math.abs(dir - k.cut) < 0.04) return;
      k.cut = dir;
      const half = [];
      for (let i = 0; i <= 12; i++) {
        const t = dir - Math.PI / 2 + i * Math.PI / 12;
        half.push((px + k.over + Math.cos(t) * rr).toFixed(1) + 'px ' + (cy + Math.sin(t) * rr).toFixed(1) + 'px');
      }
      half.push(half[0]);
      k.back.style.clipPath = 'polygon(' + half.join(',') + ')';
      k.el.style.clipPath = 'polygon(evenodd,-30px -30px,' + (this.W + 60) + 'px -30px,' + (this.W + 60) + 'px 300px,-30px 300px,-30px -30px,' + half.join(',') + ')';
    });
  }
  // 다 걸리고 멎은 뒤부터 머무는 시간을 잰다
  ready() {
    return !!this.ks && this.t > this.ks[this.ks.length - 1].at + 1.6;
  }
  cardVals() {
    const { d } = this.props;
    return {
      rows: [
        ['만난 횟수', d.n + '번'],
        d.hours > 0 && ['함께한 시간', d.hours + '시간'],
        ['최애 오프', d.types.title],
        d.hasDistance && ['다닌 거리', '약 ' + d.km.toLocaleString('ko-KR') + 'km'],
      ].filter(Boolean),
    };
  }

  view(v) {
    const { navDown, navMove, navUp, navTap, noDrag, rows, goPrev, goNext, goClose } = v;
    const { keys } = this.props.d, w = widthOf(keys.length);
    // 고리 뒤에 한 장, 앞에 한 장. 고리에 걸린 쪽 절반만 뒤로 보낸다
    const pic = (k, i, side) => {
      const wide = k.wide ? 1.35 : 1;
      return <img key={side + i} {...{ [side]: i }} src={img(k.img)} alt="" style={{ position: 'absolute', left: (1 - wide) / 2 * w + 'px', top: '0', width: w * wide + 'px', height: Math.round(w * 500 / 320) + 'px', visibility: 'hidden', transformOrigin: `${(160 * wide + 1.5) * w / 320}px ${37 * w / 320}px`, filter: 'drop-shadow(5px 8px 5px rgba(70,0,0,.42))' }} />;
    };
    return (
      <>
        <style>{CSS}</style>
        <div data-root onPointerDown={navDown} onPointerMove={navMove} onPointerUp={navUp} onPointerCancel={navUp} onClick={navTap} onDragStart={noDrag} style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pan-y pinch-zoom', width: '390px', height: '693px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}><div data-stage style={{ position: 'absolute', left: '0', top: '0', width: '475px', height: '844px', boxSizing: 'border-box', border: '0 solid transparent', borderWidth: '0 42.5px', transform: 'scale(0.82105, 0.82109)', transformOrigin: '0 0', background: 'radial-gradient(circle at 50% 26%, rgba(255,220,200,.5), transparent 50%), linear-gradient(transparent 50%, rgba(120,0,0,.3)), repeating-conic-gradient(#f8432f 0 25%, #ef3522 0 50%) 0 0 / 78px 78px', backgroundOrigin: 'border-box', fontFamily: '\'Noto Sans KR\', system-ui, sans-serif', color: '#17131a' }}>
          <h1 style={{ position: 'absolute', left: '0', right: '0', top: '40px', margin: '0', textAlign: 'center', fontFamily: '\'Bagel Fat One\', \'Noto Sans KR\', sans-serif', fontWeight: 400, fontSize: '34px', lineHeight: 1.1, color: '#ffffff' }}>2026 QWER RECAP</h1>
          <div ref={this.box} style={{ position: 'absolute', left: '0', top: '26px', width: '390px', height: '0' }}>
            {keys.map((k, i) => pic(k, i, 'data-b'))}
            <img src={img('bigring')} alt={`받은 키링 ${keys.length}개가 달린 고리`} style={{ position: 'absolute', left: '70px', top: '81px', width: '250px', height: '250px', filter: 'drop-shadow(5px 8px 5px rgba(70,0,0,.42))', animation: 'end-pop .4s ease-out' }} />
            {keys.map((k, i) => pic(k, i, 'data-k'))}
          </div>
          <dl style={{ position: 'absolute', left: '-10px', right: '-10px', top: 540 + (4 - rows.length) * 31 + 'px', margin: '0', background: '#ffffff', border: '3px solid #17131a' }}>
            {rows.map(([name, value], i) => (
              <div key={name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '60px', padding: '0 14px', borderTop: i ? '3px solid #17131a' : '0' }}>
                <dt style={{ fontSize: '19px', fontWeight: 900 }}>{name}</dt>
                <dd style={{ margin: '0', fontFamily: `'${/\d/.test(value) ? 'Bagel Fat One' : 'QL Jalnan'}', 'Noto Sans KR', sans-serif`, fontWeight: 400, fontSize: sizeOf(value) + 'px', lineHeight: 1, whiteSpace: 'nowrap', animation: `end-pop .35s ${(1.6 + i * 0.2).toFixed(1)}s ease-out both` }}>{value}</dd>
              </div>
            ))}
          </dl>
          <Bars nav={this.props.nav} on="#ffffff" off="rgba(255,255,255,0.35)" z={5} />
          <button type="button" data-nav="prev" onClick={goPrev} aria-label="이전 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '-42.5px', top: '70px', width: '172.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-nav="next" onClick={goNext} aria-label="다음 카드" style={{ padding: '0', border: '0', background: 'transparent', position: 'absolute', left: '130px', top: '70px', width: '302.5px', height: '774px', pointerEvents: 'none' }} />
          <button type="button" data-ui aria-label="닫기" style={{ position: 'absolute', zIndex: 5, right: '-34px', top: '26px', width: '44px', height: '44px', border: '0', padding: '0', background: 'transparent', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={goClose}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 4l14 14M18 4L4 18" /></svg></button>
        </div></div>
      </>
    );
  }
}
