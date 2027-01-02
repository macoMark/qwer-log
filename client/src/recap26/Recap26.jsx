import { useEffect, useRef, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSWRConfig } from 'swr';
import { attendanceKey, attendedIds, eventsKey, fetcher, saved } from '../attendance';
import { useBack } from '../useBack';
import { buildRecap } from './calc';
import { loadHome } from './home';
import { loadFonts } from './deck';
import Loading from './Loading';
import Player from './Player';

// 너무 오래 걸리면 못 불러온 것으로 친다
const within = (job, ms) => Promise.race([job, new Promise((_, no) => setTimeout(() => no(new Error('시간 초과')), ms))]);

export default function Recap26({ user }) {
  const { cache } = useSWRConfig();
  const close = useBack('/');
  const { state } = useLocation();
  const [home] = useState(() => loadHome(user));
  const [d, setD] = useState(null); // 결과. 출석이 없거나 불러오지 못하면 false
  const [got, setGot] = useState(0); // 시작하기 전에 받은 비율. 1이면 시작했다

  // 보는 동안 숫자가 바뀌지 않게 열 때 한 번만 계산한다
  useEffect(() => {
    if (!home) return undefined;
    let on = true;
    const get = key => cache.get(key)?.data ?? fetcher(key);
    (async () => {
      loadFonts();
      const mine = attendanceKey(user.id);
      const [e, a] = await within(Promise.all([get(eventsKey(2026)), saved().then(waited => (waited ? fetcher(mine).catch(() => get(mine)) : get(mine)))]), 15000);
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
  return (
    <>
      {d && <Player d={d} onClose={close} onLoad={part => setGot(old => Math.max(old, part))} />}
      {got < 1 && <Loading part={d ? 0.15 + got * 0.85 : 0.05} onClose={leave} />}
    </>
  );
}
