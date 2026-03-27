// molecules/NavSection.jsx
import Text from '../atoms/Text';
import NavItem from './NavItem';

export default function NavSection({ title, items, activeItem, onItemClick }) {
  return (
    <div className="space-y-0.5">
      {title && (
        <Text variant="label" className="px-3 py-2 text-text-muted uppercase text-xs font-semibold tracking-wider">
          {title}
        </Text>
      )}
      {items.map((item) => (
        <NavItem
          key={item.id}
          icon={item.icon}
          label={item.label}
          active={activeItem === item.id}
          onClick={() => onItemClick?.(item.id)}
        />
      ))}
    </div>
  );
}