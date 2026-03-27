// atoms/Text.jsx
export default function Text({ as: Tag = 'p', variant = 'body', className = '', children }) {
  const variants = {
    h1:      'text-2xl font-bold text-text-primary',
    h2:      'text-xl font-semibold text-text-primary',
    h3:      'text-lg font-semibold text-text-primary',
    h4:      'text-base font-semibold text-text-primary',
    body:    'text-sm text-text-secondary leading-relaxed',
    small:   'text-xs text-text-muted',
    label:   'text-xs font-semibold uppercase tracking-widest text-text-muted',
  };
  return <Tag className={`${variants[variant]} ${className}`}>{children}</Tag>;
}
