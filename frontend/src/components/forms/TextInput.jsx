import { forwardRef } from "react";

const TextInput = forwardRef(
  (
    {
      label,
      type = "text",
      placeholder,
      value,
      onChange,
      error,
      disabled = false,
      ...props
    },
    ref
  ) => {
    return (
      <div className="w-full">

        {label && (
          <label className="mb-3 block text-sm font-medium tracking-wide text-neutral-300">
            {label}
          </label>
        )}

        <input
          ref={ref}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          {...props}
          className="
            h-14
            w-full
            rounded-2xl
            border
            border-white/10
            bg-[#202020]
            px-5
            text-white
            placeholder:text-neutral-500
            outline-none
            transition-all
            duration-300

            hover:border-amber-500/25

            focus:border-amber-400
            focus:ring-4
            focus:ring-amber-400/10
            focus:bg-[#232323]

            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        />

        {error && (
          <p className="mt-2 text-sm text-red-400">
            {error}
          </p>
        )}

      </div>
    );
  }
);

TextInput.displayName = "TextInput";

export default TextInput;