import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CalendarCheck2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Cpu,
  GraduationCap,
  Layers3,
  MousePointer2,
  Route,
  School,
  ShieldCheck,
  Sparkles,
  Users,
  Wand2,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import SplashScreen from "../../components/layout/SplashScreen";

const MODULES = [
  {
    icon: GraduationCap,
    title: "Student Information",
    description:
      "Admissions, class placement and guardian details in one searchable school register.",
    tag: "People",
  },
  {
    icon: Users,
    title: "Faculty Management",
    description:
      "Subject expertise, class assignments and daily workload caps for every teacher.",
    tag: "People",
  },
  {
    icon: Wand2,
    title: "Timetable Engine",
    description:
      "Conflict-aware weekly schedules generated from curriculum demand and staffing limits.",
    tag: "Automation",
  },
  {
    icon: CalendarCheck2,
    title: "Attendance",
    description:
      "Mark a register per class and date, then spot absence trends immediately.",
    tag: "Daily ops",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reports",
    description:
      "Workload balance, curriculum coverage and attendance health without spreadsheets.",
    tag: "Insight",
  },
  {
    icon: Layers3,
    title: "Academic Structure",
    description:
      "Academic years, sections, subject groups, periods and breaks configured for real schools.",
    tag: "Foundation",
  },
];

const STEPS = [
  {
    icon: School,
    title: "Register your school",
    description:
      "Create the institution profile, academic year and administrator account in a guided setup.",
  },
  {
    icon: BookOpen,
    title: "Model the academics",
    description:
      "Add classes, sections, subjects and faculty, then tune periods, breaks and scheduling limits.",
  },
  {
    icon: Wand2,
    title: "Publish the week",
    description:
      "One click produces a balanced, conflict-checked timetable ready for every section.",
  },
];

const METRICS = [
  { value: "6", label: "Core modules", hint: "One connected workspace" },
  { value: "0", label: "Scheduling conflicts", hint: "Constraint-aware engine" },
  { value: "< 2s", label: "Timetable generation", hint: "Built for full schools" },
  { value: "100%", label: "Browser-based", hint: "No install required" },
];

const DECK_ROWS = [
  {
    time: "08:00",
    subject: "Mathematics",
    meta: "10-A · Ananya Rao",
    accent: "gold",
  },
  {
    time: "08:45",
    subject: "Physics",
    meta: "12-B · Vikram Menon",
    accent: "iris",
  },
  {
    time: "09:30",
    subject: "English",
    meta: "9-A · Priya Nair",
    accent: "sky",
  },
  {
    time: "10:45",
    subject: "Computer Science",
    meta: "11-A · Meera Krishnan",
    accent: "gold",
  },
];

const ACCENTS = {
  gold: "border-gold-400/25 bg-gold-400/[0.12] text-gold-100",
  iris: "border-indigo-400/25 bg-indigo-400/[0.12] text-indigo-100",
  sky: "border-sky-400/25 bg-sky-400/[0.12] text-sky-100",
};

