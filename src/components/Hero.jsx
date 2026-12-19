import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Mountain } from 'lucide-react'
import { site, slides, whatsappLink } from '../data/siteData'

export default function Hero() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const next = () => setIndex((i) => (i + 1) % slides.length)
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length)

  useEffect(() => {
    if (reduce) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6500)
    return () => clearInterval(timer)
  }, [reduce, index])

  const slide = slides[index]

  return (
    <section
      id="home"
      className="relative h-[calc(100svh_-_4rem)] min-h-[520px] overflow-hidden bg-forest-deep text-cream lg:h-[calc(100svh_-_7rem)]"
    >
      <AnimatePresence>
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: reduce ? 1 : 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
          className="absolute inset-0"
          role="img"
          aria-label={`Baby's Villa, Munnar - ${slide.subtitle}`}
          style={{
            backgroundImage: `url('${slide.image}'), linear-gradient(160deg, #2c5a3f, #14281c)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/20 to-forest-deep/30" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-forest-deep" />

      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-forest-deep/70 transition hover:bg-gold hover:text-forest-deep lg:left-16"
      >
        <ChevronLeft />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-forest-deep/70 transition hover:bg-gold hover:text-forest-deep lg:right-16"
      >
        <ChevronRight />
      </button>

      <div className="absolute inset-x-0 bottom-14 z-10 px-6 text-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <Mountain className="mx-auto mb-3 text-gold" size={44} strokeWidth={1.2} />
          <h1 className="font-display text-4xl leading-tight md:text-6xl">{site.headline}</h1>
          <p className="mt-3 text-xs uppercase tracking-[0.35em] text-cream/90">{slide.subtitle}</p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-block bg-gold px-10 py-4 text-sm uppercase tracking-widest text-forest-deep transition hover:-translate-y-0.5 hover:bg-cream"
          >
            Book Your Stay
          </a>
        </motion.div>
        <div className="mt-6 flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-gold' : 'w-2 bg-cream/60'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}