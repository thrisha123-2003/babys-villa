import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Reveal from './Reveal'
import { gallery } from '../data/siteData'

export default function Gallery() {
  const [open, setOpen] = useState(null)
  const [broken, setBroken] = useState({})
  const items = gallery.filter((g) => !broken[g.src])

  const close = () => setOpen(null)
  const next = () => setOpen((i) => (i + 1) % items.length)
  const prev = () => setOpen((i) => (i - 1 + items.length) % items.length)

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  })

  return (
    <section id="gallery" className="bg-cream px-4 py-24">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-4xl uppercase tracking-wide text-forest md:text-5xl">Gallery</h2>
        <div className="mx-auto mt-4 h-px w-24 bg-gold" />
      </Reveal>

      <div className="mx-auto mt-14 max-w-7xl columns-2 gap-4 md:columns-3">
        {gallery.map((g) => {
          if (broken[g.src]) return null
          const idx = items.findIndex((x) => x.src === g.src)
          return (
            <button
              key={g.src}
              onClick={() => setOpen(idx)}
              className="group mb-4 block w-full overflow-hidden"
              aria-label={`View larger: ${g.alt}`}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                onError={() => setBroken((b) => ({ ...b, [g.src]: true }))}
                className="w-full transition duration-700 group-hover:scale-105"
              />
            </button>
          )
        })}
      </div>

      {open !== null && items[open] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-forest-deep/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={close}
        >
          <button onClick={close} aria-label="Close" className="absolute right-5 top-5 text-cream">
            <X size={32} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); prev() }}
            aria-label="Previous photo"
            className="absolute left-3 text-cream md:left-8"
          >
            <ChevronLeft size={44} />
          </button>
          <img
            src={items[open].src}
            alt={items[open].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-full object-contain"
          />
          <button
            onClick={(e) => { e.stopPropagation(); next() }}
            aria-label="Next photo"
            className="absolute right-3 text-cream md:right-8"
          >
            <ChevronRight size={44} />
          </button>
        </div>
      )}
    </section>
  )
}