// ============================================================
// HorasExtras.jsx — CRUD de horas extras con tabla y total
// ============================================================
import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../../core/AppStore';
import ApiClient from '../../core/ApiClient';
import { Card, Button, Input, Table, Modal, Accordion } from '../../shared/components';
import { Spinner } from '../../shared/components/Spinner';
import { formatFecha } from '../../shared/utils/formatFecha';
import { Plus, Trash2, Clock } from 'lucide-react';
import { format, startOfMonth } from 'date-fns';

export default function HorasExtras() {
  const { notify } = useApp();
  const [registros, setRegistros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Form
  const [fecha, setFecha] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [horas, setHoras] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const cargar = useCallback(async () => {
    setLoading(true);
    const mesInicio = format(startOfMonth(new Date()), 'yyyy-MM-dd');
    const result = await ApiClient.listarHorasExtras(mesInicio);
    if (result.error) {
      notify('error', 'Error al cargar horas extras');
      setRegistros([]);
    } else {
      setRegistros(Array.isArray(result.data) ? result.data : []);
    }
    setLoading(false);
  }, [notify]);

  useEffect(() => { cargar(); }, [cargar]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fecha || !horas) { notify('warning', 'Complete fecha y horas'); return; }
    setSubmitting(true);
    const result = await ApiClient.crearHoraExtra({ fecha, horas: parseFloat(horas), descripcion });
    if (result.error) {
      notify('error', 'Error al registrar: ' + result.error);
    } else {
      notify('success', 'Hora extra registrada');
      setHoras(''); setDescripcion('');
      cargar();
    }
    setSubmitting(false);
  };

  const handleEliminar = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const result = await ApiClient.eliminarHoraExtra(deleteTarget.id);
    if (result.error) {
      notify('error', 'Error al eliminar: ' + result.error);
    } else {
      notify('success', 'Registro eliminado');
      cargar();
    }
    setDeleteTarget(null);
    setDeleting(false);
  };

  const totalHoras = registros.reduce((sum, r) => sum + (parseFloat(r.horas) || 0), 0);

  const columns = [
    { label: 'Fecha', key: 'fecha', render: (val) => <span className="text-gray-300">{formatFecha(val)}</span> },
    { label: 'Horas', key: 'horas', render: (val) => <span className="font-mono font-semibold text-accent-blue">{parseFloat(val).toFixed(1)}</span> },
    { label: 'Descripción', key: 'descripcion', render: (val) => <span className="text-gray-400">{val || '—'}</span> },
    { label: '', key: '_action', render: (_, row) => (
      <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); setDeleteTarget(row); }}>
        <Trash2 className="w-4 h-4 text-red-400" />
      </Button>
    )},
  ];

  return (
    <div className="space-y-5">
      <Card title="Registrar Hora Extra" subtitle="Ingrese fecha y cantidad de horas">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row sm:flex-wrap gap-4 items-end">
          <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4">
            <Input label="Fecha" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className="w-full sm:w-40" />
            <Input label="Horas" type="number" step="0.5" min="0.5" max="24" placeholder="2.5" value={horas} onChange={(e) => setHoras(e.target.value)} className="w-full sm:w-28" />
          </div>
          <Input label="Descripción" placeholder="Detalle opcional" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} className="w-full sm:flex-1 sm:min-w-[200px]" maxLength={100} />
          <Button type="submit" icon={Plus} loading={submitting} className="w-full sm:w-auto mt-2 sm:mt-0">Agregar</Button>
        </form>
      </Card>

      <Card>
        {loading ? (
          <div className="flex justify-center py-8"><Spinner size="lg" /></div>
        ) : (
          <>
            <Table columns={columns} data={registros} emptyMessage="No hay registros este mes" />
            {registros.length > 0 && (
              <div className="flex items-center justify-end gap-2 mt-4 pt-4 border-t border-dark-border">
                <Clock className="w-4 h-4 text-accent-blue" />
                <span className="text-sm text-gray-400">Total del mes:</span>
                <span className="text-lg font-bold text-accent-blue font-mono">{totalHoras.toFixed(1)}h</span>
              </div>
            )}
          </>
        )}
      </Card>

      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Confirmar Eliminación" size="sm"
        footer={<><Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancelar</Button><Button variant="danger" onClick={handleEliminar} loading={deleting}>Eliminar</Button></>}>
        <p className="text-sm text-gray-300">¿Está seguro de eliminar este registro de hora extra?</p>
      </Modal>
    </div>
  );
}
