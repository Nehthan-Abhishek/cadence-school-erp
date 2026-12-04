import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const WORDMARK = ["C", "A", "D", "E", "N", "C", "E"];

const SPARKS = Array.from({ length: 18 }, (_, index) => ({
  left: `${(index * 37 + 9) % 100}%`,
  top: `${(index * 53 + 6) % 92}%`,
  size: 2 + (index % 3),
  delay: `${(index * 0.31) % 4}s`,
  duration: `${4 + (index % 5)}s`,
}));

/* ------------------------------------------------------------------ */
/*  Opening screen                                                     */
/*                                                                     */
/*  A short, skippable 3D title sequence shown before the landing      */
/*  page. The wordmark rotates up out of a perspective floor while      */
/*  orbit rings drift behind it.                                       */
/* ------------------------------------------------------------------ */

function SplashScreen({ onComplete }) {
  const completeRef = useRef(onComplete);

  const [leaving, setLeaving] = useState(false);

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    completeRef.current = onComplete;
  }, [onComplete]);

  const finish = () => {
    setLeaving(true);
  };

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      const timer = setTimeout(() => {
        completeRef.current();
      }, 350);

      return () => clearTimeout(timer);
    }

    const tick = setInterval(() => {
      setProgress((value) => Math.min(value + Math.random() * 16, 100));
    }, 260);

    const leaveTimer = setTimeout(() => {
      setLeaving(true);
    }, 3000);

    return () => {
      clearInterval(tick);
      clearTimeout(leaveTimer);
    };
  }, []);

  useEffect(() => {
    if (!leaving) return undefined;

    const exitTimer = setTimeout(() => {
      completeRef.current();
    }, 820);

    return () => clearTimeout(exitTimer);
  }, [leaving]);

  useEffect(() => {
    const previous = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Cadence ERP is starting"
      initial={{ opacity: 0 }}
      animate={
        leaving
          ? { opacity: 0, scale: 1.06, filter: "blur(18px)" }
          : { opacity: 1, scale: 1, filter: "blur(0px)" }
      }
      transition={{
        duration: leaving ? 0.8 : 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-0 z-[9999] overflow-hidden bg-ink-950 text-white"
    >
      {/* Ambient light */}

      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 46% at 50% 38%, rgba(200,155,60,0.22), transparent 70%), radial-gradient(48% 40% at 78% 82%, rgba(99,102,241,0.18), transparent 72%), radial-gradient(40% 32% at 18% 88%, rgba(56,189,248,0.12), transparent 70%)",
        }}
      />

      {/* Perspective floor */}

      <div
        aria-hidden="true"
        className="splash-floor"
      >
        <div className="splash-floor-grid" />
      </div>

      {/* Orbit rings */}

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ perspective: "1100px", transformStyle: "preserve-3d" }}
      >
        <div className="splash-orbit splash-orbit-one" />
        <div className="splash-orbit splash-orbit-two" />
        <div className="splash-orbit splash-orbit-three" />
      </div>

      {/* Gold sparks */}

      <div
        aria-hidden="true"
        className="absolute inset-0"
      >
        {SPARKS.map((spark, index) => (
          <span
            key={index}
            className="splash-spark"
            style={{
              left: spark.left,
              top: spark.top,
              width: spark.size,
              height: spark.size,
              animationDelay: spark.delay,
              animationDuration: spark.duration,
            }}
          />
        ))}
      </div>

      {/* Content */}

      <div className="relative flex h-full flex-col items-center justify-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="text-[10px] font-semibold uppercase tracking-[0.44em] text-gold-200/80"
        >
          Aylith Studios presents
        </motion.p>

        <div
          className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-3"
          style={{ perspective: "1000px" }}
        >
          <h1
            aria-label="Cadence ERP"
            className="splash-word font-display text-[13vw] font-extrabold leading-none tracking-[-0.045em] sm:text-[86px] lg:text-[112px]"
          >
            {WORDMARK.map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                aria-hidden="true"
                initial={{ opacity: 0, rotateX: -96, y: 48, z: -160 }}
                animate={{ opacity: 1, rotateX: 0, y: 0, z: 0 }}
                transition={{
                  delay: 0.22 + index * 0.06,
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="splash-letter"
              >
                {letter}
              </motion.span>
            ))}
          </h1>

          <motion.span
            initial={{ opacity: 0, rotateY: 70, scale: 0.7 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            transition={{
              delay: 0.78,
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="splash-erp font-display inline-flex items-center rounded-2xl px-4 py-1.5 text-[11vw] font-extrabold leading-none tracking-[0.06em] text-ink-950 sm:text-[58px] lg:text-[72px]"
          >
            ERP
          </motion.span>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05, duration: 0.7 }}
          className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-px max-w-3xl -translate-y-1/2 overflow-hidden"
          aria-hidden="true"
        >
          <div className="splash-sweep h-px w-1/2" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.7 }}
          className="mt-6 max-w-md text-center text-sm leading-7 text-[#9aa0ad]"
        >
          The operating system for modern schools — students, faculty,
          timetables and attendance in one intelligent workspace.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.7 }}
          className="mt-10 w-full max-w-sm"
        >
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold-200 via-gold-400 to-gold-600 transition-[width] duration-300 ease-out"
              style={{ width: `${Math.max(progress, 8)}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#767c8a]">
            <span>Preparing workspace</span>
            <span className="tabular-nums text-gold-200">
              {Math.round(progress)}%
            </span>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={finish}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-7 right-6 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9aa0ad] transition hover:border-gold-400/40 hover:text-white"
      >
        Skip intro
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-7 left-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-[#5f6573]"
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"
        />
        Cadence ERP · v1.0
      </motion.div>
    </motion.div>
  );
}

export default SplashScreen;
