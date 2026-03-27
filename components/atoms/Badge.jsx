// atoms/Badge.jsx
export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-surface-border text-text-secondary',
    active:  'bg-brand-purple/10 text-brand-purple',
    success: 'bg-emerald-50 text-emerald-600',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
