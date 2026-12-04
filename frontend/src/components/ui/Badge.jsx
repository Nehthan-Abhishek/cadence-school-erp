const tones = {
  default: "border-white/10 bg-white/[0.06] text-[#c7cbd4]",
  gold: "border-gold-400/30 bg-gold-400/15 text-gold-200",
  success: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  warning: "border-amber-400/30 bg-amber-400/10 text-amber-200",
  danger: "border-red-400/30 bg-red-500/10 text-red-200",
};

function Badge({ children, tone = "default", className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${tones[tone] ?? tones.default} ${className}`}
    >
      {children}
    </span>
  );
}

export default Badge;
