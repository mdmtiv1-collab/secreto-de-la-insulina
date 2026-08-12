import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, Gift, User } from 'lucide-react';

export function BottomNav() {
  const items = [
    { to: '/', label: 'Inicio', icon: Home },
    { to: '/jornada', label: 'Desafío', icon: Compass },
    { to: '/presentes', label: 'Regalos', icon: Gift },
    { to: '/perfil', label: 'Perfil', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 z-40 flex w-full max-w-md -translate-x-1/2 items-center justify-around border-t border-dourado-600/15 bg-creme-50/95 py-2 backdrop-blur-lg shadow-lg">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 rounded-xl px-4 py-1.5 transition-all ${
                isActive
                  ? 'text-[#1C2541] font-semibold scale-105'
                  : 'text-ink-muted hover:text-[#293B5F]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div
                  className={`grid h-8 w-8 place-items-center rounded-xl transition ${
                    isActive
                      ? 'bg-gradient-gold text-[#0B132B] shadow-sm'
                      : 'bg-transparent text-ink-muted'
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={isActive ? 2.3 : 1.8} />
                </div>
                <span className="text-[11px] font-medium">{item.label}</span>
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}
