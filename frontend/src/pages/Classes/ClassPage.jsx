import { useState, useEffect } from "react";

import {
  getClasses,
  addClass,
  deleteClass,
} from "../../services/classService";

function ClassPage() {
  const [classes, setClasses] = useState([]);

  const [form, setForm] = useState({
    className: "",
    section: "",
    boys: 0,
    girls: 0,
  });

  useEffect(() => {
    setClasses(getClasses());
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    if (!form.className || !form.section) {
      alert("Please select class and section");
      return;
    }

    const boys = Number(form.boys || 0);
    const girls = Number(form.girls || 0);

    const newClass = {
      className: form.className,
      section: form.section,
      boys,
      girls,
      totalStudents: boys + girls,
    };

    addClass(newClass);

    setClasses(getClasses());

    setForm({
      className: "",
      section: "",
      boys: 0,
      girls: 0,
    });
  };

  const handleDelete = (index) => {
    if (window.confirm("Delete this class?")) {
      deleteClass(index);
      setClasses(getClasses());
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Classes & Sections
        </h1>

        <p className="text-slate-400 mt-2">
          Manage class sections and student strength.
        </p>
      </div>

      {/* FORM CARD */}
      <div className="max-w-xl bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-6 shadow-lg">

        <div className="grid gap-4">

          {/* CLASS */}
          <select
            className="p-3 rounded-lg bg-slate-950 border border-slate-700 w-full focus:outline-none focus:border-blue-500"
            value={form.className}
            onChange={(e) =>
              handleChange("className", e.target.value)
            }
          >
            <option value="">Select Class</option>

            {[...Array(12)].map((_, i) => (
              <option
                key={i}
                value={i + 1}
              >
                Class {i + 1}
              </option>
            ))}
          </select>

          {/* SECTION */}
          <select
            className="p-3 rounded-lg bg-slate-950 border border-slate-700 w-full focus:outline-none focus:border-blue-500"
            value={form.section}
            onChange={(e) =>
              handleChange("section", e.target.value)
            }
          >
            <option value="">Select Section</option>

            {["A", "B", "C", "D"].map((section) => (
              <option
                key={section}
                value={section}
              >
                Section {section}
              </option>
            ))}
          </select>

          {/* BOYS */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">

            <label className="block text-slate-300 mb-2">
              Boys Count
            </label>

            <input
              type="number"
              min="0"
              value={form.boys}
              onChange={(e) =>
                handleChange("boys", e.target.value)
              }
              className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700 focus:outline-none focus:border-blue-500"
            />

          </div>

          {/* GIRLS */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">

            <label className="block text-slate-300 mb-2">
              Girls Count
            </label>

            <input
              type="number"
              min="0"
              value={form.girls}
              onChange={(e) =>
                handleChange("girls", e.target.value)
              }
              className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700 focus:outline-none focus:border-blue-500"
            />

          </div>

          {/* TOTAL PREVIEW */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">

            <p className="text-slate-400">
              Total Students
            </p>

            <p className="text-2xl font-bold mt-1">
              {Number(form.boys || 0) +
                Number(form.girls || 0)}
            </p>

          </div>

          {/* BUTTON */}
          <button
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-500 transition-all p-3 rounded-xl font-semibold"
          >
            Add Class
          </button>

        </div>

      </div>

      {/* CLASS LIST */}
      <div className="mt-10">

        <h2 className="text-xl font-semibold mb-4">
          Class List
        </h2>

        {classes.length === 0 ? (
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 text-slate-400">
            No classes added yet.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">

            {classes.map((c, index) => (
              <div
                key={index}
                className="relative bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-5 hover:scale-[1.02] transition-all shadow-md"
              >

                {/* DELETE */}
                <button
                  onClick={() =>
                    handleDelete(index)
                  }
                  className="absolute top-4 right-4 text-red-400 hover:text-red-300 text-xl"
                  title="Delete Class"
                >
                  🗑
                </button>

                <h3 className="text-lg font-bold">
                  Class {c.className} - {c.section}
                </h3>

                <div className="mt-4 space-y-2">

                  <p className="text-slate-400">
                    Total Students:
                    <span className="text-white ml-2">
                      {c.totalStudents}
                    </span>
                  </p>

                  <p className="text-slate-400">
                    Boys:
                    <span className="text-white ml-2">
                      {c.boys}
                    </span>
                  </p>

                  <p className="text-slate-400">
                    Girls:
                    <span className="text-white ml-2">
                      {c.girls}
                    </span>
                  </p>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default ClassPage;