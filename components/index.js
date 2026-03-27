// components/index.js — Barrel exports for all atomic layers

// ── Atoms ──────────────────────────────────────────────────────────────
export { default as Avatar }  from './atoms/Avatar';
export { default as Badge }   from './atoms/Badge';
export { default as Button }  from './atoms/Button';
export { default as Icon }    from './atoms/Icon';
export { default as Input }   from './atoms/Input';
export { default as Text }    from './atoms/Text';

// ── Molecules ──────────────────────────────────────────────────────────
export { default as KnowledgeCard }      from './molecules/KnowledgeCard';
export { default as NavItem }            from './molecules/NavItem';
export { default as NavSection }         from './molecules/NavSection';
export { default as Pagination }         from './molecules/Pagination';
export { default as SearchBar }          from './molecules/SearchBar';
export { default as WorkspaceSelector }  from './molecules/WorkspaceSelector';

// ── Organisms ──────────────────────────────────────────────────────────
export { default as KnowledgeBaseGrid }  from './organisms/KnowledgeBaseGrid';
export { default as Sidebar }            from './organisms/Sidebar';
export { default as TopBar }             from './organisms/TopBar';

// ── Templates ──────────────────────────────────────────────────────────
export { default as DashboardLayout }    from './templates/DashboardLayout';
