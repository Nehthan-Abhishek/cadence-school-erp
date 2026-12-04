function PageHeader({
  eyebrow,
  title,
  description,
  icon: Icon,
  actions = null,
  highlight = null,
}) {
  return (
    <div className="animate-fadeIn mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

      <div className="flex items-start gap-4">

        {Icon && (
          <div className="glass mt-1 hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl sm:flex">

            <Icon
              size={24}
              className="text-gold-300"
              aria-hidden="true"
            />

          </div>
        )}

        <div>

          {eyebrow && (
            <p className="eyebrow">
              {eyebrow}
            </p>
          )}

          <h1 className="mt-2 text-3xl font-bold text-white md:text-4xl">
            {title}
          </h1>

          {description && (
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#9aa0ad]">
              {description}
            </p>
          )}

        </div>

      </div>

      <div className="flex flex-wrap items-center gap-3">

        {highlight}

        {actions}

      </div>

    </div>
  );
}

export default PageHeader;
