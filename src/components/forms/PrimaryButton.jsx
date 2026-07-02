function PrimaryButton({ children }) {
  return (
    <button
      className="
        w-full
        rounded-xl
        bg-blue-600
        py-3
        font-semibold
        transition
        hover:bg-blue-500
      "
    >
      {children}
    </button>
  );
}

export default PrimaryButton;