import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Reveal from './Reveal'
import services from '../data/services'

export default function Services() {
  return (
    <section id="services" className="bg-mist py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="What We Offer"
            title="Wherever You're Going, We're Ready to Take You."
            align="center"
            className="mb-16"
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description }, i) => (
            <Reveal
              key={title}
              delay={(i % 3) + 1}
              className="group rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors duration-300 group-hover:bg-primary-600 group-hover:text-white">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
