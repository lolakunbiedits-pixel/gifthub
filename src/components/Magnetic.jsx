import { useRef } from 'react'
import { gsap } from 'gsap'
import { finePointer, reducedMotion } from '../lib/env.js'

export default function Magnetic({ children }) {
  const ref = useRef()
  const to = (x, y) => gsap.to(ref.current, { x, y, duration: 0.4, ease: 'power3.out' })
  const move = (e) => {
    if (!finePointer() || reducedMotion()) return
    const r = ref.current.getBoundingClientRect()
    to((e.clientX - r.left - r.width / 2) * 0.25, (e.clientY - r.top - r.height / 2) * 0.35)
  }
  return (
    <span ref={ref} className="magnetic" onPointerMove={move} onPointerLeave={() => to(0, 0)}>
      {children}
    </span>
  )
}
