// ============================================================
// ExportActions.jsx — Botones de exportación PDF y CSV
// ============================================================
import { useState } from 'react';
import { Button } from '../../shared/components';
import { useApp } from '../../core/AppStore';
import { FileDown, FileSpreadsheet } from 'lucide-react';

export default function ExportActions({ informe, historial = [] }) {
  const { notify } = useApp();
  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingCsv, setExportingCsv] = useState(false);

  const exportarPDF = async () => {
    setExportingPdf(true);
    try {
      const html2canvas = (await import('html2canvas')).default;
      const jsPDF = (await import('jspdf')).default;

      const element = document.getElementById('tabla-historial');
      if (!element) { notify('error', 'No se encontró la tabla para exportar'); return; }

      const canvas = await html2canvas(element, { backgroundColor: '#0f1117', scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('l', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.setFillColor(15, 17, 23);
      pdf.rect(0, 0, pdfWidth, pdf.internal.pageSize.getHeight(), 'F');
      pdf.addImage(imgData, 'PNG', 0, 10, pdfWidth, pdfHeight);
      pdf.save(`informe_${informe?.rut || 'export'}.pdf`);
      notify('success', 'PDF exportado correctamente');
    } catch (err) {
      notify('error', 'Error al exportar PDF: ' + err.message);
    }
    setExportingPdf(false);
  };

  const exportarCSV = () => {
    setExportingCsv(true);
    try {
      const headers = ['Fecha', 'Tipo', 'Clase', 'Resultado'];
      const rows = historial.map(e => [e.fecha, e.tipo_examen, e.clase_licencia, e.resultado]);
      const csv = [headers, ...rows].map(row => row.join(',')).join('\n');

      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `historial_${informe?.rut || 'export'}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      notify('success', 'CSV exportado correctamente');
    } catch (err) {
      notify('error', 'Error al exportar CSV: ' + err.message);
    }
    setExportingCsv(false);
  };

  return (
    <div className="flex gap-3">
      <Button variant="secondary" icon={FileDown} onClick={exportarPDF} loading={exportingPdf}>
        Exportar PDF
      </Button>
      <Button variant="secondary" icon={FileSpreadsheet} onClick={exportarCSV} loading={exportingCsv}>
        Exportar CSV
      </Button>
    </div>
  );
}
