// ============================================================
// Accordion.jsx — Contenedor desplegable (Collapsible)
// ============================================================
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function Accordion({ title, icon: Icon, children, defaultOpen = false, className = '' }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`bg-dark-surface/50 backdrop-blur-md rounded-2xl border border-white/5 transition-all duration-300 shadow-lg ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between p-4 sm:p-5 transition-all duration-300 rounded-2xl outline-none group
          ${isOpen ? 'bg-white/5 rounded-b-none' : 'hover:bg-white/5'}
        `}
      >
        <div className="flex items-center gap-3">
          {Icon && (
            <div className={`p-2 rounded-lg transition-colors duration-300 ${isOpen ? 'bg-accent-blue/20 text-accent-blue' : 'bg-dark-bg text-gray-400 group-hover:text-accent-cyan'}`}>
              <Icon className="w-5 h-5" />
            </div>
          )}
          <span className={`font-bold text-lg transition-colors duration-300 ${isOpen ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
            {title}
          </span>
        </div>
        <div className={`p-1 rounded-full transition-colors duration-300 ${isOpen ? 'bg-white/10' : 'bg-transparent group-hover:bg-white/5'}`}>
          <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-accent-blue' : 'text-gray-500 group-hover:text-gray-300'}`} />
        </div>
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <div className="p-4 sm:p-5 border-t border-white/5">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
