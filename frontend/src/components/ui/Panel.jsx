function Panel({
  children,
  className = "",
  tone = "default",
  title,
  subtitle,
  icon: Icon,
  action = null,
  as = "div",
}) {
  const Tag = as;

  const tones = {
    default: "glass",
    strong: "glass-strong",
    tint: "glass-tint",
    subtle: "glass-subtle",
  };

  return (
    <Tag
      className={`sheen relative overflow-hidden rounded-3xl ${tones[tone]} ${className}`}
    >

      {(title || action) && (
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.07] px-6 py-5">

          <div className="flex items-center gap-3">

            {Icon && (
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-gold-300">

                <Icon
                  size={18}
                  aria-hidden="true"
                />

              </span>
            )}

            <div>

              {title && (
                <h2 className="text-base font-semibold text-white">
                  {title}
                </h2>
              )}

              {subtitle && (
                <p className="mt-1 text-xs text-[#8d93a1]">
                  {subtitle}
                </p>
              )}

            </div>

          </div>

          {action}

        </div>
      )}

      <div className="relative">
        {children}
      </div>

    </Tag>
  );
}

export default Panel;
