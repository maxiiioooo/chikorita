// ============================================================
// Card.jsx — Superficie Neón Glassmorphism
// ============================================================

export default function Card({
  children,
  title,
  subtitle,
  actions,
  className = '',
  hoverable = false,
  ...props
}) {
  return (
    <div
      className={`
        glass-surface relative overflow-hidden group
        transition-all duration-500
        ${hoverable ? 'hover:border-accent-cyan/40 hover:shadow-2xl hover:-translate-y-1' : ''}
        ${className}
      `}
      {...props}
    >
      {/* Decorative gradient orb for glow */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-gradient-blue rounded-full filter blur-[50px] opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity duration-500" />

      {(title || actions) && (
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5 relative z-10">
          <div>
            {title && (
              <h3 className="text-lg font-bold text-white tracking-wide">{title}</h3>
            )}
            {subtitle && (
              <p className="text-xs font-medium text-accent-cyan mt-1">{subtitle}</p>
            )}
          </div>
          {actions && <div className="flex items-center gap-3">{actions}</div>}
        </div>
      )}
      <div className="p-6 relative z-10">{children}</div>
    </div>
  );
}
