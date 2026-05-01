// ============================================================
// NotificationBar.jsx — Toasts Neón
// ============================================================
import { useApp } from '../core/AppStore';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';

const typeConfig = {
  success: {
    icon: CheckCircle,
    bg: 'bg-emerald-500/10 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]',
    text: 'text-emerald-400 font-medium',
    iconColor: 'text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]',
  },
  error: {
    icon: AlertCircle,
    bg: 'bg-accent-pink/10 border-accent-pink/30 shadow-[0_0_15px_rgba(255,8,68,0.3)]',
    text: 'text-accent-pink font-medium',
    iconColor: 'text-accent-pink drop-shadow-[0_0_8px_rgba(255,8,68,0.5)]',
  },
  warning: {
    icon: AlertTriangle,
    bg: 'bg-yellow-500/10 border-yellow-500/30 shadow-[0_0_15px_rgba(250,204,21,0.3)]',
    text: 'text-yellow-400 font-medium',
    iconColor: 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]',
  },
  info: {
    icon: Info,
    bg: 'bg-accent-blue/10 border-accent-blue/30 shadow-[0_0_15px_rgba(0,242,254,0.3)]',
    text: 'text-accent-blue font-medium',
    iconColor: 'text-accent-blue drop-shadow-[0_0_8px_rgba(0,242,254,0.5)]',
  },
};

export default function NotificationBar() {
  const { notificaciones, removeNotification } = useApp();

  if (notificaciones.length === 0) return null;

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 max-w-sm">
      {notificaciones.map((n) => {
        const config = typeConfig[n.tipo] || typeConfig.info;
        const Icon = config.icon;

        return (
          <div
            key={n.id}
            className={`
              flex items-start gap-3 px-5 py-4 rounded-xl border
              backdrop-blur-xl animate-slide-in-right
              ${config.bg}
            `}
          >
            <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${config.iconColor}`} />
            <p className={`text-sm flex-1 ${config.text}`}>{n.mensaje}</p>
            <button
              onClick={() => removeNotification(n.id)}
              className="p-1 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
