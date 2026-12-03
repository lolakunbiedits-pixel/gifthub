import { useState } from 'react'
import { thumbUrl } from '../lib/youtube.js'

export default function Thumb({ id, alt = '' }) {
  const [size, setSize] = useState('maxresdefault')
  const fallback = () => setSize('hqdefault')
  return (
    <img
      src={thumbUrl(id, size)}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={fallback}
      // YouTube sometimes sends a tiny 120px grey placeholder instead of an error
      onLoad={(e) => { if (size === 'maxresdefault' && e.currentTarget.naturalWidth <= 120) fallback() }}
    />
  )
}
