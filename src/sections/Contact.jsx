import { Phone, Mail, MapPin, User } from 'lucide-react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Reveal from './Reveal'
import { business } from '../data/business'

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-24 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SectionHeading eyebrow="Get in Touch" title="Let's Talk About Your Trip." />

          <address className="mt-8 flex flex-col gap-6 not-italic">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <User className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[13px] font-medium uppercase tracking-wide text-ink-faint">Owner</p>
                <p className="text-[15.5px] font-medium text-ink">{business.owner}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[13px] font-medium uppercase tracking-wide text-ink-faint">Phone</p>
                {business.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:+91${phone}`}
                    className="block text-[15.5px] font-medium text-ink transition-colors hover:text-primary-600"
                  >
                    +91 {phone}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <Mail className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[13px] font-medium uppercase tracking-wide text-ink-faint">Email</p>
                <a
                  href={`mailto:${business.email}`}
                  className="text-[15.5px] font-medium text-ink transition-colors hover:text-primary-600"
                >
                  {business.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[13px] font-medium uppercase tracking-wide text-ink-faint">Service Area</p>
                <p className="text-[15.5px] font-medium text-ink">{business.serviceArea}</p>
                <p className="text-[14px] text-ink-soft">{business.coverage}</p>
              </div>
            </div>
          </address>
        </Reveal>

        <Reveal delay={2}>
          {/* Map placeholder — replace with an embedded Google Map centered on
              the Shreeji Travels service location (Tricity/Chandigarh & Baddi) */}
          <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-mist text-ink-soft sm:aspect-[16/11]">
            <MapPin className="h-6 w-6 opacity-50" strokeWidth={1.5} />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-70">
              Google Map — Tricity / Chandigarh &amp; Baddi
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
