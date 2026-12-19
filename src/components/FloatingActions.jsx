import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../data/siteData'

export default function FloatingActions() {
  return (
    <>
      <a
        href="#contact"
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 bg-forest px-3 py-5 text-xs font-medium uppercase tracking-[0.3em] text-cream transition hover:bg-gold hover:text-forest-deep [writing-mode:vertical-rl] md:block"
      >
        Enquire Now
      </a>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Baby's Villa on WhatsApp"
        className="fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 motion-safe:animate-ping" />
        <MessageCircle className="relative" size={28} />
      </a>
    </>
  )
}