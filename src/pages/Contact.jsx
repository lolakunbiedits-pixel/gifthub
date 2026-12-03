import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { useShop } from '../context/ShopContext.jsx'
import { site } from '../config/site.js'

export default function Contact() {
  const { picks, remove } = useShop()
  const plan = useLocation().state?.plan
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState(plan ? `I'm interested in the ${plan} plan.\n\n` : '')

  const submit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const list = picks.map((v) => `${v.title}: ${v.link}`).join('\n')
    if (list) data.picks = list

    if (!site.formEndpoint) {
      const body = `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}${list ? `\n\nMy reel picks:\n${list}` : ''}`
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`
      setStatus('mail')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section page narrow">
      <div className="love-note" aria-hidden="true"><span>♥</span></div>
      <Reveal as="h1" lines={["Tell me what", "you're making."]} />
      {status === 'sent' ? (
        <p className="panel glass" role="status">Got it. I'll reply within 24 business hours.</p>
      ) : (
        <form className="panel glass" onSubmit={submit}>
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Your project<textarea name="message" rows="5" required value={message} onChange={(e) => setMessage(e.target.value)} /></label>
          {picks.length > 0 && (
            <fieldset>
              <legend>Your reel picks</legend>
              {picks.map((v) => (
                <p key={v.id}>{v.title} <button type="button" className="text-btn" onClick={() => remove(v.id)}>Remove</button></p>
              ))}
            </fieldset>
          )}
          <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send message'}</button>
          {status === 'mail' && <p role="status">Your email app should open. Press send there to finish.</p>}
          {status === 'error' && <p role="alert">That didn't send. Please email {site.email}.</p>}
        </form>
      )}
      <p>Prefer a detailed brief? <a href={site.bookingUrl} target="_blank" rel="noreferrer">Fill in the booking form</a>.</p>
      <p>Enquiries are answered within 24 business hours, Monday to Friday. <Link to="/terms">Terms</Link></p>
    </section>
  )
}
