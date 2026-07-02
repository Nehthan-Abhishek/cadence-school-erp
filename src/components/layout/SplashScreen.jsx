import { motion, AnimatePresence } from "framer-motion";

function SplashScreen() {
  return (
    <AnimatePresence>

      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="
          fixed
          inset-0
          z-[9999]
          flex
          items-center
          justify-center
          overflow-hidden
          bg-slate-950
        "
      >

        {/* Background Glow */}

        <div className="absolute inset-0 overflow-hidden">

          <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-[180px]" />

        </div>

        {/* Content */}

        <div className="relative flex items-center gap-10">

          {/* Company Logo */}

          <motion.div
            initial={{
              scale: 0.5,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            transition={{
              duration: 0.8,
            }}
            className="
              flex
              h-28
              w-28
              items-center
              justify-center
              rounded-[30px]
              border
              border-white/10
              bg-white/[0.06]
              backdrop-blur-2xl
              shadow-[0_0_60px_rgba(37,99,235,.25)]
            "
          >

            {/* Replace later */}

            <span className="text-4xl font-black text-blue-500">
              A
            </span>

          </motion.div>

          {/* X */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              delay: 0.7,
              duration: 0.5,
            }}
            className="text-4xl font-light text-slate-500"
          >
            ×
          </motion.div>

          {/* Product Logo */}

          <motion.div
            initial={{
              scale: 0.5,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            transition={{
              delay: 1,
              duration: 0.8,
            }}
            className="
              flex
              h-28
              w-28
              items-center
              justify-center
              rounded-[30px]
              border
              border-blue-500/20
              bg-white/[0.06]
              backdrop-blur-2xl
              shadow-[0_0_70px_rgba(37,99,235,.3)]
            "
          >

            {/* Replace later */}

            <span className="text-4xl font-black text-blue-500">
              C
            </span>

          </motion.div>

        </div>

        {/* Text */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1.4,
            duration: 0.8,
          }}
          className="
            absolute
            bottom-28
            text-center
          "
        >

          <h1 className="text-5xl font-black tracking-wider">

            CADENCE

          </h1>

          <p className="mt-3 text-slate-500">

            A Product of Aylith Studios

          </p>

        </motion.div>

      </motion.div>

    </AnimatePresence>
  );
}

export default SplashScreen;