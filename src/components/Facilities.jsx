import { useState } from 'react'
import {
  Mountain, DoorOpen, Bath, Sparkles, Footprints, Car, Waves, Flame,
  ChevronLeft, ChevronRight,
} from 'lucide-react'
import Reveal from './Reveal'
import { facilities, facilitiesIntro } from '../data/siteData'

const icons = {
  mountain: Mountain,
  balcony: DoorOpen,
  bath: Bath,
  sparkles: Sparkles,
  trek: Footprints,
  jeep: Car,
  river: Waves,
  campfire: Flame,
}

function Tile({ item }) {
  const [index, setIndex] = useState(0)
  const Icon = icons[item.icon] || Sparkles
  const images = item.images || []
  const many = images.length > 1
  const next = () => setIndex((i) => (i + 1) % images.length)
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length)

  return (
    <div className="group relative h-72 overflow-hidden bg-forest md:h-80">
      <div
        role="img"
        aria-label={`${item.title} at Baby's Villa, Munnar (photo ${index + 1} of ${images.length || 1})`}
        className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
        style={{
          backgroundImage: `url('${images[index] || ''}'), linear-gradient(160deg, #2c5a3f, #14281c)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 to-transparent" />

      {many && (
        <>
          <button
            onClick={prev}
            aria-label={`Previous ${item.title} photo`}
            className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-forest-deep/70 text-cream transition hover:bg-gold hover:text-forest-deep"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            aria-label={`Next ${item.title} photo`}
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-forest-deep/70 text-cream transition hover:bg-gold hover:text-forest-deep"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute right-4 top-4 flex gap-1.5">
            {images.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${i === index ? 'w-5 bg-gold' : 'w-1.5 bg-cream/70'}`}
              />
            ))}
          </div>
        </>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-cream">
        <Icon className="mb-2 text-gold" size={26} strokeWidth={1.4} />
        <h3 className="font-display text-xl">{item.title}</h3>
      </div>
    </div>
  )
}

export default function Facilities() {
  return (
    <section id="experiences" className="bg-white px-4 py-24">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-4xl uppercase tracking-wide text-forest md:text-5xl">
          Experiences &amp; Amenities
        </h2>
        <div className="mx-auto mt-4 h-px w-24 bg-gold" />
        <p className="mt-8 leading-relaxed text-forest-deep/80">{facilitiesIntro}</p>
      </Reveal>

      <div className="mx-auto mt-14 grid max-w-7xl grid-cols-2 gap-4 lg:grid-cols-3">
        {facilities.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 0.1}>
            <Tile item={f} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}