import { useMemo, useState } from "react";

import {
  CalendarDays,
  Wand2,
  RefreshCw,
  Download,
  AlertTriangle,
  CheckCircle2,
  Users,
  BookOpen,
  Clock3,
  Sparkles,
} from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Panel from "../../components/ui/Panel";
import StatCard from "../../components/ui/StatCard";
import EmptyState from "../../components/ui/EmptyState";

import { getClasses } from "../../services/classService";

import {
  generateTimetable,
  getGeneratedTimetable,
  clearGeneratedTimetable,
} from "../../services/timetableService";

function TimetablePage() {
  const [classes] = useState(() => getClasses());

  const [generated, setGenerated] = useState(
    () => getGeneratedTimetable()
  );

  const [selectedClass, setSelectedClass] = useState(
    () => getGeneratedTimetable()?.timetable?.[0]?.classId || ""
  );

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [notice, setNotice] = useState("");

  const handleGenerate = () => {
    setLoading(true);
    setError("");
    setNotice("");

    try {
      const result = generateTimetable();

      setGenerated(result);

      if (result.timetable?.length > 0) {
        setSelectedClass(result.timetable[0].classId);
      }

      setNotice(
        `Timetable generated for ${result.statistics?.classes ?? 0} classes.`
      );
    } catch (err) {
      console.error(err);

      setError(err.message || "Unable to generate timetable.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    const confirmed = window.confirm(
      "Clear the generated timetable?\n\nYou can generate a new one afterwards."
    );

    if (!confirmed) return;

    clearGeneratedTimetable();

    setGenerated(null);
    setSelectedClass("");
    setNotice("");
    setError("");
  };

  const workingDays = generated?.workingDays || [];

  const teachingPeriods = useMemo(
    () =>
      (generated?.periods || []).filter(
        (period) => period.type === "period"
      ),
    [generated]
  );

  const classEntries = useMemo(() => {
    if (!generated?.timetable || !selectedClass) return [];

    return generated.timetable.filter(
      (entry) => entry.classId === selectedClass
    );
  }, [generated, selectedClass]);

  const getEntry = (day, periodId) =>
    classEntries.find(
      (entry) =>
        entry.day === day && entry.periodId === periodId
    );

  const selectedClassData = classes.find(
    (item) => item.id === selectedClass
  );

  const statistics = generated?.statistics;

  const handleExport = () => {
    if (!generated?.timetable?.length) return;

    const rows = [
      ["Day", "Period", "Start", "End", "Class", "Subject", "Teacher"],
      ...generated.timetable.map((entry) => [
        entry.day,
        entry.periodNumber,
        entry.startTime,
        entry.endTime,
        `${entry.className} ${entry.section}`,
        entry.subject,
        entry.teacher,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = `cadence-timetable-${generated.academicYear || "export"}.csv`;

    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-fadeIn mx-auto max-w-[1400px]">

      <PageHeader
        eyebrow="Academic Scheduling"
        title="Timetable Generator"
        description="Build a conflict-aware weekly timetable from your classes, subjects, teachers and scheduling rules."
        icon={CalendarDays}
        actions={
          <div className="flex flex-wrap gap-3">

            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading}
              className="btn-gold"
            >

              {loading ? (
                <RefreshCw
                  size={17}
                  className="animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <Wand2
                  size={17}
                  aria-hidden="true"
                />
              )}

              {generated ? "Regenerate" : "Generate Timetable"}

            </button>

            {generated && (
              <>
                <button
                  type="button"
                  onClick={handleExport}
                  className="btn-ghost"
                >

                  <Download
                    size={16}
                    aria-hidden="true"
                  />

                  Export

                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  className="btn-ghost text-red-200 hover:border-red-400/40"
                >
                  Clear
                </button>
              </>
            )}

          </div>
        }
      />

      {error && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-red-400/25 bg-red-500/10 px-5 py-4 text-sm text-red-200"
        >

          <AlertTriangle
            size={18}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />

          <span className="whitespace-pre-line">
            {error}
          </span>

        </div>
      )}

      {notice && (
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-5 py-4 text-sm text-emerald-200">

          <CheckCircle2
            size={18}
            aria-hidden="true"
          />

          {notice}

        </div>
      )}

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <StatCard
          label="Lessons"
          value={statistics?.generatedLessons ?? generated?.timetable?.length ?? 0}
          icon={CalendarDays}
          tone="gold"
        />

        <StatCard
          label="Classes Scheduled"
          value={statistics?.classes ?? 0}
          icon={Users}
        />

        <StatCard
          label="Conflicts"
          value={statistics?.conflicts ?? 0}
          icon={AlertTriangle}
          tone={statistics?.conflicts ? "danger" : "success"}
        />

        <StatCard
          label="Academic Year"
          value={generated?.academicYear || "—"}
          icon={Clock3}
        />

      </div>

      {!generated ? (
        <EmptyState
          icon={Sparkles}
          title="No timetable generated yet"
          description="Make sure your school settings, classes, subjects and teachers are configured, then generate the timetable."
          action={
            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading}
              className="btn-gold"
            >
              <Wand2
                size={17}
                aria-hidden="true"
              />
              Generate Now
            </button>
          }
        />
      ) : (
        <div className="space-y-6">

          <Panel
            title="Class Timetable"
            subtitle={
              selectedClassData
                ? `${selectedClassData.className} · Section ${selectedClassData.section}`
                : "Select a class"
            }
            icon={BookOpen}
            action={
              <select
                className="field w-auto min-w-[220px] py-2.5"
                value={selectedClass}
                onChange={(event) =>
                  setSelectedClass(event.target.value)
                }
                aria-label="Select class timetable"
              >

                {classes
                  .filter((item) =>
                    generated.timetable.some(
                      (entry) => entry.classId === item.id
                    )
                  )
                  .map((item) => (
                    <option
                      key={item.id}
                      value={item.id}
                    >
                      {item.className} · {item.section}
                    </option>
                  ))}

              </select>
            }
          >

            <div className="overflow-x-auto p-4 sm:p-6">

              <table className="w-full min-w-[760px] border-separate border-spacing-1.5">

                <thead>

                  <tr>

                    <th className="w-[120px] rounded-xl bg-white/[0.04] px-3 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.18em] text-[#767c8a]">
                      Period
                    </th>

                    {workingDays.map((day) => (
                      <th
                        key={day}
                        className="rounded-xl bg-white/[0.04] px-3 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.18em] text-[#767c8a]"
                      >
                        {day.slice(0, 3)}
                      </th>
                    ))}

                  </tr>

                </thead>

                <tbody>

                  {teachingPeriods.map((period) => (
                    <tr key={period.id}>

                      <td className="rounded-xl bg-white/[0.03] px-3 py-3 align-top">

                        <p className="text-xs font-semibold text-white">
                          Period {period.number}
                        </p>

                        <p className="mt-0.5 text-[10px] text-[#767c8a]">
                          {period.startTime} – {period.endTime}
                        </p>

                      </td>

                      {workingDays.map((day) => {
                        const entry = getEntry(day, period.id);

                        return (
                          <td
                            key={`${day}-${period.id}`}
                            className="align-top"
                          >

                            {entry ? (
                              <div className="rounded-xl border border-gold-400/20 bg-gradient-to-br from-gold-400/[0.16] to-white/[0.02] px-3 py-3">

                                <p className="text-xs font-semibold text-white">
                                  {entry.subject}
                                </p>

                                <p className="mt-1 text-[11px] text-gold-200/80">
                                  {entry.teacher}
                                </p>

                              </div>
                            ) : (
                              <div className="flex h-[58px] items-center justify-center rounded-xl border border-dashed border-white/[0.07] text-[11px] text-[#5f6573]">
                                Free
                              </div>
                            )}

                          </td>
                        );
                      })}

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </Panel>

          {generated.conflicts?.length > 0 && (
            <Panel
              title="Conflicts"
              subtitle="Some periods could not be scheduled"
              icon={AlertTriangle}
            >

              <div className="divide-y divide-white/[0.06]">

                {generated.conflicts.map((conflict, index) => (
                  <div
                    key={`${conflict.type}-${index}`}
                    className="flex items-start gap-3 px-6 py-4 text-sm text-amber-200"
                  >

                    <AlertTriangle
                      size={16}
                      className="mt-0.5 shrink-0"
                      aria-hidden="true"
                    />

                    {conflict.message}

                  </div>
                ))}

              </div>

            </Panel>
          )}

        </div>
      )}

    </div>
  );
}

export default TimetablePage;
