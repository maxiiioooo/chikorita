// ============================================================
// Badge.jsx — Etiqueta Neon Glowing
// ============================================================

const colorMap = {
  green: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-[0_0_10px_rgba(52,211,153,0.2)]',
  red: 'bg-accent-pink/10 text-accent-pink border border-accent-pink/30 shadow-[0_0_10px_rgba(255,8,68,0.2)]',
  yellow: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 shadow-[0_0_10px_rgba(250,204,21,0.2)]',
  blue: 'bg-accent-blue/10 text-accent-blue border border-accent-blue/30 shadow-[0_0_10px_rgba(0,242,254,0.2)]',
  orange: 'bg-orange-500/10 text-orange-400 border border-orange-500/30 shadow-[0_0_10px_rgba(249,115,22,0.2)]',
  gray: 'bg-gray-500/10 text-gray-400 border border-gray-500/30',
  violet: 'bg-accent-violet/10 text-accent-violet border border-accent-violet/30 shadow-[0_0_10px_rgba(161,140,209,0.2)]',
};

const dotColorMap = {
  green: 'bg-emerald-400 shadow-[0_0_5px_#34d399]',
  red: 'bg-accent-pink shadow-[0_0_5px_#ff0844]',
  yellow: 'bg-yellow-400 shadow-[0_0_5px_#facc15]',
  blue: 'bg-accent-blue shadow-[0_0_5px_#00f2fe]',
  orange: 'bg-orange-400 shadow-[0_0_5px_#f97316]',
  gray: 'bg-gray-400',
  violet: 'bg-accent-violet shadow-[0_0_5px_#a18cd1]',
};

const sizes = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-3 py-1 text-xs',
};

export default function Badge({
  children,
  color = 'gray',
  size = 'md',
  dot = false,
  className = '',
}) {
  return (
    <span
      className={`
        inline-flex items-center gap-2 font-bold rounded-full whitespace-nowrap tracking-wide uppercase
        backdrop-blur-sm
        ${colorMap[color] || colorMap.gray}
        ${sizes[size]}
        ${className}
      `}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full ${dotColorMap[color] || dotColorMap.gray}`}
        />
      )}
      {children}
    </span>
  );
}
