// ============================================================
// Spinner.jsx — Indicador de carga animado
// ============================================================
import { Loader2 } from 'lucide-react';

/** Spinner inline (dentro de un botón o card) */
export function Spinner({ size = 'md', className = '' }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <Loader2
      className={`animate-spin text-accent-blue ${sizeClasses[size]} ${className}`}
    />
  );
}

/** Spinner de página completa con overlay */
export function FullPageSpinner({ message = 'Cargando...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
      <Loader2 className="w-10 h-10 animate-spin text-accent-blue mb-4" />
      <p className="text-sm text-gray-500">{message}</p>
    </div>
  );
}
