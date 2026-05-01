// ============================================================
// useApiCall.js — Hook para wrappear llamadas API con estados
// ============================================================
import { useState, useCallback } from 'react';
import { useApp } from '../../core/AppStore';

/**
 * Hook genérico para llamadas API con loading/error/data
 * @param {Function} apiFunction - Método del ApiClient a ejecutar
 * @param {object} options
 * @param {string} [options.successMessage] - Mensaje de éxito para notificación
 * @param {string} [options.errorMessage] - Mensaje de error personalizado
 * @param {boolean} [options.showNotification=true] - Mostrar notificación en error
 */
export default function useApiCall(apiFunction, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { notify } = useApp();

  const execute = useCallback(
    async (...args) => {
      setLoading(true);
      setError(null);

      const result = await apiFunction(...args);

      if (result.error) {
        const msg = options.errorMessage || result.error;
        setError(msg);
        if (options.showNotification !== false) {
          notify('error', msg);
        }
        setLoading(false);
        return { data: null, error: msg };
      }

      setData(result.data);
      if (options.successMessage) {
        notify('success', options.successMessage);
      }
      setLoading(false);
      return { data: result.data, error: null };
    },
    [apiFunction, notify, options.successMessage, options.errorMessage, options.showNotification]
  );

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return { data, loading, error, execute, reset };
}
