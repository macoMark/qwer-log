import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAttendance, useEvents } from '../attendance'
import { loadHome } from '../recap26/home'
import { local, session } from '../store'
import { typeOf } from './eventTypes'
import { Check, Clock, Day, Filter, Go, Next, Pin, Prev } from './icons'
import Sheet from './Sheet'
import Switch from './Switch'

const YEARS = [2025, 2026]
const DOW = ['일', '월', '화', '수', '목', '금', '토']
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1)

const monthOf = event => +event.date.slice(5, 7)
const dowOf = event => new Date(`${event.date}T00:00:00Z`).getUTCDay()
const isLive = event => (event.tags || '').includes('live_ok')
// 'SBS 목동 사옥 (서울 양천)' → 'SBS 목동 사옥, 서울 양천'
const placeOf = event => (event.location || '').replace(/\s*\(([^()]*)\)$/, ', $1')
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0)

const readFilter = name => local.get(`filter_include_${name}`) === 'true'

// 보던 연도와 달. 리캡이나 로그인에 다녀오거나 새로고침해도 그대로 있다
const readView = () => {
  try {
    const { year, month } = JSON.parse(session.get('view'))
    if (YEARS.includes(year) && MONTHS.includes(month)) return { year, month }
  } catch {
    // 처음 열었다
  }
  return { year: 2026, month: 12 }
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
      <button type="button" className="event-info" onClick={onOpen}>
        <span className="type" style={{ color, background }}>{label}</span>
        <span className="event-name">{event.title}</span>
        {isLive(event) && <span className="event-live">라이브(생방)을 봤으면 출석으로 인정해요</span>}
        {place && <span className="event-place"><Pin size={13} width={2.2} /><span>{place}</span></span>}
      </button>
      <button type="button" className="event-check" aria-pressed={on} aria-label={`${event.title} ${on ? '출석 취소' : '출석 체크'}`} onClick={onToggle}><Check size={22} /></button>
    </div>
  )
}

function EventSheet({ event, on, onToggle, onClose }) {
  const [label, color, background] = typeOf(event)
  const place = placeOf(event)
  const rows = [[<Day />, '날짜', `${event.date.replaceAll('-', '.')} (${DOW[dowOf(event)]})`]]
  if (place) rows.push([<Pin size={18} width={2} />, '장소', place])
  if (event.runtime > 0) rows.push([<Clock />, '공연 시간', `약 ${event.runtime}분`])
  return (
    <Sheet label="일정 상세" onClose={onClose}>
      <div className="detail-head">
        <span className="type" style={{ color, background }}>{label}</span>
        <h2>{event.title}</h2>
        {isLive(event) && <span>라이브(생방)을 봤으면 출석으로 인정해요</span>}
      </div>
      <dl className="detail-rows">
        {rows.map(([icon, name, value]) => (
          <div key={name}>
            {icon}
            <div><dt>{name}</dt><dd>{value}</dd></div>
          </div>
        ))}
      </dl>
      <button type="button" className={on ? 'wide pink' : 'wide line'} aria-pressed={on} onClick={onToggle}>
        <Check size={20} />{on ? '출석함' : '출석 체크'}
      </button>
    </Sheet>
  )
}

function FilterSheet({ filter, onApply, onClose }) {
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
      </div>
      <button type="button" className="wide navy" onClick={() => onApply(draft)}>적용</button>
    </Sheet>
  )
}

