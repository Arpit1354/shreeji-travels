import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import Logo from './Logo'
import Button from './Button'
import Container from './Container'
import { navLinks, business } from '../data/business'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Close the menu automatically if the viewport grows past the mobile
  // breakpoint (e.g. rotating a tablet) so it can never get stuck open.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/90 shadow-soft backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <Container className="flex h-20 items-center justify-between">
          <Logo />

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[14.5px] font-medium text-ink-soft transition-colors duration-200 hover:text-primary-600"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={`tel:+91${business.phones[0]}`}
              className="flex items-center gap-2 text-[14.5px] font-medium text-ink-soft transition-colors hover:text-primary-600"
            >
              <Phone className="h-4 w-4" />
              +91 {business.phones[0]}
            </a>
            <Button href="#inquiry" size="md">
              Book Your Trip
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className={`relative z-[70] flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              scrolled || menuOpen ? 'border-line text-ink' : 'border-ink/15 text-ink'
            }`}
          >
            <Menu className="h-5 w-5" />
          </button>
        </Container>
      </header>

      {/*
        Mobile menu — deliberately rendered as a sibling of <header>, not a
        child. Nesting it inside the header caused a layout bug: once the
        header picks up `backdrop-blur-md` on scroll, that backdrop-filter
        establishes a CSS containing block, so a `position: fixed` element
        inside it sizes itself against the (short) header box instead of the
        real viewport. Keeping the overlay outside the blurred header avoids
        that entirely and keeps it pinned to the true viewport at all times.
      */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${menuOpen ? '' : 'pointer-events-none'}`}
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-midnight-900/70 backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Drawer panel */}
        <div
          className={`absolute inset-y-0 right-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-gradient-to-b from-midnight-800 via-midnight-900 to-midnight-900 text-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-20 flex-none items-center justify-between px-6">
            <Logo light />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col px-6 pt-2" aria-label="Mobile primary">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`border-b border-white/10 py-4 font-display text-xl font-medium transition-all duration-300 ease-out ${
                  menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-3 opacity-0'
                }`}
                style={{ transitionDelay: menuOpen ? `${90 + i * 55}ms` : '0ms' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div
            className={`mt-8 flex flex-col gap-4 px-6 pb-8 transition-all duration-300 ease-out ${
              menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-3 opacity-0'
            }`}
            style={{ transitionDelay: menuOpen ? `${90 + navLinks.length * 55}ms` : '0ms' }}
          >
            <Button
              href="#inquiry"
              variant="primary"
              size="lg"
              onClick={() => setMenuOpen(false)}
              className="w-full"
            >
              Book Your Trip
            </Button>
            <a
              href={`tel:+91${business.phones[0]}`}
              className="flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-[15px] font-semibold transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> Call +91 {business.phones[0]}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}