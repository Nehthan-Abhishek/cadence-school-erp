function Loader({ label = "Loading...", fullScreen = false }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? "min-h-screen" : "py-10"
      }`}
    >
      <span
        aria-hidden="true"
        className="h-9 w-9 animate-spin rounded-full border-2 border-white/15 border-t-gold-300"
      />

      <span className="text-sm text-[#8d93a1]">
        {label}
      </span>
    </div>
  );
}

export default Loader;
