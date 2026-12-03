import { Link } from 'react-router-dom'
import Dialog from './Dialog.jsx'
import Thumb from './Thumb.jsx'
import { useShop } from '../context/ShopContext.jsx'

export default function ReelCart() {
  const { picks, remove, cartOpen, setCartOpen, setPlaying } = useShop()
  const close = () => setCartOpen(false)
  return (
    <Dialog open={cartOpen} onClose={close} className="drawer" label="My Reel Cart">
      <div className="drawer-inner">
        <header>
          <h2>My Reel Cart</h2>
          <button type="button" className="close" onClick={close} aria-label="Close cart">×</button>
        </header>
        {picks.length === 0 ? (
          <>
            <p>Your reel is empty. Add a video you love.</p>
            <Link className="btn" to="/work" onClick={close}>Watch the work</Link>
          </>
        ) : (
          <>
            <ul>
              {picks.map((video) => (
                <li key={video.id}>
                  <button type="button" className="mini" onClick={() => setPlaying(video)} aria-label={`Play ${video.title}`}>
                    <Thumb id={video.id} />
                    <span className="play-dot" aria-hidden="true" />
                  </button>
                  <div>
                    <strong>{video.title}</strong>
                    <button type="button" className="text-btn" onClick={() => remove(video.id)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
            <Link className="btn" to="/contact" onClick={close}>Send my picks to Lola</Link>
          </>
        )}
      </div>
    </Dialog>
  )
}
