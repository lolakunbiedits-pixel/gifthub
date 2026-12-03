import Reveal from '../components/Reveal.jsx'
import { terms } from '../config/site.js'

export default function Terms() {
  return (
    <section className="section page narrow">
      <Reveal as="h1" lines={['Working together']} />
      {terms.map(([title, text]) => (
        <div key={title}><h2 className="small-heading">{title}</h2><p>{text}</p></div>
      ))}
    </section>
  )
}
