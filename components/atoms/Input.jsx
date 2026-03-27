// atoms/Input.jsx
export default function Input({ placeholder, value, onChange, icon, className = '' }) {
  return (
    <div className={`relative flex items-center ${className}`}>
      {icon && (
        <span className="absolute left-3 text-text-muted pointer-events-none">
          {icon}
        </span>
      )}
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full bg-white border border-surface-border rounded-lg py-2 text-sm text-text-primary placeholder:text-text-muted
          focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple transition-all
          ${icon ? 'pl-9 pr-3' : 'px-3'}`}
      />
    </div>
  );
}
