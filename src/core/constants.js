// ============================================================
// constants.js — Enums y constantes del Plan Chikorita
// ============================================================

/** Estados posibles de un RUT al validar */
export const ESTADOS_RUT = {
  LIBRE: 'libre',
  BLOQUEADO: 'bloqueado',
  PENDIENTE_PRACTICO: 'pendiente_practico',
  NO_REGISTRADO: 'no_registrado',
};

/** Clases de licencia de conducir disponibles en Chile */
export const CLASES_LICENCIA = [
  { value: 'A1', label: 'Clase A1 — Taxis' },
  { value: 'A2', label: 'Clase A2 — Vehículos de transporte escolar' },
  { value: 'A3', label: 'Clase A3 — Ambulancias y similares' },
  { value: 'A4', label: 'Clase A4 — Transporte de carga' },
  { value: 'A5', label: 'Clase A5 — Transporte colectivo' },
  { value: 'B', label: 'Clase B — Vehículos particulares' },
  { value: 'C', label: 'Clase C — Motocicletas' },
  { value: 'D', label: 'Clase D — Maquinaria' },
  { value: 'E', label: 'Clase E — Tractores agrícolas' },
  { value: 'F', label: 'Clase F — Vehículos de emergencia' },
];

/** Tipos de examen */
export const TIPOS_EXAMEN = [
  { value: 'teorico', label: 'Teórico' },
  { value: 'practico', label: 'Práctico' },
];

/** Resultados posibles de un examen */
export const RESULTADOS = {
  PENDIENTE: 'pendiente',
  APROBADO: 'aprobado',
  REPROBADO: 'reprobado',
};

/** Colores para badges de resultado */
export const RESULTADO_COLORS = {
  pendiente: { bg: 'bg-yellow-500/20', text: 'text-yellow-400', dot: 'bg-yellow-400' },
  aprobado: { bg: 'bg-emerald-500/20', text: 'text-emerald-400', dot: 'bg-emerald-400' },
  reprobado: { bg: 'bg-red-500/20', text: 'text-red-400', dot: 'bg-red-400' },
};

/** Prioridades de tareas */
export const PRIORIDADES = [
  { value: 'baja', label: 'Baja', color: { bg: 'bg-gray-500/20', text: 'text-gray-400', dot: 'bg-gray-400' } },
  { value: 'media', label: 'Media', color: { bg: 'bg-blue-500/20', text: 'text-blue-400', dot: 'bg-blue-400' } },
  { value: 'alta', label: 'Alta', color: { bg: 'bg-orange-500/20', text: 'text-orange-400', dot: 'bg-orange-400' } },
  { value: 'urgente', label: 'Urgente', color: { bg: 'bg-red-500/20', text: 'text-red-400', dot: 'bg-red-400' } },
];

/** Estados de tarea */
export const ESTADOS_TAREA = {
  PENDIENTE: 'pendiente',
  COMPLETADA: 'completada',
};

/** Colores para badges de tipo de examen */
export const TIPO_EXAMEN_COLORS = {
  teorico: { bg: 'bg-accent-blue/20', text: 'text-accent-blue' },
  practico: { bg: 'bg-accent-violet/20', text: 'text-purple-400' },
};
