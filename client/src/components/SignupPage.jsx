import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useBack } from '../useBack'
import { Eye, Prev } from './icons'
import Sheet from './Sheet'

function SignupPage() {
  const navigate = useNavigate()
  const back = useBack('/login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('') // 'id'는 이미 있는 아이디, 'etc'는 그 밖의 실패
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const id = username.trim()
  const ok = id && password.length === 4 && error !== 'id'

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!ok || busy || done) return
    setBusy(true)
    setError('')
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: id, password }),
      })
      if (res.ok) {
        document.activeElement?.blur() // 휴대폰 자판을 내린다
        setDone(true)
      } else setError(res.status === 400 ? 'id' : 'etc')
    } catch {
      setError('etc')
    }
    setBusy(false)
  }

  return (
    <div className="ql">
      <main className="page sub" inert={done}>
        <header className="sub-top">
          <button type="button" className="round" aria-label="로그인으로 돌아가기" onClick={back}><Prev /></button>
          <h1>회원가입</h1>
        </header>
        <form className="card signup" onSubmit={handleSubmit}>
          <label htmlFor="nid">아이디</label>
          <input id="nid" name="username" className="in" autoComplete="username" autoCapitalize="off" value={username} onChange={e => { setUsername(e.target.value); setError('') }} />
          {error === 'id' && <p className="error" role="alert">이미 있는 아이디예요</p>}
          <label htmlFor="npw">비밀번호</label>
          <div className="pw">
            <input id="npw" name="password" className="in" type={show ? 'text' : 'password'} placeholder="4글자" maxLength={4} autoComplete="new-password" autoCapitalize="off" value={password} onChange={e => setPassword(e.target.value)} />
            <button type="button" aria-label={show ? '비밀번호 숨기기' : '비밀번호 보기'} aria-pressed={show} onClick={() => setShow(!show)}><Eye /></button>
          </div>
          {error === 'etc' && <p className="error" role="alert">잠시 후 다시 시도해주세요.</p>}
          <button className="wide pink" disabled={!ok}>가입하기</button>
        </form>
        <p className="to-login">이미 계정이 있다면? <Link to="/login" replace>로그인</Link></p>
        <ul className="notes">
          <li>문자와 숫자 4글자로 이루어진 비밀번호를 만들 수 있습니다.</li>
          <li>비밀번호는 개발자도 알지 못하도록 암호화되어 저장됩니다.</li>
          <li>비밀번호 찾기 기능이 제공되지 않습니다.</li>
        </ul>
      </main>
      {done && (
        <Sheet label="가입 완료">
          <h2 className="done">가입이 완료되었어요</h2>
          <button type="button" className="wide pink" onClick={() => navigate('/login', { replace: true, state: { id } })}>로그인</button>
        </Sheet>
      )}
    </div>
  )
}

export default SignupPage
