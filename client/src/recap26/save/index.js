// 저장할 이미지를 리캡을 보는 동안 한 장씩 미리 만든다.
// 재생기가 열릴 때 startShots(d), 카드를 떠날 때마다 passShot(카드 이름), 닫힐 때 stopShots()를 부른다.
// 지나간 카드부터 만들고, 틈이 나면 아직 안 본 카드도 미리 만든다. 저장 카드에 도착하면 서두른다. 저장 카드는 startShots(d)로 같은 것을 받아 쓴다
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import Count from '../cards/Count';
import Month from '../cards/Month';
import Type from '../cards/Type';
import City from '../cards/City';
import Distance from '../cards/Distance';
import Fan from '../cards/Fan';
import Keys from '../cards/Keys';
import End from '../cards/End';
import { paint } from './paint.js';
import { evenText } from '../evenText.js';

const W = 1080, H = 1920;
const wait = ms => new Promise(r => setTimeout(r, ms));
const idle = () => new Promise(r => (window.requestIdleCallback ? requestIdleCallback(r, { timeout: 200 }) : setTimeout(r, 16)));
const frame = () => new Promise(r => {
  // 화면이 가려져 있으면 그리기 신호가 오지 않으므로 시간으로도 넘어간다
  const t = setTimeout(r, 100);
  requestAnimationFrame(() => { clearTimeout(t); r(); });
});

function plan(d) {
  const pages = Math.min(3, Math.ceil(d.keys.length / 9));
  return [
    { id: 'count', name: '만난 횟수', C: Count, tone: '#1ea8ee' },
    { id: 'month', name: '출석판', C: Month, tone: '#ff8d24' },
    { id: 'type', name: '최애 오프', C: Type, tone: '#ff64ae' },
    d.cities.length > 0 && { id: 'city', name: '다녀온 도시', C: City, tone: '#1fb7a5' },
    // 사용자가 찍은 거리가 들어가므로, 돌아가서 다시 맞히면 새로 만든다
    d.hasDistance && { id: 'distance', name: '다닌 거리', C: Distance, tone: '#a9d832', redo: true },
    { id: 'fan', name: '팬 유형', C: Fan, tone: '#2c2b83' },
    ...Array.from({ length: pages }, (_, i) => ({ id: 'keys' + (i + 1), card: 'keys', name: '받은 키링' + (i ? ' ' + (i + 1) : ''), C: Keys, tone: '#dcb98c', page: i })),
    { id: 'end', name: '마무리', C: End, tone: '#f3503a' },
  ].filter(Boolean);
}

// 카드 한 장을 화면 밖에 다 끝난 모습으로 그려 놓고 캔버스로 옮긴다
export async function shoot(C, d, page, breathe = async () => {}) {
  const box = document.createElement('div');
  box.className = 'r26 r26-still';
  box.setAttribute('aria-hidden', 'true');
  box.inert = true;
  box.style.cssText = 'left:-9999px;right:auto;top:0;bottom:auto;width:390px;height:693px;z-index:-1;pointer-events:none;display:block';
  document.body.append(box);
  evenText(box);
  const root = createRoot(box);
  try {
    // 다른 카드를 그리는 도중에 불렸을 수 있으므로 한 박자 쉰다
    await wait(0);
    flushSync(() => root.render(createElement(C, { d, still: true, page })));
    const el = box.querySelector('[data-root]');
    // 글꼴은 화면에 쓰여야 받기 시작한다
    await frame();
    await frame();
    await Promise.race([document.fonts?.ready, wait(8000)]);
    await breathe();
    const canvas = await paint(el, W, H, breathe);
    const blob = await new Promise((ok, no) => canvas.toBlob(b => (b ? ok(b) : no(new Error('이미지를 만들지 못함'))), 'image/jpeg', 0.92));
    canvas.width = canvas.height = 0;
    return blob;
  } finally {
    root.unmount();
    box.remove();
  }
}

