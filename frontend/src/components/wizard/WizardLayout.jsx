import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

function WizardLayout({
  step = 1,
  totalSteps = 3,
  title,
  subtitle,
  children,
  onNext,
  onBack,
  nextLabel = "Continue",
  nextDisabled = false,
  footerNote = null,
}) {
  const progress = (step / totalSteps) * 100;

  return (
    <div className="relative min-h-screen text-white">

      <div
        aria-hidden="true"
        className="aurora"
      />

      <div className="relative mx-auto max-w-5xl px-5 py-12 sm:px-8">

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div className="flex items-center gap-3">

            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600">

              <span className="font-display text-lg font-extrabold text-ink-950">
                C
              </span>

            </span>

            <div>

              <p className="font-display text-base font-bold tracking-[0.24em]">
                CADENCE
              </p>

              <p className="text-[10px] uppercase tracking-[0.28em] text-[#767c8a]">
                School Setup
              </p>

            </div>

          </div>

          <span className="glass flex items-center gap-2 rounded-full px-4 py-2 text-[11px] text-[#c7cbd4]">

            <Sparkles
              size={13}
              className="text-gold-300"
              aria-hidden="true"
            />

            Step {step} of {totalSteps}

          </span>

        </div>

        <div className="mt-10">

          <div className="h-2 overflow-hidden rounded-full bg-white/[0.08]">

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6 }}
              className="h-full rounded-full bg-gradient-to-r from-gold-300 to-gold-500"
            />

          </div>

        </div>

        <div className="mt-12">

          <h1 className="text-3xl font-bold sm:text-4xl">
            {title}
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#9aa0ad]">
            {subtitle}
          </p>

        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-strong sheen mt-10 rounded-[32px] p-6 sm:p-9"
        >
          {children}
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">

          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="btn-ghost"
            >

              <ArrowLeft
                size={17}
                aria-hidden="true"
              />

              Back

            </button>
          ) : (
            <span />
          )}

          <div className="flex flex-wrap items-center gap-4">

            {footerNote && (
              <span className="text-xs text-[#767c8a]">
                {footerNote}
              </span>
            )}

            {onNext && (
              <button
                type="button"
                onClick={onNext}
                disabled={nextDisabled}
                className="btn-gold"
              >

                {nextLabel}

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />

              </button>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default WizardLayout;
