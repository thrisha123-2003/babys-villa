import { useState } from 'react'
import { MessageCircle, Phone, Mail } from 'lucide-react'
import Reveal from './Reveal'
import { site, rooms, whatsappLink } from '../data/siteData'

const field = 'w-full border border-forest/20 bg-white px-4 py-3 outline-none transition focus:border-gold'

export default function Contact() {
  const [f, setF] = useState({ name: '', phone: '', checkin: '', checkout: '', guests: '2', room: '', note: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const lines = [
      "Hello Baby's Villa, I would like to enquire about a stay.",
      `Name: ${f.name}`,
      f.phone && `Phone: ${f.phone}`,
      f.checkin && `Check-in: ${f.checkin}`,
      f.checkout && `Check-out: ${f.checkout}`,
      `Guests: ${f.guests}`,
      f.room && `Room: ${f.room}`,
      f.note && `Message: ${f.note}`,
    ].filter(Boolean)
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener')
  }

  return (
    <section id="contact" className="bg-white px-4 py-24">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-4xl uppercase tracking-wide text-forest md:text-5xl">Booking &amp; Contact</h2>
        <div className="mx-auto mt-4 h-px w-24 bg-gold" />
        <p className="mt-6 text-forest-deep/80">
          Send us your dates and we will reply on WhatsApp with availability and rates.
        </p>
      </Reveal>

      <div className="mx-auto mt-12 grid max-w-6xl gap-10 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            <label className="sm:col-span-1">
              <span className="mb-1 block text-xs uppercase tracking-widest text-earth">Your name *</span>
              <input required className={field} value={f.name} onChange={set('name')} />
            </label>
            <label>
              <span className="mb-1 block text-xs uppercase tracking-widest text-earth">Phone</span>
              <input type="tel" className={field} value={f.phone} onChange={set('phone')} />
            </label>
            <label>
              <span className="mb-1 block text-xs uppercase tracking-widest text-earth">Check-in</span>
              <input type="date" className={field} value={f.checkin} onChange={set('checkin')} />
            </label>
            <label>
              <span className="mb-1 block text-xs uppercase tracking-widest text-earth">Check-out</span>
              <input type="date" className={field} value={f.checkout} onChange={set('checkout')} />
            </label>
            <label>
              <span className="mb-1 block text-xs uppercase tracking-widest text-earth">Guests</span>
              <input type="number" min="1" className={field} value={f.guests} onChange={set('guests')} />
            </label>
            <label>
              <span className="mb-1 block text-xs uppercase tracking-widest text-earth">Room</span>
              <select className={field} value={f.room} onChange={set('room')}>
                <option value="">No preference</option>
                {rooms.map((r) => (
                  <option key={r.id} value={r.name}>{r.name}</option>
                ))}
              </select>
            </label>
            <label className="sm:col-span-2">
              <span className="mb-1 block text-xs uppercase tracking-widest text-earth">Message</span>
              <textarea rows="4" className={field} value={f.note} onChange={set('note')} />
            </label>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-forest px-8 py-4 text-sm uppercase tracking-widest text-cream transition hover:bg-gold hover:text-forest-deep sm:col-span-2"
            >
              <MessageCircle size={18} /> Send Enquiry on WhatsApp
            </button>
          </form>
        </Reveal>

        <Reveal delay={0.15} className="space-y-6 lg:col-span-2">
          <div className="bg-cream p-8">
            <h3 className="font-display text-2xl text-forest">Contact Us</h3>
            <p className="mt-4 flex items-center gap-3"><Phone size={18} className="text-gold" /> <a href={`tel:+${site.whatsappNumber}`}>{site.phoneDisplay}</a></p>
            <p className="mt-3 flex items-center gap-3"><Mail size={18} className="text-gold" /> <a href={`mailto:${site.email}`} className="break-all">{site.email}</a></p>
            <p className="mt-6 text-sm text-forest-deep/70">This sends an enquiry only. No payment is taken on this website.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}