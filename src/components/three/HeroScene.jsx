import { lazy, Suspense } from 'react'

const FallbackHero = lazy(() => import('./FallbackHero.jsx'))
const Spline = lazy(() => import('@splinetool/react-spline'))

// Leave empty until your Spline scene is ready.
// Free plan: paste the Public URL (https://my.spline.design/...)
// Pro plan: you may paste the code export URL (ends in .splinecode)
const SPLINE_URL = ''

export default function HeroScene() {
  const phone = window.matchMedia('(max-width: 768px)').matches
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // Phones and reduced-motion visitors get the lighter scene
  const useSpline = SPLINE_URL && !phone && !still

  return (
    <Suspense fallback={null}>
      {!useSpline ? (
        <FallbackHero />
      ) : SPLINE_URL.endsWith('.splinecode') ? (
        <Spline scene={SPLINE_URL} />
      ) : (
        <iframe
          src={SPLINE_URL}
          title="Decorative 3D scene"
          loading="lazy"
          style={{ width: '100%', height: '100%', border: 0 }}
        />
      )}
    </Suspense>
  )
}
