import { Check } from 'lucide-react'
import Container from '../components/Container'
import travellerPhoto from '../assets/22-seater-tempo-traveller.webp'
import SectionHeading from '../components/SectionHeading'
import Reveal from './Reveal'

const points = [
  '22-seater AC Force Traveller',
  'Comfortable group travel',
  'Starting from Tricity/Chandigarh and Baddi',
  'Trips across India',
  'Personalized travel arrangements',
]

export default function About() {
  return (
    <section id="about" className="bg-white py-24 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <SectionHeading
            eyebrow="About Shreeji Travels"
            title="More Than a Ride — It's Your Journey."
          />
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft">
            Shreeji Travels provides comfortable group transportation for personal,
            family, business, pilgrimage and long-distance journeys. Every trip is
            arranged around your plans — the route, the stops, and the people
            travelling with you.
          </p>

          <ul className="mt-8 flex flex-col gap-3.5">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-[15px] text-ink">
                <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-accent-50">
                  <Check className="h-3.5 w-3.5 text-accent-600" strokeWidth={2.5} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={2} className="order-1 lg:order-2">
          <img
            src={travellerPhoto}
            alt="22-seater Force Traveller ready for group travel"
            className="aspect-[4/5] w-full rounded-2xl bg-mist object-contain sm:aspect-[5/4] lg:aspect-[4/5]"
          />
        </Reveal>
      </Container>
    </section>
  )
}
