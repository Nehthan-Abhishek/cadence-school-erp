import { useState, useEffect } from "react";

import {
  getSubjects,
  addSubject,
  deleteSubject,
} from "../../services/subjectService";

function SubjectPage() {
  const [subjects, setSubjects] = useState([]);

  const [form, setForm] = useState({
    name: "",
    category: "Core",
    periodsPerWeek: "",
  });

  useEffect(() => {
    setSubjects(getSubjects());
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.periodsPerWeek) {
      alert("Please fill all required fields");
      return;
    }

    addSubject({
      name: form.name,
      category: form.category,
      periodsPerWeek: Number(form.periodsPerWeek),
    });

    setSubjects(getSubjects());

    setForm({
      name: "",
      category: "Core",
      periodsPerWeek: "",
    });
  };

  const handleDelete = (index) => {
    if (window.confirm("Delete this subject?")) {
      deleteSubject(index);
      setSubjects(getSubjects());
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Subject Master
        </h1>

        <p className="text-slate-400 mt-2">
          Create and manage all subjects available in the school.
        </p>
      </div>

      {/* FORM CARD */}
      <div className="max-w-xl bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-6 shadow-lg">

        <div className="grid gap-4">

          <input
            className="p-3 rounded-lg bg-slate-950 border border-slate-700 focus:outline-none focus:border-blue-500"
            placeholder="Subject Name"
            value={form.name}
            onChange={(e) =>
              handleChange("name", e.target.value)
            }
          />

          <select
            className="p-3 rounded-lg bg-slate-950 border border-slate-700 focus:outline-none focus:border-blue-500"
            value={form.category}
            onChange={(e) =>
              handleChange("category", e.target.value)
            }
          >
            <option value="Core">Core</option>
            <option value="Elective">Elective</option>
          </select>

          <input
            type="number"
            className="p-3 rounded-lg bg-slate-950 border border-slate-700 focus:outline-none focus:border-blue-500"
            placeholder="Periods Per Week"
            value={form.periodsPerWeek}
            onChange={(e) =>
              handleChange("periodsPerWeek", e.target.value)
            }
          />

          <button
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-500 transition-all p-3 rounded-xl font-semibold"
          >
            Add Subject
          </button>

        </div>

      </div>

      {/* SUBJECT LIST */}
      <div className="mt-10">

        <h2 className="text-xl font-semibold mb-4">
          Subject List
        </h2>

        {subjects.length === 0 ? (
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 text-slate-400">
            No subjects added yet.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">

            {subjects.map((subject, index) => (
              <div
                key={index}
                className="relative bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-5 hover:scale-[1.02] transition-all shadow-md"
              >

                {/* DELETE BUTTON */}
                <button
                  onClick={() => handleDelete(index)}
                  className="absolute top-4 right-4 text-red-400 hover:text-red-300 text-xl"
                  title="Delete Subject"
                >
                  🗑
                </button>

                <h3 className="text-lg font-bold">
                  {subject.name}
                </h3>

                <div className="mt-3 flex gap-2">

                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      subject.category === "Core"
                        ? "bg-blue-900/40 text-blue-300"
                        : "bg-purple-900/40 text-purple-300"
                    }`}
                  >
                    {subject.category}
                  </span>

                </div>

                <p className="text-slate-400 mt-4">
                  Periods / Week:{" "}
                  <span className="text-white">
                    {subject.periodsPerWeek}
                  </span>
                </p>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default SubjectPage;