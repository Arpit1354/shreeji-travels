import { Snowflake, Users, Luggage, Sofa, MapPinned, Landmark } from 'lucide-react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import exteriorPhoto from '../assets/22-seater-tempo-traveller.webp'
import closeupPhoto from '../assets/Traveller.jpg'
import interiorPhoto from '../assets/traveller2.jpeg'
import Reveal from './Reveal'

const highlights = [
  { icon: Sofa, label: 'Spacious seating' },
  { icon: Snowflake, label: 'Air conditioning' },
  { icon: Users, label: 'Comfortable seats for 22' },
  { icon: Luggage, label: 'Suitable for families & groups' },
  { icon: MapPinned, label: 'Built for long-distance journeys' },
  { icon: Landmark, label: 'Ideal for pilgrimage & tour groups' },
]

export default function Fleet() {
  return (
    <section id="fleet" className="bg-white py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Our Fleet"
            title="Travel Together. Travel Comfortably."
            description="A single, well-maintained 22-Seater AC Force Traveller — chosen for comfort on every kind of journey."
            align="center"
            className="mb-16"
          />
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <img
              src={exteriorPhoto}
              alt="22-seater Force Traveller exterior"
              className="aspect-[16/10] w-full rounded-2xl object-cover shadow-card"
            />
          </Reveal>
          <div className="flex flex-col gap-5">
            <Reveal delay={1} className="flex-1">
              <img
                src={closeupPhoto}
                alt="Force Traveller exterior close-up"
                className="aspect-[16/10] h-full w-full rounded-2xl object-cover shadow-card lg:aspect-auto"
              />
            </Reveal>
            <Reveal delay={2} className="flex-1">
              <img
                src={interiorPhoto}
                alt="Comfortable seating inside the Force Traveller"
                className="aspect-[16/10] h-full w-full rounded-2xl object-cover shadow-card lg:aspect-auto"
              />
            </Reveal>
          </div>
        </div>

        <Reveal delay={3} className="mt-14 rounded-3xl bg-primary-600 px-8 py-10 sm:px-12">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-400">
                The Vehicle
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                22-Seater AC Force Traveller
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
              {highlights.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 flex-none text-accent-400" strokeWidth={1.75} />
                  <span className="text-[13.5px] font-medium text-white/85">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
