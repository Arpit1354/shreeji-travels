import { useState } from 'react'
import { Phone, MessageCircle, Send, CheckCircle2 } from 'lucide-react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import Reveal from './Reveal'
import { business } from '../data/business'

const tripTypes = [
  'Personal Trip',
  'Family Trip',
  'Temple / Pilgrimage',
  'Four Dham Yatra',
  'Mountain Trip',
  'Business Trip',
  'Airport Transfer',
  'Wedding / Event',
  'Other',
]

const fieldClasses =
  'w-full rounded-xl border border-line bg-white px-4 py-3 text-[14.5px] text-ink placeholder:text-ink-faint transition-colors duration-200 focus:border-primary-600 focus:outline-none'

export default function Inquiry() {
  const [submitted, setSubmitted] = useState(false)

  // V1: no backend. This composes a WhatsApp message from the form fields
  // so inquiries still reach the business instantly. Swap for a real API
  // call once a backend is introduced.
  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.target)
    const lines = [
      `New inquiry from the website:`,
      `Name: ${data.get('name') || '-'}`,
      `Phone: ${data.get('phone') || '-'}`,
      `Travel Date: ${data.get('date') || '-'}`,
      `Pickup: ${data.get('pickup') || '-'}`,
      `Destination: ${data.get('destination') || '-'}`,
      `Passengers: ${data.get('passengers') || '-'}`,
      `Trip Type: ${data.get('tripType') || '-'}`,
      `Message: ${data.get('message') || '-'}`,
    ]
    const url = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
    setSubmitted(true)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="inquiry" className="bg-mist py-24 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-[0.85fr_1fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Plan Your Trip"
            title="Ready to Plan Your Journey?"
            description="Tell us where you're going, when you're travelling and how many people are joining. We'll help you plan the trip."
          />

          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Button
              href={`tel:+91${business.phones[0]}`}
              variant="dark"
              icon={Phone}
              iconPosition="left"
              className="w-full sm:w-auto lg:w-full"
            >
              Call Now
            </Button>
            <Button
              href={`https://wa.me/${business.whatsappNumber}`}
              variant="secondary"
              icon={MessageCircle}
              iconPosition="left"
              className="w-full sm:w-auto lg:w-full"
            >
              WhatsApp Us
            </Button>
          </div>
        </Reveal>

        <Reveal delay={2}>
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-line bg-white p-7 shadow-card sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="name" className="mb-1.5 block text-[13.5px] font-medium text-ink">
                  Full Name
                </label>
                <input id="name" name="name" type="text" required placeholder="Your name" className={fieldClasses} />
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-[13.5px] font-medium text-ink">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  className={fieldClasses}
                />
              </div>

              <div>
                <label htmlFor="date" className="mb-1.5 block text-[13.5px] font-medium text-ink">
                  Travel Date
                </label>
                <input id="date" name="date" type="date" className={fieldClasses} />
              </div>

              <div>
                <label htmlFor="pickup" className="mb-1.5 block text-[13.5px] font-medium text-ink">
                  Pickup Location
                </label>
                <input
                  id="pickup"
                  name="pickup"
                  type="text"
                  placeholder="e.g. Chandigarh, Baddi"
                  className={fieldClasses}
                />
              </div>

              <div>
                <label htmlFor="destination" className="mb-1.5 block text-[13.5px] font-medium text-ink">
                  Destination
                </label>
                <input
                  id="destination"
                  name="destination"
                  type="text"
                  placeholder="Where are you headed?"
                  className={fieldClasses}
                />
              </div>

              <div>
                <label htmlFor="passengers" className="mb-1.5 block text-[13.5px] font-medium text-ink">
                  Number of Passengers
                </label>
                <input
                  id="passengers"
                  name="passengers"
                  type="number"
                  min="1"
                  max="22"
                  placeholder="Up to 22"
                  className={fieldClasses}
                />
              </div>

              <div>
                <label htmlFor="tripType" className="mb-1.5 block text-[13.5px] font-medium text-ink">
                  Trip Type
                </label>
                <select id="tripType" name="tripType" defaultValue="" className={fieldClasses}>
                  <option value="" disabled>
                    Select trip type
                  </option>
                  {tripTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-[13.5px] font-medium text-ink">
                  Message / Requirements
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us anything else that would help us plan your trip"
                  className={`${fieldClasses} resize-none`}
                />
              </div>
            </div>

            <Button as="button" type="submit" icon={Send} className="mt-7 w-full sm:w-auto">
              Send Inquiry
            </Button>

            {submitted && (
              <p className="mt-4 flex items-center gap-2 text-[13.5px] font-medium text-primary-600">
                <CheckCircle2 className="h-4 w-4" /> Opening WhatsApp with your inquiry details&hellip;
              </p>
            )}
          </form>
        </Reveal>
      </Container>
    </section>
  )
}
