// molecules/WorkspaceSelector.jsx
'use client';
import { useState } from 'react';
import Icon from '../atoms/Icon';

export default function WorkspaceSelector({ name = 'Worcspace 1' }) {
  const [open, setOpen] = useState(false);

  const workspaces = ['Worcspace 1', 'Worcspace 2', 'Worcspace Dev'];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 transition-colors text-white text-sm font-medium"
      >
        {name}
        <Icon name="chevronDown" size={13} className="text-white/60" />
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-1 w-44 bg-[#252760] border border-white/10 rounded-lg shadow-xl z-50 py-1 animate-fade-in">
          {workspaces.map((ws) => (
            <button
              key={ws}
              onClick={() => setOpen(false)}
              className={`w-full text-left px-3 py-2 text-sm transition-colors
                ${ws === name ? 'text-white bg-white/10' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}
            >
              {ws}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
