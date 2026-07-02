import { useState, useEffect } from "react";

import {
  getSchoolSettings,
  saveSchoolSettings,
} from "../../services/schoolSettingsService";

function SchoolSettingsPage() {
  const [settings, setSettings] = useState({
    academicYear: "2026-2027",
    streamStartClass: "11",

    schoolStartTime: "08:30",
    schoolEndTime: "16:00",
    periodDuration: 45,

    workingDays: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
    ],

    extendedClassesEnabled: false,
    extendedStartTime: "16:00",
    extendedEndTime: "18:00",

    maxPeriodsPerTeacher: 6,
    maxConsecutivePeriods: 2,

    allowDoubleLabs: true,
    saturdayHalfDay: false,

    breaks: [],
  });

  useEffect(() => {
    const saved = getSchoolSettings();

    if (saved) {
      setSettings(saved);
    }
  }, []);

  const handleChange = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleWorkingDay = (day) => {
    const exists = settings.workingDays.includes(day);

    if (exists) {
      handleChange(
        "workingDays",
        settings.workingDays.filter((d) => d !== day)
      );
    } else {
      handleChange(
        "workingDays",
        [...settings.workingDays, day]
      );
    }
  };

  const addBreak = () => {
    handleChange("breaks", [
      ...settings.breaks,
      {
        name: "",
        time: "",
        duration: 15,
      },
    ]);
  };

  const updateBreak = (index, field, value) => {
    const updated = [...settings.breaks];

    updated[index][field] = value;

    handleChange("breaks", updated);
  };

  const deleteBreak = (index) => {
    const updated = settings.breaks.filter(
      (_, i) => i !== index
    );

    handleChange("breaks", updated);
  };

  const handleSave = () => {
    saveSchoolSettings(settings);

    alert("Settings Saved Successfully");
  };

  return (
    <div className="text-white">

      <h1 className="text-3xl font-bold">
        School Settings
      </h1>

      <p className="mt-2 text-slate-400">
        Configure timetable and academic settings.
      </p>

      <div className="mt-8 space-y-8">

        {/* ACADEMIC SETTINGS */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">

          <h2 className="text-xl font-semibold mb-4">
            Academic Settings
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <div>
              <label className="block mb-2">
                Academic Year
              </label>

              <input
                value={settings.academicYear}
                onChange={(e) =>
                  handleChange(
                    "academicYear",
                    e.target.value
                  )
                }
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3"
              />
            </div>

            <div>
              <label className="block mb-2">
                Stream Starts From Class
              </label>

              <select
                value={settings.streamStartClass}
                onChange={(e) =>
                  handleChange(
                    "streamStartClass",
                    e.target.value
                  )
                }
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3"
              >
                <option value="9">Class 9</option>
                <option value="10">Class 10</option>
                <option value="11">Class 11</option>
                <option value="12">Class 12</option>
              </select>
            </div>

          </div>
        </div>

        {/* SCHOOL TIMINGS */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">

          <h2 className="text-xl font-semibold mb-4">
            School Timings
          </h2>

          <div className="grid md:grid-cols-3 gap-4">

            <input
              type="time"
              value={settings.schoolStartTime}
              onChange={(e) =>
                handleChange(
                  "schoolStartTime",
                  e.target.value
                )
              }
              className="rounded-xl border border-slate-700 bg-slate-950 p-3"
            />

            <input
              type="time"
              value={settings.schoolEndTime}
              onChange={(e) =>
                handleChange(
                  "schoolEndTime",
                  e.target.value
                )
              }
              className="rounded-xl border border-slate-700 bg-slate-950 p-3"
            />

            <input
              type="number"
              value={settings.periodDuration}
              onChange={(e) =>
                handleChange(
                  "periodDuration",
                  Number(e.target.value)
                )
              }
              placeholder="Period Duration"
              className="rounded-xl border border-slate-700 bg-slate-950 p-3"
            />

          </div>
        </div>

        {/* WORKING DAYS */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">

          <h2 className="text-xl font-semibold mb-4">
            Working Days
          </h2>

          <div className="flex flex-wrap gap-3">

            {[
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ].map((day) => (
              <button
                key={day}
                onClick={() => toggleWorkingDay(day)}
                className={`px-4 py-2 rounded-xl ${
                  settings.workingDays.includes(day)
                    ? "bg-blue-600"
                    : "bg-slate-800"
                }`}
              >
                {day}
              </button>
            ))}

          </div>
        </div>

        {/* EXTENDED CLASSES */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">

          <h2 className="text-xl font-semibold mb-4">
            Extended Classes
          </h2>

          <label className="flex items-center gap-3">

            <input
              type="checkbox"
              checked={
                settings.extendedClassesEnabled
              }
              onChange={(e) =>
                handleChange(
                  "extendedClassesEnabled",
                  e.target.checked
                )
              }
            />

            Enable Extended Classes
          </label>

          {settings.extendedClassesEnabled && (
            <div className="grid md:grid-cols-2 gap-4 mt-4">

              <input
                type="time"
                value={settings.extendedStartTime}
                onChange={(e) =>
                  handleChange(
                    "extendedStartTime",
                    e.target.value
                  )
                }
                className="rounded-xl border border-slate-700 bg-slate-950 p-3"
              />

              <input
                type="time"
                value={settings.extendedEndTime}
                onChange={(e) =>
                  handleChange(
                    "extendedEndTime",
                    e.target.value
                  )
                }
                className="rounded-xl border border-slate-700 bg-slate-950 p-3"
              />

            </div>
          )}

        </div>

        {/* RULES */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">

          <h2 className="text-xl font-semibold mb-4">
            Timetable Rules
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <input
              type="number"
              value={settings.maxPeriodsPerTeacher}
              onChange={(e) =>
                handleChange(
                  "maxPeriodsPerTeacher",
                  Number(e.target.value)
                )
              }
              placeholder="Max Periods Per Teacher"
              className="rounded-xl border border-slate-700 bg-slate-950 p-3"
            />

            <input
              type="number"
              value={settings.maxConsecutivePeriods}
              onChange={(e) =>
                handleChange(
                  "maxConsecutivePeriods",
                  Number(e.target.value)
                )
              }
              placeholder="Max Consecutive Periods"
              className="rounded-xl border border-slate-700 bg-slate-950 p-3"
            />

          </div>

          <div className="mt-4 space-y-3">

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.allowDoubleLabs}
                onChange={(e) =>
                  handleChange(
                    "allowDoubleLabs",
                    e.target.checked
                  )
                }
              />
              Allow Double Period Labs
            </label>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.saturdayHalfDay}
                onChange={(e) =>
                  handleChange(
                    "saturdayHalfDay",
                    e.target.checked
                  )
                }
              />
              Saturday Half Day
            </label>

          </div>
        </div>

        {/* BREAKS */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">

          <div className="flex items-center justify-between">

            <h2 className="text-xl font-semibold">
              Breaks
            </h2>

            <button
              onClick={addBreak}
              className="rounded-xl bg-blue-600 px-4 py-2"
            >
              + Add Break
            </button>

          </div>

          <div className="mt-4 space-y-4">

            {settings.breaks.map((breakItem, index) => (
              <div
                key={index}
                className="grid md:grid-cols-4 gap-3"
              >

                <input
                  placeholder="Break Name"
                  value={breakItem.name}
                  onChange={(e) =>
                    updateBreak(
                      index,
                      "name",
                      e.target.value
                    )
                  }
                  className="rounded-xl border border-slate-700 bg-slate-950 p-3"
                />

                <input
                  type="time"
                  value={breakItem.time}
                  onChange={(e) =>
                    updateBreak(
                      index,
                      "time",
                      e.target.value
                    )
                  }
                  className="rounded-xl border border-slate-700 bg-slate-950 p-3"
                />

                <input
                  type="number"
                  value={breakItem.duration}
                  onChange={(e) =>
                    updateBreak(
                      index,
                      "duration",
                      Number(e.target.value)
                    )
                  }
                  className="rounded-xl border border-slate-700 bg-slate-950 p-3"
                />

                <button
                  onClick={() =>
                    deleteBreak(index)
                  }
                  className="rounded-xl bg-red-600"
                >
                  Delete
                </button>

              </div>
            ))}

          </div>
        </div>

        {/* SAVE */}
        <button
          onClick={handleSave}
          className="rounded-2xl bg-green-600 px-6 py-4 font-semibold hover:bg-green-500"
        >
          Save Settings
        </button>

      </div>
    </div>
  );
}

export default SchoolSettingsPage;