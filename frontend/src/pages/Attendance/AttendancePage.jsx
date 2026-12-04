import { useMemo, useState } from "react";

import {
  CalendarCheck2,
  Check,
  Clock3,
  Users,
  X,
  Save,
  ClipboardList,
} from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Panel from "../../components/ui/Panel";
import StatCard from "../../components/ui/StatCard";
import Field from "../../components/ui/Field";
import EmptyState from "../../components/ui/EmptyState";

import { getClasses } from "../../services/classService";

import { getStudentsByClass } from "../../services/studentService";

import {
  ATTENDANCE_STATUS,
  getAttendance,
  saveAttendance,
} from "../../services/attendanceService";

const today = () => new Date().toISOString().slice(0, 10);

function AttendancePage() {
  const [classes] = useState(() => getClasses());

  const [selected, setSelected] = useState("");

  const [date, setDate] = useState(today);

  const [statuses, setStatuses] = useState({});

  const [saved, setSaved] = useState(false);

  const [error, setError] = useState("");

  const classOptions = useMemo(
    () =>
      classes.map((item) => ({
        key: `${item.className}::${item.section}`,
        label: `${item.className} · ${item.section}`,
      })),
    [classes]
  );

  const [className, section] = selected.split("::");

  const students = useMemo(() => {
    if (!className || !section) return [];

    return getStudentsByClass(className, section);
  }, [className, section]);

  const loadSession = (nextKey, nextDate) => {
    if (!nextKey) {
      setStatuses({});
      return;
    }

    const record = getAttendance(nextKey, nextDate);

    setStatuses(record?.statuses || {});
  };

  const handleClassChange = (nextKey) => {
    setSelected(nextKey);
    setSaved(false);
    setError("");
    loadSession(nextKey, date);
  };

  const handleDateChange = (nextDate) => {
    setDate(nextDate);
    setSaved(false);
    setError("");
    loadSession(selected, nextDate);
  };

  const setStatus = (studentId, status) => {
    setSaved(false);

    setStatuses((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const markAllPresent = () => {
    setSaved(false);

    const next = { ...statuses };

    students.forEach((student) => {
      next[student.id] = ATTENDANCE_STATUS.PRESENT;
    });

    setStatuses(next);
  };

  const marked = students.filter(
    (student) => statuses[student.id]
  ).length;

  const present = students.filter(
    (student) =>
      statuses[student.id] === ATTENDANCE_STATUS.PRESENT
  ).length;

  const absent = students.filter(
    (student) =>
      statuses[student.id] === ATTENDANCE_STATUS.ABSENT
  ).length;

  const late = students.filter(
    (student) =>
      statuses[student.id] === ATTENDANCE_STATUS.LATE
  ).length;

  const percentage =
    marked > 0 ? Math.round((present / marked) * 100) : 0;

  const handleSave = () => {
    if (!selected) {
      setError("Select a class before saving attendance.");
      return;
    }

    if (students.length === 0) {
      setError("This class has no enrolled students yet.");
      return;
    }

    if (marked === 0) {
      setError("Mark at least one student before saving.");
      return;
    }

    saveAttendance({
      classKey: selected,
      className,
      section,
      date,
      statuses,
    });

    setError("");
    setSaved(true);
  };

  const statusButton = (student, status, icon, label, activeClasses) => {
    const Icon = icon;

    const isActive = statuses[student.id] === status;

    return (
      <button
        type="button"
        onClick={() => setStatus(student.id, status)}
        aria-pressed={isActive}
        aria-label={`${label} for ${student.firstName} ${student.lastName}`}
        className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${
          isActive
            ? activeClasses
            : "border-white/10 bg-white/[0.03] text-[#767c8a] hover:border-white/25 hover:text-white"
        }`}
      >
        <Icon
          size={16}
          aria-hidden="true"
        />
      </button>
    );
  };

  return (
    <div className="animate-fadeIn mx-auto max-w-7xl">

      <PageHeader
        eyebrow="Attendance"
        title="Daily Attendance"
        description="Mark attendance for any class and date. Records stay on this device and feed the reports module."
        icon={CalendarCheck2}
        highlight={
          <div className="glass flex items-center gap-3 rounded-2xl px-5 py-3">
            <Clock3
              size={18}
              className="text-gold-300"
              aria-hidden="true"
            />
            <span className="text-sm text-[#c7cbd4]">
              {date}
            </span>
          </div>
        }
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <StatCard
          label="Marked Today"
          value={`${marked}/${students.length}`}
          icon={Users}
          tone="gold"
        />

        <StatCard
          label="Present"
          value={present}
          icon={Check}
          tone="success"
        />

        <StatCard
          label="Absent"
          value={absent}
          icon={X}
          tone="danger"
        />

        <StatCard
          label="Attendance %"
          value={`${percentage}%`}
          icon={ClipboardList}
          tone={percentage >= 90 ? "success" : "warning"}
        />

      </div>

      <Panel
        title="Select Session"
        subtitle="Choose a class, section and date to mark."
        icon={CalendarCheck2}
      >

        <div className="grid gap-4 p-6 md:grid-cols-3">

          <Field
            label="Class & Section"
            hint={
              classOptions.length === 0
                ? "Create a class first"
                : undefined
            }
          >

            <select
              className="field"
              value={selected}
              onChange={(event) =>
                handleClassChange(event.target.value)
              }
              disabled={classOptions.length === 0}
            >

              <option value="">
                Select class
              </option>

              {classOptions.map((option) => (
                <option
                  key={option.key}
                  value={option.key}
                >
                  {option.label}
                </option>
              ))}

            </select>

          </Field>

          <Field label="Date">

            <input
              type="date"
              className="field"
              value={date}
              onChange={(event) =>
                handleDateChange(event.target.value)
              }
            />

          </Field>

          <div className="flex items-end">

            <button
              type="button"
              onClick={markAllPresent}
              disabled={students.length === 0}
              className="btn-ghost w-full"
            >
              Mark All Present
            </button>

          </div>

        </div>

      </Panel>

      <div className="mt-6">

        {!selected ? (
          <EmptyState
            icon={CalendarCheck2}
            title="Choose a class to begin"
            description="Attendance is stored per class and date, so pick a session above to load its register."
          />
        ) : students.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No students in this class"
            description="Admit students from the Students module to start taking attendance."
          />
        ) : (
          <Panel className="divide-y divide-white/[0.06]">

            {students.map((student) => (
              <div
                key={student.id}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-4"
              >

                <div className="flex items-center gap-4">

                  <span className="font-display flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-xs font-bold text-gold-300">

                    {(student.firstName?.[0] || "S").toUpperCase()}
                    {(student.lastName?.[0] || "").toUpperCase()}

                  </span>

                  <div>

                    <p className="font-medium text-white">
                      {student.firstName} {student.lastName}
                    </p>

                    <p className="text-xs text-[#8d93a1]">
                      {student.admissionNumber}
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-2">

                  {statusButton(
                    student,
                    ATTENDANCE_STATUS.PRESENT,
                    Check,
                    "Present",
                    "border-emerald-400/40 bg-emerald-400/20 text-emerald-200"
                  )}

                  {statusButton(
                    student,
                    ATTENDANCE_STATUS.LATE,
                    Clock3,
                    "Late",
                    "border-amber-400/40 bg-amber-400/20 text-amber-200"
                  )}

                  {statusButton(
                    student,
                    ATTENDANCE_STATUS.ABSENT,
                    X,
                    "Absent",
                    "border-red-400/40 bg-red-500/20 text-red-200"
                  )}

                </div>

              </div>
            ))}

          </Panel>
        )}

      </div>

      {error && (
        <p
          role="alert"
          className="mt-6 rounded-2xl border border-red-400/25 bg-red-500/10 px-5 py-4 text-sm text-red-200"
        >
          {error}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-4">

        <button
          type="button"
          onClick={handleSave}
          disabled={students.length === 0}
          className="btn-gold"
        >

          <Save
            size={17}
            aria-hidden="true"
          />

          Save Attendance

        </button>

        {saved && (
          <p className="flex items-center gap-2 text-sm text-emerald-300">

            <Check
              size={16}
              aria-hidden="true"
            />

            Attendance saved for {date}

          </p>
        )}

        <p className="text-xs text-[#767c8a]">
          {late} late · {students.length - marked} unmarked students
        </p>

      </div>

    </div>
  );
}

export default AttendancePage;
