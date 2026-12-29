// 일정과 출석 기록을 불러오고 저장한다
import { useCallback, useEffect, useMemo } from 'react'
import useSWR, { mutate } from 'swr'

export const fetcher = async (url) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res.json()
}

export const eventsKey = year => `/api/events?year=${year}`
export const attendanceKey = userId => `/api/attendance?userId=${userId}`

// 저장 중인 출석. 같은 일정을 빠르게 여러 번 눌러도 하나씩 차례로 보내고, 마지막에 누른 상태로 끝낸다
const jobs = new Map()
const jobKey = (userId, eventId) => `${userId}:${eventId}`

// 저장하지 못했을 때 부른다
const failed = new Set()

// 화면에 보이는 값을 바로 바꾼다
const put = (userId, eventId, on) => mutate(attendanceKey(userId), cur => ({
  ...cur,
  attendance: [...(cur?.attendance || []).filter(r => r.event_id !== eventId), { event_id: eventId, status: on ? 1 : 0 }],
}), { revalidate: false })

async function post(userId, eventId, status) {
  // 15초가 지나도 답이 없으면 먼저 알린다. 요청은 늦게라도 저장될 수 있으니 끊지 않는다
  const slow = setTimeout(() => failed.forEach(f => f()), 15000)
  try {
    const res = await fetch('/api/attendance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, eventId, status }),
      keepalive: true, // 누르자마자 창을 닫아도 저장한다
    })
    return res.ok
  } catch {
    return false
  } finally {
    clearTimeout(slow)
  }
}

function save(userId, eventId, on) {
  const key = jobKey(userId, eventId)
  const running = jobs.get(key)
  put(userId, eventId, on)
  if (running) {
    running.want = on
    return
  }
  const job = { want: on, saved: !on }
  job.done = (async () => {
    // 답을 못 받았으면 서버에 저장됐는지 알 수 없으므로, 그사이 바뀐 값은 전과 같더라도 다시 보낸다
    let sure = true
    while (job.want !== job.saved || !sure) {
      const sent = job.want
      sure = await post(userId, eventId, sent)
      if (sure) job.saved = sent
      else if (job.want === sent) {
        // 저장하지 못했으면 누르기 전으로 되돌린다
        sure = true
        job.want = job.saved
        put(userId, eventId, job.saved)
        failed.forEach(f => f())
      }
    }
    jobs.delete(key)
    if (!jobs.size) mutate(attendanceKey(userId))
  })()
  jobs.set(key, job)
}

// 보내고 있는 출석이 끝날 때까지 기다린다. 연결이 멈춰 있으면 3초까지만. 기다린 것이 있었는지 알려준다
export async function saved() {
  if (!jobs.size) return false
  await Promise.race([Promise.all([...jobs.values()].map(j => j.done)), new Promise(r => setTimeout(r, 3000))])
  return true
}

// 서버가 준 출석 기록에 아직 보내고 있는 것을 덮어쓴 일정 번호들
export function attendedIds(userId, rows) {
  const ids = new Set(rows.filter(r => r.status).map(r => r.event_id))
  for (const [key, job] of jobs) {
    const [user, event] = key.split(':').map(Number)
    if (user !== +userId) continue
    if (job.want) ids.add(event)
    else ids.delete(event)
  }
  return ids
}

export function useEvents(year) {
  const { data, error, mutate: again } = useSWR(eventsKey(year), fetcher, { revalidateOnFocus: false, dedupingInterval: 60000 })
  return { events: data?.events, eventsError: !data && error, reloadEvents: again }
}

// attended: 출석한 일정 번호. 불러오는 동안은 null
export function useAttendance(user, onFail) {
  const { data, error, mutate: again } = useSWR(user ? attendanceKey(user.id) : null, fetcher)
  const attended = useMemo(() => {
    if (!user) return new Set()
    if (!data) return null
    return attendedIds(user.id, data.attendance)
  }, [user, data])
  const toggle = useCallback(eventId => save(user.id, eventId, !attended.has(eventId)), [user, attended])
  useEffect(() => {
    failed.add(onFail)
    return () => failed.delete(onFail)
  }, [onFail])
  return { attended, toggle, attendanceError: !data && error, reloadAttendance: again }
}
