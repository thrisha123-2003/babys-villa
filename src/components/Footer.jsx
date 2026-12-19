import { MapPin, Phone, Mail } from 'lucide-react'
import { site, socials } from '../data/siteData'

export default function Footer() {
  return (
    <footer className="bg-forest-deep px-4 pb-8 pt-16 text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <img src="/images/logo.png" alt="Baby's Villa, Munnar logo" className="h-20 w-20 bg-white object-contain p-1" onError={(e) => (e.currentTarget.style.display = 'none')} />
          <p className="mt-3 font-display text-3xl">{site.name}</p>
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Munnar, Kerala</p>
          {socials.length > 0 && (
            <ul className="mt-5 flex gap-4 text-sm">
              {socials.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noreferrer" className="hover:text-gold">{s.label}</a></li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <h3 className="font-display text-xl text-gold">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {site.nav.map((n) => (
              <li key={n.href}><a href={n.href} className="hover:text-gold">{n.label}</a></li>
            ))}
          </ul>
        </div>
        <div className="space-y-3 text-sm">
          <h3 className="font-display text-xl text-gold">Contact</h3>
          <p className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-gold" /> {site.address}</p>
          <p className="flex gap-3"><Phone size={18} className="shrink-0 text-gold" /> <a href={`tel:+${site.whatsappNumber}`}>{site.phoneDisplay}</a></p>
          <p className="flex gap-3"><Mail size={18} className="shrink-0 text-gold" /> <a href={`mailto:${site.email}`} className="break-all">{site.email}</a></p>
        </div>
      </div>
      <p className="mt-12 border-t border-cream/15 pt-6 text-center text-xs text-cream/60">
        &copy; {new Date().getFullYear()} {site.name}, Munnar. All rights reserved.
      </p>
    </footer>
  )
}