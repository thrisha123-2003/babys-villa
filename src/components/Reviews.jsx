import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, MessageCircle, Quote } from 'lucide-react'
import Reveal from './Reveal'
import { reviews, whatsappLink } from '../data/siteData'

export default function Reviews() {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (reviews.length < 2) return
    const t = setInterval(() => setI((n) => (n + 1) % reviews.length), 7000)
    return () => clearInterval(t)
  }, [i])

  const r = reviews[i]

  return (
    <section id="reviews" className="bg-white px-4 py-24">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-4xl uppercase tracking-wide text-forest md:text-5xl">
          Guest Reviews
        </h2>
        <div className="mx-auto mt-4 h-px w-24 bg-gold" />

        {reviews.length === 0 ? (
          <div className="mt-12">
            <Quote className="mx-auto mb-4 text-gold" size={36} strokeWidth={1.2} />
                              <p
                    className={`font-display leading-relaxed text-forest ${
                      r.text.length > 300 ? 'text-lg md:text-xl' : 'text-2xl md:text-3xl'
                    }`}
                  ></p>
            <a
              href={whatsappLink("Hello Baby's Villa, I would like to share my feedback about my stay.")}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 bg-forest px-8 py-4 text-sm uppercase tracking-widest text-cream transition hover:bg-gold hover:text-forest-deep"
            >
              <MessageCircle size={18} /> Share Your Experience
            </a>
          </div>
        ) : (
          <>
            <div className="relative mt-12 min-h-[220px]">
              <Quote className="mx-auto mb-4 text-gold" size={36} strokeWidth={1.2} />
              <AnimatePresence mode="wait">
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="font-display text-2xl leading-relaxed text-forest md:text-3xl">
                    {r.text}
                  </p>
                  <p className="mt-6 text-sm uppercase tracking-widest text-earth">
                    {r.name}
                    {r.place ? `, ${r.place}` : ''}
                    {r.source ? ` · ${r.source}` : ''}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            {reviews.length > 1 && (
              <div className="mt-6 flex items-center justify-center gap-6">
                <button onClick={() => setI((i - 1 + reviews.length) % reviews.length)} aria-label="Previous review">
                  <ChevronLeft />
                </button>
                <button onClick={() => setI((i + 1) % reviews.length)} aria-label="Next review">
                  <ChevronRight />
                </button>
              </div>
            )}
          </>
        )}
      </Reveal>
    </section>
  )
}