// ============================================================
// RegistrarResultado.jsx — Modal para registrar resultado de examen
// ============================================================
import { useState } from 'react';
import { useApp } from '../../core/AppStore';
import ApiClient from '../../core/ApiClient';
import { Modal, Button } from '../../shared/components';
import { formatRut } from '../../shared/utils/formatRut';
import { CheckCircle, XCircle } from 'lucide-react';

export default function RegistrarResultado({ isOpen, onClose, examen, onSuccess }) {
  const { notify } = useApp();
  const [resultado, setResultado] = useState(null);
  const [confirmando, setConfirmando] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSeleccionar = (res) => {
    setResultado(res);
    setConfirmando(true);
  };

  const handleConfirmar = async () => {
    if (!examen || !resultado) return;
    setSubmitting(true);
    const result = await ApiClient.registrarResultado({
      id: examen.id,
      rut: examen.rut,
      resultado,
    });
    if (result.error) {
      notify('error', 'Error al registrar resultado: ' + result.error);
    } else {
      notify('success', `Resultado registrado: ${resultado}`);
      setResultado(null);
      setConfirmando(false);
      onSuccess?.();
    }
    setSubmitting(false);
  };

  const handleClose = () => {
    setResultado(null);
    setConfirmando(false);
    onClose?.();
  };

  if (!examen) return null;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Registrar Resultado" size="sm">
      <div className="space-y-4">
        {/* Datos del examen */}
        <div className="p-3 rounded-lg bg-dark-bg border border-dark-border text-sm space-y-1">
          <p className="text-gray-400">RUT: <span className="text-gray-200 font-mono">{formatRut(examen.rut)}</span></p>
          <p className="text-gray-400">Nombre: <span className="text-gray-200">{examen.nombre_completo || `${examen.nombre || ''} ${examen.apellidos || ''}`}</span></p>
          <p className="text-gray-400">Tipo: <span className="text-gray-200 capitalize">{examen.tipo_examen}</span></p>
          <p className="text-gray-400">Clase: <span className="text-gray-200">{examen.clase_licencia}</span></p>
        </div>

        {!confirmando ? (
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => handleSeleccionar('aprobado')}
              className="flex flex-col items-center gap-2 p-5 rounded-xl border-2 border-dark-border hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group">
              <CheckCircle className="w-10 h-10 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-semibold text-emerald-400">Aprobado</span>
            </button>
            <button onClick={() => handleSeleccionar('reprobado')}
              className="flex flex-col items-center gap-2 p-5 rounded-xl border-2 border-dark-border hover:border-red-500/50 hover:bg-red-500/5 transition-all group">
              <XCircle className="w-10 h-10 text-red-400 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-semibold text-red-400">Reprobado</span>
            </button>
          </div>
        ) : (
          <div className="text-center space-y-4 animate-fade-in">
            <p className="text-sm text-gray-300">
              ¿Confirmar resultado <span className={`font-bold ${resultado === 'aprobado' ? 'text-emerald-400' : 'text-red-400'}`}>{resultado.toUpperCase()}</span>?
            </p>
            <div className="flex gap-3 justify-center">
              <Button variant="ghost" onClick={() => setConfirmando(false)}>Cancelar</Button>
              <Button variant={resultado === 'aprobado' ? 'success' : 'danger'} onClick={handleConfirmar} loading={submitting}>
                Confirmar
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
