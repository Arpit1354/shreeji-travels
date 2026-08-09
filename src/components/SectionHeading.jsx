export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignment} ${className}`}>
      {eyebrow && (
        <span className={`eyebrow ${light ? 'text-accent-400' : ''}`}>{eyebrow}</span>
      )}
      <h2
        className={`font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-[42px] ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-base leading-relaxed ${light ? 'text-white/75' : 'text-ink-soft'}`}>
          {description}
        </p>
      )}
    </div>
  )
}