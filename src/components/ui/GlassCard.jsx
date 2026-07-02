import { motion } from "framer-motion";

function GlassCard({
  children,
  className = "",
  hover = true,
}) {
  return (
    <motion.div
      whileHover={
        hover
          ? {
              y: -5,
              scale: 1.01,
            }
          : {}
      }
      transition={{
        duration: 0.25,
      }}
      className={`
        relative
        overflow-hidden
        rounded-[28px]

        border
        border-white/10

        bg-white/[0.06]

        backdrop-blur-2xl
        supports-[backdrop-filter]:backdrop-blur-2xl

        shadow-[0_8px_32px_rgba(0,0,0,.35)]
        
        before:absolute
        before:inset-0
        before:bg-gradient-to-br
        before:from-white/10
        before:via-transparent
        before:to-transparent
        before:pointer-events-none

        after:absolute
        after:inset-0
        after:rounded-[28px]
        after:ring-1
        after:ring-inset
        after:ring-white/5

        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}

export default GlassCard;