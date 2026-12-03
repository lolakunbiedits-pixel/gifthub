import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'

export default function About() {
  return (
    <section className="section page narrow">
      <Reveal as="h1" lines={["Hi, I'm Lola."]} />
      <div className="panel glass">
        <p>I've spent over three years managing and editing YouTube content, so I know a good video has to earn every second.</p>
        <p>My background is in architecture, which taught me to care about structure, flow and the small details.</p>
        <p>I bring that to your edit, while keeping it sounding like you.</p>
        <Link className="btn" to="/work">Watch the work</Link>
      </div>
    </section>
  )
}
