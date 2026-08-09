import Container from '../components/Container'
import Logo from '../components/Logo'
import { navLinks, business } from '../data/business'
import services from '../data/services'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-primary-900 py-16 text-white/70">
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
            <Logo light />
            <p className="max-w-xs text-[14px] leading-relaxed">
              Comfortable 22-seater AC Force Traveller rental for personal, group,
              business and pilgrimage journeys — from Tricity/Chandigarh and Baddi to
              anywhere in India.
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Navigate</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-[14px] transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Services</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {services.slice(0, 5).map((s) => (
                <li key={s.title} className="text-[14px]">
                  {s.title}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Contact</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-[14px]">
              {business.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:+91${phone}`} className="transition-colors hover:text-white">
                    +91 {phone}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${business.email}`} className="transition-colors hover:text-white">
                  {business.email}
                </a>
              </li>
              <li>{business.serviceArea}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Shreeji Travels. All rights reserved.</p>
          <p className="text-white/40">Owner: {business.owner}</p>
        </div>
      </Container>
    </footer>
  )
}