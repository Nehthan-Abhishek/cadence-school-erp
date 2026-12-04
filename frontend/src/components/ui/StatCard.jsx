function StatCard({
  label,
  value,
  icon: Icon,
  hint,
  tone = "default",
}) {
  const tones = {
    default: "text-white",
    gold: "text-gradient-gold",
    success: "text-emerald-300",
    warning: "text-amber-300",
    danger: "text-red-300",
  };

  return (
    <div className="glass glass-hover sheen relative rounded-3xl p-6">

      <div className="flex items-start justify-between gap-4">

        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8d93a1]">
          {label}
        </p>

        {Icon && (
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-gold-300">

            <Icon
              size={18}
              aria-hidden="true"
            />

          </span>
        )}

      </div>

      <p className={`font-display mt-4 text-4xl font-bold ${tones[tone] ?? tones.default}`}>
        {value}
      </p>

      {hint && (
        <p className="mt-2 text-xs text-[#767c8a]">
          {hint}
        </p>
      )}

    </div>
  );
}

export default StatCard;
