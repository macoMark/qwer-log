import { useEffect, useRef } from 'react'

// 아래에서 올라오는 창. 배경을 누르거나 손잡이를 끌어내리거나 Esc를 누르면 닫힌다. onClose가 없으면 안에 있는 버튼으로만 닫는다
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

  // 손잡이를 잡고 끌어내리면 따라 내려오고, 충분히 내리면 닫힌다. 두 번째 손가락은 무시한다
  const from = useRef(null)
  const grab = e => {
    if (!onClose || !e.isPrimary) return
    from.current = e.clientY
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const drag = e => {
    if (e.isPrimary && from.current !== null) box.current.style.translate = `0 ${Math.max(0, e.clientY - from.current)}px`
  }
  const drop = e => {
    if (!e.isPrimary || from.current === null) return
    const far = e.type === 'pointerup' && e.clientY - from.current > 80
    from.current = null
    if (far) onClose()
    else box.current.style.translate = ''
  }

  return (
    <>
      <div className="sheet-dim" aria-hidden="true" onClick={onClose} />
      <section className="sheet" role="dialog" aria-modal="true" aria-label={label} ref={box} tabIndex={-1}>
        <div className="sheet-grip" onPointerDown={grab} onPointerMove={drag} onPointerUp={drop} onPointerCancel={drop} />
        {children}
      </section>
    </>
  )
}

export default Sheet
