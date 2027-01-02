import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { SIDO, loadHome, saveHome } from '../recap26/home'
import { useBack } from '../useBack'
import { Check, Prev } from './icons'
import Switch from './Switch'

const initial = user => {
  const home = loadHome(user)
  const s = home && !home.none ? SIDO.findIndex(x => x[0] === home.sido) : 0
  return { s, g: home && !home.none ? SIDO[s][1].findIndex(x => x[0] === home.name) : -1, none: !!home?.none }
}

// 2026 리캡을 열 때마다 사는 곳을 확인한다. 전에 고른 곳이 있으면 미리 선택해 둔다
function RegionPage({ user }) {
  const navigate = useNavigate()
  const { state } = useLocation()
  const back = useBack('/')
  const [{ s, g, none }, set] = useState(() => initial(user))
  const list = useRef(null)
  const ok = none || g >= 0

  // 전에 고른 곳이 목록 아래쪽에 있어도 바로 보이게 한다
  useLayoutEffect(() => {
    for (const el of list.current.parentElement.querySelectorAll('[aria-selected="true"]')) {
      const box = el.parentElement
      box.scrollTop = el.offsetTop - (box.clientHeight - el.offsetHeight) / 2
    }
  }, [])

  // 고르는 동안 리캡을 미리 받아 둔다. 실패하면 리캡을 열 때 다시 받는다
  useEffect(() => {
    import('../recap26/Recap26').catch(() => {})
    import('../recap26/deck').then(m => m.warm(), () => {})
  }, [])

  const start = () => {
    saveHome(user, none ? { none } : { sido: SIDO[s][0], name: SIDO[s][1][g][0] })
    navigate('/recap/2026', { replace: true, state })
  }

  return (
    <div className="ql">
      <main className="page sub region">
        <header className="sub-top">
          <button type="button" className="round" aria-label="뒤로 가기" onClick={back}><Prev /></button>
          <h1>사는 곳을 알려주세요</h1>
        </header>
        <p className="region-why">알려주시면 더 많은 콘텐츠를 즐길 수 있어요</p>
        <section className={none ? 'places off' : 'places'}>
          <div className="sido" role="listbox" aria-label="시도">
            {SIDO.map(([name, places], i) => (
              <button type="button" key={name} role="option" aria-selected={!none && i === s} onClick={() => {
                set({ s: i, g: places.length === 1 ? 0 : -1, none: false })
                list.current.scrollTop = 0
              }}>{name}</button>
            ))}
          </div>
          <div className="gu" role="listbox" aria-label="시군구" ref={list}>
            {SIDO[s][1].map(([name], i) => (
              <button type="button" key={name} role="option" aria-selected={!none && i === g} onClick={() => set({ s, g: i, none: false })}>{name}<Check size={20} /></button>
            ))}
          </div>
        </section>
        <section className="nowhere">
          <span id="nowhere">해외에 살아요 / 선택하지 않을래요</span>
          <Switch on={none} onChange={v => set({ s, g: -1, none: v })} aria-labelledby="nowhere" />
        </section>
        <button type="button" className="wide pink" disabled={!ok} onClick={start}>리캡 시작하기</button>
      </main>
    </div>
  )
}

export default RegionPage
