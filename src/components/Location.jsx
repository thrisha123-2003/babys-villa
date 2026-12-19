import { MapPin } from 'lucide-react'
import Reveal from './Reveal'
import { site, location } from '../data/siteData'

export default function Location() {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(location.mapQuery)}&output=embed`
  const open = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.mapQuery)}`

  return (
    <section id="location" className="bg-cream px-4 py-24">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-4xl uppercase tracking-wide text-forest md:text-5xl">Location</h2>
        <div className="mx-auto mt-4 h-px w-24 bg-gold" />
        <p className="mt-6 text-forest-deep/80">{site.address}</p>
      </Reveal>

      <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <iframe
            title="Map of Baby's Villa, Munnar"
            src={src}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[420px] w-full border-0 shadow-lg"
          />
          <a href={open} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm uppercase tracking-widest text-forest hover:text-gold">
            Open in Google Maps
          </a>
        </Reveal>
        <Reveal delay={0.15} className="bg-white p-8 shadow-lg">
          <h3 className="font-display text-2xl text-forest">Nearby Attractions</h3>
          <ul className="mt-5 space-y-3">
            {location.nearby.map((p) => (
              <li key={p.name} className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-gold" />
                <span>
                  {p.name}
                  {p.distance && <span className="text-earth"> · {p.distance}</span>}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}