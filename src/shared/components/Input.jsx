// ============================================================
// Input.jsx — Campo de texto Neón
// ============================================================
import { useState } from 'react';

export default function Input({
  label,
  error,
  helper,
  icon: Icon,
  className = '',
  id,
  ...props
}) {
  const [focused, setFocused] = useState(false);
  const inputId = id || `input-${label?.toLowerCase().replace(/\s/g, '-')}`;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className={`text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${focused ? 'text-accent-cyan' : 'text-gray-400'
            }`}
        >
          {label}
        </label>
      )}
      <div className="relative group">
        {Icon && (
          <Icon className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${focused ? 'text-accent-cyan' : 'text-gray-500'}`} />
        )}
        <input
          id={inputId}
          className={`
            w-full bg-dark-surface/80 backdrop-blur-md border rounded-xl px-4 py-3 text-sm text-white
            placeholder:text-gray-600 outline-none transition-all duration-300 shadow-inner
            ${Icon ? 'pl-11' : ''}
            ${error
              ? 'border-accent-pink/50 focus:border-accent-pink focus:shadow-[0_0_15px_rgba(255,8,68,0.3)]'
              : 'border-white/10 focus:border-accent-cyan focus:shadow-[0_0_15px_rgba(0,255,200,0.2)] hover:border-white/20'
            }
          `}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-accent-pink font-medium">{error}</p>}
      {helper && !error && <p className="text-xs text-gray-500">{helper}</p>}
    </div>
  );
}
