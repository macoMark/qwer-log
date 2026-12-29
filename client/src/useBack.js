import { useLocation, useNavigate } from 'react-router-dom'

// 뒤로 가기. 앱 안에서 넘어왔으면 방문 기록을 하나 되돌리고, 주소로 바로 들어왔으면 정해 둔 곳으로 간다
export function useBack(to) {
  const navigate = useNavigate()
  const inApp = useLocation().state?.inApp
  return () => (inApp ? navigate(-1) : navigate(to, { replace: true }))
}
