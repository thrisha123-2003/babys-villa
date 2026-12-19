import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone, Mountain } from 'lucide-react'
import { site, whatsappLink } from '../data/siteData'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-cream shadow-sm">
      <div className="relative mx-auto max-w-[1600px] px-4 lg:px-10">
        {/* Logo badge hanging over the hero */}
              <a
          href="#home"
          aria-label="Baby's Villa, Munnar - home"
          className="absolute left-4 top-0 z-10 flex h-24 w-24 items-center justify-center border-4 border-cream bg-white p-2 shadow-lg lg:left-10 lg:h-32 lg:w-32 lg:translate-y-3"
        >
          <img
            src="/images/logo.png"
            alt="Baby's Villa, Munnar logo"
            className="h-full w-full object-contain"
          />
        </a>

        {/* Desktop */}
        <div className="hidden flex-col items-end gap-3 py-3 pl-44 lg:flex">
          <div className="flex items-center gap-6 text-sm">
            {site.topLinks.map((l) => (
              <a key={l.href} href={l.href} className="transition hover:text-earth">
                {l.label}
              </a>
            ))}
            <a href={`tel:+${site.whatsappNumber}`} className="flex items-center gap-2 font-medium">
              <Phone size={16} className="text-forest" /> {site.phoneDisplay}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="bg-forest px-5 py-2 text-sm text-cream transition hover:bg-earth"
            >
              Book Now
            </a>
          </div>
          <ul className="flex items-center gap-8">
            {site.nav.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`text-sm uppercase tracking-widest transition hover:text-gold ${
                    i === 0 ? 'text-earth' : ''
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile */}
        <div className="flex h-16 items-center justify-end lg:hidden">
          <button aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-forest-deep text-cream lg:hidden"
          >
            <ul className="flex flex-col px-6 py-6">
              {[...site.nav, ...site.topLinks].map((item) => (
                <li key={item.href + item.label}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-display text-2xl"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block bg-gold px-6 py-3 text-sm uppercase tracking-widest text-forest-deep"
                >
                  Book Now
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}