import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const login = (username, password) => fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username, password }),
})

function LoginPage({ onLogin }) {
  const newId = useLocation().state?.id || '' // 방금 가입한 아이디
  const [username, setUsername] = useState(newId)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const pw = useRef(null)

  useEffect(() => { if (newId) pw.current.focus() }, [newId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (busy) return
    // 빈칸이 있으면 그 칸으로 보낸다
    const empty = [...e.currentTarget.querySelectorAll('input')].find(q => !q.value)
    if (empty) {
      empty.focus()
      return
    }
    setError('')
    setBusy(true)
    try {
      let res = await login(username, password)
      // 휴대폰 자동 완성이 아이디 뒤에 빈칸을 붙이기도 한다
      if (res.status === 401 && username !== username.trim()) res = await login(username.trim(), password)
      if (res.ok) {
        onLogin((await res.json()).user)
        return
      }
      setError(res.status < 500 ? '일치하는 회원 정보가 없습니다.' : '잠시 후 다시 시도해주세요.')
    } catch {
      setError('잠시 후 다시 시도해주세요.')
    }
    setBusy(false)
  }

  const change = set => e => {
    set(e.target.value)
    setError('')
  }

  return (
    <div className="ql">
      <main className="page login">
        <img src="/assets/logo.png" alt="큐떱로그" />
        <form className="card" onSubmit={handleSubmit}>
          <input className="in" name="username" aria-label="아이디" placeholder="아이디" autoComplete="username" autoCapitalize="off" value={username} onChange={change(setUsername)} />
          <input className="in" name="password" aria-label="비밀번호" placeholder="비밀번호 (4글자)" type="password" maxLength={4} autoComplete="current-password" ref={pw} value={password} onChange={change(setPassword)} />
          {error && <p className="error" role="alert">{error}</p>}
          <button className="wide pink">로그인</button>
        </form>
        <section className="card join">
          <span>아직 계정이 없으신가요?</span>
          <Link to="/signup" state={{ inApp: true }}>회원가입</Link>
        </section>
        <ul className="notes">
          <li>로그인 시 브라우저에서 비밀번호 유출 경고가 발생할 수 있습니다.</li>
          <li>쉬운 비밀번호 (ex. 0000, 1234) 사용으로 인한 경고이며 실제로 일어나는 비밀번호 유출은 아니니 안심하세요.</li>
          <li>비밀번호는 개발자도 알지 못하도록 암호화되어 저장됩니다.</li>
        </ul>
      </main>
    </div>
  )
}

export default LoginPage
