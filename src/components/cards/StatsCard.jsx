import { motion } from "framer-motion";

function StatsCard({ value, label }) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-slate-800
        bg-slate-900/95
        p-8
        shadow-[0_0_35px_rgba(0,0,0,.25)]
      "
    >
      {/* Hover Glow */}

      <div
        className="
          absolute
          inset-0
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-100
          bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,.18),transparent_60%)]
        "
      />

      <div className="relative">

        <div
          className="
            mb-8
            h-1.5
            w-16
            rounded-full
            bg-blue-500
          "
        />

        <h2 className="text-5xl font-black tracking-tight text-white">
          {value}
        </h2>

        <p className="mt-4 text-lg text-slate-400">
          {label}
        </p>

      </div>
    </motion.div>
  );
}

export default StatsCard;