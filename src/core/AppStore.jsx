// ============================================================
// AppStore.jsx — Estado global con Context API + useReducer
// ============================================================
import { createContext, useContext, useReducer, useCallback, useRef } from 'react';

/** Estado inicial de la aplicación */
const initialState = {
  rutActivo: null,
  fechaActiva: new Date(),
  notificaciones: [],
};

// ============================================================
// Reducer
// ============================================================
const ACTIONS = {
  SET_RUT: 'SET_RUT',
  SET_FECHA: 'SET_FECHA',
  ADD_NOTIFICATION: 'ADD_NOTIFICATION',
  REMOVE_NOTIFICATION: 'REMOVE_NOTIFICATION',
};

function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_RUT:
      return { ...state, rutActivo: action.payload };
    case ACTIONS.SET_FECHA:
      return { ...state, fechaActiva: action.payload };
    case ACTIONS.ADD_NOTIFICATION:
      return {
        ...state,
        notificaciones: [...state.notificaciones, action.payload],
      };
    case ACTIONS.REMOVE_NOTIFICATION:
      return {
        ...state,
        notificaciones: state.notificaciones.filter(
          (n) => n.id !== action.payload
        ),
      };
    default:
      return state;
  }
}

// ============================================================
// Context
// ============================================================
const AppContext = createContext(null);

/** Provider del estado global — envuelve toda la app */
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const counterRef = useRef(0);

  const setRutActivo = useCallback((rut) => {
    dispatch({ type: ACTIONS.SET_RUT, payload: rut });
  }, []);

  const setFechaActiva = useCallback((fecha) => {
    dispatch({ type: ACTIONS.SET_FECHA, payload: fecha });
  }, []);

  /**
   * Agrega una notificación con auto-dismiss
   * @param {'success'|'error'|'warning'|'info'} tipo
   * @param {string} mensaje
   * @param {number} duracion - ms antes de auto-remover (default 5000)
   */
  const notify = useCallback((tipo, mensaje, duracion = 5000) => {
    const id = ++counterRef.current;
    dispatch({
      type: ACTIONS.ADD_NOTIFICATION,
      payload: { id, tipo, mensaje, createdAt: Date.now() },
    });

    if (duracion > 0) {
      setTimeout(() => {
        dispatch({ type: ACTIONS.REMOVE_NOTIFICATION, payload: id });
      }, duracion);
    }
  }, []);

  const removeNotification = useCallback((id) => {
    dispatch({ type: ACTIONS.REMOVE_NOTIFICATION, payload: id });
  }, []);

  const value = {
    ...state,
    setRutActivo,
    setFechaActiva,
    notify,
    removeNotification,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

/**
 * Hook para consumir el estado global
 * @returns {object} Estado y acciones del AppStore
 */
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp debe usarse dentro de <AppProvider>');
  }
  return context;
}
