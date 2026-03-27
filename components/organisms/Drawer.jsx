'use client';
import { useEffect } from 'react';
import Icon from '../atoms/Icon';

export default function Drawer({ open, onClose, title, children }) {
  // Close on ESC
  useEffect(() => {
    const handleEsc = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300
          ${open ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[420px] bg-white z-50
        shadow-2xl border-l border-surface-border
        transform transition-transform duration-300 ease-in-out
        ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-surface-border">
          <div>
            <h2 className="text-base font-semibold text-text-primary">
              {title}
            </h2>
            <p className="text-xs text-text-muted mt-1">
              Best for quick answers from documents, websites and text files.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-md hover:bg-surface-muted"
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto h-[calc(100%-140px)]">
          {children}
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-surface-border bg-white">
          <button className="ml-auto block px-5 py-2 bg-brand-primary text-white text-sm rounded-lg hover:opacity-90">
            Create
          </button>
        </div>
      </div>
    </>
  );
}