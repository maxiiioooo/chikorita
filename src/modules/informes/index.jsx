// ============================================================
// Módulo Informes — Wrapper principal
// ============================================================
import { useState } from 'react';
import { useApp } from '../../core/AppStore';
import ApiClient from '../../core/ApiClient';
import { Card, Button, Input } from '../../shared/components';
import { Spinner } from '../../shared/components/Spinner';
import TablaHistorial from './TablaHistorial.jsx';
import ExportActions from './ExportActions.jsx';
import { cleanRut, formatRut } from '../../shared/utils/formatRut';
import { Search, FileText } from 'lucide-react';

export default function InformesModule() {
  const { rutActivo, notify } = useApp();
  const [rut, setRut] = useState(rutActivo || '');
  const [fechaDesde, setFechaDesde] = useState('');
  const [fechaHasta, setFechaHasta] = useState('');
  const [loading, setLoading] = useState(false);
  const [informe, setInforme] = useState(null);

  const handleBuscar = async () => {
    if (!rut.trim()) { notify('warning', 'Ingrese un RUT para buscar'); return; }
    setLoading(true);
    const result = await ApiClient.getInforme(cleanRut(rut));
    if (result.error) {
      notify('error', 'Error al cargar informe: ' + result.error);
      setInforme(null);
    } else {
      setInforme(result.data);
    }
    setLoading(false);
  };

  // Filtrar historial por fechas si se proporcionan
  const historialFiltrado = () => {
    if (!informe?.historial) return [];
    let data = informe.historial;
    if (fechaDesde) data = data.filter(e => e.fecha >= fechaDesde);
    if (fechaHasta) data = data.filter(e => e.fecha <= fechaHasta);
    return data;
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-8 relative">
        <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-blue inline-block drop-shadow-[0_0_15px_rgba(0,242,254,0.3)]">
          Informes
        </h1>
        <p className="text-sm text-accent-cyan mt-1 font-medium tracking-wide uppercase">
          Historial completo y exportación de datos
        </p>
      </div>

      <Card title="Filtros de Búsqueda" subtitle="Busque por RUT y rango de fechas" className="mb-6">
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 items-end">
          <Input label="RUT" placeholder="12.345.678-9" value={rut} onChange={(e) => setRut(formatRut(e.target.value))}
            icon={Search} className="w-full sm:flex-1 sm:min-w-[200px]" maxLength={12}
            onKeyDown={(e) => e.key === 'Enter' && handleBuscar()} />
          <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4">
            <Input label="Desde" type="date" value={fechaDesde} onChange={(e) => setFechaDesde(e.target.value)} className="w-full sm:w-40" />
            <Input label="Hasta" type="date" value={fechaHasta} onChange={(e) => setFechaHasta(e.target.value)} className="w-full sm:w-40" />
          </div>
          <Button onClick={handleBuscar} loading={loading} icon={Search} className="w-full sm:w-auto mt-2 sm:mt-0">Buscar</Button>
        </div>
      </Card>

      {loading && <div className="flex justify-center py-12"><Spinner size="lg" /></div>}

      {informe && !loading && (
        <div className="space-y-5 animate-slide-in-up">
          <ExportActions informe={informe} historial={historialFiltrado()} />
          <TablaHistorial informe={informe} historial={historialFiltrado()} />
        </div>
      )}
    </div>
  );
}
