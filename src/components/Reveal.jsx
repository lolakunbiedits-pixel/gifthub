import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { reducedMotion } from '../lib/env.js'

gsap.registerPlugin(ScrollTrigger)

// Pass lines={['First line', 'Second line']} for a line by line headline reveal
export default function Reveal({ lines, as: Tag = 'h2', className }) {
  const ref = useRef()
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.line > span', {
        yPercent: 110,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <Tag ref={ref} className={className}>
      {lines.map((line) => (
        <span className="line" key={line}><span>{line} </span></span>
      ))}
    </Tag>
  )
}
