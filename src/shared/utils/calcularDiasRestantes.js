// ============================================================
// calcularDiasRestantes.js — Calcula días restantes hasta una fecha
// ============================================================
import { differenceInDays, parseISO } from 'date-fns';

/**
 * Calcula los días restantes hasta una fecha futura.
 * @param {string|Date} fechaFutura
 * @returns {number} Días restantes (negativo si ya pasó)
 */
export function calcularDiasRestantes(fechaFutura) {
  if (!fechaFutura) return 0;
  const target = typeof fechaFutura === 'string' ? parseISO(fechaFutura) : fechaFutura;
  return differenceInDays(target, new Date());
}
