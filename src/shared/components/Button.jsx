// ============================================================
// Button.jsx — Botón Neon con animaciones fluidas
// ============================================================
import { Loader2 } from 'lucide-react';

const variants = {
  primary:
    'bg-gradient-blue text-white shadow-lg glow-blue hover:brightness-110 border border-white/10',
  secondary:
    'bg-dark-surface/80 backdrop-blur-md hover:bg-dark-hover text-gray-200 border border-white/10 hover:border-accent-cyan/50 hover:shadow-lg',
  danger:
    'bg-gradient-pink text-white shadow-lg glow-pink hover:brightness-110 border border-white/10',
  ghost:
    'bg-transparent hover:bg-white/5 text-gray-400 hover:text-white',
  success:
    'bg-gradient-cyber text-gray-900 shadow-lg glow-blue hover:brightness-110 border border-white/10',
};

const sizes = {
  sm: 'px-4 py-1.5 text-xs gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-8 py-3.5 text-base gap-3',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  loading = false,
  disabled = false,
  className = '',
  ...props
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      className={`
        inline-flex items-center justify-center font-bold rounded-full tracking-wide
        transition-all duration-300 ease-out relative overflow-hidden
        ${variants[variant]}
        ${sizes[size]}
        ${isDisabled ? 'opacity-50 cursor-not-allowed grayscale-[50%]' : 'hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]'}
        ${className}
      `}
      disabled={isDisabled}
      {...props}
    >
      {/* Light sweep effect on hover */}
      {!isDisabled && (
        <div className="absolute inset-0 -translate-x-full hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
      )}

      {loading ? (
        <Loader2 className="w-[18px] h-[18px] animate-spin relative z-10" />
      ) : Icon ? (
        <Icon className="w-[18px] h-[18px] relative z-10" />
      ) : null}
      <span className="relative z-10">{children}</span>
    </button>
  );
}
