import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAttendance, useEvents } from '../attendance'
import { prefetchRecap } from '../recap26/prefetch'
import { local, session } from '../store'
import { videosOf } from '../videos'
import { isPrivate, typeOf } from './eventTypes'
import { Check, Clock, Day, Filter, Go, Next, Pin, Play, Prev, Tube } from './icons'
import Sheet from './Sheet'
import Switch from './Switch'

const YEARS = [2025, 2026]
const DOW = ['일', '월', '화', '수', '목', '금', '토']
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1)

const monthOf = event => +event.date.slice(5, 7)
const dowOf = event => new Date(`${event.date}T00:00:00Z`).getUTCDay()
const isLive = event => (event.tags || '').includes('live_ok')
// 'SBS 목동 사옥 (서울 양천)' → 'SBS 목동 사옥, 서울 양천'. 2025년은 장소를 적어 두지 않았고, 기념 카페는 여러 군데라서 넣지 않는다
const placeOf = event => {
  if (event.location) return event.location.replace(/\s*\(([^()]*)\)$/, ', $1')
  return event.date < '2026' || event.title.includes('기념 카페') ? '' : '장소 비공개'
}
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0)

const readFilter = name => local.get(`filter_include_${name}`) === 'true'

// 보던 연도와 자리. 리캡이나 로그인에 다녀오거나 새로고침해도 그대로 있다
const readView = () => {
  try {
    const { year, y } = JSON.parse(session.get('view'))
    if (YEARS.includes(year)) return { year, y: y > 0 ? y : 0 }
  } catch {
    // 처음 열었다
  }
  return { year: 2026, y: 0 }
}

function RecapButton({ year, open, onClick }) {
  return (
    <div className="recap-dock">
      <button type="button" className={`recap-btn y${year}`} disabled={!open} onClick={onClick} aria-label={`${year} RECAP`}>
        <img src={`/assets/r26/${year === 2025 ? 'b25' : 'guitar'}.webp`} alt="" />
        <span>{year} RECAP</span>
        {open && <Go width={year === 2025 ? 3 : 4} />}
      </button>
    </div>
  )
}

function EventCard({ event, on, onOpen, onToggle }) {
  const [label, color, background] = typeOf(event)
  const place = placeOf(event)
  return (
    <div className={on ? 'event on' : 'event'}>
      <button type="button" className="event-hit" aria-pressed={on} aria-label={`${event.title} ${on ? '출석 취소' : '출석 체크'}`} onClick={onToggle} />
      <div className="event-info">
        <div className="event-tags">
          <span className="type" style={{ color, background }}>{label}</span>
          {isPrivate(event) && <span className="event-private">비공개 스케줄</span>}
          {isLive(event) && <span className="event-live">라이브(생방)를 봤으면 출석 인정</span>}
        </div>
        <span className="event-name">{event.title}</span>
        {place && <span className="event-place"><Pin size={13} width={2.2} /><span>{place}</span></span>}
      </div>
      <div className="event-side">
        <span className="event-check"><Check size={22} /></span>
        <button type="button" className="event-more" aria-label={`${event.title} 상세보기`} onClick={onOpen}>상세보기</button>
      </div>
    </div>
  )
}

