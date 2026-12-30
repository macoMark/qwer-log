import { Component } from 'react';

// 맨 위 진행 막대. 사람마다 카드 수가 달라서 재생기가 알려준 개수로 그린다. 지금 카드의 막대는 재생기가 직접 채운다
export function Bars({ nav, on, off, z }) {
  if (!nav) return null;
  return (
    <div data-ui aria-hidden="true" style={{ position: 'absolute', left: '-28px', right: '-28px', top: '14px', display: 'flex', gap: '5px', zIndex: z }}>
      {Array.from({ length: nav.total }, (_, i) => (
        <span key={i} style={{ flex: 1, height: '3.6px', borderRadius: '4px', overflow: 'hidden', background: i < nav.index ? on : off }}>
          {i === nav.index && <span data-bar style={{ display: 'block', width: '0%', height: '100%', borderRadius: '3px', background: on }} />}
        </span>
      ))}
    </div>
  );
}

/*
  모든 카드의 바탕. 카드는 390x693 안에 475x844 무대를 줄여서 그리고, 좌표는 무대 가운데의 390x844를 쓴다.
  props.nav: 재생기가 카드마다 주는 것 { index, total, prev(), next(), close(), card, held, again }
  props.d: buildRecap()의 결과
  카드가 채우는 것
    view(v)              화면. v는 cardVals()와 아래 값들을 합친 것
    cardVals()           화면에 쓸 값
    ready()              상호작용과 움직임이 끝났으면 true. 그때부터 머무는 시간을 잰다
    lock(p)              true면 눌러도 넘어가지 않는다
    fwd()                한 단계 앞으로. 더 갈 단계가 없으면 false
    back()               한 단계 뒤로. 뒤로 갈 단계가 없으면 false
    esc()                띄워 둔 창이 있으면 닫고 true
    dragStart(p), dragMove(p, p0), dragEnd()
    static pics(d)       이 카드가 쓰는 그림 주소. 재생기가 미리 받는다
  props.still이 있으면 저장용 그림이다. 움직임과 상호작용 없이 다 끝난 모습을 바로 그린다.
  진행 막대, 닫기, 건너뛰기처럼 그림에 들어가면 안 되는 것에는 data-ui를 붙인다
*/
const NONE = { index: 0, total: 1, prev() {}, next() {}, close() {} };

export default class Card extends Component {
  spot(e) {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: (e.clientX - r.left) * 475 / r.width - 42.5, y: (e.clientY - r.top) * 844 / r.height };
  }

  render() {
    if (this.props.still) return this.view({ ...this.cardVals(), goPrev: NONE.prev, goNext: NONE.next, goClose: NONE.close });
    const N = this.props.nav;
    N.card = this;
    const lift = e => {
      if (e && !e.isPrimary) return;
      const t = this.touch;
      N.held = false;
      if (t?.on && t.drag) {
        t.drag = false;
        this.dragEnd?.();
      }
      if (t) t.on = false;
    };
    N.lift = lift;
    return this.view({
      ...this.cardVals(),
      goPrev: () => N.prev(),
      goNext: () => N.next(),
      goClose: () => N.close(),
      noDrag: e => e.preventDefault(),
      navDown: e => {
        // 끌고 있는데 다른 손가락이 닿아도 끊기지 않는다
        if (!e.isPrimary) return;
        this.touch = null;
        if (e.button > 0 || e.target.closest('button, a, input')) return;
        this.touch = { on: true, p: this.spot(e), t: Date.now(), moved: false, drag: false };
        N.held = true;
      },
      navMove: e => {
        const t = this.touch;
        if (!t?.on || !e.isPrimary) return;
        const p = this.spot(e);
        if (!t.moved && Math.hypot(p.x - t.p.x, p.y - t.p.y) > 8) {
          t.moved = true;
          if (this.dragStart) {
            t.drag = true;
            try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* 이미 손을 뗐다 */ }
            this.dragStart(t.p);
          }
        }
        if (t.drag) this.dragMove(p, t.p);
      },
      navUp: lift,
      // 끌지 않고 톡 눌렀을 때만. 왼쪽 3분의 1은 이전, 나머지는 한 단계 앞으로.
      // 긁기와 봉지 뜯기가 끝나기 전에는 넘기지 않는다. 거리 맞히기는 양쪽 끝만 넘어간다
      navTap: e => {
        const t = this.touch;
        this.touch = null;
        if (!t || t.moved || Date.now() - t.t > 500 || e.target.closest('button, a, input')) return;
        if (this.lock?.(t.p)) return;
        if (t.p.x < 130) this.back?.() || N.prev();
        else if (!this.fwd?.()) N.next();
      },
    });
  }
}
