// ============================================================
// formatFecha.js — Utilidades de formato de fecha con date-fns
// ============================================================
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

/**
 * Formatea una fecha en formato chileno dd/MM/yyyy
 * @param {string|Date} date
 * @returns {string}
 */
export function formatFecha(date) {
  if (!date) return '';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'dd/MM/yyyy', { locale: es });
}

/**
 * Formatea hora en formato HH:mm
 * @param {string|Date} date
 * @returns {string}
 */
export function formatHora(date) {
  if (!date) return '';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'HH:mm', { locale: es });
}

/**
 * Formatea fecha y hora combinadas
 * @param {string|Date} date
 * @returns {string}
 */
export function formatFechaHora(date) {
  if (!date) return '';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, "dd/MM/yyyy 'a las' HH:mm", { locale: es });
}

/**
 * Convierte a formato yyyy-MM-dd para enviar a la API
 * @param {Date} date
 * @returns {string}
 */
export function toApiDate(date) {
  if (!date) return '';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'yyyy-MM-dd');
}

/**
 * Formatea una fecha para mostrar en la cabecera (ej: "Lunes 27 de abril")
 * @param {Date} date
 * @returns {string}
 */
export function formatFechaLarga(date) {
  if (!date) return '';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, "EEEE d 'de' MMMM", { locale: es });
}
