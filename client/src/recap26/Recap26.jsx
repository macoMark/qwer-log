import { useEffect, useRef, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSWRConfig } from 'swr';
import { attendanceKey, attendedIds, eventsKey, fetcher, saved } from '../attendance';
import { useBack } from '../useBack';
import { buildRecap } from './calc';
import { loadHome } from './home';
import Player from './Player';

const FONTS = 'https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Black+Han+Sans&family=Do+Hyeon&family=Gasoek+One&family=Gugi&family=Hahmlet:wght@900&family=Jua&family=Noto+Sans+KR:wght@400;500;700;900&family=Single+Day&family=Yeon+Sung&display=swap';

// 리캡에서만 쓰는 글꼴. 오래 걸리면 기다리지 않는다
let fonts = null;
const loadFonts = () => {
  fonts ??= new Promise(done => {
    document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: FONTS, onload: done, onerror: done }));
    setTimeout(done, 3000);
  });
  return fonts;
};

// 너무 오래 걸리면 못 불러온 것으로 친다
const within = (job, ms) => Promise.race([job, new Promise((_, no) => setTimeout(() => no(new Error('시간 초과')), ms))]);

export default function Recap26({ user }) {
  const { cache } = useSWRConfig();
  const close = useBack('/');
  const { state } = useLocation();
  const [home] = useState(() => loadHome(user));
  const [d, setD] = useState(null); // 결과. 출석이 없거나 불러오지 못하면 false

  // 보는 동안 숫자가 바뀌지 않게 열 때 한 번만 계산한다
  useEffect(() => {
    if (!home) return undefined;
    let on = true;
    const get = key => cache.get(key)?.data ?? fetcher(key);
    (async () => {
      const font = loadFonts();
      const mine = attendanceKey(user.id);
      const [e, a] = await within(Promise.all([get(eventsKey(2026)), saved().then(waited => (waited ? fetcher(mine).catch(() => get(mine)) : get(mine)))]), 15000);
      await font;
      return buildRecap(e.events, attendedIds(user.id, a.attendance), home);
    })().then(r => on && setD(r || false), () => on && setD(false));
    return () => { on = false; };
  }, [cache, home, user]);

  // 두 번 눌러도 한 번만 돌아간다
  const gone = useRef(false);
  const leave = () => {
    if (!gone.current) close();
    gone.current = true;
  };
  const waiting = home && d === null;
  useEffect(() => {
    if (!waiting) return undefined;
    const on = e => e.key === 'Escape' && leave();
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  });

  if (!home) return <Navigate to="/region" replace state={state} />;
  if (d === false) return <Navigate to="/" replace />;
  return d ? <Player d={d} onClose={close} /> : (
    <div style={{ position: 'fixed', inset: 0, background: '#000' }}>
      <button type="button" aria-label="닫기" onClick={leave} style={{ position: 'absolute', right: 6, top: 'calc(6px + env(safe-area-inset-top, 0px))', width: 52, height: 52, padding: 0, border: 0, background: 'transparent', color: '#ffffff', cursor: 'pointer' }}>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 5l12 12M17 5L5 17" /></svg>
      </button>
    </div>
  );
}
