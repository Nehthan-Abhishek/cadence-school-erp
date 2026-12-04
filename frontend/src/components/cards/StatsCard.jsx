import { motion } from "framer-motion";

function StatsCard({ value, label }) {
  return (
    <motion.div
      whileHover={{
        y: -5,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/[0.06]
        bg-[#17191D]/75
        p-7
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-amber-400/20
        hover:bg-[#1A1D21]
      "
    >

      {/* Hover Glow */}

      <div
        className="
          absolute
          inset-0
          opacity-0
          transition
          duration-500
          group-hover:opacity-100
          bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,.08),transparent_60%)]
        "
      />

      {/* Accent */}

      <div className="relative">

        <div
          className="
            mb-7
            h-[2px]
            w-10
            rounded-full
            bg-amber-400
          "
        />

        <h2 className="text-4xl font-bold tracking-tight text-white">

          {value}

        </h2>

        <p className="mt-3 text-[15px] text-slate-400">

          {label}

        </p>

      </div>

    </motion.div>
  );
}

export default StatsCard;