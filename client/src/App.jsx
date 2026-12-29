import { lazy, Suspense, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import MainPage from './components/MainPage'
import LoginPage from './components/LoginPage'
import SignupPage from './components/SignupPage'
import RegionPage from './components/RegionPage'

const Recap25 = lazy(() => import('./components/Recap25'))
const Recap26 = lazy(() => import('./recap26/Recap26'))

const readUser = () => {
  try {
    const user = JSON.parse(localStorage.getItem('user'))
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
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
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
          <Route path="/region" element={member(<RegionPage />)} />
          <Route path="/recap" element={<Navigate to="/recap/2026" replace />} />
          <Route path="/recap/2025" element={member(<Suspense fallback={dark('#050511')}><Recap25 user={user} /></Suspense>)} />
          <Route path="/recap/2026" element={member(<Suspense fallback={dark('#000')}><Recap26 user={user} /></Suspense>)} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
