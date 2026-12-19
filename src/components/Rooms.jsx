import { useRef } from 'react'
import { ArrowLeft, ArrowRight, Users } from 'lucide-react'
import Reveal from './Reveal'
import { rooms, whatsappLink } from '../data/siteData'

export default function Rooms() {
  const scroller = useRef(null)
  const slide = (dir) => {
    const el = scroller.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' })
  }

  return (
    <section id="rooms" className="bg-cream px-4 py-24">
      <Reveal className="mx-auto max-w-7xl">
        <h2 className="text-center font-display text-4xl uppercase tracking-wide text-forest md:text-5xl">
          Rooms &amp; Accommodation
        </h2>
        <div className="mx-auto mt-4 h-px w-24 bg-gold" />

        <div className="relative mt-14">
          <button
            onClick={() => slide(-1)}
            aria-label="Previous rooms"
            className="absolute -left-2 top-40 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg transition hover:bg-gold md:-left-5"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            onClick={() => slide(1)}
            aria-label="Next rooms"
            className="absolute -right-2 top-40 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg transition hover:bg-gold md:-right-5"
          >
            <ArrowRight size={20} />
          </button>

          <div
            ref={scroller}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {rooms.map((room) => (
              <article
                key={room.id}
                className="min-w-[85%] snap-start md:min-w-[calc((100%-3rem)/3)]"
              >
                <div className="group overflow-hidden">
                  <div
                    role="img"
                    aria-label={`${room.name} at Baby's Villa, Munnar`}
                    className="h-80 bg-forest bg-cover bg-center transition duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: `url('${room.image}'), linear-gradient(160deg, #2c5a3f, #14281c)`,
                    }}
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl uppercase tracking-wide text-forest">
                    {room.name}
                  </h3>
                  <a
                    href={whatsappLink(`Hello Baby's Villa, I would like to enquire about the ${room.name}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 flex shrink-0 items-center gap-1 text-xs uppercase tracking-widest text-earth transition hover:text-gold"
                  >
                    Enquire <ArrowRight size={14} />
                  </a>
                </div>
                <p className="mt-1 text-earth">{room.tagline}</p>
                {room.guests && (
                  <p className="mt-3 flex items-center gap-2 text-sm text-forest-deep/70">
                    <Users size={16} /> {room.guests}
                  </p>
                )}
                {room.facilities.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {room.facilities.map((f) => (
                      <li key={f} className="border border-gold/60 px-3 py-1 text-xs text-forest">
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}