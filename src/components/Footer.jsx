import { Link } from 'react-router-dom'
import { site } from '../config/site.js'
import Magnetic from './Magnetic.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <h2>Your next video deserves a second look.</h2>
      <Magnetic><a className="btn" href={site.bookingUrl} target="_blank" rel="noreferrer">Start your project</a></Magnetic>
      <p>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noreferrer">@{site.instagram}</a>
        <Link to="/terms">Terms</Link>
      </p>
    </footer>
  )
}
