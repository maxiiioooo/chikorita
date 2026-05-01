// ============================================================
// NuevoExamen.jsx — Formulario para agendar un nuevo examen
// ============================================================
import { useState } from 'react';
import { useApp } from '../../core/AppStore.jsx';
import ApiClient from '../../core/ApiClient.js';
import { Card, Button, Input, Select } from '../../shared/components/index.js';
import { Spinner } from '../../shared/components/Spinner.jsx';
import useForm from '../../shared/hooks/useForm.js';
import useRutValidation from '../../shared/hooks/useRutValidation.js';
import { CLASES_LICENCIA, TIPOS_EXAMEN, ESTADOS_RUT } from '../../core/constants.js';
import { cleanRut, formatRut, validateRutFormat } from '../../shared/utils/formatRut.js';
import { toApiDate } from '../../shared/utils/formatFecha.js';
import { calcularDiasRestantes } from '../../shared/utils/calcularDiasRestantes.js';
import { UserPlus, CalendarPlus, ShieldCheck, ShieldX, ShieldAlert, UserX, Loader2 } from 'lucide-react';

export default function NuevoExamen() {
  const { notify } = useApp();
  const [submitting, setSubmitting] = useState(false);
  const [showCrearPostulante, setShowCrearPostulante] = useState(false);
  const [creandoPostulante, setCreandoPostulante] = useState(false);
  const rutValidation = useRutValidation();

  const tiposDisponibles = () => {
    if (rutValidation.estado === ESTADOS_RUT.LIBRE) return TIPOS_EXAMEN.filter(t => t.value === 'teorico');
    if (rutValidation.estado === ESTADOS_RUT.PENDIENTE_PRACTICO) return TIPOS_EXAMEN.filter(t => t.value === 'practico');
    return TIPOS_EXAMEN;
  };

  const validate = (values) => {
    const errors = {};
    if (!values.rut) errors.rut = 'RUT es requerido';
    else if (!validateRutFormat(values.rut)) errors.rut = 'Formato de RUT inválido';
    if (!values.clase_licencia) errors.clase_licencia = 'Seleccione clase de licencia';
    if (!values.tipo_examen) errors.tipo_examen = 'Seleccione tipo de examen';
    if (!values.fecha) errors.fecha = 'Seleccione una fecha';
    if (!values.hora) errors.hora = 'Ingrese la hora';
    return errors;
  };

  const form = useForm({ rut: '', clase_licencia: '', tipo_examen: '', fecha: toApiDate(new Date()), hora: '' }, validate);
  const postulanteForm = useForm({ nombre: '', apellidos: '' });

  const handleRutBlur = async (e) => {
    const rut = e.target.value;
    if (rut && rut.length >= 3) {
      setShowCrearPostulante(false);
      await rutValidation.validar(rut);
    }
  };

  const handleCrearPostulante = async () => {
    if (!postulanteForm.values.nombre || !postulanteForm.values.apellidos) {
      notify('warning', 'Complete nombre y apellidos'); return;
    }
    setCreandoPostulante(true);
    const result = await ApiClient.guardarPostulante({
      rut: cleanRut(form.values.rut),
      nombre: postulanteForm.values.nombre,
      apellidos: postulanteForm.values.apellidos,
    });
    if (result.error) { notify('error', 'Error: ' + result.error); }
    else { notify('success', 'Postulante creado'); setShowCrearPostulante(false); await rutValidation.validar(form.values.rut); }
    setCreandoPostulante(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.validate()) return;
    if (rutValidation.estado === ESTADOS_RUT.BLOQUEADO) { notify('error', 'RUT bloqueado'); return; }
    if (rutValidation.estado === ESTADOS_RUT.NO_REGISTRADO) { notify('warning', 'Registre al postulante primero'); setShowCrearPostulante(true); return; }
    setSubmitting(true);
    const result = await ApiClient.agendarExamen({
      rut: cleanRut(form.values.rut), clase_licencia: form.values.clase_licencia,
      tipo_examen: form.values.tipo_examen, fecha: form.values.fecha, hora: form.values.hora,
    });
    if (result.error) { notify('error', 'Error: ' + result.error); }
    else { notify('success', '¡Examen agendado!'); form.reset(); rutValidation.reset(); }
    setSubmitting(false);
  };

  const isBloqueado = rutValidation.estado === ESTADOS_RUT.BLOQUEADO;
  const isNoRegistrado = rutValidation.estado === ESTADOS_RUT.NO_REGISTRADO;

  return (
      <Card title="Agendar Nuevo Examen" subtitle="Complete los datos para registrar un examen">
        <form onSubmit={handleSubmit} className="space-y-5 mt-2">
          {/* Campo RUT */}
          <div>
            <Input label="RUT del Postulante" name="rut" placeholder="12.345.678-9"
              value={form.values.rut} onChange={(e) => form.handleChange({ target: { name: e.target.name, value: formatRut(e.target.value) } })} onBlur={handleRutBlur}
              error={form.errors.rut} disabled={isBloqueado} maxLength={12} />
  
            {rutValidation.loading && (
              <div className="flex items-center gap-2 mt-2 text-gray-400 text-sm animate-fade-in">
                <Loader2 className="w-4 h-4 animate-spin" /> Validando RUT...
              </div>
            )}
  
            {rutValidation.estado && !rutValidation.loading && (
              <div className="mt-3 animate-fade-in">
                {rutValidation.estado === ESTADOS_RUT.LIBRE && (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <div>
                      <p className="text-sm text-emerald-400 font-medium">
                        RUT habilitado — {rutValidation.datos?.nombre} {rutValidation.datos?.apellidos}
                      </p>
                      <p className="text-xs text-emerald-400/70">{rutValidation.datos?.mensaje}</p>
                    </div>
                  </div>
                )}
                {rutValidation.estado === ESTADOS_RUT.BLOQUEADO && (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20">
                    <ShieldX className="w-5 h-5 text-red-400" />
                    <div>
                      <p className="text-sm text-red-400 font-medium">RUT bloqueado — {rutValidation.datos?.nombre} {rutValidation.datos?.apellidos}</p>
                      {rutValidation.datos?.fecha_desbloqueo && (
                        <p className="text-xs text-red-400/70">Desbloqueo en {calcularDiasRestantes(rutValidation.datos.fecha_desbloqueo)} días</p>
                      )}
                    </div>
                  </div>
                )}
                {rutValidation.estado === ESTADOS_RUT.PENDIENTE_PRACTICO && (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                    <ShieldAlert className="w-5 h-5 text-yellow-400" />
                    <div>
                      <p className="text-sm text-yellow-400 font-medium">Pendiente práctico — {rutValidation.datos?.nombre} {rutValidation.datos?.apellidos}</p>
                      <p className="text-xs text-yellow-400/70">Solo puede rendir examen práctico</p>
                    </div>
                  </div>
                )}
                {rutValidation.estado === ESTADOS_RUT.NO_REGISTRADO && (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-500/10 border border-gray-500/20">
                    <UserX className="w-5 h-5 text-gray-400" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-400 font-medium">RUT no registrado</p>
                      <p className="text-xs text-gray-500">Debe crear al postulante primero</p>
                    </div>
                    <Button type="button" size="sm" variant="secondary" icon={UserPlus}
                      onClick={() => setShowCrearPostulante(true)}>Crear Postulante</Button>
                  </div>
                )}
              </div>
            )}
          </div>
  
          {/* Crear postulante inline */}
          {showCrearPostulante && isNoRegistrado && (
            <div className="p-4 rounded-xl bg-dark-hover/50 border border-dark-border animate-slide-in-up space-y-3">
              <h4 className="text-sm font-semibold text-gray-200 flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-accent-blue" /> Nuevo Postulante
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Nombre" name="nombre" placeholder="Juan"
                  value={postulanteForm.values.nombre} onChange={postulanteForm.handleChange} maxLength={50} />
                <Input label="Apellidos" name="apellidos" placeholder="Pérez López"
                  value={postulanteForm.values.apellidos} onChange={postulanteForm.handleChange} maxLength={50} />
              </div>
              <Button type="button" size="sm" onClick={handleCrearPostulante} loading={creandoPostulante} icon={UserPlus}>
                Guardar Postulante
              </Button>
            </div>
          )}
  
          {/* Campos del examen */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select label="Clase de Licencia" name="clase_licencia" options={CLASES_LICENCIA}
              value={form.values.clase_licencia} onChange={form.handleChange}
              error={form.errors.clase_licencia} disabled={isBloqueado} />
            <Select label="Tipo de Examen" name="tipo_examen" options={tiposDisponibles()}
              value={form.values.tipo_examen} onChange={form.handleChange}
              error={form.errors.tipo_examen} disabled={isBloqueado || isNoRegistrado} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Fecha" name="fecha" type="date" value={form.values.fecha}
              onChange={form.handleChange} error={form.errors.fecha} disabled={isBloqueado} />
            <Input label="Hora" name="hora" type="time" value={form.values.hora}
              onChange={form.handleChange} error={form.errors.hora} disabled={isBloqueado} />
          </div>
  
          <div className="flex justify-end pt-2">
            <Button type="submit" icon={CalendarPlus} loading={submitting}
              disabled={isBloqueado || isNoRegistrado}>Agendar Examen</Button>
          </div>
        </form>
      </Card>
  );
}
