import { useEffect, useRef } from 'react'

// 아래에서 올라오는 창. 배경을 누르거나 Esc를 누르면 닫힌다. onClose가 없으면 안에 있는 버튼으로만 닫는다
function Sheet({ label, onClose, children }) {
  const box = useRef(null)
  const close = useRef(onClose)
  useEffect(() => { close.current = onClose })

  useEffect(() => {
    const root = document.body
    // 뒤에 있는 화면이 같이 움직이지 않게 한다. 컴퓨터에서는 스크롤바가 사라진 만큼 채워서 옆으로 밀리지 않게 한다
    root.style.paddingRight = `${window.innerWidth - document.documentElement.clientWidth}px`
    root.style.overflow = 'hidden'
    box.current.focus({ preventScroll: true })
    const onKey = e => { if (e.key === 'Escape') close.current?.() }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      root.style.overflow = ''
      root.style.paddingRight = ''
    }
  }, [])

  return (
    <>
      <div className="sheet-dim" aria-hidden="true" onClick={onClose} />
      <section className="sheet" role="dialog" aria-modal="true" aria-label={label} ref={box} tabIndex={-1}>
        <div className="sheet-grip" />
        {children}
      </section>
    </>
  )
}

export default Sheet
