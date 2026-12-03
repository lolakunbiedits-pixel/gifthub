import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ShopProvider } from './context/ShopContext.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Loader from './components/Loader.jsx'
import Cursor from './components/Cursor.jsx'
import Particles from './components/Particles.jsx'
import SmoothScroll from './components/SmoothScroll.jsx'
import PlayerModal from './components/PlayerModal.jsx'
import ReelCart from './components/ReelCart.jsx'
import PageTransition from './components/PageTransition.jsx'
import Home from './pages/Home.jsx'
import Work from './pages/Work.jsx'
import Services from './pages/Services.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Terms from './pages/Terms.jsx'

const titles = { '/work': 'Work', '/services': 'Services and pricing', '/about': 'About', '/contact': 'Contact', '/terms': 'Terms' }

const toTop = () => {
  if (window.lenis) window.lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo({ top: 0, behavior: 'instant' })
}

export default function App() {
  const location = useLocation()
  useEffect(() => {
    const page = titles[location.pathname]
    document.title = page ? `${page} | Lola Kunbi Edits` : 'Lola Kunbi Edits | Videos worth watching'
  }, [location.pathname])
  return (
    <ShopProvider>
      <div className="mesh" aria-hidden="true" />
      <Particles />
      <div className="grain" aria-hidden="true" />
      <Loader />
      <Cursor />
      <SmoothScroll />
      <Header />
      <AnimatePresence mode="wait" initial={false} onExitComplete={toTop}>
        <PageTransition key={location.pathname}>
          <main>
            <Routes location={location}>
              <Route path="/work" element={<Work />} />
              <Route path="/services" element={<Services />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </PageTransition>
      </AnimatePresence>
      <ReelCart />
      <PlayerModal />
    </ShopProvider>
  )
}
