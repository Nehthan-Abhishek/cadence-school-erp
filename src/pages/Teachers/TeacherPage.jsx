import { useState, useEffect } from "react";

import {
  getTeachers,
  addTeacher,
  deleteTeacher,
} from "../../services/teacherService";

function TeacherPage() {
  const [teachers, setTeachers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    subjects: [],
    classes: [],
    maxPeriods: "",
  });

  useEffect(() => {
    setTeachers(getTeachers());
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    if (!form.name || form.subjects.length === 0) {
      alert("Please fill required fields");
      return;
    }

    addTeacher({
      ...form,
      maxPeriods: Number(form.maxPeriods || 0),
    });

    setTeachers(getTeachers());

    setForm({
      name: "",
      subjects: [],
      classes: [],
      maxPeriods: "",
    });
  };

  const handleDelete = (index) => {
    if (window.confirm("Delete this teacher?")) {
      deleteTeacher(index);
      setTeachers(getTeachers());
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Teachers Module
        </h1>

        <p className="text-slate-400 mt-2">
          Manage teachers, subjects and workload.
        </p>
      </div>

      {/* FORM */}
      <div className="max-w-xl bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-6 shadow-lg">

        <div className="grid gap-4">

          <input
            className="p-3 rounded-lg bg-slate-950 border border-slate-700 focus:outline-none focus:border-blue-500"
            placeholder="Teacher Name"
            value={form.name}
            onChange={(e) =>
              handleChange("name", e.target.value)
            }
          />

          {/* SUBJECTS */}
          <div>
            <label className="block mb-2 text-slate-300">
              Subjects
            </label>

            <select
              multiple
              value={form.subjects}
              onChange={(e) => {
                const values = Array.from(
                  e.target.selectedOptions,
                  (option) => option.value
                );

                handleChange("subjects", values);
              }}
              className="w-full h-32 p-3 rounded-lg bg-slate-950 border border-slate-700 focus:outline-none focus:border-blue-500"
            >
              <option value="Math">Math</option>
              <option value="Science">Science</option>
              <option value="English">English</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
            </select>
          </div>

          {/* CLASSES */}
          <div>
            <label className="block mb-2 text-slate-300">
              Classes
            </label>

            <select
              multiple
              value={form.classes}
              onChange={(e) => {
                const values = Array.from(
                  e.target.selectedOptions,
                  (option) => option.value
                );

                handleChange("classes", values);
              }}
              className="w-full h-32 p-3 rounded-lg bg-slate-950 border border-slate-700 focus:outline-none focus:border-blue-500"
            >
              <option value="10A">10A</option>
              <option value="10B">10B</option>
              <option value="10C">10C</option>
              <option value="11A">11A</option>
              <option value="12A">12A</option>
            </select>
          </div>

          <input
            type="number"
            className="p-3 rounded-lg bg-slate-950 border border-slate-700 focus:outline-none focus:border-blue-500"
            placeholder="Max Periods Per Day"
            value={form.maxPeriods}
            onChange={(e) =>
              handleChange("maxPeriods", e.target.value)
            }
          />

          <button
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-500 transition-all p-3 rounded-xl font-semibold"
          >
            Add Teacher
          </button>

        </div>

      </div>

      {/* LIST */}
      <div className="mt-10">

        <h2 className="text-xl font-semibold mb-4">
          Teacher List
        </h2>

        {teachers.length === 0 ? (
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 text-slate-400">
            No teachers added yet.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">

            {teachers.map((t, index) => {

              const subjects = Array.isArray(t.subjects)
                ? t.subjects
                : t.subject
                ? [t.subject]
                : [];

              const classes = Array.isArray(t.classes)
                ? t.classes
                : typeof t.classes === "string"
                ? [t.classes]
                : [];

              return (
                <div
                  key={index}
                  className="relative bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-5 hover:scale-[1.02] transition-all shadow-md"
                >

                  <button
                    onClick={() => handleDelete(index)}
                    className="absolute top-4 right-4 text-red-400 hover:text-red-300 text-xl"
                    title="Delete Teacher"
                  >
                    🗑
                  </button>

                  <h3 className="text-lg font-bold">
                    {t.name}
                  </h3>

                  <div className="mt-4">
                    <p className="text-slate-400 mb-2">
                      Subjects
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {subjects.length > 0 ? (
                        subjects.map((subject, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-full bg-blue-900/40 text-blue-300 text-sm"
                          >
                            {subject}
                          </span>
                        ))
                      ) : (
                        <span className="text-slate-500">
                          Not Assigned
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-slate-400 mb-2">
                      Classes
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {classes.length > 0 ? (
                        classes.map((cls, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-full bg-purple-900/40 text-purple-300 text-sm"
                          >
                            {cls}
                          </span>
                        ))
                      ) : (
                        <span className="text-slate-500">
                          Not Assigned
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-slate-400 mt-4">
                    Max Periods / Day:
                    <span className="text-white ml-2">
                      {t.maxPeriods || 0}
                    </span>
                  </p>

                </div>
              );
            })}

          </div>
        )}

      </div>

    </div>
  );
}

export default TeacherPage;