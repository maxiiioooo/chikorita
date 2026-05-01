// ============================================================
// TodoList.jsx — CRUD de tareas con filtros y prioridades
// ============================================================
import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../../core/AppStore';
import ApiClient from '../../core/ApiClient';
import { Card, Button, Input, Select, Badge, Modal, Accordion } from '../../shared/components';
import { Spinner } from '../../shared/components/Spinner';
import { PRIORIDADES, ESTADOS_TAREA } from '../../core/constants';
import { formatFecha } from '../../shared/utils/formatFecha';
import { Plus, Trash2, Check, Filter } from 'lucide-react';

export default function TodoList() {
  const { notify } = useApp();
  const [tareas, setTareas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Filtros
  const [filtroEstado, setFiltroEstado] = useState('todas');
  const [filtroPrioridad, setFiltroPrioridad] = useState('todas');

  // Form
  const [titulo, setTitulo] = useState('');
  const [prioridad, setPrioridad] = useState('media');
  const [fechaVencimiento, setFechaVencimiento] = useState('');

  const cargar = useCallback(async () => {
    setLoading(true);
    const result = await ApiClient.listarTareas();
    if (result.error) {
      notify('error', 'Error al cargar tareas');
      setTareas([]);
    } else {
      setTareas(Array.isArray(result.data) ? result.data : []);
    }
    setLoading(false);
  }, [notify]);

  useEffect(() => { cargar(); }, [cargar]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!titulo.trim()) { notify('warning', 'Ingrese un título'); return; }
    setSubmitting(true);
    const result = await ApiClient.crearTarea({ titulo, prioridad, fecha_vencimiento: fechaVencimiento || null });
    if (result.error) {
      notify('error', 'Error al crear tarea: ' + result.error);
    } else {
      notify('success', 'Tarea creada');
      setTitulo(''); setFechaVencimiento('');
      cargar();
    }
    setSubmitting(false);
  };

  const toggleCompletar = async (tarea) => {
    const nuevoEstado = tarea.estado === ESTADOS_TAREA.COMPLETADA ? ESTADOS_TAREA.PENDIENTE : ESTADOS_TAREA.COMPLETADA;
    const result = await ApiClient.actualizarTarea(tarea.id, nuevoEstado);
    if (result.error) {
      notify('error', 'Error al actualizar');
    } else {
      cargar();
    }
  };

  const handleEliminar = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const result = await ApiClient.eliminarTarea(deleteTarget.id);
    if (result.error) { notify('error', 'Error al eliminar'); }
    else { notify('success', 'Tarea eliminada'); cargar(); }
    setDeleteTarget(null);
    setDeleting(false);
  };

  const getPrioridadColor = (p) => {
    const found = PRIORIDADES.find(pr => pr.value === p);
    return found ? { bg: found.color.bg, text: found.color.text } : {};
  };

  const getBadgeColor = (p) => {
    const map = { urgente: 'red', alta: 'orange', media: 'blue', baja: 'gray' };
    return map[p] || 'gray';
  };

  const tareasFiltradas = tareas.filter(t => {
    if (filtroEstado !== 'todas' && t.estado !== filtroEstado) return false;
    if (filtroPrioridad !== 'todas' && t.prioridad !== filtroPrioridad) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <Card title="Nueva Tarea" subtitle="Agregue una tarea a su lista">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row sm:flex-wrap gap-4 items-end mt-2">
          <Input label="Título" placeholder="Descripción de la tarea" value={titulo} onChange={(e) => setTitulo(e.target.value)} className="w-full sm:flex-1 sm:min-w-[200px]" maxLength={100} />
          <div className="flex w-full sm:w-auto gap-4">
            <Select label="Prioridad" options={PRIORIDADES} value={prioridad} onChange={(e) => setPrioridad(e.target.value)} className="flex-1 sm:w-36" />
            <Input label="Vencimiento" type="date" value={fechaVencimiento} onChange={(e) => setFechaVencimiento(e.target.value)} className="flex-1 sm:w-40" />
          </div>
          <Button type="submit" icon={Plus} loading={submitting} className="w-full sm:w-auto mt-2 sm:mt-0">Crear</Button>
        </form>
      </Card>

      <Card>
        {/* Filtros */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4 sm:items-center">
          <div className="hidden sm:block"><Filter className="w-4 h-4 text-gray-500" /></div>
          <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}
            className="w-full sm:w-auto bg-dark-bg border border-dark-border rounded-lg px-3 py-2 sm:py-1.5 text-sm text-gray-300 outline-none">
            <option value="todas">Todos los estados</option>
            <option value="pendiente">Pendientes</option>
            <option value="completada">Completadas</option>
          </select>
          <select value={filtroPrioridad} onChange={(e) => setFiltroPrioridad(e.target.value)}
            className="w-full sm:w-auto bg-dark-bg border border-dark-border rounded-lg px-3 py-2 sm:py-1.5 text-sm text-gray-300 outline-none">
            <option value="todas">Todas las prioridades</option>
            {PRIORIDADES.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="flex justify-center py-8"><Spinner size="lg" /></div>
        ) : tareasFiltradas.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-sm">No hay tareas</div>
        ) : (
          <div className="space-y-2">
            {tareasFiltradas.map((tarea) => (
              <div key={tarea.id}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 animate-fade-in
                  ${tarea.estado === ESTADOS_TAREA.COMPLETADA ? 'bg-dark-bg/50 border-dark-border/30 opacity-60' : 'bg-dark-bg border-dark-border hover:border-gray-600'}`}>
                <button onClick={() => toggleCompletar(tarea)}
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0
                    ${tarea.estado === ESTADOS_TAREA.COMPLETADA ? 'bg-emerald-500 border-emerald-500' : 'border-gray-600 hover:border-accent-blue'}`}>
                  {tarea.estado === ESTADOS_TAREA.COMPLETADA && <Check className="w-3 h-3 text-white" />}
                </button>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm ${tarea.estado === ESTADOS_TAREA.COMPLETADA ? 'line-through text-gray-600' : 'text-gray-200'}`}>
                    {tarea.titulo}
                  </p>
                  {tarea.fecha_vencimiento && (
                    <p className="text-xs text-gray-500 mt-0.5">Vence: {formatFecha(tarea.fecha_vencimiento)}</p>
                  )}
                </div>
                <Badge color={getBadgeColor(tarea.prioridad)} size="sm">{tarea.prioridad}</Badge>
                <button onClick={() => setDeleteTarget(tarea)}
                  className="p-1.5 rounded-lg text-gray-600 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Eliminar Tarea" size="sm"
        footer={<><Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancelar</Button><Button variant="danger" onClick={handleEliminar} loading={deleting}>Eliminar</Button></>}>
        <p className="text-sm text-gray-300">¿Eliminar la tarea "{deleteTarget?.titulo}"?</p>
      </Modal>
    </div>
  );
}
