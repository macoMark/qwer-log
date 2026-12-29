import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Warp from './cards/Warp';
import Song from './cards/Song';
import Count from './cards/Count';
import Month from './cards/Month';
import Type from './cards/Type';
import City from './cards/City';
import Distance from './cards/Distance';
import Fan from './cards/Fan';
import Gacha from './cards/Gacha';
import Keys from './cards/Keys';
import End from './cards/End';
import Thanks from './cards/Thanks';
import Save from './cards/Save';
import { startShots, passShot, stopShots } from './save';
import './recap26.css';

// stay: 머무는 시간(초). 본편 카드는 상호작용과 움직임이 모두 끝난 뒤 3초. 노래 고르기는 저절로 넘기지 않는다(0).
// 이미지 저장은 아무것도 고르지 않으면 시간이 다 됐을 때 리캡을 닫는다. body: 움직임이 끝나기를 기다리는 본편 카드
const CARDS = [
  { id: 'warp', C: Warp, stay: 7 },
  { id: 'song', C: Song, stay: 0 },
  { id: 'count', C: Count, stay: 3, body: true },
  { id: 'month', C: Month, stay: 3, body: true },
  { id: 'type', C: Type, stay: 3, body: true },
  { id: 'city', C: City, stay: 3, body: true, when: d => d.cities.length > 0 },
  { id: 'distance', C: Distance, stay: 3, body: true, when: d => d.hasDistance },
  { id: 'fan', C: Fan, stay: 3, body: true },
  { id: 'gacha', C: Gacha, stay: 3, body: true },
  { id: 'keys', C: Keys, stay: 3, body: true },
  { id: 'end', C: End, stay: 3, body: true },
  { id: 'thanks', C: Thanks, stay: 3.95 },
  { id: 'save', C: Save, stay: 10 },
];

// 그림 한 묶음 받기. 하나가 실패하거나 멈춰도 넘어간다
const cache = new Map();
const fetchPic = src => {
  if (!cache.has(src)) {
    cache.set(src, new Promise(done => {
      const im = new Image();
      im.onload = () => (im.decode ? im.decode().then(done, done) : done());
      im.onerror = () => { cache.delete(src); done(); };
      im.src = src;
      setTimeout(done, 8000);
    }));
  }
  return cache.get(src);
};

// 화면을 9:16으로 채운다. 더 길면 위아래를 검게 남기고, 더 짧으면 카드가 다 보이도록 줄인다
function useScale() {
  // 두 손가락으로 확대한 동안에는 크기를 그대로 둔다. 아이폰은 확대하면 창 크기도 작게 알려준다
  const read = old => {
    const v = window.visualViewport;
    if (old && v && Math.abs(v.scale - 1) > 0.01) return old;
    return Math.min(window.innerWidth / 390, Math.min(window.innerHeight, v ? v.height : Infinity) / 693);
  };
  const [k, set] = useState(() => read());
  useEffect(() => {
    const on = () => set(read);
    window.addEventListener('resize', on);
    window.visualViewport?.addEventListener('resize', on);
    return () => {
      window.removeEventListener('resize', on);
      window.visualViewport?.removeEventListener('resize', on);
    };
  }, []);
  return k;
}

// 앱 안 브라우저는 휴대폰의 글자 크기 설정만큼 글자만 키우기도 한다. 카드가 어긋나지 않게 그만큼 되돌린다
function evenText(box) {
  const probe = Object.assign(document.createElement('span'), { textContent: '가나다라' });
  probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;font:400 100px sans-serif";
  box.append(probe);
  const q = document.createElement('canvas').getContext('2d');
  q.font = '400 100px sans-serif';
  const k = probe.getBoundingClientRect().width / q.measureText('가나다라').width;
  probe.remove();
  if (Math.abs(k - 1) > 0.03) box.style.setProperty('-webkit-text-size-adjust', 100 / k + '%');
}

