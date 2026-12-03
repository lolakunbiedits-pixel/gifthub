import { useEffect, useRef, useState } from 'react'
import Thumb from './Thumb.jsx'
import { useShop } from '../context/ShopContext.jsx'
import { embedUrl, isVertical } from '../lib/youtube.js'
import { finePointer, reducedMotion } from '../lib/env.js'

export default function VideoCard({ video }) {
  const { ids, add, remove, setPlaying } = useShop()
  const [preview, setPreview] = useState(false)
  const timer = useRef()
  const frame = useRef()
  const added = ids.includes(video.id)
  const canMove = () => finePointer() && !reducedMotion()

  useEffect(() => () => clearTimeout(timer.current), [])

  const enter = () => {
    if (canMove()) timer.current = setTimeout(() => setPreview(true), 600)
  }
  const move = (e) => {
    if (!canMove()) return
    const card = e.currentTarget
    const r = card.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    card.style.setProperty('--rx', `${(0.5 - y) * 7}deg`)
    card.style.setProperty('--ry', `${(x - 0.5) * 9}deg`)
    card.style.setProperty('--mx', `${x * 100}%`)
    card.style.setProperty('--my', `${y * 100}%`)
  }
  const leave = (e) => {
    clearTimeout(timer.current)
    setPreview(false)
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  }

  return (
    <article className="card glass" onPointerEnter={enter} onPointerMove={move} onPointerLeave={leave}>
      <button
        ref={frame}
        type="button"
        className={`card-frame${isVertical(video) ? ' vertical' : ''}`}
        data-cursor="video"
        aria-label={`Play ${video.title}`}
        onClick={() => { clearTimeout(timer.current); setPreview(false); setPlaying(video) }}
      >
        <Thumb id={video.id} />
        {preview && (
          <iframe src={embedUrl(video.id, { mute: 1, controls: 0 })} title="" tabIndex={-1} aria-hidden="true" allow="autoplay" />
        )}
        <span className="play-dot" aria-hidden="true" />
      </button>
      <div className="card-body">
        <p className="eyebrow">{video.category}</p>
        <h3>{video.title}</h3>
        <p>{video.description}</p>
        <p className="client">{video.client}</p>
        <button
          type="button"
          className={`btn small${added ? ' ghost' : ''}`}
          aria-pressed={added}
          onClick={() => (added ? remove(video.id) : add(video, frame.current))}
        >
          {added ? 'In your reel ✓' : 'Add to Reel'}
        </button>
      </div>
    </article>
  )
}
