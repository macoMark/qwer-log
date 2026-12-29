import { Component, lazy, Suspense, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import MainPage from './components/MainPage'
import LoginPage from './components/LoginPage'
import SignupPage from './components/SignupPage'
import RegionPage from './components/RegionPage'
import { local } from './store'

// 열어 둔 사이에 새로 배포하면 예전 파일이 없어진다. 한 번 새로고침해서 새 파일을 받고, 그래도 안 되면 첫 화면을 새로 연다
const page = load => lazy(() => load().then(m => {
  try { sessionStorage.removeItem('reloaded') } catch { /* 저장소가 막혀 있다 */ }
  return m
}, () => {
  let first = false
  try {
    first = !sessionStorage.getItem('reloaded')
    if (first) sessionStorage.setItem('reloaded', '1')
    else sessionStorage.removeItem('reloaded')
  } catch { /* 새로고침을 되풀이하지 않도록 첫 화면으로 간다 */ }
  if (first) window.location.reload()
  else window.location.replace('/')
  return new Promise(() => {})
}))
const Recap25 = page(() => import('./components/Recap25'))
const Recap26 = page(() => import('./recap26/Recap26'))

// 리캡이 고장 나도 빈 화면에 갇히지 않고 출석체크로 돌아간다
class Guard extends Component {
  state = { broken: false }
  static getDerivedStateFromError() {
    return { broken: true }
  }
  render() {
    return this.state.broken ? <Navigate to="/" replace /> : <Suspense fallback={dark(this.props.color)}>{this.props.children}</Suspense>
  }
}

const readUser = () => {
  try {
    const user = JSON.parse(local.get('user'))
    return user?.id ? user : null
  } catch {
    return null
  }
}

const dark = background => <div style={{ position: 'fixed', inset: 0, background }} />

function App() {
  // 첫 화면부터 로그인 상태를 알아야 새로고침했을 때 로그인 화면으로 튕기지 않는다
  const [user, setUser] = useState(readUser)

  const handleLogin = (userData) => {
    local.set('user', JSON.stringify(userData))
    setUser(userData)
  }

  const handleLogout = () => {
    local.remove('user')
    setUser(null)
  }

  const guest = page => (user ? <Navigate to="/" replace /> : page)
  const member = page => (user ? page : <Navigate to="/login" replace />)

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<MainPage user={user} onLogout={handleLogout} />} />
          <Route path="/login" element={guest(<LoginPage onLogin={handleLogin} />)} />
          <Route path="/signup" element={guest(<SignupPage />)} />
          <Route path="/region" element={member(<RegionPage user={user} />)} />
          <Route path="/recap" element={<Navigate to="/recap/2026" replace />} />
          <Route path="/recap/2025" element={member(<Guard key="25" color="#050511"><Recap25 user={user} /></Guard>)} />
          <Route path="/recap/2026" element={member(<Guard key="26" color="#000"><Recap26 user={user} /></Guard>)} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
