// ============================================================
// Table.jsx — Tabla Neon Glassmorphism
// ============================================================
import { FileX } from 'lucide-react';

export default function Table({
  columns = [],
  data = [],
  onRowClick,
  emptyMessage = 'No se encontraron registros',
  className = '',
}) {
  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-500 animate-fade-in glass-surface">
        <FileX className="w-12 h-12 mb-3 text-gray-600" />
        <p className="text-sm font-medium">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-x-auto rounded-xl border border-white/5 shadow-lg bg-[#0e0e1a]/80 backdrop-blur-md ${className}`}>
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="bg-dark-surface/60 border-b border-white/10">
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-5 py-4 text-xs font-bold text-accent-cyan uppercase tracking-widest whitespace-nowrap"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr
              key={row.id || idx}
              onClick={() => onRowClick?.(row)}
              className={`
                border-b border-white/5 transition-all duration-300 animate-fade-in
                ${idx % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.02]'}
                ${onRowClick ? 'cursor-pointer hover:bg-white/10 hover:shadow-[inset_4px_0_0_0_#00f2fe]' : 'hover:bg-white/5'}
              `}
              style={{ animationDelay: `${idx * 40}ms` }}
            >
              {columns.map((col) => (
                <td key={col.key} className="px-5 py-4 text-gray-200 whitespace-nowrap font-medium">
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
