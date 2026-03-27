// molecules/SearchBar.jsx
'use client';
import { useState } from 'react';
import Icon from '../atoms/Icon';

export default function SearchBar({ placeholder = 'Search...', kbd, onSearch, className = '' }) {
  const [value, setValue] = useState('');

  const handleChange = (e) => {
    setValue(e.target.value);
    onSearch?.(e.target.value);
  };

  return (
    <div className={`relative flex items-center ${className}`}>
      <Icon name="search" size={14} className="absolute left-3 text-text-muted pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full bg-white border border-surface-border rounded-lg py-2 pl-9 pr-12 text-sm text-text-primary
          placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple transition-all"
      />
      {kbd && (
        <span className="absolute right-3 flex items-center gap-0.5">
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono font-medium bg-surface-muted border border-surface-border text-text-muted rounded">
            {kbd}
          </kbd>
        </span>
      )}
    </div>
  );
}
