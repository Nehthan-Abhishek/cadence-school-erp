import { motion } from "framer-motion";

function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  type = "button",
  onClick,
  className = "",
}) {
  const variants = {
    primary: `
      bg-blue-600/90
      text-white
      border border-blue-500/40
      hover:bg-blue-500
      hover:shadow-[0_0_30px_rgba(37,99,235,.45)]
    `,

    secondary: `
      bg-white/[0.05]
      backdrop-blur-xl
      border border-white/10
      text-slate-200
      hover:border-blue-400/40
      hover:bg-white/[0.08]
    `,

    outline: `
      bg-transparent
      border border-blue-500/40
      text-blue-400
      hover:bg-blue-500/10
    `,

    danger: `
      bg-red-600/90
      border border-red-500/40
      text-white
      hover:bg-red-500
    `,
  };

  const sizes = {
    sm: "px-4 py-2 text-sm rounded-xl",
    md: "px-6 py-3 text-base rounded-2xl",
    lg: "px-8 py-4 text-lg rounded-2xl",
  };

  return (
    <motion.button
      whileHover={
        disabled
          ? {}
          : {
              scale: 1.03,
              y: -2,
            }
      }
      whileTap={
        disabled
          ? {}
          : {
              scale: 0.98,
            }
      }
      transition={{
        duration: 0.2,
      }}
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        inline-flex
        items-center
        justify-center
        gap-2

        font-semibold
        transition-all
        duration-300

        disabled:opacity-50
        disabled:cursor-not-allowed

        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}

export default Button;