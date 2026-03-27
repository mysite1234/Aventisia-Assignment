// molecules/KnowledgeCard.jsx
'use client';
import { useState } from 'react';
import Text from '../atoms/Text';
import Icon from '../atoms/Icon';

export default function KnowledgeCard({ title, description, createdOn, style }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className="group relative bg-white border border-surface-border rounded-xl p-5 flex flex-col gap-3
        shadow-card hover:shadow-card-hover hover:border-brand-purple/20 transition-all duration-200 cursor-pointer animate-fade-up"
      style={style}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <Text variant="h4" className="group-hover:text-brand-purple transition-colors">
          {title}
        </Text>
        <div className="relative">
          <button
            onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); }}
            className="p-1 rounded-md text-text-muted hover:text-text-primary hover:bg-surface-muted transition-colors"
          >
            <Icon name="moreVertical" size={16} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-surface-border rounded-lg shadow-lg z-10 py-1 animate-fade-in">
              {['Edit', 'Duplicate', 'Delete'].map((action) => (
                <button
                  key={action}
                  onClick={(e) => { e.stopPropagation(); setMenuOpen(false); }}
                  className={`w-full text-left px-3 py-1.5 text-sm transition-colors
                    ${action === 'Delete'
                      ? 'text-red-500 hover:bg-red-50'
                      : 'text-text-primary hover:bg-surface-muted'}`}
                >
                  {action}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      <Text variant="body" className="flex-1 line-clamp-3 text-text-secondary">
        {description}
      </Text>

      {/* Footer */}
      <div className="pt-2 border-t border-surface-border">
        <Text variant="small" className="text-text-muted">
          Created On: <span className="font-medium text-text-secondary">{createdOn}</span>
        </Text>
      </div>

      {/* Hover accent */}
      <div className="absolute inset-x-0 bottom-0 h-0.5 rounded-b-xl bg-brand-purple scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </div>
  );
}
