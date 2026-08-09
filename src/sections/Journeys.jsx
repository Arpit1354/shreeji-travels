import { ArrowUpRight, MapPin } from 'lucide-react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import Reveal from './Reveal'
import journeys from '../data/journeys'
import mandirPhoto from '../assets/Mandir.jpg'
import ladakhPhoto from '../assets/Ladakh.jpg'
import chardhamPhoto from '../assets/chardham2.jpg'
import rajasthanPhoto from '../assets/Rajasthan.jpg'

const journeyImages = [
  { src: mandirPhoto },
  { src: ladakhPhoto },
  { src: chardhamPhoto },
  { src: rajasthanPhoto },
]

export default function Journeys() {
  return (
    <section id="journeys" className="relative overflow-hidden bg-midnight-900 py-24 lg:py-32">
      {/* Premium depth: layered gradient + soft gold/amber glows instead of a flat blue fill */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-midnight-800 via-midnight-900 to-midnight-900" />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[380px] w-[380px] translate-x-1/4 rounded-full bg-accent-600/10 blur-[110px]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/25 to-transparent" />

      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="Four Chapters of a Journey"
            title="Every Route Tells a Different Story."
            description="From temple towns to mountain passes, plan the journey that fits you — we'll take care of the road."
            align="center"
            light
            className="mb-20"
          />
        </Reveal>

        <div className="relative flex flex-col gap-24 lg:gap-32">
          {/* connecting route line down the center on large screens */}
          <div
            className="pointer-events-none absolute left-1/2 top-4 hidden h-[calc(100%-2rem)] w-px -translate-x-1/2 lg:block"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, rgba(180,134,58,0.45) 0, rgba(180,134,58,0.45) 8px, transparent 8px, transparent 18px)',
            }}
            aria-hidden="true"
          />

          {journeys.map((journey, i) => {
            const reversed = i % 2 === 1
            const image = journeyImages[i]
            return (
              <Reveal
                key={journey.route}
                className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                {/* route marker dot on the center line */}
                <span className="absolute left-1/2 top-0 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-midnight-900 bg-gold lg:block" />

                <div className={reversed ? 'lg:order-2' : ''}>
                  {/* Image placeholder — see journey.imageAlt in src/data/journeys.js for what to insert */}
                  <img
                    src={image.src}
                    alt={journey.imageAlt}
                    className="block h-auto w-full rounded-2xl shadow-lift"
                  />
                </div>

                <div className={reversed ? 'lg:order-1' : ''}>
                  <span className="eyebrow text-gold">{journey.route} &middot; {journey.theme}</span>
                  <h3 className="mt-4 font-display text-[28px] font-semibold leading-[1.15] tracking-tight text-white sm:text-[34px]">
                    {journey.headline}
                  </h3>
                  <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-white/65">
                    {journey.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {journey.destinations.map((d) => (
                      <span
                        key={d}
                        className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[13px] font-medium text-white/80"
                      >
                        <MapPin className="h-3 w-3 text-gold" />
                        {d}
                      </span>
                    ))}
                  </div>

                  <Button
                    href="#inquiry"
                    variant="outlineLight"
                    icon={ArrowUpRight}
                    className="mt-8"
                  >
                    {journey.cta}
                  </Button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
