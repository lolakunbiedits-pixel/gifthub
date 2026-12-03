import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { faqs, plans, rates, retainers, steps } from '../config/site.js'

const startsInNigeria = () => Intl.DateTimeFormat().resolvedOptions().timeZone === 'Africa/Lagos'

export default function Services() {
  const [ngn, setNgn] = useState(startsInNigeria)
  const price = (item) => (ngn ? item.ngn : item.usd)

  return (
    <>
      <section className="section page">
        <Reveal as="h1" lines={['Choose your cut']} />
        <div className="filters" role="group" aria-label="Currency">
          <button type="button" className="chip" aria-pressed={ngn} onClick={() => setNgn(true)}>Nigeria (₦)</button>
          <button type="button" className="chip" aria-pressed={!ngn} onClick={() => setNgn(false)}>International ($)</button>
        </div>
        <div className="grid">
          {plans.map((p) => (
            <article className="panel glass" key={p.name}>
              <p className="eyebrow">{p.kind}</p>
              <h2>{p.name}</h2>
              <p className="price">{price(p)}</p>
              <p><strong>{p.time}</strong></p>
              <p>{p.text}</p>
              <Link className="btn" to="/contact" state={{ plan: p.name }}>Choose {p.name}</Link>
            </article>
          ))}
        </div>

        <h2>Monthly retainers</h2>
        <p>For creators who post consistently and want one editor who knows their style. Paid at the start of each month.</p>
        <div className="grid">
          {retainers.map((p) => (
            <article className="panel glass" key={p.name}>
              <h3>{p.name}</h3>
              <p className="price">{price(p)}</p>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <Link className="btn" to="/contact" state={{ plan: p.name }}>Choose {p.name}</Link>
            </article>
          ))}
        </div>

        <h2>Full rates</h2>
        <table className="glass">
          <thead><tr><th>Video</th><th>Price</th></tr></thead>
          <tbody>
            {rates.map(([name, n, u]) => <tr key={name}><td>{name}</td><td>{ngn ? n : u}</td></tr>)}
          </tbody>
        </table>
        <p>Complex edits, podcasts and other lengths are quoted after I see your footage. <Link to="/terms">Read the terms</Link>.</p>
      </section>

      <section className="section">
        <Reveal lines={['How it works']} />
        <ol className="grid steps">
          {steps.map(([name, text]) => (
            <li className="panel glass" key={name}><h3>{name}</h3><p>{text}</p></li>
          ))}
        </ol>
      </section>

      <section className="section narrow">
        <Reveal lines={['Questions']} />
        {faqs.map(([q, a]) => (
          <details className="glass" key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </section>
    </>
  )
}
