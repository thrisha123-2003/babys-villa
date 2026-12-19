import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Mountain } from 'lucide-react'
import Reveal from './Reveal'
import { welcome } from '../data/siteData'

export default function Welcome() {
  const [expanded, setExpanded] = useState(false)
  const [first, ...rest] = welcome.propertyParagraphs
  return (
    <section id="welcome">
      <div
        className="relative bg-forest-deep bg-cover bg-center px-6 pb-48 pt-28 text-center text-cream md:bg-fixed"
        style={{
          backgroundImage: `linear-gradient(rgba(20,40,28,0.25), rgba(20,40,28,0.6)), url('${welcome.bannerImage}'), linear-gradient(160deg, #2c5a3f, #14281c)`,
        }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-forest-deep to-transparent" />
        <Reveal className="relative mx-auto max-w-3xl">
          <Mountain className="mx-auto mb-4 text-gold" size={44} strokeWidth={1.2} />
          <h2 className="font-display text-4xl uppercase tracking-wide md:text-6xl">
            {welcome.bannerTitle}
          </h2>
          <p className="mt-6 text-lg font-light leading-relaxed text-cream/90">
            {welcome.bannerText}
          </p>
          <a
            href="#experiences"
            className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] transition hover:text-gold"
          >
            Explore Munnar <ArrowRight size={16} />
          </a>
        </Reveal>
      </div>

      <div id="property" className="relative mx-auto -mt-32 max-w-6xl px-4 pb-24">
        <Reveal className="grid items-center gap-10 bg-white p-8 shadow-2xl md:grid-cols-2 md:p-14">
          <div
            role="img"
            aria-label="Baby's Villa homestay in Munnar, Kerala"
            className="h-80 bg-forest bg-cover bg-center md:h-[30rem]"
            style={{
              backgroundImage: `url('${welcome.propertyImage}'), linear-gradient(160deg, #2c5a3f, #14281c)`,
            }}
          />
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-earth">
              {welcome.propertyKicker}
            </p>
            <h2 className="mt-2 font-display text-5xl text-forest md:text-6xl">
              {welcome.propertyTitle}
            </h2>
            <p className="mt-1 text-right text-xs uppercase tracking-[0.35em] text-earth">
              {welcome.propertySuffix}
            </p>

            <div className="mt-6 leading-relaxed text-forest-deep/80">
              <p>{first}</p>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    key="more"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-4 pt-4">
                      {rest.map((p) => (
                        <p key={p.slice(0, 30)}>{p}</p>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-8">
              {rest.length > 0 && (
                <button
                  onClick={() => setExpanded(!expanded)}
                  aria-expanded={expanded}
                  className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-earth transition hover:text-gold"
                >
                  {expanded ? 'Read less' : 'Read more'}
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
                  />
                </button>
              )}
              <a
                href="#rooms"
                className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-forest transition hover:text-gold"
              >
                View Rooms <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}