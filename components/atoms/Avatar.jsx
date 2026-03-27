// atoms/Avatar.jsx
export default function Avatar({ initials = 'GK', size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-11 h-11 text-base',
  };
  return (
    <div className={`${sizes[size]} rounded-full bg-brand-purple text-white font-semibold flex items-center justify-center flex-shrink-0 ${className}`}>
      {initials}
    </div>
  );
}
