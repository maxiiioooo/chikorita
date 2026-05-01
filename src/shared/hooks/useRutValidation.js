// ============================================================
// useRutValidation.js — Hook para validar RUT contra la API
// ============================================================
import { useState, useCallback } from 'react';
import ApiClient from '../../core/ApiClient';
import { cleanRut } from '../utils/formatRut';

/**
 * Hook para validar RUT al blur del campo
 * Retorna estado de validación, datos del postulante, y función validar
 */
export default function useRutValidation() {
  const [estado, setEstado] = useState(null); // libre, bloqueado, pendiente_practico, no_registrado
  const [datos, setDatos] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const validar = useCallback(async (rut) => {
    const rutLimpio = cleanRut(rut);
    if (!rutLimpio || rutLimpio.length < 3) {
      setEstado(null);
      setDatos(null);
      return;
    }

    setLoading(true);
    setError(null);

    const result = await ApiClient.validarRut(rutLimpio);

    if (result.error) {
      setError(result.error);
      setEstado(null);
      setDatos(null);
    } else {
      setEstado(result.data.estado);
      setDatos(result.data);
      setError(null);
    }

    setLoading(false);
    return result;
  }, []);

  const reset = useCallback(() => {
    setEstado(null);
    setDatos(null);
    setLoading(false);
    setError(null);
  }, []);

  return { estado, datos, loading, error, validar, reset };
}