function EventSheet({ event, on, onToggle, onClose }) {
  const [label, color, background] = typeOf(event)
  const place = placeOf(event)
  const rows = [[<Day />, '날짜', `${event.date.replaceAll('-', '.')} (${DOW[dowOf(event)]})`]]
  if (place) rows.push([<Pin size={18} width={2} />, '장소', place])
  if (event.runtime > 0) rows.push([<Clock />, '공연 시간', `약 ${event.runtime}분`])
  const videos = videosOf(event)
  return (
    <Sheet label="일정 상세" onClose={onClose}>
      <div className="detail-head">
        <div className="event-tags">
          <span className="type" style={{ color, background }}>{label}</span>
          {isPrivate(event) && <span className="event-private">비공개 스케줄</span>}
          {isLive(event) && <span className="event-live">라이브(생방)를 봤으면 출석으로 인정해요</span>}
        </div>
        <h2>{event.title}</h2>
      </div>
      <dl className="detail-rows">
        {rows.map(([icon, name, value]) => (
          <div key={name}>
            {icon}
            <div><dt>{name}</dt><dd>{value}</dd></div>
          </div>
        ))}
        {videos.length > 0 && (
          <div className="detail-tube">
            <Tube />
            <div>
              <dt>유튜브</dt>
              <dd>{videos.map(v => <a key={v.id} href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer"><Play />{v.name}</a>)}</dd>
            </div>
          </div>
        )}
      </dl>
      <button type="button" className={on ? 'wide pink' : 'wide line'} aria-pressed={on} onClick={onToggle}>
        <Check size={20} />{on ? '출석함' : '출석 체크'}
      </button>
    </Sheet>
  )
}

function FilterSheet({ filter, shut, onApply, onClose }) {
  const [draft, setDraft] = useState(filter)
  const row = (name, label) => (
    <div className="filter-row">
      <span>{label}</span>
      <Switch on={draft[name]} onChange={v => setDraft({ ...draft, [name]: v })} aria-label={label} />
    </div>
  )
  return (
    <Sheet label="출석률 필터" onClose={onClose}>
      <h2 className="filter-title">출석률 필터</h2>
      <div>
        {row('fansign', '팬싸 포함')}
        {row('overseas', '해외 포함')}
        {shut && row('private', '비공개 스케줄 포함')}
      </div>
      <button type="button" className="wide navy" onClick={() => onApply(draft)}>적용</button>
    </Sheet>
  )
}

const atEnd = () => window.scrollY > 0 && window.scrollY + document.documentElement.clientHeight >= document.documentElement.scrollHeight - 2

function MainPage({ user, onLogout }) {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [view] = useState(readView)
  const [year, setYear] = useState(view.year)
  const [filter, setFilter] = useState(() => ({ fansign: readFilter('fansign'), overseas: readFilter('overseas'), private: readFilter('private') }))
  const [toast, setToast] = useState(0) // 저장하지 못한 횟수. 0이면 알림이 없다
  const { events, eventsError, reloadEvents } = useEvents(year)
  const { attended, toggle, attendanceError, reloadAttendance } = useAttendance(user, useCallback(() => setToast(n => n + 1), []))
  const closing = useRef(null)
  const opener = useRef(null)

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(0), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  // 지금 보이는 달을 위에 적는다. 달을 눌러 옮겨 가는 동안에는 누른 달을 그대로 두고, 화면이 멈추거나 직접 움직이면 다시 보이는 달을 따른다
  const [month, setMonth] = useState(1)
  const head = useRef(null)
  const aim = useRef(0)
  const goal = useRef(null)
  const look = useCallback(() => {
    if (!head.current) return
    const line = head.current.getBoundingClientRect().bottom + 40
    let m = 1
    for (const el of document.querySelectorAll('[data-month]')) if (atEnd() || el.getBoundingClientRect().top <= line) m = +el.dataset.month
    setMonth(m)
  }, [])
  const hold = useCallback(() => {
    clearTimeout(aim.current)
    aim.current = setTimeout(() => {
      aim.current = 0
      // 맨 아래에서는 누른 달이 화면에 있어도 위까지 올라오지 못한다
      if (!atEnd() || goal.current.getBoundingClientRect().top > window.innerHeight || goal.current.getBoundingClientRect().bottom < 0) look()
    }, 400)
  }, [look])
  const ready = !!(events && attended)
  const jump = m => {
    const el = [...document.querySelectorAll('[data-month]')].find(q => +q.dataset.month >= m)
    if (!el) return
    goal.current = el
    hold()
    setMonth(m)
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  useEffect(() => {
    if (!ready) return undefined
    const onScroll = () => (aim.current ? hold() : look())
    const free = e => {
      if (e.target.closest?.('.month, .bars')) return
      clearTimeout(aim.current)
      aim.current = 0
    }
    const own = ['wheel', 'touchmove', 'pointerdown', 'keydown'], first = requestAnimationFrame(look)
    window.addEventListener('scroll', onScroll, { passive: true })
    own.forEach(t => window.addEventListener(t, free, { passive: true }))
    return () => {
      cancelAnimationFrame(first)
      window.removeEventListener('scroll', onScroll)
      own.forEach(t => window.removeEventListener(t, free))
      clearTimeout(aim.current)
      aim.current = 0
    }
  }, [ready, year, look, hold])

  // 다시 열면 보던 자리로 간다
  const back = useRef(view.y)
  useLayoutEffect(() => {
    if (!ready || !back.current) return
    window.scrollTo(0, back.current)
    back.current = 0
  }, [ready])
  useLayoutEffect(() => {
    const keep = () => session.set('view', JSON.stringify({ year, y: back.current || Math.round(window.scrollY) }))
    window.addEventListener('pagehide', keep)
    return () => {
      window.removeEventListener('pagehide', keep)
      keep()
    }
  }, [year])

  const stats = useMemo(() => {
    if (!events || !attended) return null
    const counted = events.filter(e => (filter.fansign || e.type !== 'fansign') && (filter.overseas || e.type !== 'overseas') && (filter.private || !isPrivate(e)))
    const count = list => ({ n: list.filter(e => attended.has(e.id)).length, all: list.length })
    return {
      ...count(counted),
      months: MONTHS.map(m => count(counted.filter(e => monthOf(e) === m))),
      // 출석이 하나라도 있으면 리캡이 열린다. 필터로 뺀 팬싸, 해외, 비공개 스케줄도 센다
      any: events.some(e => attended.has(e.id)),
    }
  }, [events, attended, filter])

  // 리캡을 열 수 있으면 화면이 다 뜬 뒤에 미리 받아 둔다. 데이터 절약을 켠 휴대폰에서는 받지 않는다
  const early = year === 2026 && !!stats?.any
  useEffect(() => {
    if (!early || navigator.connection?.saveData) return undefined
    const timer = setTimeout(prefetchRecap, 1000)
    return () => clearTimeout(timer)
  }, [early])

  const days = useMemo(() => {
    const out = []
    for (const e of events || []) {
      const last = out.at(-1), m = monthOf(e)
      if (last?.date !== e.date) out.push({ date: e.date, m, first: last?.m !== m, dow: dowOf(e), items: [] })
      out.at(-1).items.push(e)
    }
    return out
  }, [events])
  const shut = !!events?.some(isPrivate)

  // 창은 방문 기록에 하나 쌓아서 연다. 휴대폰의 뒤로 가기로도 닫힌다
  const openSheet = sheet => {
    closing.current = null
    opener.current = document.activeElement
    navigate('/', { state: sheet })
  }
  const closeSheet = () => {
    if (closing.current === state) return
    closing.current = state
    navigate(-1)
  }

  const check = event => (user ? toggle(event.id) : navigate('/login'))

  const applyFilter = next => {
    local.set('filter_include_fansign', next.fansign)
    local.set('filter_include_overseas', next.overseas)
    local.set('filter_include_private', next.private)
    setFilter(next)
    closeSheet()
  }

  const openRecap = () => navigate(year === 2026 ? '/region' : `/recap/${year}`, { state: { inApp: true } })

  const sheetEvent = state?.event && attended ? events?.find(e => e.id === state.event) : null
  const sheetOpen = !!(state?.filter || sheetEvent)
  // 창을 닫으면 누르던 자리로 돌아간다
  useEffect(() => {
    if (!sheetOpen) opener.current?.focus({ preventScroll: true })
  }, [sheetOpen])

  const now = stats?.months[month - 1]
  const at = YEARS.indexOf(year)
  const turn = to => {
    back.current = 0
    setYear(YEARS[to])
  }

  return (
    <div className="ql">
      <div className="page" inert={sheetOpen}>
        <header className="top">
          <img src="/assets/logo.png" alt="큐떱로그" />
          {user
            ? <button type="button" className="logout" onClick={onLogout}>로그아웃</button>
            : <button type="button" onClick={() => navigate('/login')}>로그인</button>}
        </header>

        <div className="years" role="group" aria-label="연도 선택">
          <button type="button" className="round" disabled={at === 0} aria-label="이전 연도" onClick={() => turn(at - 1)}><Prev /></button>
          <span aria-live="polite">{year}</span>
          <button type="button" className="round" disabled={at === YEARS.length - 1} aria-label="다음 연도" onClick={() => turn(at + 1)}><Next /></button>
        </div>

        <div className="filter-bar">
          <button type="button" onClick={() => openSheet({ filter: true })}><Filter />출석률 필터</button>
          <span className={filter.fansign ? 'on-fansign' : undefined}>팬싸 {filter.fansign ? '포함' : '제외'}</span>
          <span className={filter.overseas ? 'on-overseas' : undefined}>해외 {filter.overseas ? '포함' : '제외'}</span>
          {shut && <span className={filter.private ? 'on-private' : undefined}>비공개 {filter.private ? '포함' : '제외'}</span>}
        </div>

        {!stats && (eventsError || attendanceError) ? (
          <div className="empty retry" role="alert">
            불러오지 못했어요
            <button type="button" className="wide navy" onClick={() => {
              if (eventsError) reloadEvents()
              if (attendanceError) reloadAttendance()
            }}>다시 시도</button>
          </div>
        ) : !stats ? (
          <div aria-busy="true">
            <div className="wait" style={{ height: 172 }} />
            <div className="wait" style={{ height: 96, marginTop: 100 }} />
            <div className="wait" style={{ height: 96 }} />
            <div className="wait" style={{ height: 96 }} />
          </div>
        ) : (
          <>
            <section className="stats">
              <div className="stats-top">
                <div className="stats-n">{stats.n}<span> / {stats.all}</span></div>
                <div className="stats-rate"><span>연간 출석률</span><b>{pct(stats.n, stats.all)}%</b></div>
              </div>
              <div className="bars" role="group" aria-label="월별 출석">
                {stats.months.map((s, i) => (
                  <button type="button" key={i} aria-label={`${i + 1}월 ${s.n}/${s.all} 출석`} onClick={() => jump(i + 1)}>
                    <span className="bar"><span style={{ height: `${Math.max(s.all ? (s.n / s.all) * 100 : 0, s.n ? 12 : 0)}%` }} /></span>
                    <span className="bar-m">{i + 1}</span>
                  </button>
                ))}
              </div>
            </section>

            <div className="month" ref={head}>
              <div className="month-row">
                <button type="button" className="round" disabled={month === 1} aria-label="이전 달" onClick={() => jump(month - 1)}><Prev /></button>
                <div>
                  <h2>{month}월</h2>
                  <span>{now.n}/{now.all} ({pct(now.n, now.all)}%)</span>
                </div>
                <button type="button" className="round" disabled={month === 12} aria-label="다음 달" onClick={() => jump(month + 1)}><Next /></button>
              </div>
              <div className="month-bar"><div style={{ width: `${pct(now.n, now.all)}%` }} /></div>
            </div>

            <div className="days">
              {days.map(d => (
                <div className="day" key={d.date} data-month={d.first ? d.m : undefined}>
                  <div className="day-date">
                    {d.first && <span className="day-month">{d.m}월</span>}
                    <span className="day-n">{+d.date.slice(8)}</span>
                    <span className={d.dow === 0 ? 'sun' : d.dow === 6 ? 'sat' : undefined}>{DOW[d.dow]}</span>
                  </div>
                  <div className="day-items">
                    {d.items.map(e => (
                      <EventCard key={e.id} event={e} on={attended.has(e.id)} onOpen={() => openSheet({ event: e.id })} onToggle={() => check(e)} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <RecapButton year={year} open={stats.any} onClick={openRecap} />
          </>
        )}
      </div>

      {toast > 0 && <div className="toast" role="alert" key={toast}>저장하지 못했어요. 잠시 후 다시 시도해주세요.</div>}
      {state?.filter && <FilterSheet filter={filter} shut={shut} onApply={applyFilter} onClose={closeSheet} />}
      {sheetEvent && <EventSheet event={sheetEvent} on={attended.has(sheetEvent.id)} onToggle={() => check(sheetEvent)} onClose={closeSheet} />}
    </div>
  )
}

export default MainPage
