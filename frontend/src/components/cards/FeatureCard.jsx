import { motion } from "framer-motion";

function FeatureCard({ title, description }) {
  return (
    <motion.div
      whileHover={{
        y: -6,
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

      {/* subtle amber glow */}

      <div
        className="
          absolute
          inset-0
          opacity-0
          transition
          duration-500
          group-hover:opacity-100
          bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,.07),transparent_55%)]
        "
      />

      {/* top accent */}

      <div className="absolute left-7 top-0 h-[2px] w-10 rounded-full bg-amber-400 opacity-80" />

      {/* icon */}

      <div
        className="
          relative
          mb-7
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          border
          border-white/5
          bg-black/20
        "
      >

        <span className="text-lg text-amber-400">
          ✦
        </span>

      </div>

      {/* title */}

      <h3 className="relative text-[22px] font-semibold tracking-tight text-white">

        {title}

      </h3>

      {/* description */}

      <p className="relative mt-4 text-[15px] leading-7 text-slate-400">

        {description}

      </p>

      {/* bottom */}

      <div className="relative mt-8 flex items-center gap-2 text-sm font-medium text-amber-300">

        Explore

        <span className="transition group-hover:translate-x-1">
          →
        </span>

      </div>

    </motion.div>
  );
}

export default FeatureCard;