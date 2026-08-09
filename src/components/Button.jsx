const VARIANTS = {
  primary:
    'bg-accent-600 text-white hover:bg-accent-700 shadow-soft hover:shadow-card',
  secondary:
    'bg-white text-primary-600 border border-primary-100 hover:border-primary-600 hover:bg-primary-50',
  outlineLight:
    'bg-transparent text-white border border-white/40 hover:bg-white hover:text-primary-700',
  dark: 'bg-primary-600 text-white hover:bg-primary-700 shadow-soft hover:shadow-card',
}

const SIZES = {
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-4 text-[15px]',
}

export default function Button({
  as = 'a',
  href = '#',
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  className = '',
  children,
  ...props
}) {
  const Tag = as
  const base =
    'group inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 ease-out active:scale-[0.98]'

  return (
    <Tag
      href={as === 'a' ? href : undefined}
      className={`${base} ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && (
        <Icon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
      )}
      {children}
      {Icon && iconPosition === 'right' && (
        <Icon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      )}
    </Tag>
  )
}