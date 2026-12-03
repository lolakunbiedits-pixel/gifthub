import { useNavigate } from 'react-router-dom'
import Dialog from './Dialog.jsx'
import { useShop } from '../context/ShopContext.jsx'
import { embedUrl, isVertical } from '../lib/youtube.js'

export default function PlayerModal() {
  const { playing, setPlaying, add, setCartOpen } = useShop()
  const navigate = useNavigate()
  const close = () => setPlaying(null)

  const wantThis = () => {
    add(playing)
    close()
    setCartOpen(false)
    navigate('/contact')
  }

  return (
    <Dialog open={!!playing} onClose={close} className="player" label={playing?.title || 'Video player'}>
      {playing && (
        <div className={`player-box${isVertical(playing) ? ' vertical' : ''}`}>
          <button type="button" className="close" onClick={close} aria-label="Close player">×</button>
          <div className="player-frame">
            <iframe
              src={embedUrl(playing.id)}
              title={playing.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <div className="player-info">
            <h2>{playing.title}</h2>
            <button type="button" className="btn small" onClick={wantThis}>I want a video like this</button>
          </div>
        </div>
      )}
    </Dialog>
  )
}