export default function Player({ d, onClose, start = 0 }) {
  const cards = useMemo(() => CARDS.filter(c => !c.when || c.when(d)), [d]);
  const pics = useMemo(() => cards.map(c => c.C.pics?.(d) || []), [cards, d]);
  const [{ i, old, keep, end }, setState] = useState({ i: start, old: -1, keep: -1, end: false });
  const [open, setOpen] = useState(false);
  const scale = useScale();
  const box = useRef(null);
  const top = useRef(null);
  const navRef = useRef([]);
  const live = useRef({ i: start, old: -1, spent: 0, page: 0, at: 0, end: false, loaded: new Set() });
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; });

  // 지금 카드와 다음 두 장의 그림만 받는다
  const load = useCallback(k => {
    for (const n of [k, k + 1, k + 2]) {
      if (pics[n]) Promise.all(pics[n].map(fetchPic)).then(() => live.current.loaded.add(n));
    }
  }, [pics]);

  const go = useCallback(to => {
    const L = live.current;
    // 앞 장은 다음 장이 그려질 때까지 밑에 남겨 둔다. 그래야 넘어가는 순간 빈 화면이 끼지 않는다
    if (to < 0 || to >= cards.length || to === L.i || L.old >= 0 || L.end) return;
    passShot(cards[L.i].id);
    const leaving = navRef.current[L.i], song = leaving.card?.stay;
    leaving.held = navRef.current[to].held = false;
    L.old = L.i;
    L.i = to;
    L.at = performance.now();
    L.spent = 0;
    L.page = 0;
    setState(s => ({ ...s, i: to, old: s.i, keep: song === undefined ? s.keep : song ? s.i : -1 }));
    load(to);
  }, [cards, load]);

  const quit = useCallback(() => {
    if (live.current.end) return;
    live.current.end = true;
    setState(s => ({ ...s, end: true }));
    live.current.bye = setTimeout(() => close.current(), 380);
  }, []);
  // 닫히는 사이에 뒤로 가기를 누르면 두 번 돌아가지 않게 한다
  useEffect(() => {
    const L = live.current;
    return () => clearTimeout(L.bye);
  }, []);

  const navs = useMemo(() => cards.map((c, k) => ({
    index: k, total: cards.length, card: null, lift: null, held: false, again: false, prev: () => go(k - 1), next: () => go(k + 1), close: quit,
  })), [cards, go, quit]);
  useLayoutEffect(() => { navRef.current = navs; }, [navs]);

  // 첫 카드의 그림과 글꼴이 오면 시작한다. 너무 오래 걸리면 기다리지 않는다
  useEffect(() => {
    let on = true;
    const fonts = document.fonts ? Promise.all(['400 40px "Bagel Fat One"', '400 30px "QL Jalnan"', '900 20px "Noto Sans KR"'].map(f => document.fonts.load(f, '가나다 QWER 2026').catch(() => {}))) : null;
    load(live.current.i);
    Promise.race([Promise.all([...pics[live.current.i].map(fetchPic), fonts]), new Promise(r => setTimeout(r, 6000))]).then(() => on && setOpen(true));
    return () => { on = false; };
  }, [load, pics]);

  useEffect(() => {
    if (!open) return undefined;
    let last = performance.now();
    const timer = setInterval(() => {
      const L = live.current, now = performance.now(), dt = Math.min(100, now - last), k = L.i, n = navs[k], card = n.card, { stay, body } = cards[k];
      last = now;
      const el = box.current?.querySelector(`[data-card="${k}"]`), bar = el?.querySelector('[data-bar]');
      if (L.old >= 0 && ((bar && now - L.at > 60) || now - L.at > 600)) {
        L.old = -1;
        setState(s => ({ ...s, old: -1 }));
      }
      if (!card || !bar || L.end) return;
      if (!stay) {
        bar.style.width = '100%';
        return;
      }
      if (n.again) {
        n.again = false;
        L.spent = 0;
      }
      // 본편 카드에서 아직 튀어나오거나 움직이는 것이 남았는지. 계속 흔들리는 장식은 세지 않는다
      const moving = () => body && el.getAnimations?.({ subtree: true }).some(a => a.playState === 'running' && a.effect.getComputedTiming().endTime !== Infinity);
      if (!document.hidden && !n.held && L.loaded.has(k) && (!card.ready || card.ready()) && (L.spent || !moving())) L.spent += dt / 1000;
      // 키링 결과처럼 여러 쪽이면 쪽마다 같은 시간을 머물고, 막대는 쪽수만큼 나눠 찬다
      const pages = card.pages || 1, page = card.page ? card.page() : 0;
      if (page !== L.page) {
        L.page = page;
        L.spent = 0;
      }
      bar.style.width = ((page + Math.min(1, L.spent / stay)) / pages) * 100 + '%';
      if (L.spent < stay) return;
      if (page + 1 < pages) card.fwd();
      else if (k === cards.length - 1) quit();
      // 감사 인사는 나가는 움직임을 끝낸 뒤 스스로 넘어간다
      else if (!card.leave || !card.leave()) go(k + 1);
    }, 50);
    return () => clearInterval(timer);
  }, [open, navs, cards, go, quit]);

  // 저장할 이미지는 지나온 카드부터 보는 동안 미리 만들어 둔다
  useEffect(() => {
    startShots(d);
    return stopShots;
  }, [d]);

  // 컴퓨터에서는 방향키와 Esc도 쓴다
  useEffect(() => {
    const on = e => {
      const k = live.current.i, card = navs[k].card;
      if (e.key === 'Escape') card?.esc?.() || quit();
      else if (e.target.closest?.('input')) return;
      else if (e.key === 'ArrowLeft') card?.back?.() || go(k - 1);
      else if (e.key === 'ArrowRight' && card && !(card.lock && card.ready && !card.ready() && !card.fwd) && !card.fwd?.()) go(k + 1);
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [navs, go, quit]);

  // 카드 밖에서 손을 떼도 누르고 있던 것을 푼다
  useEffect(() => {
    const on = e => navs[live.current.i].held && navs[live.current.i].lift?.(e.type === 'blur' ? undefined : e);
    const names = ['pointerup', 'pointercancel', 'blur'];
    names.forEach(n => window.addEventListener(n, on));
    return () => names.forEach(n => window.removeEventListener(n, on));
  }, [navs]);

  // 뒤에 있는 화면이 같이 움직이거나 당겨서 새로고침되지 않게 한다
  useEffect(() => {
    const look = { overflow: 'hidden', overscrollBehavior: 'none', background: '#000' }, both = [document.documentElement, document.body];
    const before = both.map(el => Object.keys(look).map(k => [k, el.style[k]]));
    both.forEach(el => Object.assign(el.style, look));
    evenText(top.current);
    return () => both.forEach((el, n) => Object.assign(el.style, Object.fromEntries(before[n])));
  }, []);

  return (
    <div ref={top} className="r26" onContextMenu={e => e.target.closest('[data-hold]') || e.preventDefault()} role="dialog" aria-modal="true" aria-label="2026 QWER RECAP">
      <div ref={box} style={{ width: 390 * scale, height: 693 * scale, position: 'relative', overflow: 'hidden', borderRadius: 10, transition: 'transform .35s ease-in', transform: end ? 'translateY(110vh)' : 'none' }}>
        <div style={{ width: 390, height: 693, transform: `scale(${scale})`, transformOrigin: '0 0', position: 'absolute', left: 0, top: 0 }}>
          {open && cards.map((c, k) => {
            // 떠난 카드는 지운다. 돌아오면 처음부터 다시 한다. 노래 고르기만 남겨서 고른 노래가 끊기지 않게 한다
            if (k !== i && k !== old && k !== keep) return null;
            const now = k === i;
            return (
              <div key={c.id} data-card={k} data-id={c.id} className={now ? 'r26-card' : 'r26-card r26-off'} inert={!now} style={{ zIndex: now ? 2 : k === old ? 1 : 0 }}>
                <c.C nav={navs[k]} d={d} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
