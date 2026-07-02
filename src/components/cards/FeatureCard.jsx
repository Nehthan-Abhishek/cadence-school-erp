import { motion } from "framer-motion";

function FeatureCard({ title, description }) {
  return (
    <motion.div
      whileHover={{
        y: -8,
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
        p-7
        shadow-[0_0_35px_rgba(0,0,0,.25)]
        transition-all
      "
    >
      {/* Blue glow on hover */}
      <div
        className="
          absolute
          inset-0
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-100
          bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,.18),transparent_55%)]
        "
      />

      {/* Icon Placeholder */}

      <div
        className="
          relative
          mb-6
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-2xl
          border
          border-blue-500/20
          bg-slate-950
          shadow-[0_0_20px_rgba(37,99,235,.18)]
        "
      >
        <span className="text-xl font-bold text-blue-500">
          ◆
        </span>
      </div>

      <h3 className="relative text-2xl font-bold text-white">
        {title}
      </h3>

      <p className="relative mt-4 leading-7 text-slate-400">
        {description}
      </p>

      <div
        className="
          relative
          mt-8
          flex
          items-center
          text-sm
          font-semibold
          text-blue-400
        "
      >
        Learn More →
      </div>
    </motion.div>
  );
}

export default FeatureCard;