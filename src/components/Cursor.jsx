import { useEffect, useRef } from 'react'
import { finePointer, reducedMotion } from '../lib/env.js'

export default function Cursor() {
  const ref = useRef()
  useEffect(() => {
    if (!finePointer() || reducedMotion()) return
    const el = ref.current
    document.documentElement.classList.add('has-cursor')
    const move = (e) => {
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      const target = e.target instanceof Element ? e.target : null
      el.classList.toggle('big', !!target?.closest('[data-cursor="video"]'))
      // Dialogs sit above everything and iframes swallow the mouse, so hide there
      el.classList.toggle('hidden', !!target?.closest('dialog, iframe'))
    }
    const out = () => el.classList.add('hidden')
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', out)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', out)
    }
  }, [])
  return <div ref={ref} className="cursor hidden" aria-hidden="true"><i /></div>
}
