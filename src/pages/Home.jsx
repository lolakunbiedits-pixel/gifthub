import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroScene from '../components/three/HeroScene.jsx'
import ErrorBoundary from '../components/ErrorBoundary.jsx'
import Reveal from '../components/Reveal.jsx'
import Magnetic from '../components/Magnetic.jsx'
import VideoCard from '../components/VideoCard.jsx'
import { library } from '../context/ShopContext.jsx'
import { niches, site } from '../config/site.js'
import { finePointer, reducedMotion } from '../lib/env.js'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const hero = useRef()
  const featured = library.filter((v) => v.featured).slice(0, 3)

  useLayoutEffect(() => {
    if (!finePointer() || reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.to('.hero-copy', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: true } })
    }, hero)
    return () => ctx.revert()
  }, [])

  return (
    <>
      <section className="hero" ref={hero}>
        <div className="hero-3d"><ErrorBoundary><HeroScene /></ErrorBoundary></div>
        <div className="hero-copy">
          <Reveal as="h1" lines={['Videos worth', 'watching.']} />
          <p>Polished edits for beauty, lifestyle and talking creators who want viewers to stay.</p>
          <div className="actions">
            <Magnetic><Link className="btn" to="/work">Watch the work</Link></Magnetic>
            <a className="btn ghost" href={site.bookingUrl} target="_blank" rel="noreferrer">Start your project</a>
          </div>
        </div>
      </section>

      <div className="marquee" aria-label={niches.join(', ')}>
        <div aria-hidden="true">
          {[...niches, ...niches].map((n, i) => <span key={i}>{n} ♥</span>)}
        </div>
      </div>

      <section className="section">
        <Reveal lines={['Fresh from the edit desk']} />
        <div className="grid">{featured.map((v) => <VideoCard key={v.id} video={v} />)}</div>
        <p className="center"><Link className="btn ghost" to="/work">See the whole collection</Link></p>
      </section>

      <section className="section">
        <div className="panel glass">
          <Reveal lines={['From quick Shorts', 'to full episodes.']} />
          <p>Pick your pace.</p>
          <Link className="btn" to="/services">See services and pricing</Link>
        </div>
      </section>
    </>
  )
}
