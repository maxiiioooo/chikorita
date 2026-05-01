// ============================================================
// BottomNav.jsx — Navegación móvil inferior (Mobile-only)
// ============================================================
import { NavLink } from 'react-router-dom';
import { CalendarDays, FileText, Settings } from 'lucide-react';

const navItems = [
  { to: '/agenda', label: 'Agenda', icon: CalendarDays },
  { to: '/informes', label: 'Informes', icon: FileText },
  { to: '/admin', label: 'Admin', icon: Settings },
];

export default function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-dark-surface/80 backdrop-blur-xl border-t border-white/10 pb-safe">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full py-2 px-1 rounded-xl transition-all duration-300 relative overflow-hidden ${isActive
                ? 'text-white'
                : 'text-gray-500 hover:text-gray-300'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-blue opacity-10 rounded-xl" />
                )}
                <div className={`relative transition-transform duration-300 ${isActive ? '-translate-y-1' : ''}`}>
                  <Icon className={`w-6 h-6 mb-1 transition-colors duration-300 ${isActive ? 'text-accent-cyan drop-shadow-[0_0_8px_rgba(0,255,200,0.8)]' : ''}`} />
                  {isActive && (
                    <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent-cyan glow-blue" />
                  )}
                </div>
                <span className={`text-[10px] font-bold tracking-wide uppercase transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-0 translate-y-2 absolute'}`}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
