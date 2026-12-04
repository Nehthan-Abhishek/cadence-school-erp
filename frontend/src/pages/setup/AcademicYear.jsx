import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Sparkles,
} from "lucide-react";

import WizardLayout from "../../components/wizard/WizardLayout";
import Field from "../../components/ui/Field";

import { getSchoolData } from "../../services/schoolService";

import {
  getSchoolSettings,
  saveSchoolSettings,
} from "../../services/schoolSettingsService";

const weekDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function AcademicYear() {
  const navigate = useNavigate();

  const school = getSchoolData();

  const [form, setForm] = useState(() => {
    const saved = getSchoolSettings() || {};

    return {
      academicYear: saved.academicYear || school?.academicYear || "2026-2027",
      schoolStartTime: saved.schoolStartTime || "08:30",
      schoolEndTime: saved.schoolEndTime || "16:00",
      periodDuration: saved.periodDuration || 45,
      workingDays: saved.workingDays || [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
    };
  });

  const [error, setError] = useState("");

  if (!school) {
    return (
      <Navigate
        to="/register"
        replace
      />
    );
  }

  const handleChange = (field, value) => {
    setError("");

    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleDay = (day) => {
    const current = form.workingDays;

    handleChange(
      "workingDays",
      current.includes(day)
        ? current.filter((item) => item !== day)
        : [...current, day]
    );
  };

  const handleFinish = () => {
    if (!form.academicYear.trim()) {
      setError("Enter an academic year, for example 2026-2027.");
      return;
    }

    if (form.schoolStartTime >= form.schoolEndTime) {
      setError("The school end time must be later than the start time.");
      return;
    }

    if (!form.workingDays.length) {
      setError("Select at least one working day.");
      return;
    }

    const existing = getSchoolSettings() || {};

    saveSchoolSettings({
      ...existing,
      academicYear: form.academicYear.trim(),
      schoolStartTime: form.schoolStartTime,
      schoolEndTime: form.schoolEndTime,
      periodDuration: Number(form.periodDuration) || 45,
      workingDays: form.workingDays,
    });

    navigate("/dashboard");
  };

  return (
    <WizardLayout
      step={3}
      totalSteps={3}
      title="Academic Year"
      subtitle="Configure the academic schedule. The timetable generator uses these timings directly."
      onBack={() => navigate("/setup/school")}
      onNext={handleFinish}
      nextLabel="Finish Setup"
      footerNote="You can change this any time"
    >

      <div className="space-y-6">

        <div className="grid gap-5 sm:grid-cols-2">

          <Field label="Academic Year">

            <div className="relative">

              <CalendarDays
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#767c8a]"
              />

              <input
                className="field pl-11"
                placeholder="2026-2027"
                value={form.academicYear}
                onChange={(event) =>
                  handleChange("academicYear", event.target.value)
                }
              />

            </div>

          </Field>

          <Field label="Period Duration" hint="minutes">

            <div className="relative">

              <Clock3
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#767c8a]"
              />

              <input
                type="number"
                min="20"
                max="90"
                className="field pl-11"
                value={form.periodDuration}
                onChange={(event) =>
                  handleChange(
                    "periodDuration",
                    event.target.value
                  )
                }
              />

            </div>

          </Field>

        </div>

        <div className="grid gap-5 sm:grid-cols-2">

          <Field label="School Starts">

            <input
              type="time"
              className="field"
              value={form.schoolStartTime}
              onChange={(event) =>
                handleChange("schoolStartTime", event.target.value)
              }
            />

          </Field>

          <Field label="School Ends">

            <input
              type="time"
              className="field"
              value={form.schoolEndTime}
              onChange={(event) =>
                handleChange("schoolEndTime", event.target.value)
              }
            />

          </Field>

        </div>

        <div>

          <p className="mb-3 text-sm font-medium text-[#c7cbd4]">
            Working Days
          </p>

          <div className="flex flex-wrap gap-2">

            {weekDays.map((day) => {
              const active = form.workingDays.includes(day);

              return (
                <button
                  key={day}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleDay(day)}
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

        <div className="glass-subtle rounded-2xl p-5">

          <p className="flex items-center gap-2 text-sm font-medium text-white">

            <Sparkles
              size={15}
              className="text-gold-300"
              aria-hidden="true"
            />

            Ready to go

          </p>

          <div className="mt-3 space-y-2 text-xs text-[#8d93a1]">

            {[
              "Classes, subjects and teachers can be added from the dashboard",
              "Attendance is tracked per class and date",
              "Reports summarise workload and curriculum coverage",
            ].map((item) => (
              <p
                key={item}
                className="flex items-center gap-2"
              >

                <CheckCircle2
                  size={13}
                  className="text-emerald-300"
                  aria-hidden="true"
                />

                {item}

              </p>
            ))}

          </div>

        </div>

        {error && (
          <p
            role="alert"
            className="rounded-2xl border border-red-400/25 bg-red-500/10 px-4 py-3 text-sm text-red-200"
          >
            {error}
          </p>
        )}

      </div>

    </WizardLayout>
  );
}

export default AcademicYear;
