// ============================================================
// formatRut.js — Utilidades para formateo y validación de RUT
// ============================================================

/**
 * Limpia un RUT dejando solo números y K, con guión antes del DV.
 * Normalizado para enviar a la API.
 * @param {string} rut
 * @returns {string} RUT limpio (ej: "12345678-9")
 */
export function cleanRut(rut) {
  if (!rut) return '';
  // Quitar todo excepto números y K
  const clean = rut.replace(/[^0-9kK]/g, '').toUpperCase();
  if (clean.length < 2) return clean;
  const body = clean.slice(0, -1);
  const dv = clean.slice(-1);
  return `${body}-${dv}`;
}

/**
 * Formatea un RUT para display con puntos y guión.
 * @param {string} rut
 * @returns {string} RUT formateado (ej: "12.345.678-9")
 */
export function formatRut(rut) {
  const clean = cleanRut(rut);
  if (!clean) return '';
  const [body, dv] = clean.split('-');
  if (!body || !dv) return clean;
  // Agregar puntos
  const formatted = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${formatted}-${dv}`;
}

/**
 * Valida que el formato del RUT sea correcto (no valida dígito verificador).
 * @param {string} rut
 * @returns {boolean}
 */
export function validateRutFormat(rut) {
  const clean = cleanRut(rut);
  return /^\d{7,8}-[\dK]$/.test(clean);
}