function MainPage({ user, onLogout }) {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [{ year, month }, setView] = useState(readView)
  const [filter, setFilter] = useState(() => ({ fansign: readFilter('fansign'), overseas: readFilter('overseas') }))
  const [toast, setToast] = useState(0) // 저장하지 못한 횟수. 0이면 알림이 없다
  const { events, eventsError, reloadEvents } = useEvents(year)
  const { attended, toggle, attendanceError, reloadAttendance } = useAttendance(user, useCallback(() => setToast(n => n + 1), []))
  const listTop = useRef(null)
  const closing = useRef(null)
  const opener = useRef(null)

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(0), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  const view = next => {
    const v = { year, month, ...next }
    session.set('view', JSON.stringify(v))
    setView(v)
  }

  // 목록을 내려 보다가 달을 바꾸면 그 달의 처음부터 보여준다
  useLayoutEffect(() => {
    const el = listTop.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(el).scrollMarginTop)
    if (window.scrollY > top) window.scrollTo(0, top)
  }, [year, month])

  const stats = useMemo(() => {
    if (!events || !attended) return null
    const counted = events.filter(e => (filter.fansign || e.type !== 'fansign') && (filter.overseas || e.type !== 'overseas'))
    const count = list => ({ n: list.filter(e => attended.has(e.id)).length, all: list.length })
    return {
      ...count(counted),
      months: MONTHS.map(m => count(counted.filter(e => monthOf(e) === m))),
      // 출석이 하나라도 있으면 리캡이 열린다. 필터로 뺀 팬싸와 해외도 센다
      any: events.some(e => attended.has(e.id)),
    }
  }, [events, attended, filter])

  const days = useMemo(() => {
    const out = []
    for (const e of events || []) {
      if (monthOf(e) !== month) continue
      if (out.at(-1)?.date !== e.date) out.push({ date: e.date, dow: dowOf(e), items: [] })
      out.at(-1).items.push(e)
    }
    return out
  }, [events, month])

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
    setFilter(next)
    closeSheet()
  }

  const openRecap = () => navigate(year === 2026 && !loadHome(user) ? '/region' : `/recap/${year}`, { state: { inApp: true } })

  const sheetEvent = state?.event && attended ? events?.find(e => e.id === state.event) : null
  const sheetOpen = !!(state?.filter || sheetEvent)
  // 창을 닫으면 누르던 자리로 돌아간다
  useEffect(() => {
    if (!sheetOpen) opener.current?.focus({ preventScroll: true })
  }, [sheetOpen])

  const now = stats?.months[month - 1]
  const at = YEARS.indexOf(year)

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
          <button type="button" className="round" disabled={at === 0} aria-label="이전 연도" onClick={() => view({ year: YEARS[at - 1] })}><Prev /></button>
          <span aria-live="polite">{year}</span>
          <button type="button" className="round" disabled={at === YEARS.length - 1} aria-label="다음 연도" onClick={() => view({ year: YEARS[at + 1] })}><Next /></button>
        </div>

        <div className="filter-bar">
          <button type="button" onClick={() => openSheet({ filter: true })}><Filter />출석률 필터</button>
          <span>팬싸 {filter.fansign ? '포함' : '제외'}</span>
          <span>해외 {filter.overseas ? '포함' : '제외'}</span>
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
                  <button type="button" key={i} aria-label={`${i + 1}월 ${s.n}/${s.all} 출석`} onClick={() => view({ month: i + 1 })}>
                    <span className="bar"><span style={{ height: `${Math.max(s.all ? (s.n / s.all) * 100 : 0, s.n ? 12 : 0)}%` }} /></span>
                    <span className="bar-m">{i + 1}</span>
                  </button>
                ))}
              </div>
            </section>

            <div className="list-top" ref={listTop} />
            <div className="month">
              <div className="month-row">
                <button type="button" className="round" disabled={month === 1} aria-label="이전 달" onClick={() => view({ month: month - 1 })}><Prev /></button>
                <div>
                  <h2>{month}월</h2>
                  <span>{now.n}/{now.all} ({pct(now.n, now.all)}%)</span>
                </div>
                <button type="button" className="round" disabled={month === 12} aria-label="다음 달" onClick={() => view({ month: month + 1 })}><Next /></button>
              </div>
              <div className="month-bar"><div style={{ width: `${pct(now.n, now.all)}%` }} /></div>
            </div>

            <div className="days">
              {!days.length && <div className="empty">이 달에는 일정이 없어요</div>}
              {days.map(d => (
                <div className="day" key={d.date}>
                  <div className="day-date">
                    <span>{+d.date.slice(8)}</span>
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
      {state?.filter && <FilterSheet filter={filter} onApply={applyFilter} onClose={closeSheet} />}
      {sheetEvent && <EventSheet event={sheetEvent} on={attended.has(sheetEvent.id)} onToggle={() => check(sheetEvent)} onClose={closeSheet} />}
    </div>
  )
}

export default MainPage
