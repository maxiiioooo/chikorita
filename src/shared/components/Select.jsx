// ============================================================
// Select.jsx — Dropdown Neón
// ============================================================
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function Select({
  label,
  options = [],
  error,
  placeholder = 'Seleccionar...',
  className = '',
  id,
  ...props
}) {
  const [focused, setFocused] = useState(false);
  const selectId = id || `select-${label?.toLowerCase().replace(/\s/g, '-')}`;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={selectId}
          className={`text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${focused ? 'text-accent-cyan' : 'text-gray-400'
            }`}
        >
          {label}
        </label>
      )}
      <div className="relative group">
        <select
          id={selectId}
          className={`
            w-full bg-dark-surface/80 backdrop-blur-md border rounded-xl px-4 py-3 text-sm text-white
            outline-none appearance-none cursor-pointer transition-all duration-300 pr-11 shadow-inner
            ${error
              ? 'border-accent-pink/50 focus:border-accent-pink focus:shadow-[0_0_15px_rgba(255,8,68,0.3)]'
              : 'border-white/10 focus:border-accent-cyan focus:shadow-[0_0_15px_rgba(0,255,200,0.2)] hover:border-white/20'
            }
          `}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...props}
        >
          <option value="" disabled className="text-gray-500 bg-[#141423]">
            {placeholder}
          </option>
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              className="bg-[#141423] text-gray-200"
            >
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className={`absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none transition-transform duration-300 ${focused ? 'text-accent-cyan rotate-180' : 'text-gray-500'}`} />
      </div>
      {error && <p className="text-xs text-accent-pink font-medium">{error}</p>}
    </div>
  );
}
