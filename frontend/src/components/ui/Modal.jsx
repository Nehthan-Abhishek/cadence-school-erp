import { useEffect, useRef } from "react";
import { X } from "lucide-react";

function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer = null,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    dialogRef.current?.focus();

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-10">

      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="glass-strong sheen relative w-full max-w-lg rounded-3xl p-6 outline-none"
      >

        <div className="flex items-start justify-between gap-4">

          <div>

            <h2 className="text-lg font-semibold text-white">
              {title}
            </h2>

            {description && (
              <p className="mt-1 text-sm text-[#8d93a1]">
                {description}
              </p>
            )}

          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-xl p-2 text-[#8d93a1] transition hover:bg-white/10 hover:text-white"
          >
            <X
              size={17}
              aria-hidden="true"
            />
          </button>

        </div>

        <div className="mt-5">
          {children}
        </div>

        {footer && (
          <div className="mt-6 flex justify-end gap-3">
            {footer}
          </div>
        )}

      </div>

    </div>
  );
}

export default Modal;
