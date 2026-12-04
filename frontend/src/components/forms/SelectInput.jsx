import { ChevronDown } from "lucide-react";

function SelectInput({
  label,
  value,
  onChange,
  options = [],
  error,
  disabled = false,
}) {
  return (
    <div className="w-full">

      {label && (
        <label className="mb-3 block text-sm font-medium tracking-wide text-neutral-300">
          {label}
        </label>
      )}

      <div className="relative">

        <select
          value={value}
          onChange={onChange}
          disabled={disabled}
          className="
            h-14
            w-full
            appearance-none
            rounded-2xl
            border
            border-white/10
            bg-[#202020]
            px-5
            pr-12
            text-white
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
        >
          {options.map((option) => (
            <option
              key={option}
              value={option}
              className="bg-[#202020]"
            >
              {option}
            </option>
          ))}
        </select>

        <ChevronDown
          size={20}
          className="
            pointer-events-none
            absolute
            right-4
            top-1/2
            -translate-y-1/2
            text-neutral-500
          "
        />

      </div>

      {error && (
        <p className="mt-2 text-sm text-red-400">
          {error}
        </p>
      )}

    </div>
  );
}

export default SelectInput;