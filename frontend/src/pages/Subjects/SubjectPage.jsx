import { useMemo, useState } from "react";

import {
  BookOpen,
  Plus,
  Pencil,
  Trash2,
  Save,
  Clock3,
  UserRound,
  Layers,
} from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Panel from "../../components/ui/Panel";
import StatCard from "../../components/ui/StatCard";
import Field from "../../components/ui/Field";
import SearchField from "../../components/ui/SearchField";
import EmptyState from "../../components/ui/EmptyState";

import {
  getSubjects,
  addSubject,
  updateSubject,
  deleteSubject,
} from "../../services/subjectService";

import { getTeachers } from "../../services/teacherService";

const categories = ["Core", "Elective", "Language", "Activity", "Lab"];

const emptyForm = {
  name: "",
  category: "Core",
  teacher: "",
  periodsPerWeek: "",
};

function SubjectPage() {
  const [subjects, setSubjects] = useState(() => getSubjects());

  const [teachers] = useState(() => getTeachers());

  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [error, setError] = useState("");

  const [form, setForm] = useState(emptyForm);

  const filteredSubjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return subjects;

    return subjects.filter((subject) =>
      [subject.name, subject.category, subject.teacher]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [subjects, search]);

  const totalPeriods = subjects.reduce(
    (total, subject) =>
      total + (Number(subject.periodsPerWeek) || 0),
    0
  );

  const resetForm = () => {
    setEditingId(null);
    setError("");
    setForm(emptyForm);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const name = form.name.trim();
    const periods = Number(form.periodsPerWeek);

    if (!name) {
      setError("Enter the subject name.");
      return;
    }

    if (
      form.periodsPerWeek !== "" &&
      (periods <= 0 || !Number.isFinite(periods))
    ) {
      setError("Periods per week must be greater than zero.");
      return;
    }

    const duplicate = subjects.some(
      (subject) =>
        subject.name.toLowerCase() === name.toLowerCase() &&
        subject.id !== editingId
    );

    if (duplicate) {
      setError("This subject already exists.");
      return;
    }

    const subjectData = {
      name,
      category: form.category,
      teacher: form.teacher,
      periodsPerWeek: periods || 0,
    };

    if (editingId) {
      updateSubject(editingId, subjectData);
    } else {
      addSubject(subjectData);
    }

    setSubjects(getSubjects());
    resetForm();
  };

  const handleEdit = (subject) => {
    setEditingId(subject.id);
    setError("");

    setForm({
      name: subject.name || "",
      category: subject.category || "Core",
      teacher: subject.teacher || "",
      periodsPerWeek: subject.periodsPerWeek || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (subject) => {
    const confirmed = window.confirm(
      `Delete "${subject.name}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    deleteSubject(subject.id);

    setSubjects(getSubjects());

    if (editingId === subject.id) {
      resetForm();
    }
  };

  return (
    <div className="animate-fadeIn mx-auto max-w-7xl">

      <PageHeader
        eyebrow="Curriculum"
        title="Subjects"
        description="Define the subjects your school teaches, their category and weekly period demand."
        icon={BookOpen}
        highlight={
          <div className="glass flex items-center gap-3 rounded-2xl px-5 py-3">

            <Layers
              size={18}
              className="text-gold-300"
              aria-hidden="true"
            />

            <span className="text-sm text-[#c7cbd4]">
              {subjects.length} subjects
            </span>

          </div>
        }
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <StatCard
          label="Subjects"
          value={subjects.length}
          icon={BookOpen}
          tone="gold"
        />

        <StatCard
          label="Core Subjects"
          value={
            subjects.filter(
              (subject) => subject.category === "Core"
            ).length
          }
          icon={Layers}
        />

        <StatCard
          label="Weekly Periods"
          value={totalPeriods}
          icon={Clock3}
          hint="Demanded across classes"
        />

        <StatCard
          label="Assigned Teachers"
          value={
            new Set(
              subjects
                .map((subject) => subject.teacher)
                .filter(Boolean)
            ).size
          }
          icon={UserRound}
        />

      </div>

      <div className="grid gap-6 xl:grid-cols-[400px_1fr]">

        <Panel
          title={editingId ? "Edit Subject" : "Add Subject"}
          subtitle="Every subject becomes part of the timetable demand."
          icon={editingId ? Pencil : Plus}
        >

          <form
            onSubmit={handleSubmit}
            className="space-y-5 p-6"
          >

            <Field label="Subject Name">

              <input
                className="field"
                placeholder="e.g. Mathematics"
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                required
              />

            </Field>

            <Field label="Category">

              <select
                className="field"
                value={form.category}
                onChange={(event) =>
                  setForm({
                    ...form,
                    category: event.target.value,
                  })
                }
              >

                {categories.map((category) => (
                  <option
                    key={category}
                    value={category}
                  >
                    {category}
                  </option>
                ))}

              </select>

            </Field>

            <Field
              label="Lead Teacher"
              hint="Optional"
            >

              <select
                className="field"
                value={form.teacher}
                onChange={(event) =>
                  setForm({
                    ...form,
                    teacher: event.target.value,
                  })
                }
              >

                <option value="">
                  Unassigned
                </option>

                {teachers.map((teacher) => (
                  <option
                    key={teacher.id}
                    value={teacher.name}
                  >
                    {teacher.name}
                  </option>
                ))}

              </select>

            </Field>

            <Field label="Periods Per Week">

              <input
                type="number"
                min="1"
                className="field"
                placeholder="5"
                value={form.periodsPerWeek}
                onChange={(event) =>
                  setForm({
                    ...form,
                    periodsPerWeek: event.target.value,
                  })
                }
              />

            </Field>

            {error && (
              <p
                role="alert"
                className="rounded-2xl border border-red-400/25 bg-red-500/10 px-4 py-3 text-sm text-red-200"
              >
                {error}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-1">

              <button
                type="submit"
                className="btn-gold flex-1"
              >

                {editingId ? (
                  <>
                    <Save
                      size={17}
                      aria-hidden="true"
                    />
                    Save Changes
                  </>
                ) : (
                  <>
                    <Plus
                      size={17}
                      aria-hidden="true"
                    />
                    Add Subject
                  </>
                )}

              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="btn-ghost"
                >
                  Cancel
                </button>
              )}

            </div>

          </form>

        </Panel>

        <div className="space-y-5">

          <SearchField
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search subjects by name or category..."
            className="max-w-xl"
          />

          {filteredSubjects.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title={search ? "No matching subjects" : "No subjects yet"}
              description={
                search
                  ? "Try another subject or category."
                  : "Add your first subject to begin building the curriculum."
              }
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">

              {filteredSubjects.map((subject) => (
                <Panel
                  key={subject.id}
                  className="glass-hover"
                >

                  <div className="p-5">

                    <div className="flex items-start justify-between gap-3">

                      <div>

                        <h3 className="font-semibold text-white">
                          {subject.name}
                        </h3>

                        <p className="mt-1 flex items-center gap-2 text-xs text-[#8d93a1]">

                          <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-gold-200">
                            {subject.category || "Core"}
                          </span>

                          {subject.periodsPerWeek
                            ? `${subject.periodsPerWeek} periods / week`
                            : "No weekly demand"}

                        </p>

                      </div>

                      <div className="flex gap-1.5">

                        <button
                          type="button"
                          onClick={() => handleEdit(subject)}
                          aria-label={`Edit ${subject.name}`}
                          className="rounded-xl bg-white/[0.06] p-2 text-gold-300 transition hover:bg-gold-400 hover:text-ink-950"
                        >
                          <Pencil
                            size={15}
                            aria-hidden="true"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(subject)}
                          aria-label={`Delete ${subject.name}`}
                          className="rounded-xl bg-white/[0.06] p-2 text-red-300 transition hover:bg-red-500 hover:text-white"
                        >
                          <Trash2
                            size={15}
                            aria-hidden="true"
                          />
                        </button>

                      </div>

                    </div>

                    <p className="mt-4 flex items-center gap-2 text-xs text-[#767c8a]">

                      <UserRound
                        size={13}
                        aria-hidden="true"
                      />

                      {subject.teacher || "No lead teacher assigned"}

                    </p>

                  </div>

                </Panel>
              ))}

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default SubjectPage;
