// ============================================================
// AgendaHoy.jsx — Tabla de exámenes del día con acciones
// ============================================================
import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../../core/AppStore';
import ApiClient from '../../core/ApiClient';
import { Table, Badge, Button, Card } from '../../shared/components';
import { Spinner } from '../../shared/components/Spinner';
import RegistrarResultado from './RegistrarResultado.jsx';
import { formatFechaLarga, toApiDate } from '../../shared/utils/formatFecha';
import { formatRut } from '../../shared/utils/formatRut';
import { RESULTADO_COLORS, TIPO_EXAMEN_COLORS } from '../../core/constants';
import { CalendarDays, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

export default function AgendaHoy() {
  const { fechaActiva, setFechaActiva, notify } = useApp();
  const [examenes, setExamenes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [examenSeleccionado, setExamenSeleccionado] = useState(null);

  const cargarAgenda = useCallback(async () => {
    setLoading(true);
    const fecha = toApiDate(fechaActiva);
    const result = await ApiClient.getAgendaDelDia(fecha);
    if (result.error) {
      notify('error', 'Error al cargar la agenda: ' + result.error);
      setExamenes([]);
    } else {
      setExamenes(Array.isArray(result.data) ? result.data : []);
    }
    setLoading(false);
  }, [fechaActiva, notify]);

  useEffect(() => {
    cargarAgenda();
  }, [cargarAgenda]);

  const cambiarDia = (offset) => {
    const nuevaFecha = new Date(fechaActiva);
    nuevaFecha.setDate(nuevaFecha.getDate() + offset);
    setFechaActiva(nuevaFecha);
  };

  const abrirRegistro = (examen) => {
    setExamenSeleccionado(examen);
    setModalOpen(true);
  };

  const onResultadoRegistrado = () => {
    setModalOpen(false);
    setExamenSeleccionado(null);
    cargarAgenda();
  };

  const columns = [
    {
      label: 'Hora',
      key: 'hora',
      render: (val) => (
        <span className="font-mono text-gray-200 font-medium">{val || '—'}</span>
      ),
    },
    {
      label: 'RUT',
      key: 'rut',
      render: (val) => (
        <span className="font-mono text-gray-300">{formatRut(val)}</span>
      ),
    },
    {
      label: 'Nombre',
      key: 'nombre_completo',
      render: (val, row) => (
        <span className="text-gray-200">
          {val || `${row.nombre || ''} ${row.apellidos || ''}`.trim() || '—'}
        </span>
      ),
    },
    {
      label: 'Clase',
      key: 'clase_licencia',
      render: (val) => (
        <Badge color="blue" size="sm">{val || '—'}</Badge>
      ),
    },
    {
      label: 'Tipo',
      key: 'tipo_examen',
      render: (val) => {
        const colors = TIPO_EXAMEN_COLORS[val] || {};
        return (
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${colors.bg || ''} ${colors.text || ''}`}>
            {val === 'teorico' ? 'Teórico' : val === 'practico' ? 'Práctico' : val || '—'}
          </span>
        );
      },
    },
    {
      label: 'Resultado',
      key: 'resultado',
      render: (val) => {
        const colorKey = val?.toLowerCase() || 'pendiente';
        const colorMap = {
          pendiente: 'yellow',
          aprobado: 'green',
          reprobado: 'red',
        };
        return (
          <Badge color={colorMap[colorKey] || 'gray'} dot size="sm">
            {val ? val.charAt(0).toUpperCase() + val.slice(1) : 'Pendiente'}
          </Badge>
        );
      },
    },
    {
      label: 'Acción',
      key: '_action',
      render: (_, row) => {
        const resultado = row.resultado?.toLowerCase();
        if (resultado === 'pendiente' || !resultado) {
          return (
            <Button
              size="sm"
              variant="secondary"
              onClick={(e) => {
                e.stopPropagation();
                abrirRegistro(row);
              }}
            >
              Registrar
            </Button>
          );
        }
        return null;
      },
    },
  ];

  return (
    <>
      <Card>
        {/* Cabecera con fecha y controles */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <CalendarDays className="w-5 h-5 text-accent-blue" />
            <div>
              <h2 className="text-lg font-semibold text-gray-100 capitalize">
                {formatFechaLarga(fechaActiva)}
              </h2>
              <p className="text-xs text-gray-500">
                {examenes.length} examen{examenes.length !== 1 ? 'es' : ''} programado{examenes.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => cambiarDia(-1)}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFechaActiva(new Date())}
            >
              Hoy
            </Button>
            <Button variant="ghost" size="sm" onClick={() => cambiarDia(1)}>
              <ChevronRight className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={RefreshCw}
              onClick={cargarAgenda}
              loading={loading}
            >
              Actualizar
            </Button>
          </div>
        </div>

        {/* Tabla */}
        {loading ? (
          <div className="flex justify-center py-12">
            <Spinner size="lg" />
          </div>
        ) : (
          <Table
            columns={columns}
            data={examenes}
            emptyMessage="No hay exámenes programados para este día"
          />
        )}
      </Card>

      {/* Modal registrar resultado */}
      <RegistrarResultado
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        examen={examenSeleccionado}
        onSuccess={onResultadoRegistrado}
      />
    </>
  );
}
