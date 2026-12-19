import { Heart, BedDouble, Leaf, Footprints } from 'lucide-react'
import Reveal from './Reveal'
import { whyChoose } from '../data/siteData'

const icons = { heart: Heart, bed: BedDouble, leaf: Leaf, trek: Footprints }

export default function WhyChoose() {
  return (
    <section id="why" className="bg-forest px-4 py-24 text-cream">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-4xl uppercase tracking-wide md:text-5xl">
          Why Choose Baby&rsquo;s Villa
        </h2>
        <div className="mx-auto mt-4 h-px w-24 bg-gold" />
      </Reveal>
      <div className="mx-auto mt-14 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {whyChoose.map((item, i) => {
          const Icon = icons[item.icon] || Heart
          return (
            <Reveal key={item.title} delay={i * 0.1} className="border border-gold/30 p-8 text-center">
              <Icon className="mx-auto mb-4 text-gold" size={34} strokeWidth={1.2} />
              <h3 className="font-display text-2xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">{item.text}</p>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}