const LESSON_STRIP = [
  "Mathematics",
  "Physics",
  "English",
  "Chemistry",
  "Biology",
  "Computer Science",
  "History",
  "Geography",
  "Mathematics",
  "Physics",
  "English",
  "Art",
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

function LandingPage() {
  const reduceMotion = useReducedMotion();

  const [showIntro, setShowIntro] = useState(true);

  const heroRef = useRef(null);
  const engineRef = useRef(null);

  /* Scroll parallax: hero background, grid and copy move at different
     speeds so the composition gains depth without moving the content
     reading line too far. */

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const glowY = useTransform(heroProgress, [0, 1], ["0%", "26%"]);
  const gridY = useTransform(heroProgress, [0, 1], ["0%", "32%"]);
  const copyY = useTransform(heroProgress, [0, 1], ["0%", "16%"]);
  const copyOpacity = useTransform(heroProgress, [0, 0.78], [1, 0]);
  const deckY = useTransform(heroProgress, [0, 1], ["0%", "-7%"]);

  const { scrollYProgress: engineProgress } = useScroll({
    target: engineRef,
    offset: ["start end", "end start"],
  });

  const layerBack = useTransform(engineProgress, [0, 1], ["36px", "-36px"]);
  const layerMid = useTransform(engineProgress, [0, 1], ["18px", "-18px"]);
  const layerFront = useTransform(engineProgress, [0, 1], ["0px", "12px"]);

  /* Pointer tilt for the floating timetable deck */

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 110, damping: 18, mass: 0.35 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const deckRotateX = useTransform(smoothY, [-0.5, 0.5], ["9deg", "-9deg"]);
  const deckRotateY = useTransform(smoothX, [-0.5, 0.5], ["-11deg", "11deg"]);

  const handleDeckPointerMove = (event) => {
    if (reduceMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();

    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetDeckPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [showIntro]);

  return (
    <div className="relative min-h-screen overflow-x-hidden text-white">

      <div
        aria-hidden="true"
        className="aurora"
      />

      {showIntro && (
        <SplashScreen onComplete={() => setShowIntro(false)} />
      )}

      <Navbar />

      {/* ================================================================
          HERO
      ================================================================= */}

      <section
        ref={heroRef}
        className="relative overflow-hidden px-6 pb-24 pt-32 lg:px-10 lg:pt-40"
      >

        {/* Parallax glows */}

        <motion.div
          aria-hidden="true"
          style={reduceMotion ? undefined : { y: glowY }}
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-gold-400/15 blur-[140px]" />
          <div className="absolute -right-32 top-24 h-[460px] w-[460px] rounded-full bg-indigo-500/20 blur-[150px]" />
          <div className="absolute bottom-0 left-1/3 h-[320px] w-[320px] rounded-full bg-sky-400/10 blur-[120px]" />
        </motion.div>

        {/* Parallax perspective floor */}

        <motion.div
          aria-hidden="true"
          style={reduceMotion ? undefined : { y: gridY }}
          className="landing-hero-floor"
        >
          <div className="landing-hero-floor-grid" />
        </motion.div>

        <div className="relative mx-auto grid max-w-[1320px] items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={showIntro ? { opacity: 0, y: 26 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={
              reduceMotion
                ? undefined
                : { y: copyY, opacity: copyOpacity }
            }
          >

            <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2">

              <span className="relative flex h-2 w-2">

                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-300 opacity-60" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-300" />

              </span>

              <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-200">
                Cadence ERP · School operating system
              </span>

            </span>

            <h1 className="mt-7 text-[44px] font-bold leading-[0.98] tracking-[-0.045em] sm:text-6xl xl:text-[84px]">

              Run your entire

              <br />

              school.

              <br />

              <span className="text-gradient-gold">
                One workspace.
              </span>

            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#9aa0ad]">
              Cadence ERP unifies admissions, faculty, timetabling, attendance
              and analytics into a single intelligent platform — built for
              schools that refuse to run on spreadsheets.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">

              <Link
                to="/register"
                className="btn-gold px-7 py-3.5"
              >

                Register your school

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />

              </Link>

              <Link
                to="/login"
                className="btn-ghost px-7 py-3.5"
              >
                Sign in to workspace
              </Link>

            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3">

              {[
                "Conflict-aware scheduling",
                "Workload limits enforced",
                "Attendance & reports",
              ].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-2 text-sm text-[#8d93a1]"
                >

                  <CheckCircle2
                    size={15}
                    className="text-emerald-300"
                    aria-hidden="true"
                  />

                  {item}

                </span>
              ))}

            </div>

            <div className="mt-10 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#5f6573]">

              <MousePointer2
                size={14}
                aria-hidden="true"
                className="text-gold-300"
              />

              Move the cursor over the schedule deck

            </div>

          </motion.div>

          {/* 3D timetable deck */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={showIntro ? { opacity: 0, y: 40 } : { opacity: 1, y: 0 }}
            transition={{
              delay: 0.15,
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={reduceMotion ? undefined : { y: deckY }}
            className="relative mx-auto w-full max-w-[540px]"
          >

            <div
              className="deck-stage"
              onPointerMove={handleDeckPointerMove}
              onPointerLeave={resetDeckPointer}
            >

              {/* Ghost depth layers */}

              <div
                aria-hidden="true"
                className="deck-ghost deck-ghost-back"
              />

              <div
                aria-hidden="true"
                className="deck-ghost deck-ghost-mid"
              />

              <motion.div
                style={
                  reduceMotion
                    ? undefined
                    : {
                        rotateX: deckRotateX,
                        rotateY: deckRotateY,
                      }
                }
                className="deck-card glass-strong sheen relative rounded-[30px] p-4 sm:p-5"
              >

                <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-4">

                  <div className="flex items-center gap-3">

                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600">

                      <span className="font-display text-base font-extrabold text-ink-950">
                        C
                      </span>

                    </span>

                    <div>

                      <p className="font-display text-xs font-bold tracking-[0.22em]">
                        CADENCE ERP
                      </p>

                      <p className="text-[9px] uppercase tracking-[0.24em] text-[#767c8a]">
                        Monday · Week 12
                      </p>

                    </div>

                  </div>

                  <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                    0 conflicts
                  </span>

                </div>

                <div className="mt-4 grid grid-cols-5 gap-1.5">

                  {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => (

                    <span
                      key={day}
                      className={`rounded-lg py-1.5 text-center text-[9px] font-semibold uppercase tracking-[0.14em] ${
                        index === 0
                          ? "bg-gold-400/20 text-gold-200"
                          : "text-[#767c8a]"
                      }`}
                    >
                      {day}
                    </span>

                  ))}

                </div>

                <div className="mt-3 space-y-2">

                  {DECK_ROWS.map((row) => (

                    <div
                      key={`${row.time}-${row.subject}`}
                      className={`flex items-center gap-3 rounded-2xl border px-3 py-2.5 ${ACCENTS[row.accent]}`}
                    >

                      <span className="w-10 shrink-0 text-[10px] font-semibold tabular-nums opacity-80">
                        {row.time}
                      </span>

                      <span className="min-w-0 flex-1">

                        <span className="block truncate text-xs font-semibold">
                          {row.subject}
                        </span>

                        <span className="block truncate text-[10px] opacity-70">
                          {row.meta}
                        </span>

                      </span>

                      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />

                    </div>

                  ))}

                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-4">

                  {[
                    { label: "Sections", value: "24" },
                    { label: "Teachers", value: "48" },
                    { label: "Lessons", value: "312" },
                  ].map((stat) => (

                    <div
                      key={stat.label}
                      className="glass-subtle rounded-xl px-3 py-2.5"
                    >

                      <p className="text-[8px] uppercase tracking-[0.18em] text-[#767c8a]">
                        {stat.label}
                      </p>

                      <p className="font-display mt-0.5 text-lg font-bold text-gold-200">
                        {stat.value}
                      </p>

                    </div>

                  ))}

                </div>

              </motion.div>

              {/* Floating depth cards */}

              <div className="deck-float deck-float-a glass">

                <Clock3
                  size={14}
                  className="text-gold-300"
                  aria-hidden="true"
                />

                <span className="text-[11px] text-[#c7cbd4]">
                  Generated in 1.6s
                </span>

              </div>

              <div className="deck-float deck-float-b glass">

                <ShieldCheck
                  size={14}
                  className="text-emerald-300"
                  aria-hidden="true"
                />

                <span className="text-[11px] text-[#c7cbd4]">
                  Workload balanced
                </span>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

      {/* ================================================================
          METRICS STRIP
      ================================================================= */}

      <section className="relative mx-auto max-w-[1320px] px-6 lg:px-10">

        <div className="glass sheen grid gap-px overflow-hidden rounded-[26px] sm:grid-cols-2 lg:grid-cols-4">

          {METRICS.map((metric) => (

            <div
              key={metric.label}
              className="px-7 py-7"
            >

              <p className="font-display text-3xl font-bold text-gradient-gold">
                {metric.value}
              </p>

              <p className="mt-2 text-sm font-semibold text-white">
                {metric.label}
              </p>

              <p className="mt-1 text-xs text-[#767c8a]">
                {metric.hint}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* ================================================================
          MODULES
      ================================================================= */}

      <section
        id="modules"
        className="relative mx-auto max-w-[1320px] px-6 py-24 lg:px-10"
      >

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <div className="max-w-2xl">

            <p className="eyebrow">
              The product
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">

              One workspace.

              <span className="text-gradient-gold">
                {" "}Every school workflow.
              </span>

            </h2>

          </div>

          <p className="max-w-sm text-sm leading-7 text-[#8d93a1]">
            Each module is part of the same data model, so a class you create
            today is instantly available to the timetable, attendance register
            and reports.
          </p>

        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {MODULES.map((module, index) => {
            const Icon = module.icon;

            return (
              <div
                key={module.title}
                className="module-tilt"
              >

                <article className="glass glass-hover sheen group relative h-full overflow-hidden rounded-3xl p-7">

                  <div
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold-400/10 blur-2xl transition group-hover:bg-gold-400/20"
                  />

                  <div className="relative flex items-start justify-between gap-4">

                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-400/15 text-gold-300">

                      <Icon
                        size={21}
                        aria-hidden="true"
                      />

                    </span>

                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-[#8d93a1]">
                      {module.tag}
                    </span>

                  </div>

                  <h3 className="relative mt-6 text-lg font-semibold text-white">
                    {module.title}
                  </h3>

                  <p className="relative mt-2 text-sm leading-7 text-[#8d93a1]">
                    {module.description}
                  </p>

                  <div className="relative mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">

                    <span className="font-display text-xs font-bold tracking-[0.2em] text-white/25">
                      0{index + 1}
                    </span>

                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="text-[#767c8a] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-300"
                    />

                  </div>

                </article>

              </div>
            );
          })}

        </div>

      </section>

      {/* ================================================================
          ENGINE SHOWCASE
      ================================================================= */}

      <section
        id="engine"
        ref={engineRef}
        className="relative overflow-hidden px-6 py-24 lg:px-10"
      >

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute left-1/2 top-1/2 h-[560px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[160px]" />
        </div>

        <div className="relative mx-auto grid max-w-[1320px] items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">

          <div>

            <p className="eyebrow">
              Timetable engine
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">

              Curriculum in.

              <br />

              <span className="text-gradient-gold">
                Balanced week out.
              </span>

            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#9aa0ad]">
              Cadence reads every section&apos;s subject demand and every
              teacher&apos;s limits, then builds a week that respects periods,
              breaks and workload — flagging anything it cannot place instead
              of hiding it.
            </p>

            <div className="mt-8 space-y-4">

              {[
                {
                  icon: Layers3,
                  title: "Curriculum demand",
                  detail: "Periods per subject, per section, per week.",
                },
                {
                  icon: ShieldCheck,
                  title: "Constraint engine",
                  detail: "Teacher caps, consecutive periods and double labs.",
                },
                {
                  icon: Route,
                  title: "Conflict reporting",
                  detail: "Every unscheduled lesson explained, never swallowed.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex gap-4"
                  >

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-gold-300">

                      <Icon
                        size={18}
                        aria-hidden="true"
                      />

                    </span>

                    <div>

                      <p className="text-sm font-semibold text-white">
                        {item.title}
                      </p>

                      <p className="mt-0.5 text-sm text-[#8d93a1]">
                        {item.detail}
                      </p>

                    </div>

                  </div>
                );
              })}

            </div>

            <Link
              to="/timetable"
              className="btn-ghost mt-9 px-6 py-3"
            >

              Open the generator

              <ArrowRight
                size={16}
                aria-hidden="true"
              />

            </Link>

          </div>

          {/* Layered 3D stack */}

          <div className="engine-stack">

            <motion.div
              style={
                reduceMotion
                  ? { rotateX: 3, rotateY: -7 }
                  : { y: layerBack, rotateX: 3, rotateY: -7 }
              }
              className="engine-layer engine-layer-back glass"
            >

              <div className="flex items-center justify-between">

                <p className="text-[10px] uppercase tracking-[0.22em] text-[#767c8a]">
                  Curriculum demand
                </p>

                <span className="text-[10px] text-gold-200">
                  6 subjects
                </span>

              </div>

              <div className="mt-4 flex flex-wrap gap-2">

                {["Maths · 6", "Science · 5", "English · 6", "Social · 4", "CS · 3", "PE · 2"].map((item) => (

                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] text-[#c7cbd4]"
                  >
                    {item}
                  </span>

                ))}

              </div>

            </motion.div>

            <motion.div
              style={
                reduceMotion
                  ? { rotateX: 2, rotateY: -3 }
                  : { y: layerMid, rotateX: 2, rotateY: -3 }
              }
              className="engine-layer engine-layer-mid glass-strong"
            >

              <div className="flex items-center justify-between">

                <p className="text-[10px] uppercase tracking-[0.22em] text-[#8d93a1]">
                  Teacher load · Monday
                </p>

                <Cpu
                  size={14}
                  className="text-indigo-300"
                  aria-hidden="true"
                />

              </div>

              <div className="mt-4 space-y-3">

                {[
                  { name: "A. Rao", value: 72, tone: "from-gold-300 to-gold-500" },
                  { name: "V. Menon", value: 58, tone: "from-indigo-300 to-indigo-500" },
                  { name: "P. Nair", value: 64, tone: "from-sky-300 to-sky-500" },
                ].map((teacher) => (

                  <div
                    key={teacher.name}
                    className="flex items-center gap-3"
                  >

                    <span className="w-16 text-[10px] text-[#9aa0ad]">
                      {teacher.name}
                    </span>

                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">

                      <span
                        className={`block h-full rounded-full bg-gradient-to-r ${teacher.tone}`}
                        style={{ width: `${teacher.value}%` }}
                      />

                    </span>

                    <span className="w-8 text-right text-[10px] tabular-nums text-[#767c8a]">
                      {Math.round((teacher.value / 100) * 8)}/8
                    </span>

                  </div>

                ))}

              </div>

            </motion.div>

            <motion.div
              style={
                reduceMotion
                  ? { rotateX: 1.5, rotateY: 1 }
                  : { y: layerFront, rotateX: 1.5, rotateY: 1 }
              }
              className="engine-layer engine-layer-front glass-strong sheen"
            >

              <div className="flex items-center justify-between">

                <p className="text-[10px] uppercase tracking-[0.22em] text-[#8d93a1]">
                  Published week
                </p>

                <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.14em] text-emerald-300">
                  Ready
                </span>

              </div>

              <div className="mt-4 grid grid-cols-6 gap-1.5">

                {LESSON_STRIP.map((subject, index) => (

                  <span
                    key={`${subject}-${index}`}
                    title={subject}
                    className={`h-8 rounded-md border ${
                      index % 5 === 0
                        ? "border-gold-400/25 bg-gold-400/15"
                        : index % 3 === 0
                          ? "border-indigo-400/25 bg-indigo-400/15"
                          : "border-white/[0.07] bg-white/[0.03]"
                    }`}
                  />

                ))}

              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3 text-[10px] text-[#767c8a]">

                <span>24 sections · 312 lessons</span>

                <span className="flex items-center gap-1.5 text-emerald-300">

                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                  No conflicts

                </span>

              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* ================================================================
          WORKFLOW
      ================================================================= */}

      <section
        id="steps"
        className="relative mx-auto max-w-[1320px] px-6 pb-24 lg:px-10"
      >

        <div className="mx-auto max-w-2xl text-center">

          <p className="eyebrow">
            From zero to timetable
          </p>

          <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">

            Live in three

            <span className="text-gradient-gold">
              {" "}deliberate steps.
            </span>

          </h2>

        </div>

        <div className="relative mt-14 grid gap-5 lg:grid-cols-3">

          <div
            aria-hidden="true"
            className="absolute left-[16%] right-[16%] top-16 hidden h-px bg-gradient-to-r from-transparent via-gold-400/35 to-transparent lg:block"
          />

          {STEPS.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="glass relative rounded-3xl p-8"
              >

                <div className="flex items-center justify-between">

                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300/90 to-gold-600/90 text-ink-950">

                    <Icon
                      size={21}
                      aria-hidden="true"
                    />

                  </span>

                  <span className="font-display text-4xl font-bold text-white/10">
                    0{index + 1}
                  </span>

                </div>

                <h3 className="mt-6 text-xl font-semibold text-white">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#8d93a1]">
                  {step.description}
                </p>

              </div>
            );
          })}

        </div>

      </section>

      {/* ================================================================
          CTA
      ================================================================= */}

      <section className="relative mx-auto max-w-[1320px] px-6 pb-28 lg:px-10">

        <div className="cta-3d glass-strong sheen relative overflow-hidden rounded-[36px] px-8 py-16 text-center sm:px-14">

          <div
            aria-hidden="true"
            className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-gold-400/20 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-indigo-400/20 blur-[110px]"
          />

          <div className="relative mx-auto max-w-2xl">

            <span className="glass-subtle inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-gold-200">

              <Sparkles
                size={13}
                aria-hidden="true"
              />

              Built by Aylith Studios

            </span>

            <h2 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">

              Give every period

              <span className="text-gradient-gold">
                {" "}a purpose.
              </span>

            </h2>

            <p className="mt-5 text-base leading-8 text-[#9aa0ad]">
              Set up your institution once and let Cadence handle the
              structure, the workload balance and the weekly timetable.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <Link
                to="/register"
                className="btn-gold px-7 py-3.5"
              >

                Create school workspace

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />

              </Link>

              <Link
                to="/login"
                className="btn-ghost px-7 py-3.5"
              >
                Sign in
              </Link>

            </div>

            <div className="mt-9 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs text-[#8d93a1]">

              <span className="flex items-center gap-2">

                <CalendarDays
                  size={13}
                  aria-hidden="true"
                  className="text-gold-300"
                />

                Works in your browser

              </span>

              <span className="flex items-center gap-2">

                <GraduationCap
                  size={13}
                  aria-hidden="true"
                  className="text-gold-300"
                />

                Built for K-12 schools

              </span>

              <span className="flex items-center gap-2">

                <CheckCircle2
                  size={13}
                  aria-hidden="true"
                  className="text-gold-300"
                />

                No credit card required

              </span>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  );
}

export default LandingPage;
