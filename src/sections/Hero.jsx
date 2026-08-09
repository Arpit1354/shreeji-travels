import { Phone, ArrowRight, Users, MapPin, Snowflake, Route } from 'lucide-react'
import Container from '../components/Container'
import Button from '../components/Button'
import travellerPhoto from '../assets/Traveller.jpg'
import Reveal from './Reveal'
import { business } from '../data/business'

const highlights = [
  { icon: Users, label: '22-Seater AC Force Traveller' },
  { icon: Snowflake, label: 'Comfortable Seating' },
  { icon: MapPin, label: 'Tricity & Baddi Pickup' },
  { icon: Route, label: 'All-India Trips' },
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-white pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-primary-50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 -translate-x-1/3 rounded-full bg-accent-50 blur-3xl" />

      <Container className="relative grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10">
        <Reveal className="flex flex-col gap-7">
          <span className="eyebrow flex items-center gap-2">
            <span className="h-px w-6 bg-accent-600" /> Shreeji Travels &middot; Tricity, Chandigarh &amp; Baddi
          </span>

          <h1 className="font-display text-[42px] font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[64px]">
            Your Journey.
            <br />
            <span className="text-primary-600">Our Responsibility.</span>
          </h1>

          <p className="max-w-lg text-[17px] leading-relaxed text-ink-soft">
            Travel comfortably in a 22-seater AC Force Traveller — built for personal
            journeys, group tours, pilgrimage trips and business travel, with bookings
            from Tricity/Chandigarh and Baddi to anywhere in India.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button href="#inquiry" icon={ArrowRight}>
              Book Your Trip
            </Button>
            <Button
              href={`tel:+91${business.phones[0]}`}
              variant="secondary"
              icon={Phone}
              iconPosition="left"
            >
              Call Us
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-6 sm:grid-cols-4">
            {highlights.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col gap-2 border-l-2 border-primary-100 pl-3">
                <Icon className="h-4 w-4 text-accent-600" strokeWidth={1.75} />
                <span className="text-[13px] font-medium leading-tight text-ink-soft">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={2} className="relative">
          <img
            src={travellerPhoto}
            alt="Force Traveller driving on a mountain road"
            className="aspect-[4/5] w-full rounded-2xl object-cover shadow-lift lg:aspect-[3/4]"
          />
          <div className="absolute -bottom-6 -left-6 hidden w-52 rounded-2xl bg-white p-4 shadow-card sm:block">
            <p className="font-display text-2xl font-semibold text-primary-600">22</p>
            <p className="mt-1 text-[13px] leading-snug text-ink-soft">
              Seats of AC comfort, built for group travel
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
