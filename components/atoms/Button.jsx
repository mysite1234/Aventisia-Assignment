// atoms/Button.jsx
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
  icon,
}) {
  const base = 'inline-flex items-center gap-2 font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-purple/40 cursor-pointer';

  const variants = {
    primary:  'bg-brand-purple text-white hover:bg-brand-violet shadow-md hover:shadow-lg hover:-translate-y-0.5',
    ghost:    'bg-transparent text-text-secondary hover:bg-surface-border',
    outline:  'border border-surface-border bg-white text-text-primary hover:border-brand-purple hover:text-brand-purple',
    danger:   'bg-red-500 text-white hover:bg-red-600',
  };

  const sizes = {
    sm:  'px-3 py-1.5 text-xs',
    md:  'px-4 py-2 text-sm',
    lg:  'px-5 py-2.5 text-base',
  };

  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
