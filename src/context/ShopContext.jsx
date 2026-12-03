import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { videos } from '../config/videos.js'
import { getVideoId, thumbUrl } from '../lib/youtube.js'
import { reducedMotion, store } from '../lib/env.js'

const Shop = createContext(null)
export const useShop = () => useContext(Shop)

export const library = videos
  .map((video) => ({ ...video, id: getVideoId(video.link) }))
  .filter((video) => video.id)

export function ShopProvider({ children }) {
  const [ids, setIds] = useState(() => store.get('lola-reel', []))
  const [cartOpen, setCartOpen] = useState(false)
  const [playing, setPlaying] = useState(null)
  const [flights, setFlights] = useState([])
  const cartRef = useRef(null)

  useEffect(() => { store.set('lola-reel', ids) }, [ids])

  const picks = useMemo(() => ids.map((id) => library.find((v) => v.id === id)).filter(Boolean), [ids])

  const add = useCallback((video, fromElement) => {
    if (ids.includes(video.id)) return
    setIds((list) => (list.includes(video.id) ? list : [...list, video.id]))
    if (fromElement && cartRef.current && !reducedMotion()) {
      const from = fromElement.getBoundingClientRect()
      const to = cartRef.current.getBoundingClientRect()
      setFlights((list) => [...list, { key: `${video.id}-${Date.now()}`, id: video.id, from, to }])
    }
  }, [ids])

  const remove = useCallback((id) => setIds((list) => list.filter((x) => x !== id)), [])

  const value = { ids, picks, add, remove, cartOpen, setCartOpen, playing, setPlaying, cartRef }

  return (
    <Shop.Provider value={value}>
      {children}
      <AnimatePresence>
        {flights.map(({ key, id, from, to }) => {
          const dx = to.left + to.width / 2 - (from.left + from.width / 2)
          const dy = to.top + to.height / 2 - (from.top + from.height / 2)
          return (
            <motion.img
              key={key}
              src={thumbUrl(id, 'hqdefault')}
              alt=""
              className="flight"
              style={{ left: from.left, top: from.top, width: from.width, height: from.height }}
              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              animate={{ x: [0, dx * 0.5, dx], y: [0, Math.min(dy, 0) - 120, dy], scale: [1, 0.4, 0.08], opacity: [1, 1, 0.4] }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              onAnimationComplete={() => setFlights((list) => list.filter((f) => f.key !== key))}
            />
          )
        })}
      </AnimatePresence>
    </Shop.Provider>
  )
}
