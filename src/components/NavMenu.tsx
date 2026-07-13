import type { NavItem, ViewId } from '../types/game'

const navItems: NavItem[] = [
  { id: 'focus', icon: '🌿', label: 'Focus' },
  { id: 'garden', icon: '🏡', label: 'Garden' },
  { id: 'quests', icon: '☑', label: 'Quests' },
  { id: 'leaderboard', icon: '🏆', label: 'Leaderboard' },
  { id: 'gallery', icon: '▧', label: 'Gallery' },
  { id: 'settings', icon: '⚙', label: 'Settings' },
]

interface NavMenuProps {
  activeView: ViewId
  onSelect: (view: ViewId) => void
}

export function NavMenu({ activeView, onSelect }: NavMenuProps) {
  return (
    <nav>
      {navItems.map((item) => (
        <button
          key={item.id}
          className={activeView === item.id ? 'active' : ''}
          onClick={() => onSelect(item.id)}
        >
          <span className="nav-icon">{item.icon}</span>
          {item.label}
        </button>
      ))}
    </nav>
  )
}
