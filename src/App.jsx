import Navbar from './components/Navbar'
import WhatsAppButton from './components/WhatsAppButton'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Journeys from './sections/Journeys'
import Fleet from './sections/Fleet'
import Inquiry from './sections/Inquiry'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

function App() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Journeys />
        <Fleet />
        <Inquiry />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App