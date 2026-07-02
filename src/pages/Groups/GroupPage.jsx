import { useState, useEffect } from "react";

import {
  getGroups,
  addGroup,
} from "../../services/groupService";

import {
  getSubjects,
} from "../../services/subjectService";

function GroupPage() {
  const [groups, setGroups] = useState([]);
  const [subjects, setSubjects] = useState([]);

  const [form, setForm] = useState({
    name: "",
    subjects: [],
  });

  useEffect(() => {
    setGroups(getGroups());
    setSubjects(getSubjects());
  }, []);

  const handleSubjectToggle = (subjectName) => {
    if (form.subjects.includes(subjectName)) {
      setForm({
        ...form,
        subjects: form.subjects.filter(
          (s) => s !== subjectName
        ),
      });
    } else {
      setForm({
        ...form,
        subjects: [...form.subjects, subjectName],
      });
    }
  };

  const handleSubmit = () => {
    if (!form.name) {
      alert("Enter group name");
      return;
    }

    addGroup(form);

    setGroups(getGroups());

    setForm({
      name: "",
      subjects: [],
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      <h1 className="text-3xl font-bold">
        Groups
      </h1>

      <p className="text-slate-400 mt-2">
        Create streams and subject groups.
      </p>

      {/* FORM */}
      <div className="mt-6 max-w-2xl bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-6">

        <div className="grid gap-4">

          <input
            className="p-3 rounded-lg bg-slate-950 border border-slate-700"
            placeholder="Group Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
          />

          <div>

            <p className="mb-3 font-semibold">
              Select Subjects
            </p>

            <div className="grid md:grid-cols-2 gap-2">

              {subjects.map((subject, index) => (
                <label
                  key={index}
                  className="flex items-center gap-2 p-3 rounded-lg bg-slate-950 border border-slate-800"
                >
                  <input
                    type="checkbox"
                    checked={form.subjects.includes(
                      subject.name
                    )}
                    onChange={() =>
                      handleSubjectToggle(
                        subject.name
                      )
                    }
                  />

                  {subject.name}
                </label>
              ))}

            </div>

          </div>

          <button
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-500 p-3 rounded-xl font-semibold"
          >
            Add Group
          </button>

        </div>

      </div>

      {/* GROUP LIST */}

      <div className="mt-10">

        <h2 className="text-xl font-semibold mb-4">
          Group List
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          {groups.map((group, index) => (
            <div
              key={index}
              className="bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-5"
            >
              <h3 className="text-lg font-bold">
                {group.name}
              </h3>

              <div className="mt-3 flex flex-wrap gap-2">

                {group.subjects.map(
                  (subject, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-slate-800 text-sm"
                    >
                      {subject}
                    </span>
                  )
                )}

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default GroupPage;