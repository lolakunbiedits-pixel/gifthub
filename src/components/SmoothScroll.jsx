import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { finePointer, reducedMotion } from '../lib/env.js'
import { useShop } from '../context/ShopContext.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll() {
  const { cartOpen, playing } = useShop()
  const locked = cartOpen || !!playing

  useEffect(() => {
    document.documentElement.classList.toggle('locked', locked)
  }, [locked])

  useEffect(() => {
    // Phones keep their native scrolling
    if (!finePointer() || reducedMotion()) return
    const lenis = new Lenis({ lerp: 0.1 })
    window.lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      delete window.lenis
    }
  }, [])
  return null
}
