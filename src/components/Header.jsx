import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useShop } from '../context/ShopContext.jsx'
import { site } from '../config/site.js'

export default function Header() {
  const { picks, setCartOpen, cartRef } = useShop()
  return (
    <header className="header glass">
      <Link to="/" className="logo">Lola Kunbi <em>Edits</em></Link>
      <nav aria-label="Main">
        {['Work', 'Services', 'About', 'Contact'].map((name) => (
          <NavLink key={name} to={`/${name.toLowerCase()}`}>{name}</NavLink>
        ))}
      </nav>
      <a className="btn small header-cta" href={site.bookingUrl} target="_blank" rel="noreferrer">Start your project</a>
      <button ref={cartRef} type="button" className="cart-btn" onClick={() => setCartOpen(true)} aria-label={`My Reel Cart, ${picks.length} videos`}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M5 8h14l-1 13H6z" /><path d="M9 10V6a3 3 0 0 1 6 0v4" />
        </svg>
        <motion.span key={picks.length} initial={{ scale: 1.7 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 12, delay: 0.1 }}>
          {picks.length}
        </motion.span>
      </button>
    </header>
  )
}
