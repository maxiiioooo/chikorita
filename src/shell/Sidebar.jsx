// ============================================================
// Sidebar.jsx — Navegación lateral con diseño Neón/Glass
// ============================================================
import { NavLink } from 'react-router-dom';
import { CalendarDays, FileText, Settings, Zap } from 'lucide-react';

const navItems = [
  { to: '/agenda', label: 'Agenda', icon: CalendarDays },
  { to: '/informes', label: 'Informes', icon: FileText },
  { to: '/admin', label: 'Administración', icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 shrink-0 h-screen sticky top-0 bg-dark-surface/40 backdrop-blur-xl border-r border-dark-border flex-col z-40 overflow-y-auto">
      {/* Logo Area */}
      <div className="px-6 py-8 border-b border-dark-border/40 relative overflow-hidden">
        {/* Subtle glow behind logo */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent-blue/10 to-accent-pink/10 opacity-50 pointer-events-none" />

        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-gradient-blue flex items-center justify-center text-white font-bold text-lg shadow-lg glow-blue">
            <Zap className="w-5 h-5 fill-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-wide">
              Chikorita
            </h1>
            <p className="text-[11px] text-accent-cyan font-medium uppercase tracking-wider mt-0.5">
              Tránsito Rengo
            </p>
          </div>
        </div>
      </div>

      {/* Navegación */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 group relative overflow-hidden ${isActive
                ? 'text-white shadow-lg glow-blue'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover/50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {/* Active state background gradient */}
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-blue opacity-90" />
                )}

                <Icon className={`w-[20px] h-[20px] transition-transform duration-300 group-hover:scale-110 relative z-10 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-accent-cyan'}`} />
                <span className="relative z-10">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-6 py-6 border-t border-white/10 mt-auto">
        <div className="bg-gradient-to-r from-accent-blue/10 to-accent-cyan/10 rounded-xl p-4 text-center border border-accent-cyan/20 shadow-[0_0_15px_rgba(0,242,254,0.1)]">
          <p className="text-xs font-bold text-gray-200 tracking-wide uppercase">
            Plan Chikorita
          </p>
          <p className="text-[10px] text-accent-cyan mt-1 font-medium tracking-widest">
            v1.0.0-beta
          </p>
        </div>
      </div>
    </aside>
  );
}
