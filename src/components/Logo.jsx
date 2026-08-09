import logo from '../assets/logo.png'

export default function Logo({ light = false, className = '' }) {
  const titleColor = light ? 'text-white' : 'text-primary-600'
  const subtitleColor = light ? 'text-white/70' : 'text-ink-soft'

  return (
    <a href="#home" className={`flex items-center gap-2.5 ${className}`} aria-label="Shreeji Travels home">
      <img src={logo} alt="Shreeji Tour and Travels" className="h-11 w-auto object-contain" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[17px] font-semibold tracking-tight ${titleColor}`}>
          Shreeji Travels
        </span>
        <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${subtitleColor}`}>
          Tour &amp; Travel
        </span>
      </span>
    </a>
  )
}
