import { forwardRef } from "react";

const Input = forwardRef(
  (
    {
      label,
      error,
      helperText,
      className = "",
      ...props
    },
    ref
  ) => {
    return (
      <div className="w-full">

        {label && (
          <label className="mb-2 block text-sm font-medium text-slate-300">
            {label}
          </label>
        )}

        <input
          ref={ref}
          {...props}
          className={`
            w-full

            rounded-2xl

            border
            ${
              error
                ? "border-red-500/60"
                : "border-white/10"
            }

            bg-white/[0.05]

            px-5
            py-3

            text-white
            placeholder:text-slate-500

            backdrop-blur-2xl

            shadow-[0_6px_20px_rgba(0,0,0,.25)]

            transition-all
            duration-300

            outline-none

            focus:border-blue-500/70
            focus:ring-4
            focus:ring-blue-500/15
            focus:bg-white/[0.08]

            disabled:cursor-not-allowed
            disabled:opacity-50

            ${className}
          `}
        />

        {helperText && !error && (
          <p className="mt-2 text-sm text-slate-500">
            {helperText}
          </p>
        )}

        {error && (
          <p className="mt-2 text-sm text-red-400">
            {error}
          </p>
        )}

      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;