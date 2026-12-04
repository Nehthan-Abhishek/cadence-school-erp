import { Link, Navigate } from "react-router-dom";

import {
  Users,
  GraduationCap,
  BookOpen,
  Layers3,
  CalendarDays,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Sparkles,
  School,
  ClipboardList,
  BarChart3,
} from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Panel from "../../components/ui/Panel";
import StatCard from "../../components/ui/StatCard";

import { getSchoolData } from "../../services/schoolService";
import { getTeachers } from "../../services/teacherService";
import { getSubjects } from "../../services/subjectService";
import { getClasses } from "../../services/classService";
import { getGroups } from "../../services/groupService";
import { getStudents } from "../../services/studentService";
import { getSchoolSettings } from "../../services/schoolSettingsService";
import { getGeneratedTimetable } from "../../services/timetableService";

function DashboardPage() {
  const school = getSchoolData();

  // Registration is required before the dashboard can show anything real
  if (!school) {
    return (
      <Navigate
        to="/"
        replace
      />
    );
  }

  const teachers = getTeachers();
  const subjects = getSubjects();
  const classes = getClasses();
  const groups = getGroups();
  const students = getStudents();
  const settings = getSchoolSettings();
  const generated = getGeneratedTimetable();

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const quickActions = [
    {
      title: "Admit Student",
      description: "Add a student record",
      path: "/students",
      icon: GraduationCap,
    },
    {
      title: "Add Teacher",
      description: "Build your faculty",
      path: "/teachers",
      icon: Users,
    },
    {
      title: "Create Class",
      description: "Sections and strength",
      path: "/classes",
      icon: School,
    },
    {
      title: "Generate Timetable",
      description: "Auto schedule the week",
      path: "/timetable",
      icon: CalendarDays,
    },
  ];

  const setupSteps = [
    {
      label: "School registered",
      done: Boolean(school),
      path: "/settings",
    },
    {
      label: "School settings configured",
      done: Boolean(settings),
      path: "/settings",
    },
    {
      label: "Classes created",
      done: classes.length > 0,
      path: "/classes",
    },
    {
      label: "Subjects added",
      done: subjects.length > 0,
      path: "/subjects",
    },
    {
      label: "Teachers added",
      done: teachers.length > 0,
      path: "/teachers",
    },
    {
      label: "Timetable generated",
      done: Boolean(generated?.timetable?.length),
      path: "/timetable",
    },
  ];

  const completedSteps = setupSteps.filter((step) => step.done).length;

  return (
    <div className="animate-fadeIn mx-auto max-w-7xl">

      <PageHeader
        eyebrow={today}
        title={
          <>
            Good to see you,{" "}
            <span className="text-gradient-gold">
              {school.schoolName}
            </span>
          </>
        }
        description="Your academic workspace at a glance — people, structure and scheduling in one place."
        icon={Sparkles}
        highlight={
          <div className="glass flex items-center gap-3 rounded-2xl px-5 py-3">

            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-emerald-400"
            />

            <span className="text-sm text-[#c7cbd4]">
              {school.academicYear || "Academic year not set"}
            </span>

          </div>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          label="Students"
          value={students.length}
          icon={GraduationCap}
          tone="gold"
          hint="Enrolled this year"
        />

        <StatCard
          label="Teachers"
          value={teachers.length}
          icon={Users}
          hint="Active faculty"
        />

        <StatCard
          label="Classes"
          value={classes.length}
          icon={School}
          hint={`${groups.length} subject groups`}
        />

        <StatCard
          label="Subjects"
          value={subjects.length}
          icon={BookOpen}
          hint="In the curriculum"
        />

      </div>

      <div className="grid gap-6 xl:grid-cols-[1.55fr_1fr]">

        <div className="space-y-6">

          <Panel
            title="Quick Actions"
            subtitle="Jump straight into the work"
            icon={Sparkles}
          >

            <div className="grid gap-4 p-6 sm:grid-cols-2">

              {quickActions.map((action) => {
                const Icon = action.icon;

                return (
                  <Link
                    key={action.path}
                    to={action.path}
                    className="glass-subtle group flex items-center gap-4 rounded-2xl px-5 py-4 transition hover:border-gold-400/40 hover:bg-white/[0.07]"
                  >

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-300">

                      <Icon
                        size={20}
                        aria-hidden="true"
                      />

                    </span>

                    <span className="min-w-0 flex-1">

                      <span className="block text-sm font-semibold text-white">
                        {action.title}
                      </span>

                      <span className="block text-xs text-[#8d93a1]">
                        {action.description}
                      </span>

                    </span>

                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                      className="text-[#767c8a] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-300"
                    />

                  </Link>
                );
              })}

            </div>

          </Panel>

          <Panel
            title="Today's Timetable"
            subtitle={
              generated?.timetable?.length
                ? `${generated.timetable.length} periods scheduled`
                : "No timetable has been generated yet"
            }
            icon={CalendarDays}
            action={
              <Link
                to="/timetable"
                className="text-xs font-semibold text-gold-300 transition hover:text-gold-200"
              >
                Open timetable
              </Link>
            }
          >

            {generated?.timetable?.length ? (
              <div className="flex flex-wrap gap-3 p-6">

                {Object.entries(
                  generated.timetable.reduce((acc, entry) => {
                    acc[entry.subject] =
                      (acc[entry.subject] || 0) + 1;
                    return acc;
                  }, {})
                )
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 6)
                  .map(([subject, count]) => (
                    <div
                      key={subject}
                      className="glass-subtle rounded-2xl px-4 py-3"
                    >

                      <p className="text-xs text-[#8d93a1]">
                        {subject}
                      </p>

                      <p className="font-display mt-1 text-lg font-bold text-gold-200">
                        {count}
                      </p>

                    </div>
                  ))}

              </div>
            ) : (
              <div className="p-6">

                <p className="text-sm leading-6 text-[#8d93a1]">
                  Configure classes, subjects and teachers, then run the
                  timetable generator to build a conflict-free weekly
                  schedule.
                </p>

                <Link
                  to="/timetable"
                  className="btn-gold mt-5"
                >
                  Generate Timetable
                </Link>

              </div>
            )}

          </Panel>

        </div>

        <div className="space-y-6">

          <Panel
            title="Setup Progress"
            subtitle={`${completedSteps} of ${setupSteps.length} steps complete`}
            icon={ClipboardList}
          >

            <div className="px-6 pb-5 pt-4">

              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">

                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold-300 to-gold-500 transition-all duration-500"
                  style={{
                    width: `${(completedSteps / setupSteps.length) * 100}%`,
                  }}
                />

              </div>

            </div>

            <div className="space-y-1 px-3 pb-5">

              {setupSteps.map((step) => (
                <Link
                  key={step.label}
                  to={step.path}
                  className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition hover:bg-white/[0.05]"
                >

                  {step.done ? (
                    <CheckCircle2
                      size={17}
                      aria-hidden="true"
                      className="text-emerald-400"
                    />
                  ) : (
                    <Circle
                      size={17}
                      aria-hidden="true"
                      className="text-[#5f6573]"
                    />
                  )}

                  <span
                    className={
                      step.done
                        ? "text-[#8d93a1] line-through"
                        : "text-[#c7cbd4]"
                    }
                  >
                    {step.label}
                  </span>

                </Link>
              ))}

            </div>

          </Panel>

          <Panel
            title="School Profile"
            icon={School}
            action={
              <Link
                to="/settings"
                className="text-xs font-semibold text-gold-300 transition hover:text-gold-200"
              >
                Edit
              </Link>
            }
          >

            <div className="space-y-4 p-6">

              {[
                { label: "School", value: school.schoolName },
                { label: "Academic Year", value: school.academicYear || "—" },
                { label: "Email", value: school.email || "—" },
                { label: "Phone", value: school.phone || "—" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-4 border-b border-white/[0.05] pb-3 last:border-0 last:pb-0"
                >

                  <span className="text-xs uppercase tracking-[0.16em] text-[#767c8a]">
                    {item.label}
                  </span>

                  <span className="max-w-[60%] truncate text-sm text-right text-white">
                    {item.value}
                  </span>

                </div>
              ))}

            </div>

          </Panel>

          <Panel
            title="Reporting"
            subtitle="Workload, coverage and attendance"
            icon={BarChart3}
            action={
              <Link
                to="/reports"
                className="text-xs font-semibold text-gold-300 transition hover:text-gold-200"
              >
                View reports
              </Link>
            }
          >

            <div className="grid grid-cols-2 gap-3 p-6">

              <div className="glass-subtle rounded-2xl px-4 py-3">

                <p className="text-[10px] uppercase tracking-[0.18em] text-[#767c8a]">
                  Groups
                </p>

                <p className="font-display mt-1 text-xl font-bold text-white">
                  {groups.length}
                </p>

              </div>

              <div className="glass-subtle rounded-2xl px-4 py-3">

                <p className="text-[10px] uppercase tracking-[0.18em] text-[#767c8a]">
                  Lessons
                </p>

                <p className="font-display mt-1 text-xl font-bold text-white">
                  {generated?.timetable?.length ?? 0}
                </p>

              </div>

            </div>

          </Panel>

        </div>

      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#767c8a]">

        <p className="flex items-center gap-2">

          <Layers3
            size={14}
            aria-hidden="true"
          />

          Cadence v1.0 · Crafted by Aylith Studios

        </p>

        <p>
          All records are stored locally in this workspace.
        </p>

      </div>

    </div>
  );
}

export default DashboardPage;
