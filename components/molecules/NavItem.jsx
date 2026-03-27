'use client';
import Icon from '../atoms/Icon';

export default function NavItem({ icon, label, active = false, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`relative w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 group
        ${
          active
            ? 'bg-brand-primary/10 text-brand-primary'
            : 'text-text-secondary hover:bg-surface-muted hover:text-text-primary'
        }`}
    >
      {/* LEFT ACTIVE INDICATOR */}
      {active && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-brand-secondary rounded-r-md" />
      )}

      {/* ICON */}
      <Icon
        name={icon}
        size={16}
        className={`transition-colors ${
          active
            ? 'text-brand-primary'
            : 'text-text-muted group-hover:text-text-secondary'
        }`}
      />

      {/* LABEL */}
      <span>{label}</span>
    </button>
  );
}