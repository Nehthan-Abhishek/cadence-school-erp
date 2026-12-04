function EmptyState({
  icon: Icon,
  title,
  description,
  action = null,
}) {
  return (
    <div className="glass-subtle flex flex-col items-center rounded-3xl border-dashed px-8 py-14 text-center">

      {Icon && (
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.05] text-gold-300">

          <Icon
            size={26}
            aria-hidden="true"
          />

        </span>
      )}

      <h3 className="mt-5 text-lg font-semibold text-white">
        {title}
      </h3>

      {description && (
        <p className="mt-2 max-w-md text-sm leading-6 text-[#8d93a1]">
          {description}
        </p>
      )}

      {action && (
        <div className="mt-6">
          {action}
        </div>
      )}

    </div>
  );
}

export default EmptyState;
