// ============================================================
// Módulo Admin — Wrapper con tabs
// ============================================================
import { useState } from 'react';
import HorasExtras from './HorasExtras.jsx';
import TodoList from './TodoList.jsx';
import { Clock, ListTodo } from 'lucide-react';

const tabs = [
  { id: 'horas', label: 'Horas Extras', icon: Clock },
  { id: 'tareas', label: 'Tareas', icon: ListTodo },
];

export default function AdminModule() {
  const [activeTab, setActiveTab] = useState('horas');

  return (
    <div className="animate-fade-in">
      <div className="mb-8 relative">
        <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-blue inline-block drop-shadow-[0_0_15px_rgba(0,242,254,0.3)]">
          Administración
        </h1>
        <p className="text-sm text-accent-cyan mt-1 font-medium tracking-wide uppercase">
          Control de horas extras y tareas pendientes
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 p-1.5 bg-dark-surface/50 backdrop-blur-md rounded-2xl border border-white/5 mb-8 shadow-inner">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`
              flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex-1 relative overflow-hidden group
              ${activeTab === id
                ? 'text-white shadow-[0_0_20px_rgba(0,242,254,0.3)] bg-gradient-blue'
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

      <div key={activeTab} className="animate-slide-in-up">
        {activeTab === 'horas' ? <HorasExtras /> : <TodoList />}
      </div>
    </div>
  );
}
