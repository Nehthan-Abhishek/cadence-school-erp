import Navbar from "../../components/layout/Navbar";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  Shield,
  Sparkles,
} from "lucide-react";

import FeatureCard from "../../components/cards/FeatureCard";
import StatsCard from "../../components/cards/StatsCard";
import DashboardPreview from "../../components/cards/DashboardPreview";
import Footer from "../../components/layout/Footer";

function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">

      {/* Background Glow */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="absolute left-[-200px] top-[-100px] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[140px]" />

        <div className="absolute right-[-200px] top-[150px] h-[500px] w-[500px] rounded-full bg-cyan-500/15 blur-[150px]" />

        <div className="absolute bottom-[-200px] left-1/2 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[150px]" />

      </div>

      <Navbar />

      {/* HERO */}

      <section className="relative mx-auto flex min-h-[90vh] max-w-[1500px] items-center px-8">

        <div className="grid w-full items-center gap-20 lg:grid-cols-2">

          {/* LEFT */}

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
          >

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-600/10 px-4 py-2 text-sm text-blue-300">

              <Sparkles size={16} />

              Modern School Administration Platform

            </div>

            <h1 className="text-6xl font-black leading-tight tracking-tight">

              Intelligent

              <br />

              School Management

              <span className="block text-blue-500">

                Made Simple.

              </span>

            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400">

              Cadence helps schools manage teachers, students,
              academic calendars, timetable generation,
              attendance, reports and administration through
              one intelligent platform.

            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <button className="flex items-center gap-3 rounded-2xl bg-blue-600 px-7 py-4 font-semibold shadow-xl shadow-blue-600/30 transition hover:scale-105 hover:bg-blue-500">

                Get Started

                <ArrowRight size={18} />

              </button>

              <button className="rounded-2xl border border-slate-700 bg-slate-900/70 px-7 py-4 font-semibold transition hover:border-blue-500">

                Watch Demo

              </button>

            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2">

              <div className="flex items-center gap-3">

                <CheckCircle
                  className="text-blue-400"
                  size={22}
                />

                AI Assisted Timetable Generation

              </div>

              <div className="flex items-center gap-3">

                <CheckCircle
                  className="text-blue-400"
                  size={22}
                />

                Student Management

              </div>

              <div className="flex items-center gap-3">

                <CheckCircle
                  className="text-blue-400"
                  size={22}
                />

                Teacher Workload Analytics

              </div>

              <div className="flex items-center gap-3">

                <CheckCircle
                  className="text-blue-400"
                  size={22}
                />

                Academic Calendar

              </div>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              delay: 0.3,
              duration: 0.8,
            }}
          >

            <div className="relative rounded-[36px] border border-slate-800 bg-slate-900/90 p-10 shadow-[0_0_80px_rgba(37,99,235,0.18)] backdrop-blur-xl">

              <div className="absolute right-8 top-8">

                <ShieldCheck
                  className="text-blue-500"
                  size={42}
                />

              </div>

              {/* Logo Placeholder */}

              <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-[30px] border border-blue-500/30 bg-slate-950 shadow-[0_0_50px_rgba(37,99,235,0.3)]">

                <span className="text-5xl font-black text-blue-500">
                  C
                </span>

              </div>

              <h2 className="mt-10 text-center text-4xl font-black">

                CADENCE

              </h2>

              <p className="mt-2 text-center text-slate-500">

                A Product of Aylith Studios

              </p>

              <div className="mt-10 space-y-5">

                {[
                  "Academic Year Management",
                  "Student Information System",
                  "Teacher & Subject Management",
                  "Timetable Automation",
                  "Attendance & Reports",
                  "School Branding",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
                  >
                    <CheckCircle2
                      className="text-blue-400"
                      size={20}
                    />

                    <span>{item}</span>

                  </div>
                ))}

              </div>

            </div>

          </motion.div>

        </div>

      </section>

      <section className="mx-auto max-w-[1500px] px-8 py-28">

        <div className="mb-16 text-center">

          <h2 className="text-5xl font-bold">

            Everything Your School Needs

          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-400">

            A complete operating platform for modern schools —
            from student records and timetable automation to
            analytics and academic planning.

          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          <FeatureCard
            title="Academic Year Management"
            description="Manage academic years, terms, holidays and preserve historical data."
          />

          <FeatureCard
            title="Student Information"
            description="Maintain complete student records with admissions, attendance and profiles."
          />

          <FeatureCard
            title="Teacher Management"
            description="Assign teachers, workloads, subjects and class responsibilities."
          />

          <FeatureCard
            title="Timetable Generator"
            description="Automatically generate conflict-free weekly timetables."
          />

          <FeatureCard
            title="Analytics & Reports"
            description="Monitor workload, attendance and academic statistics in real time."
          />

          <FeatureCard
            title="School Customization"
            description="Configure branding, working days, periods, timings and institutional settings."
          />

        </div>

      </section>
            {/* STATS */}

      <section className="mx-auto max-w-[1500px] px-8 py-28">

        <div className="mb-16 text-center">

          <h2 className="text-5xl font-bold">
            Built For Modern Schools
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-400">
            Designed for administrators, principals, timetable coordinators
            and institutions that need a reliable school management platform.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          <StatsCard
            value="5000+"
            label="Students Managed"
          />

          <StatsCard
            value="500+"
            label="Teachers"
          />

          <StatsCard
            value="99.9%"
            label="Conflict-Free Timetables"
          />

          <StatsCard
            value="24/7"
            label="Cloud Ready"
          />

        </div>

      </section>

      {/* DASHBOARD */}

      <section className="mx-auto max-w-[1500px] px-8 pb-28">

        <div className="mb-16 text-center">

          <h2 className="text-5xl font-bold">
            One Dashboard.
            <span className="text-blue-500">
              {" "}Complete Control.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-400">
            View students, teachers, classes, academic calendars,
            timetable generation, reports and school analytics from
            one centralized workspace.
          </p>

        </div>

        <DashboardPreview />

      </section>

      {/* CTA */}

      <section className="mx-auto max-w-[1500px] px-8 pb-32">

        <div className="overflow-hidden rounded-[36px] border border-slate-800 bg-slate-900/90 px-10 py-20 shadow-[0_0_80px_rgba(37,99,235,0.15)]">

          <div className="mx-auto max-w-4xl text-center">

            <h2 className="text-5xl font-bold leading-tight">

              Ready To Modernize
              <br />

              Your School?

            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-400">

              Join schools adopting smarter academic administration
              with Cadence. Create your institution, configure your
              school and generate professional timetables within minutes.

            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-5">

              <button className="rounded-2xl bg-blue-600 px-8 py-4 text-lg font-semibold shadow-xl shadow-blue-600/30 transition hover:scale-105 hover:bg-blue-500">

                Create School

              </button>

              <button className="rounded-2xl border border-slate-700 bg-slate-950/70 px-8 py-4 text-lg font-semibold transition hover:border-blue-500">

                Book Demo

              </button>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  );
}

export default LandingPage;