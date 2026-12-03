import { useState } from 'react'
import VideoCard from '../components/VideoCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { library } from '../context/ShopContext.jsx'
import { categories } from '../config/videos.js'

export default function Work() {
  const [active, setActive] = useState('All')
  const used = [...new Set(library.map((v) => v.category))]
  const shown = active === 'All' ? library : library.filter((v) => v.category === active)

  return (
    <section className="section page">
      <Reveal as="h1" lines={['The collection']} />
      <p>Press play. Add your favourites to your reel.</p>
      <div className="filters" role="group" aria-label="Filter by category">
        {['All', ...used].map((name) => (
          <button key={name} type="button" className="chip" aria-pressed={active === name} onClick={() => setActive(name)}>
            {name}
          </button>
        ))}
      </div>
      <p className="category-line">{categories[active] || 'Every edit, in one place.'}</p>
      <div className="grid">{shown.map((v) => <VideoCard key={v.id} video={v} />)}</div>
    </section>
  )
}
