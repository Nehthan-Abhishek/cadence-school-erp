function Field({
  label,
  hint,
  error,
  children,
  className = "",
}) {
  return (
    <label className={`block ${className}`}>

      <span className="mb-2 flex items-center justify-between gap-3 text-sm font-medium text-[#c7cbd4]">

        {label}

        {hint && (
          <span className="text-xs font-normal text-[#767c8a]">
            {hint}
          </span>
        )}

      </span>

      {children}

      {error && (
        <span className="mt-2 block text-xs text-red-300">
          {error}
        </span>
      )}

    </label>
  );
}

export default Field;
