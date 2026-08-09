import { ImageIcon } from 'lucide-react'

/**
 * Stand-in for a real photograph. Every usage includes a comment describing
 * exactly what should be dropped in later — search the codebase for
 * "Image placeholder" to find every spot that needs a real photo.
 *
 * Once real images are ready, replace the usage with:
 *   <img src={photo} alt="..." className="h-full w-full object-cover" />
 */
export default function ImagePlaceholder({
  label,
  tone = 'blue',
  className = '',
  aspect = 'aspect-[4/3]',
}) {
  const tones = {
    blue: 'from-primary-600/15 via-primary-100 to-primary-50 text-primary-600',
    gold: 'from-gold/20 via-gold-soft to-mist text-gold',
    accent: 'from-accent-100 via-accent-50 to-mist text-accent-600',
    dark: 'from-midnight-700/60 via-midnight-800 to-midnight-900 text-white/60',
  }

  return (
    <div
      className={`relative flex ${aspect} w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${tones[tone]} ${className}`}
    >
      <div className="flex flex-col items-center gap-2 px-6 text-center">
        <ImageIcon className="h-6 w-6 opacity-60" strokeWidth={1.5} />
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-70">
          {label}
        </span>
      </div>
      <div className="pointer-events-none absolute inset-0 border border-black/5 rounded-2xl" />
    </div>
  )
}