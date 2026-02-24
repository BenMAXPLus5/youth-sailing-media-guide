import React from 'react';
import { NavLink } from 'react-router-dom';
import Icon from './Icon';
import type { IconName } from './Icon';

interface NavItem {
  to: string;
  label: string;
  icon: IconName;
}

const items: NavItem[] = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/guide', label: 'Guide', icon: 'book' },
  { to: '/practice', label: 'Practice', icon: 'mic' },
  { to: '/scenarios', label: 'Scenarios', icon: 'play' },
  { to: '/resources', label: 'Resources', icon: 'link' },
];

export default function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-sea-950 border-t border-gray-200 dark:border-sea-800 no-print"
      aria-label="Main navigation"
    >
      <ul className="flex justify-around items-center h-16 max-w-lg mx-auto px-2">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors
                 ${isActive
                   ? 'text-sea-600 dark:text-sea-400'
                   : 'text-gray-500 dark:text-gray-400 hover:text-sea-600 dark:hover:text-sea-400'
                 }`
              }
            >
              <Icon name={item.icon} size={20} />
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
