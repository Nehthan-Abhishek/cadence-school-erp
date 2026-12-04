function PrimaryButton({
  children,
  onClick,
  type = "button",
  disabled = false,
  fullWidth = true,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        group
        relative
        overflow-hidden
        rounded-2xl
        px-7
        py-4
        font-semibold
        tracking-wide
        transition-all
        duration-300

        ${
          fullWidth ? "w-full" : ""
        }

        bg-gradient-to-r
        from-amber-500
        via-amber-400
        to-yellow-500

        text-slate-950

        shadow-[0_10px_35px_rgba(245,158,11,0.30)]

        hover:scale-[1.02]
        hover:shadow-[0_20px_55px_rgba(245,158,11,0.45)]

        active:scale-[0.98]

        disabled:cursor-not-allowed
        disabled:opacity-60
      `}
    >

      {/* Shine Animation */}

      <span
        className="
          absolute
          inset-0
          -translate-x-full
          bg-gradient-to-r
          from-transparent
          via-white/40
          to-transparent
          transition-transform
          duration-700
          group-hover:translate-x-full
        "
      />

      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>

    </button>
  );
}

export default PrimaryButton;