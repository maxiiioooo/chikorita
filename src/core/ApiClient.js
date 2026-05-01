// ============================================================
// ApiClient.js — Punto único de acceso a los webhooks de n8n
// ============================================================
import axios from 'axios';

const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

/** Instancia Axios configurada con headers de autenticación */
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': API_KEY,
  },
  timeout: 15000,
});

/**
 * Wrapper para llamadas API — retorna siempre { data, error }
 * @param {Function} request - función async que ejecuta la llamada
 * @returns {{ data: any|null, error: string|null }}
 */
async function safeCall(request) {
  try {
    const response = await request();
    return { data: response.data, error: null };
  } catch (err) {
    const message =
      err.response?.data?.message ||
      err.response?.data?.error ||
      err.message ||
      'Error desconocido en la conexión';
    console.error('[ApiClient]', message, err);
    return { data: null, error: message };
  }
}

// ============================================================
// Métodos públicos del ApiClient
// ============================================================

const ApiClient = {
  // --- RUT ---
  /** Valida el estado de un RUT antes de agendar */
  validarRut: (rut) =>
    safeCall(() => api.get('/rut/validar', { params: { rut } })),

  // --- Postulantes ---
  /** Crea o actualiza un postulante */
  guardarPostulante: (datos) =>
    safeCall(() => api.post('/postulante/guardar', datos)),

  // --- Exámenes ---
  /** Agenda un nuevo examen */
  agendarExamen: (datos) =>
    safeCall(() => api.post('/examen/agendar', datos)),

  /** Registra resultado de un examen (aprobado/reprobado) */
  registrarResultado: (datos) =>
    safeCall(() => api.post('/examen/resultado', datos)),

  // --- Agenda ---
  /** Lista los exámenes del día para una fecha dada */
  getAgendaDelDia: (fecha) =>
    safeCall(() => api.get('/agenda/dia', { params: { fecha } })),

  // --- Historial e Informes ---
  /** Historial completo de exámenes por RUT */
  getHistorial: (rut) =>
    safeCall(() => api.get('/historial', { params: { rut } })),

  /** Datos completos para generar informe por RUT */
  getInforme: (rut) =>
    safeCall(() => api.get('/informe/rut', { params: { rut } })),

  // --- Tareas ---
  /** Crea una nueva tarea */
  crearTarea: (datos) =>
    safeCall(() => api.post('/tareas', { action: 'crear', ...datos })),

  /** Lista todas las tareas */
  listarTareas: () =>
    safeCall(() => api.post('/tareas', { action: 'listar' })),

  /** Actualiza el estado de una tarea */
  actualizarTarea: (id, estado) =>
    safeCall(() => api.post('/tareas', { action: 'actualizar', id, estado })),

  /** Elimina una tarea por ID */
  eliminarTarea: (id) =>
    safeCall(() => api.post('/tareas', { action: 'eliminar', id })),

  // --- Horas Extras ---
  /** Crea un registro de hora extra */
  crearHoraExtra: (datos) =>
    safeCall(() => api.post('/horas-extras', { action: 'crear', ...datos })),

  /** Lista horas extras del mes */
  listarHorasExtras: (mesInicio) =>
    safeCall(() => api.post('/horas-extras', { action: 'listar', mesInicio })),

  /** Elimina un registro de hora extra */
  eliminarHoraExtra: (id) =>
    safeCall(() => api.post('/horas-extras', { action: 'eliminar', id })),
};

export default ApiClient;
