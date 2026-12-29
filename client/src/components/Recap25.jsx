import { useEffect, useState } from 'react'
import RecapPage from './RecapPage'

/*
  2025 리캡(RecapPage)만 쓰는 tailwind와 아이콘 글꼴을 이 화면을 열 때 불러온다.
  tailwind는 전역 스타일을 만들어서 다른 화면의 모양을 바꾼다. 그래서 이 화면을 나가면 감시를 멈추고 스타일을 꺼 두고, 다시 들어오면 켠다
*/
const TAILWIND = 'https://cdn.tailwindcss.com?plugins=forms,container-queries'
const ICONS = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap'

const watching = [] // tailwind가 만든 감시: { observer, target, options }
let loading = null
let open = 0 // 이 화면이 열려 있는지

const add = (tag, props) => new Promise((done, fail) => {
  document.head.append(Object.assign(document.createElement(tag), props, { onload: done, onerror: fail }))
})

async function loadTailwind() {
  const Native = window.MutationObserver
  window.MutationObserver = class extends Native {
    observe(target, options) {
      if (!watching.some(w => w.observer === this && w.target === target)) watching.push({ observer: this, target, options })
      super.observe(target, options)
    }
  }
  try {
    await add('script', { src: TAILWIND })
  } finally {
    window.MutationObserver = Native
  }
}

const load = () => {
  loading ??= Promise.all([loadTailwind(), add('link', { rel: 'stylesheet', href: ICONS }).catch(() => {})]).catch(() => { loading = null })
  return loading
}

// tailwind가 만든 style은 안에 적힌 판 번호로 찾는다
const styles = () => [...document.head.querySelectorAll('style')].filter(s => s.dataset.tailwind || /! tailwindcss v\d/.test(s.textContent))

function turnOff() {
  watching.forEach(w => w.observer.disconnect())
  styles().forEach(s => {
    s.dataset.tailwind = '1'
    s.media = 'not all'
  })
}

// 스타일을 만드는 도중에 나갔으면 끝난 뒤에 한 번 더 끈다
function leave() {
  turnOff()
  setTimeout(() => { if (!open) turnOff() }, 1000)
}

function turnOn() {
  styles().forEach(s => s.removeAttribute('media'))
  watching.forEach(w => w.observer.observe(w.target, w.options))
}

function Recap25({ user }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let on = true
    open++
    const again = !!loading
    load().then(() => {
      if (!open) leave()
      if (!on) return
      if (again) turnOn()
      setReady(true)
    })
    return () => {
      on = false
      open--
      leave()
    }
  }, [])

  return ready ? <RecapPage user={user} /> : <div style={{ position: 'fixed', inset: 0, background: '#050511' }} />
}

export default Recap25
