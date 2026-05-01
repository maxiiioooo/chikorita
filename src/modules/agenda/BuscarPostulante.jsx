// ============================================================
// BuscarPostulante.jsx — Búsqueda de postulante por RUT
// ============================================================
import { useState } from 'react';
import { useApp } from '../../core/AppStore';
import ApiClient from '../../core/ApiClient';
import { Card, Button, Input, Badge, Accordion } from '../../shared/components';
import { Spinner } from '../../shared/components/Spinner';
import { cleanRut, formatRut } from '../../shared/utils/formatRut';
import { formatFecha } from '../../shared/utils/formatFecha';
import { Search, FileText, User } from 'lucide-react';

export default function BuscarPostulante() {
  const { setRutActivo, notify } = useApp();
  const [rut, setRut] = useState('');
  const [loading, setLoading] = useState(false);
  const [postulante, setPostulante] = useState(null);

  const handleBuscar = async () => {
    if (!rut.trim()) return;
    setLoading(true);
    const result = await ApiClient.getInforme(cleanRut(rut));
    if (result.error) {
      notify('error', 'Error al buscar postulante: ' + result.error);
      setPostulante(null);
    } else {
      setPostulante(result.data);
    }
    setLoading(false);
  };

  const irAInforme = () => {
    setRutActivo(cleanRut(rut));
    window.location.href = '/informes';
  };

  const historial = postulante?.historial || [];
  const aprobados = historial.filter(e => e.resultado?.toLowerCase() === 'aprobado').length;
  const reprobados = historial.filter(e => e.resultado?.toLowerCase() === 'reprobado').length;

  return (
    <div className="space-y-5">
      <Card title="Buscar Postulante" subtitle="Ingrese el RUT para ver su perfil y estado">
        <div className="flex flex-col sm:flex-row gap-3 mt-2">
          <Input
            placeholder="Ej: 12345678-9"
            value={rut}
            onChange={(e) => setRut(formatRut(e.target.value))}
            icon={Search}
            className="flex-1"
            maxLength={12}
            onKeyDown={(e) => e.key === 'Enter' && handleBuscar()}
          />
          <Button onClick={handleBuscar} loading={loading} icon={Search} className="w-full sm:w-auto">
            Buscar
          </Button>
        </div>
      </Card>

      {loading && (
        <div className="flex justify-center py-8">
          <Spinner size="lg" />
        </div>
      )}

      {postulante && !loading && (
        <Card className="animate-slide-in-up">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent-blue/10 flex items-center justify-center flex-shrink-0">
              <User className="w-6 h-6 text-accent-blue" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-100">
                {postulante.nombre} {postulante.apellidos}
              </h3>
              <p className="text-sm text-gray-500 font-mono">{formatRut(postulante.rut)}</p>

              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="p-3 rounded-lg bg-dark-bg border border-dark-border text-center">
                  <p className="text-2xl font-bold text-gray-200">{historial.length}</p>
                  <p className="text-xs text-gray-500">Total exámenes</p>
                </div>
                <div className="p-3 rounded-lg bg-dark-bg border border-dark-border text-center">
                  <p className="text-2xl font-bold text-emerald-400">{aprobados}</p>
                  <p className="text-xs text-gray-500">Aprobados</p>
                </div>
                <div className="p-3 rounded-lg bg-dark-bg border border-dark-border text-center">
                  <p className="text-2xl font-bold text-red-400">{reprobados}</p>
                  <p className="text-xs text-gray-500">Reprobados</p>
                </div>
              </div>

              <div className="mt-4">
                <Button variant="secondary" icon={FileText} onClick={irAInforme}>
                  Ver Informe Completo
                </Button>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
