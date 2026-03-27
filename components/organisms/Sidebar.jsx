// organisms/Sidebar.jsx
'use client';
import Icon from '../atoms/Icon';
import Avatar from '../atoms/Avatar';
import NavSection from '../molecules/NavSection';
import WorkspaceSelector from '../molecules/WorkspaceSelector';

const MY_PROJECTS = [
  { id: 'agents',     label: 'Agents',     icon: 'agents'     },
  { id: 'aiModels',   label: 'AI Models',  icon: 'aiModels'   },
  { id: 'library',    label: 'Library',    icon: 'library'    },
];

const ORCHESTRATOR = [
  { id: 'published',  label: 'Published',  icon: 'published'  },
  { id: 'machines',   label: 'Machines',   icon: 'machines'   },
  { id: 'queues',     label: 'Queues',     icon: 'queues'     },
  { id: 'triggers',   label: 'Triggers',   icon: 'triggers'   },
  { id: 'jobs',       label: 'Jobs',       icon: 'jobs'       },
  { id: 'executions', label: 'Executions', icon: 'executions' },
  { id: 'vault',      label: 'Vault',      icon: 'vault'      },
  { id: 'knowledgeBase', label: 'Knowledge Base', icon: 'knowledgeBase' },
  { id: 'keyStore',   label: 'Key Store',  icon: 'keyStore'   },
];

const ADMIN = [
  { id: 'tenant',      label: 'Tenant',      icon: 'tenant'      },
  { id: 'integrations',label: 'Integrations',icon: 'integrations'},
];

export default function Sidebar({ activeItem, onItemClick }) {
  return (
    <aside className="w-56 flex-shrink-0 h-screen bg-surface flex flex-col overflow-hidden border-r border-surface-border" style={{ boxShadow: '2px 0 16px rgba(0,0,0,0.06)' }}>
     
      {/* Nav - Scrollbar hidden */}
      <nav 
        className="mt-[30px] flex-1 px-3 pb-4 space-y-4 overflow-y-auto"
        style={{
          scrollbarWidth: 'none', /* Firefox */
          msOverflowStyle: 'none', /* IE and Edge */
        }}
      >
        {/* WebKit browsers (Chrome, Safari, Edge) scrollbar hiding */}
        <style jsx>{`
          nav::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        
        <NavSection title="My Projects"  items={MY_PROJECTS}   activeItem={activeItem} onItemClick={onItemClick} />
        <NavSection title="Orchestrator" items={ORCHESTRATOR}  activeItem={activeItem} onItemClick={onItemClick} />
        <NavSection title="Admin"        items={ADMIN}         activeItem={activeItem} onItemClick={onItemClick} />
      </nav>

      {/* Footer avatar */}
      <div className="px-4 py-3 border-t border-surface-border flex items-center gap-3 bg-surface-muted">
        <Avatar initials="GK" size="sm" />
        <div className="min-w-0">
          <p className="text-text-primary text-xs font-semibold truncate">GK User</p>
          <p className="text-text-secondary text-[10px] truncate">Admin</p>
        </div>
      </div>
    </aside>
  );
}