// 보고 있는 카드가 아직 움직이는지. 계속 흔들리는 장식은 세지 않는다
const moving = () => document.querySelector('.r26-card:not(.r26-off)')?.getAnimations?.({ subtree: true }).some(a => a.playState === 'running' && a.effect.getComputedTiming().endTime !== Infinity);

class Shots {
  constructor(d) {
    this.d = d;
    // go: 지금 만들어도 되는지. turn: 다시 만들 때마다 하나씩 는다
    this.list = plan(d).map(p => ({ card: p.id, ...p, file: null, url: '', failed: false, go: false, turn: 0 }));
    this.subs = new Set();
    this.rush = false;
    this.dead = false;
    this.busy = false;
    this.warm = false;
  }

  // 카드를 떠났다
  passed(card) {
    for (const s of this.list) {
      if (s.card !== card) continue;
      if (s.go && s.redo) {
        s.turn++;
        this.drop(s);
      }
      s.go = true;
      this.warm = true;
    }
    this.work();
  }

  drop(s) {
    if (s.url) URL.revokeObjectURL(s.url);
    s.file = null;
    s.url = '';
    s.failed = false;
  }

  async work() {
    if (this.busy) return;
    this.busy = true;
    let last = performance.now();
    // 조금씩 나눠 그려서 보고 있는 카드의 움직임이 끊기지 않게 한다
    // flush: 밀려 있는 그리기를 지금 끝내게 한다. 안 그러면 파일로 바꿀 때 한꺼번에 하느라 화면이 멈춘다
    let count = 0;
    const breathe = async flush => {
      if (this.dead) throw new Error('닫힘');
      if (flush && ++count % 8 === 0) flush();
      if (performance.now() - last < (this.rush ? 24 : 5)) return;
      await (this.rush ? wait(0) : idle());
      last = performance.now();
    };
    let s;
    const next = ok => this.list.find(q => !q.file && !q.failed && ok(q));
    // 사용자가 찍은 거리는 찍기 전에 만들 수 없다
    while (!this.dead && (s = next(q => q.go) || next(q => this.rush || (this.warm && !q.redo)))) {
      // 새 카드의 움직임이 끝나고 나서 시작한다. 오래 움직이면 기다리지 않는다
      await wait(this.rush ? 0 : 300);
      for (let i = 0; i < 60 && !this.rush && !this.dead && moving(); i++) await wait(100);
      const turn = s.turn;
      try {
        const blob = await shoot(s.C, this.d, s.page, breathe);
        if (this.dead) return;
        if (s.turn !== turn) continue;
        s.file = new File([blob], `2026 QWER 리캡 ${s.name}.jpg`, { type: 'image/jpeg' });
        s.url = URL.createObjectURL(blob);
      } catch (err) {
        if (this.dead) return;
        console.error('저장할 이미지를 만들지 못함', s.name, err);
        s.tries = (s.tries || 0) + 1;
        s.failed = s.tries > 1;
        await wait(300);
      }
      this.subs.forEach(f => f());
    }
    this.busy = false;
  }

  get done() {
    return this.list.every(s => s.file || s.failed);
  }

  // 저장 카드에 도착했다. 남은 것을 서둘러 만든다
  hurry() {
    this.rush = true;
    this.work();
  }

  // 저장 카드에서 앞으로 돌아갔다
  calm() {
    this.rush = false;
  }

  on(f) {
    this.subs.add(f);
    return () => this.subs.delete(f);
  }

  stop() {
    this.dead = true;
    this.subs.clear();
    // 저장하고 바로 닫혀도 내려받기가 끊기지 않게 조금 있다가 치운다
    setTimeout(() => this.list.forEach(s => s.url && URL.revokeObjectURL(s.url)), 60000);
  }
}

let now = null;
export function startShots(d) {
  if (now?.d !== d || now.dead) {
    now?.stop();
    now = new Shots(d);
  }
  return now;
}
export function stopShots() {
  now?.stop();
  now = null;
}
export const passShot = card => now?.passed(card);
