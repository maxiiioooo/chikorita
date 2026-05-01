// ============================================================
// Módulo Agenda — Wrapper con navegación por tabs
// ============================================================
import { useState } from 'react';
import AgendaHoy from './AgendaHoy.jsx';
import NuevoExamen from './NuevoExamen.jsx';
import BuscarPostulante from './BuscarPostulante.jsx';
import { CalendarDays, PlusCircle, Search } from 'lucide-react';

const tabs = [
  { id: 'hoy', label: 'Agenda del Día', icon: CalendarDays },
  { id: 'nuevo', label: 'Nuevo Examen', icon: PlusCircle },
  { id: 'buscar', label: 'Buscar Postulante', icon: Search },
];

export default function AgendaModule() {
  const [activeTab, setActiveTab] = useState('hoy');

  const renderTab = () => {
    switch (activeTab) {
      case 'hoy':
        return <AgendaHoy />;
      case 'nuevo':
        return <NuevoExamen />;
      case 'buscar':
        return <BuscarPostulante />;
      default:
        return <AgendaHoy />;
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8 relative">
        <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-blue inline-block drop-shadow-[0_0_15px_rgba(0,242,254,0.3)]">
          Agenda
        </h1>
        <p className="text-sm text-accent-cyan mt-1 font-medium tracking-wide uppercase">
          Gestión de exámenes y postulantes
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-col sm:flex-row gap-2 p-1.5 bg-dark-surface/50 backdrop-blur-md rounded-2xl border border-white/5 mb-8 shadow-inner">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex-1 justify-center relative overflow-hidden group
              ${activeTab === id
                ? 'text-white shadow-lg glow-blue'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
              }
            `}
          >
            {activeTab === id && (
              <div className="absolute inset-0 bg-gradient-blue opacity-90 -z-10" />
            )}
            <Icon className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110 relative z-10 ${activeTab === id ? 'text-white' : 'group-hover:text-accent-cyan'}`} />
            <span className="relative z-10">{label}</span>
          </button>
        ))}
      </div>

      {/* Contenido del tab activo */}
      <div key={activeTab} className="animate-slide-in-up">
        {renderTab()}
      </div>
    </div>
  );
}
