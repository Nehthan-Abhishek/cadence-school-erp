import { Search } from "lucide-react";

function SearchField({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
  label = "Search",
}) {
  return (
    <div className={`relative ${className}`}>

      <Search
        size={17}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8d93a1]"
        aria-hidden="true"
      />

      <input
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="field rounded-2xl py-3 pl-11"
      />

    </div>
  );
}

export default SearchField;
