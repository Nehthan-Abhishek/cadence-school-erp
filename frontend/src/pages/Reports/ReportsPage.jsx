import { useMemo, useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";

import {
  BarChart3,
  Users,
  BookOpen,
  GraduationCap,
  CalendarRange,
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
} from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Panel from "../../components/ui/Panel";
import StatCard from "../../components/ui/StatCard";
import EmptyState from "../../components/ui/EmptyState";

import { getTeachers } from "../../services/teacherService";
import { getSubjects } from "../../services/subjectService";
import { getClasses } from "../../services/classService";
import { getGroups } from "../../services/groupService";
import { getStudents } from "../../services/studentService";

import { getGeneratedTimetable } from "../../services/timetableService";

import { getAttendanceSummary } from "../../services/attendanceService";

const GOLD = "#c89b3c";
const VIOLET = "#8b8bf5";
const TEAL = "#2dd4bf";
const ROSE = "#fb7185";

const chartTooltipStyle = {
  background: "rgba(12, 14, 21, 0.92)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 14,
  color: "#f4f4f6",
  fontSize: 12,
  backdropFilter: "blur(12px)",
};

const axisProps = {
  stroke: "rgba(255,255,255,0.25)",
  tick: {
    fill: "#8d93a1",
    fontSize: 11,
  },
  tickLine: false,
  axisLine: false,
};

function ReportsPage() {
  const [teachers] = useState(() => getTeachers());
  const [subjects] = useState(() => getSubjects());
  const [classes] = useState(() => getClasses());
  const [groups] = useState(() => getGroups());
  const [students] = useState(() => getStudents());

  const [generated] = useState(() => getGeneratedTimetable());

  const [attendance] = useState(() => getAttendanceSummary());

  const timetable = useMemo(
    () => generated?.timetable || [],
    [generated]
  );

  const teacherLoad = useMemo(() => {
    const loadMap = new Map();

    teachers.forEach((teacher) => {
      loadMap.set(teacher.name, {
        name: teacher.name,
        lessons: 0,
        capacity: Number(teacher.maxPeriods) || 0,
      });
    });

    timetable.forEach((entry) => {
      const current = loadMap.get(entry.teacher) || {
        name: entry.teacher,
        lessons: 0,
        capacity: 0,
      };

      current.lessons += 1;

      loadMap.set(entry.teacher, current);
    });

    return Array.from(loadMap.values())
      .sort((a, b) => b.lessons - a.lessons)
      .slice(0, 8);
  }, [teachers, timetable]);

  const subjectMix = useMemo(() => {
    const counts = new Map();

    timetable.forEach((entry) => {
      counts.set(entry.subject, (counts.get(entry.subject) || 0) + 1);
    });

    if (counts.size === 0) {
      subjects.slice(0, 6).forEach((subject) => {
        counts.set(subject.name, 1);
      });
    }

    return Array.from(counts.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [subjects, timetable]);

  const dayLoad = useMemo(() => {
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    return days.map((day) => ({
      day: day.slice(0, 3),
      lessons: timetable.filter((entry) => entry.day === day).length,
    }));
  }, [timetable]);

  const pieColors = [GOLD, VIOLET, TEAL, ROSE, "#60a5fa", "#fbbf24"];

  const totalLessons = timetable.length;

  const attendanceTotal =
    attendance.PRESENT + attendance.ABSENT + attendance.LATE;

  const attendanceRate =
    attendanceTotal > 0
      ? Math.round((attendance.PRESENT / attendanceTotal) * 100)
      : 0;

  return (
    <div className="animate-fadeIn mx-auto max-w-7xl">

      <PageHeader
        eyebrow="Analytics"
        title="Reports & Insights"
        description="Understand workload, curriculum coverage and attendance across your school."
        icon={BarChart3}
        highlight={
          <div className="glass flex items-center gap-3 rounded-2xl px-5 py-3">

            {generated ? (
              <CheckCircle2
                size={18}
                className="text-emerald-300"
                aria-hidden="true"
              />
            ) : (
              <AlertTriangle
                size={18}
                className="text-amber-300"
                aria-hidden="true"
              />
            )}

            <span className="text-sm text-[#c7cbd4]">
              {generated
                ? `Timetable generated · ${generated.academicYear}`
                : "No timetable generated yet"}
            </span>

          </div>
        }
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <StatCard
          label="Teachers"
          value={teachers.length}
          icon={Users}
          tone="gold"
        />

        <StatCard
          label="Students"
          value={students.length}
          icon={GraduationCap}
        />

        <StatCard
          label="Lessons Scheduled"
          value={totalLessons}
          icon={CalendarRange}
          hint={generated ? "Across all classes" : "Generate a timetable"}
        />

        <StatCard
          label="Attendance Rate"
          value={attendanceTotal > 0 ? `${attendanceRate}%` : "—"}
          icon={ClipboardList}
          tone={attendanceRate >= 90 ? "success" : "warning"}
          hint={
            attendanceTotal > 0
              ? `${attendanceTotal} marks recorded`
              : "No attendance recorded"
          }
        />

      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        <Panel
          title="Teacher Workload"
          subtitle="Lessons assigned per teacher"
          icon={BarChart3}
        >

          <div className="h-[280px] p-4">

            {teacherLoad.length === 0 ? (
              <EmptyState
                icon={Users}
                title="No teacher data"
                description="Add teachers to see how lessons are distributed."
              />
            ) : (
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <BarChart data={teacherLoad}>

                  <defs>

                    <linearGradient
                      id="teacherBar"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >

                      <stop
                        offset="0%"
                        stopColor="#f0cf8a"
                        stopOpacity={0.95}
                      />

                      <stop
                        offset="100%"
                        stopColor={GOLD}
                        stopOpacity={0.5}
                      />

                    </linearGradient>

                  </defs>

                  <CartesianGrid
                    strokeDasharray="4 6"
                    stroke="rgba(255,255,255,0.07)"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="name"
                    interval={0}
                    angle={-18}
                    textAnchor="end"
                    height={54}
                    {...axisProps}
                  />

                  <YAxis
                    allowDecimals={false}
                    {...axisProps}
                  />

                  <Tooltip
                    contentStyle={chartTooltipStyle}
                    cursor={{ fill: "rgba(255,255,255,0.04)" }}
                  />

                  <Bar
                    dataKey="lessons"
                    name="Lessons"
                    radius={[8, 8, 0, 0]}
                    fill="url(#teacherBar)"
                  />

                </BarChart>
              </ResponsiveContainer>
            )}

          </div>

        </Panel>

        <Panel
          title="Subject Mix"
          subtitle="Scheduled periods per subject"
          icon={BookOpen}
        >

          <div className="h-[280px] p-4">

            {subjectMix.length === 0 ? (
              <EmptyState
                icon={BookOpen}
                title="No subjects yet"
                description="Add subjects to see curriculum coverage."
              />
            ) : (
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <PieChart>

                  <Pie
                    data={subjectMix}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={62}
                    outerRadius={96}
                    paddingAngle={3}
                    stroke="rgba(0,0,0,0.35)"
                    strokeWidth={2}
                  >

                    {subjectMix.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={pieColors[index % pieColors.length]}
                      />
                    ))}

                  </Pie>

                  <Tooltip contentStyle={chartTooltipStyle} />

                </PieChart>
              </ResponsiveContainer>
            )}

          </div>

          {subjectMix.length > 0 && (
            <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-white/[0.07] px-6 py-4">

              {subjectMix.map((entry, index) => (
                <span
                  key={entry.name}
                  className="flex items-center gap-2 text-xs text-[#c7cbd4]"
                >

                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      background:
                        pieColors[index % pieColors.length],
                    }}
                  />

                  {entry.name}

                </span>
              ))}

            </div>
          )}

        </Panel>

        <Panel
          title="Weekly Distribution"
          subtitle="Lessons scheduled per working day"
          icon={CalendarRange}
        >

          <div className="h-[260px] p-4">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <AreaChart data={dayLoad}>

                <defs>

                  <linearGradient
                    id="dayFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >

                    <stop
                      offset="0%"
                      stopColor={VIOLET}
                      stopOpacity={0.55}
                    />

                    <stop
                      offset="100%"
                      stopColor={VIOLET}
                      stopOpacity={0.02}
                    />

                  </linearGradient>

                </defs>

                <CartesianGrid
                  strokeDasharray="4 6"
                  stroke="rgba(255,255,255,0.07)"
                  vertical={false}
                />

                <XAxis
                  dataKey="day"
                  {...axisProps}
                />

                <YAxis
                  allowDecimals={false}
                  {...axisProps}
                />

                <Tooltip contentStyle={chartTooltipStyle} />

                <Area
                  type="monotone"
                  dataKey="lessons"
                  name="Lessons"
                  stroke={VIOLET}
                  strokeWidth={2}
                  fill="url(#dayFill)"
                />

              </AreaChart>
            </ResponsiveContainer>

          </div>

        </Panel>

        <Panel
          title="School Snapshot"
          subtitle="Live counts from this workspace"
          icon={GraduationCap}
        >

          <div className="grid gap-4 p-6 sm:grid-cols-2">

            {[
              {
                label: "Classes & Sections",
                value: classes.length,
              },
              {
                label: "Groups",
                value: groups.length,
              },
              {
                label: "Subjects",
                value: subjects.length,
              },
              {
                label: "Attendance Sessions",
                value: attendance.sessions,
              },
              {
                label: "Conflicts Reported",
                value: generated?.statistics?.conflicts ?? 0,
              },
              {
                label: "Generated Lessons",
                value: generated?.statistics?.generatedLessons ?? 0,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="glass-subtle rounded-2xl px-5 py-4"
              >

                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8d93a1]">
                  {item.label}
                </p>

                <p className="font-display mt-2 text-2xl font-bold text-white">
                  {item.value}
                </p>

              </div>
            ))}

          </div>

        </Panel>

      </div>

      {generated && generated.conflicts?.length > 0 && (
        <Panel
          className="mt-6"
          title="Scheduling Conflicts"
          subtitle="Resolve these to reach a conflict-free timetable"
          icon={AlertTriangle}
        >

          <div className="divide-y divide-white/[0.06]">

            {generated.conflicts.map((conflict, index) => (
              <div
                key={`${conflict.type}-${index}`}
                className="px-6 py-4 text-sm text-amber-200"
              >
                {conflict.message}
              </div>
            ))}

          </div>

        </Panel>
      )}

    </div>
  );
}

export default ReportsPage;
