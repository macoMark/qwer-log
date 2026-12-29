// 일정과 출석 기록을 불러오고 저장한다
import { useCallback, useMemo } from 'react'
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

// 화면에 보이는 값을 바로 바꾼다
const put = (userId, eventId, on) => mutate(attendanceKey(userId), cur => ({
  ...cur,
  attendance: [...(cur?.attendance || []).filter(r => r.event_id !== eventId), { event_id: eventId, status: on ? 1 : 0 }],
}), { revalidate: false })

const post = (userId, eventId, status) => fetch('/api/attendance', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ userId, eventId, status }),
  keepalive: true, // 누르자마자 창을 닫아도 저장한다
}).then(res => res.ok, () => false)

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
    while (job.want !== job.saved) {
      const sent = job.want
      if (await post(userId, eventId, sent)) job.saved = sent
      else if (job.want === sent) {
        // 저장하지 못했으면 누르기 전으로 되돌린다
        job.want = job.saved
        put(userId, eventId, job.saved)
      }
    }
    jobs.delete(key)
    if (!jobs.size) mutate(attendanceKey(userId))
  })()
  jobs.set(key, job)
}

// 보내고 있는 출석이 모두 끝날 때까지 기다린다
export const saved = () => Promise.all([...jobs.values()].map(j => j.done))

export function useEvents(year) {
  return useSWR(eventsKey(year), fetcher, { revalidateOnFocus: false, dedupingInterval: 60000 }).data?.events
}

// attended: 출석한 일정 번호. 불러오는 동안은 null
export function useAttendance(user) {
  const { data } = useSWR(user ? attendanceKey(user.id) : null, fetcher)
  const attended = useMemo(() => {
    if (!user) return new Set()
    if (!data) return null
    return new Set(data.attendance.filter(r => jobs.get(jobKey(user.id, r.event_id))?.want ?? r.status).map(r => r.event_id))
  }, [user, data])
  const toggle = useCallback(eventId => save(user.id, eventId, !attended.has(eventId)), [user, attended])
  return { attended, toggle }
}
