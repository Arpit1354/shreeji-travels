import useScrollReveal from '../hooks/useScrollReveal'

/**
 * Wraps children in a div that fades/slides in once scrolled into view.
 * Use `delay` (1-4) to stagger multiple Reveal blocks in the same section.
 */
export default function Reveal({ as = 'div', delay, className = '', children, ...props }) {
  const ref = useScrollReveal()
  const Tag = as
  const delayClass = delay ? `reveal-delay-${delay}` : ''

  return (
    <Tag ref={ref} className={`reveal ${delayClass} ${className}`} {...props}>
      {children}
    </Tag>
  )
}