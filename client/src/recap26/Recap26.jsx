import { useEffect, useState } from 'react';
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
      const [e, a] = await Promise.all([get(eventsKey(2026)), saved().then(waited => (waited ? fetcher(mine).catch(() => get(mine)) : get(mine)))]);
      await font;
      return buildRecap(e.events, attendedIds(user.id, a.attendance), home);
    })().then(r => on && setD(r || false), () => on && setD(false));
    return () => { on = false; };
  }, [cache, home, user]);

  if (!home) return <Navigate to="/region" replace state={state} />;
  if (d === false) return <Navigate to="/" replace />;
  return d ? <Player d={d} onClose={close} /> : <div style={{ position: 'fixed', inset: 0, background: '#000' }} />;
}
