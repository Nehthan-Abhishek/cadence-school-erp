import { useState } from "react";

import {
  Settings,
  CalendarDays,
  Clock3,
  Coffee,
  Save,
  Plus,
  Trash2,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Database,
  RefreshCw,
  Eraser,
} from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Panel from "../../components/ui/Panel";
import Field from "../../components/ui/Field";

import {
  getSchoolSettings,
  saveSchoolSettings,
} from "../../services/schoolSettingsService";

import {
  seedDemoData,
  clearDemoData,
} from "../../services/demoData";

const weekDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const DEFAULT_SETTINGS = {
  academicYear: "2026-2027",
  streamStartClass: "11",

  schoolStartTime: "08:30",
  schoolEndTime: "16:00",
  periodDuration: 45,

  workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],

  extendedClassesEnabled: false,
  extendedStartTime: "16:00",
  extendedEndTime: "18:00",

  maxPeriodsPerTeacher: 6,
  maxConsecutivePeriods: 2,

  allowDoubleLabs: true,
  saturdayHalfDay: false,

  breaks: [],
};

function Toggle({ enabled, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-all duration-300 ${
        enabled
          ? "border-gold-400/60 bg-gold-400/80"
          : "border-white/10 bg-white/10"
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-lg transition-all duration-300 ${
          enabled ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

function ToggleRow({ label, description, enabled, onChange }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/[0.06] py-4 last:border-0">

      <div>

        <p className="text-sm font-medium text-white">
          {label}
        </p>

        <p className="mt-1 text-xs text-[#8d93a1]">
          {description}
        </p>

      </div>

      <Toggle
        enabled={enabled}
        onChange={onChange}
        label={label}
      />

    </div>
  );
}

function SchoolSettingsPage() {
  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...(getSchoolSettings() || {}),
  }));

  const [saved, setSaved] = useState(false);

  const [error, setError] = useState("");

  const [demoNotice, setDemoNotice] = useState("");

  const handleChange = (field, value) => {
    setSaved(false);
    setSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleWorkingDay = (day) => {
    const current = settings.workingDays || [];

    handleChange(
      "workingDays",
      current.includes(day)
        ? current.filter((item) => item !== day)
        : [...current, day]
    );
  };

  const addBreak = () => {
    handleChange("breaks", [
      ...(settings.breaks || []),
      { time: "10:30", duration: 15 },
    ]);
  };

  const updateBreak = (index, field, value) => {
    const breaks = [...(settings.breaks || [])];

    breaks[index] = {
      ...breaks[index],
      [field]: value,
    };

    handleChange("breaks", breaks);
  };

  const removeBreak = (index) => {
    handleChange(
      "breaks",
      (settings.breaks || []).filter((_, itemIndex) => itemIndex !== index)
    );
  };

  const handleLoadDemo = () => {
    const confirmed = window.confirm(
      "Replace the current lists with a fresh sample data set?\n\nThis overwrites teachers, classes, students, subjects, groups and attendance."
    );

    if (!confirmed) return;

    seedDemoData({ force: true });

    setDemoNotice(
      "Sample data loaded. Reloading every page with the new records..."
    );

    window.location.reload();
  };

  const handleClearDemo = () => {
    const confirmed = window.confirm(
      "Delete all students, teachers, classes, subjects, groups, attendance and the generated timetable?\n\nThis cannot be undone."
    );

    if (!confirmed) return;

    clearDemoData();

    setDemoNotice(
      "All workspace lists cleared. Reloading..."
    );

    window.location.reload();
  };

  const handleSave = () => {
    if (settings.schoolStartTime >= settings.schoolEndTime) {
      setError("The school end time must be later than the start time.");
      return;
    }

    if (Number(settings.periodDuration) <= 0) {
      setError("Period duration must be greater than zero.");
      return;
    }

    if (!settings.workingDays?.length) {
      setError("Select at least one working day.");
      return;
    }

    setError("");

    saveSchoolSettings(settings);

    setSaved(true);
  };

  return (
    <div className="animate-fadeIn mx-auto max-w-5xl">

      <PageHeader
        eyebrow="Configuration"
        title="School Settings"
        description="These values drive the timetable engine — working days, period length, breaks and scheduling limits."
        icon={Settings}
        highlight={
          saved ? (
            <div className="glass flex items-center gap-3 rounded-2xl px-5 py-3 text-sm text-emerald-200">
              <CheckCircle2
                size={18}
                aria-hidden="true"
              />
              Saved
            </div>
          ) : null
        }
      />

      <div className="space-y-6">

        <Panel
          title="Academic Year"
          subtitle="School year and stream configuration"
          icon={CalendarDays}
        >

          <div className="grid gap-5 p-6 sm:grid-cols-2">

            <Field label="Academic Year">

              <input
                className="field"
                value={settings.academicYear}
                onChange={(event) =>
                  handleChange("academicYear", event.target.value)
                }
              />

            </Field>

            <Field label="Streams Start From">

              <select
                className="field"
                value={settings.streamStartClass}
                onChange={(event) =>
                  handleChange(
                    "streamStartClass",
                    event.target.value
                  )
                }
              >

                {["9", "10", "11", "12"].map((value) => (
                  <option
                    key={value}
                    value={value}
                  >
                    Class {value}
                  </option>
                ))}

              </select>

            </Field>

          </div>

        </Panel>

        <Panel
          title="Daily Schedule"
          subtitle="Start time, end time and period length"
          icon={Clock3}
        >

          <div className="grid gap-5 p-6 sm:grid-cols-3">

            <Field label="School Starts">

              <input
                type="time"
                className="field"
                value={settings.schoolStartTime}
                onChange={(event) =>
                  handleChange(
                    "schoolStartTime",
                    event.target.value
                  )
                }
              />

            </Field>

            <Field label="School Ends">

              <input
                type="time"
                className="field"
                value={settings.schoolEndTime}
                onChange={(event) =>
                  handleChange(
                    "schoolEndTime",
                    event.target.value
                  )
                }
              />

            </Field>

            <Field label="Period Duration" hint="minutes">

              <input
                type="number"
                min="20"
                max="90"
                className="field"
                value={settings.periodDuration}
                onChange={(event) =>
                  handleChange(
                    "periodDuration",
                    Number(event.target.value)
                  )
                }
              />

            </Field>

          </div>

          <div className="border-t border-white/[0.07] p-6">

            <p className="mb-3 text-sm font-medium text-[#c7cbd4]">
              Working Days
            </p>

            <div className="flex flex-wrap gap-2">

              {weekDays.map((day) => {
                const active = (settings.workingDays || []).includes(day);

                return (
                  <button
                    key={day}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleWorkingDay(day)}
                    className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                      active
                        ? "border-gold-400/60 bg-gold-400/20 text-gold-200"
                        : "border-white/10 bg-white/[0.03] text-[#9aa0ad] hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}

            </div>

          </div>

        </Panel>

        <Panel
          title="Breaks & Extended Classes"
          subtitle="Non-teaching gaps and after-school periods"
          icon={Coffee}
        >

          <div className="p-6">

            <div className="flex items-center justify-between gap-4">

              <p className="text-sm font-medium text-[#c7cbd4]">
                Breaks
              </p>

              <button
                type="button"
                onClick={addBreak}
                className="btn-ghost px-3 py-2 text-xs"
              >

                <Plus
                  size={14}
                  aria-hidden="true"
                />

                Add Break

              </button>

            </div>

            {(settings.breaks || []).length === 0 ? (
              <p className="mt-4 rounded-2xl border border-dashed border-white/10 px-4 py-4 text-sm text-[#8d93a1]">
                No breaks configured. Periods are scheduled back to back.
              </p>
            ) : (
              <div className="mt-4 space-y-3">

                {(settings.breaks || []).map((breakItem, index) => (
                  <div
                    key={index}
                    className="glass-subtle flex flex-wrap items-end gap-3 rounded-2xl p-4"
                  >

                    <Field label="Starts At">

                      <input
                        type="time"
                        className="field"
                        value={breakItem.time || ""}
                        onChange={(event) =>
                          updateBreak(index, "time", event.target.value)
                        }
                      />

                    </Field>

                    <Field label="Duration" hint="min">

                      <input
                        type="number"
                        min="5"
                        className="field w-28"
                        value={breakItem.duration ?? 15}
                        onChange={(event) =>
                          updateBreak(
                            index,
                            "duration",
                            Number(event.target.value)
                          )
                        }
                      />

                    </Field>

                    <button
                      type="button"
                      onClick={() => removeBreak(index)}
                      aria-label={`Remove break ${index + 1}`}
                      className="mb-1 rounded-xl bg-white/[0.06] p-3 text-red-300 transition hover:bg-red-500 hover:text-white"
                    >
                      <Trash2
                        size={15}
                        aria-hidden="true"
                      />
                    </button>

                  </div>
                ))}

              </div>
            )}

          </div>

          <div className="border-t border-white/[0.07] px-6 py-2">

            <ToggleRow
              label="Extended Classes"
              description="Allow scheduling beyond the school end time."
              enabled={settings.extendedClassesEnabled}
              onChange={(value) =>
                handleChange("extendedClassesEnabled", value)
              }
            />

            {settings.extendedClassesEnabled && (
              <div className="grid gap-4 pb-4 sm:grid-cols-2">

                <Field label="Extended Start">

                  <input
                    type="time"
                    className="field"
                    value={settings.extendedStartTime}
                    onChange={(event) =>
                      handleChange(
                        "extendedStartTime",
                        event.target.value
                      )
                    }
                  />

                </Field>

                <Field label="Extended End">

                  <input
                    type="time"
                    className="field"
                    value={settings.extendedEndTime}
                    onChange={(event) =>
                      handleChange(
                        "extendedEndTime",
                        event.target.value
                      )
                    }
                  />

                </Field>

              </div>
            )}

            <ToggleRow
              label="Saturday Half Day"
              description="Treat Saturday as a shortened teaching day."
              enabled={settings.saturdayHalfDay}
              onChange={(value) =>
                handleChange("saturdayHalfDay", value)
              }
            />

          </div>

        </Panel>

        <Panel
          title="Scheduling Constraints"
          subtitle="Limits the generator must respect"
          icon={ShieldCheck}
        >

          <div className="grid gap-5 p-6 sm:grid-cols-2">

            <Field
              label="Max Periods Per Teacher"
              hint="per day"
            >

              <input
                type="number"
                min="1"
                className="field"
                value={settings.maxPeriodsPerTeacher}
                onChange={(event) =>
                  handleChange(
                    "maxPeriodsPerTeacher",
                    Number(event.target.value)
                  )
                }
              />

            </Field>

            <Field label="Max Consecutive Periods">

              <input
                type="number"
                min="1"
                className="field"
                value={settings.maxConsecutivePeriods}
                onChange={(event) =>
                  handleChange(
                    "maxConsecutivePeriods",
                    Number(event.target.value)
                  )
                }
              />

            </Field>

          </div>

          <div className="border-t border-white/[0.07] px-6 py-2">

            <ToggleRow
              label="Allow Double Labs"
              description="Permit two consecutive lab periods for practical subjects."
              enabled={settings.allowDoubleLabs}
              onChange={(value) =>
                handleChange("allowDoubleLabs", value)
              }
            />

          </div>

        </Panel>

        <Panel
          title="Demo Data"
          subtitle="Populate every module with sample records, or clear the workspace."
          icon={Database}
        >

          <div className="space-y-4 p-6">

            <p className="text-sm leading-6 text-[#8d93a1]">
              Teachers, classes, students, subjects, groups and attendance can
              be filled with a realistic sample school. Loading sample data
              replaces the current lists; clearing keeps your school
              registration and settings.
            </p>

            <div className="flex flex-wrap gap-3">

              <button
                type="button"
                onClick={handleLoadDemo}
                className="btn-gold"
              >

                <RefreshCw
                  size={17}
                  aria-hidden="true"
                />

                Load Sample Data

              </button>

              <button
                type="button"
                onClick={handleClearDemo}
                className="btn-ghost border border-red-400/30 text-red-200 hover:border-red-400/60 hover:text-red-100"
              >

                <Eraser
                  size={17}
                  aria-hidden="true"
                />

                Clear All Data

              </button>

            </div>

            {demoNotice && (
              <p
                role="status"
                className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
              >
                {demoNotice}
              </p>
            )}

          </div>

        </Panel>

        {error && (
          <p
            role="alert"
            className="rounded-2xl border border-red-400/25 bg-red-500/10 px-5 py-4 text-sm text-red-200"
          >
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4">

          <button
            type="button"
            onClick={handleSave}
            className="btn-gold"
          >

            <Save
              size={17}
              aria-hidden="true"
            />

            Save Settings

          </button>

          <p className="flex items-center gap-2 text-xs text-[#767c8a]">

            <Sparkles
              size={13}
              aria-hidden="true"
            />

            Settings feed the timetable generator immediately.

          </p>

        </div>

      </div>

    </div>
  );
}

export default SchoolSettingsPage;
