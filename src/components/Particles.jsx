import { useEffect, useRef } from 'react'
import { finePointer, reducedMotion } from '../lib/env.js'

export default function Particles() {
  const ref = useRef()
  useEffect(() => {
    if (reducedMotion()) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const phone = window.innerWidth < 768
    let w, h, raf
    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight }
    resize()

    const make = (i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      type: i % 5 === 0 ? 'heart' : i % 5 === 1 ? 'spark' : 'bokeh',
      size: 4 + Math.random() * 10,
      speed: 0.15 + Math.random() * 0.4,
      phase: Math.random() * 6,
    })
    const dots = Array.from({ length: phone ? 14 : 42 }, (_, i) => make(i))
    let trail = []

    const heart = (x, y, s) => {
      ctx.beginPath()
      ctx.moveTo(x, y + s * 0.6)
      ctx.bezierCurveTo(x - s, y, x - s * 0.5, y - s * 0.8, x, y - s * 0.2)
      ctx.bezierCurveTo(x + s * 0.5, y - s * 0.8, x + s, y, x, y + s * 0.6)
      ctx.fill()
    }
    const spark = (x, y, s) => {
      ctx.beginPath()
      ctx.moveTo(x, y - s)
      ctx.quadraticCurveTo(x, y, x + s, y)
      ctx.quadraticCurveTo(x, y, x, y + s)
      ctx.quadraticCurveTo(x, y, x - s, y)
      ctx.quadraticCurveTo(x, y, x, y - s)
      ctx.fill()
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        d.y -= d.speed
        if (d.y < -30) { d.y = h + 30; d.x = Math.random() * w }
        const x = d.x + Math.sin(t / 1500 + d.phase) * 12
        if (d.type === 'bokeh') {
          ctx.fillStyle = 'rgba(255,143,199,0.22)'
          ctx.beginPath(); ctx.arc(x, d.y, d.size, 0, 7); ctx.fill()
        } else {
          ctx.fillStyle = d.type === 'heart' ? 'rgba(255,61,139,0.35)' : 'rgba(255,61,139,0.5)'
          ;(d.type === 'heart' ? heart : spark)(x, d.y, d.size * 0.8)
        }
      }
      trail = trail.filter((p) => (p.life -= 0.035) > 0)
      for (const p of trail) {
        ctx.fillStyle = `rgba(255,61,139,${p.life * 0.7})`
        spark(p.x, p.y, 7 * p.life)
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    let last = 0
    const move = (e) => {
      if (e.timeStamp - last > 40) { last = e.timeStamp; trail.push({ x: e.clientX, y: e.clientY, life: 1 }) }
    }
    window.addEventListener('resize', resize)
    if (finePointer()) window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
    }
  }, [])
  return <canvas ref={ref} className="particles" aria-hidden="true" />
}
