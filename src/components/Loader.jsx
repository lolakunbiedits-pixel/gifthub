import { useEffect, useState } from 'react'
import { reducedMotion, store } from '../lib/env.js'

export default function Loader() {
  const [count, setCount] = useState(() => (reducedMotion() || store.get('lola-seen', false) ? 0 : 3))
  useEffect(() => {
    if (count === 0) { store.set('lola-seen', true); return }
    const t = setTimeout(() => setCount((c) => c - 1), 500)
    return () => clearTimeout(t)
  }, [count])
  if (count === 0) return null
  return (
    <button type="button" className="loader" onClick={() => setCount(0)} aria-label="Skip intro">
      <span className="ring" key={count}>{count}</span>
      <small>Tap to skip</small>
    </button>
  )
}
