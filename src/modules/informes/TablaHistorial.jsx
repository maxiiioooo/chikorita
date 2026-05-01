// ============================================================
// TablaHistorial.jsx — Tabla con historial y resumen estadístico
// ============================================================
import { Table, Badge, Card } from '../../shared/components';
import { formatFecha } from '../../shared/utils/formatFecha';
import { formatRut } from '../../shared/utils/formatRut';
import { TrendingUp, Award, XCircle, BarChart3 } from 'lucide-react';

export default function TablaHistorial({ informe, historial = [] }) {
  const total = historial.length;
  const aprobados = historial.filter(e => e.resultado?.toLowerCase() === 'aprobado').length;
  const reprobados = historial.filter(e => e.resultado?.toLowerCase() === 'reprobado').length;
  const tasa = total > 0 ? Math.round((aprobados / total) * 100) : 0;

  const stats = [
    { label: 'Total', value: total, icon: BarChart3, color: 'text-accent-blue' },
    { label: 'Aprobados', value: aprobados, icon: Award, color: 'text-emerald-400' },
    { label: 'Reprobados', value: reprobados, icon: XCircle, color: 'text-red-400' },
    { label: 'Tasa Aprobación', value: `${tasa}%`, icon: TrendingUp, color: tasa >= 50 ? 'text-emerald-400' : 'text-red-400' },
  ];

  const columns = [
    { label: 'Fecha', key: 'fecha', render: (val) => <span className="text-gray-300">{formatFecha(val)}</span> },
    { label: 'Tipo', key: 'tipo_examen', render: (val) => (
      <Badge color={val === 'teorico' ? 'blue' : 'violet'} size="sm">{val === 'teorico' ? 'Teórico' : 'Práctico'}</Badge>
    )},
    { label: 'Clase', key: 'clase_licencia', render: (val) => <Badge color="blue" size="sm">{val}</Badge> },
    { label: 'Resultado', key: 'resultado', render: (val) => {
      const c = val?.toLowerCase();
      const colorMap = { aprobado: 'green', reprobado: 'red', pendiente: 'yellow' };
      return <Badge color={colorMap[c] || 'gray'} dot size="sm">{val || 'Pendiente'}</Badge>;
    }},
  ];

  return (
    <div className="space-y-5">
      {/* Stats cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="p-4 rounded-xl bg-dark-surface border border-dark-border">
            <div className="flex items-center gap-2 mb-2">
              <Icon className={`w-4 h-4 ${color}`} />
              <span className="text-xs text-gray-500">{label}</span>
            </div>
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Postulante info */}
      {informe && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-dark-surface border border-dark-border">
          <span className="text-sm text-gray-400">Postulante:</span>
          <span className="text-sm font-semibold text-gray-200">{informe.nombre} {informe.apellidos}</span>
          <span className="text-sm font-mono text-gray-500">{formatRut(informe.rut)}</span>
        </div>
      )}

      {/* Tabla */}
      <div id="tabla-historial">
        <Table columns={columns} data={historial} emptyMessage="No hay registros en el historial" />
      </div>
    </div>
  );
}
