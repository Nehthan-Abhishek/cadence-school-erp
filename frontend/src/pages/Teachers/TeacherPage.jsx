import { useMemo, useState } from "react";

import {
  Users,
  Plus,
  Pencil,
  Trash2,
  Save,
  BookOpen,
  Clock3,
  School,
  UserRound,
} from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Panel from "../../components/ui/Panel";
import StatCard from "../../components/ui/StatCard";
import Field from "../../components/ui/Field";
import SearchField from "../../components/ui/SearchField";
import EmptyState from "../../components/ui/EmptyState";

import {
  getTeachers,
  addTeacher,
  updateTeacher,
  deleteTeacher,
} from "../../services/teacherService";

import { getSubjects } from "../../services/subjectService";
import { getClasses } from "../../services/classService";

const emptyForm = {
  name: "",
  subjects: [],
  classes: [],
  maxPeriods: "",
};

function TeacherPage() {
  const [teachers, setTeachers] = useState(() => getTeachers());

  const [subjects] = useState(() => getSubjects());

  const [classes] = useState(() => getClasses());

  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [error, setError] = useState("");

  const [form, setForm] = useState(emptyForm);

  const classLabels = useMemo(
    () =>
      classes.map(
        (item) => `${item.className} · ${item.section}`
      ),
    [classes]
  );

  const filteredTeachers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return teachers;

    return teachers.filter((teacher) =>
      [
        teacher.name,
        ...(teacher.subjects || []),
        ...(teacher.classes || []),
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [teachers, search]);

  const averageLoad = teachers.length
    ? Math.round(
        teachers.reduce(
          (total, teacher) =>
            total + (Number(teacher.maxPeriods) || 0),
          0
        ) / teachers.length
      )
    : 0;

  const toggleValue = (fieldName, value) => {
    setForm((prev) => ({
      ...prev,
      [fieldName]: prev[fieldName].includes(value)
        ? prev[fieldName].filter((item) => item !== value)
        : [...prev[fieldName], value],
    }));
  };

  const resetForm = () => {
    setEditingId(null);
    setError("");
    setForm(emptyForm);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const name = form.name.trim();

    if (!name) {
      setError("Enter the teacher's name.");
      return;
    }

    if (form.subjects.length === 0) {
      setError("Select at least one subject for this teacher.");
      return;
    }

    const maxPeriods = Number(form.maxPeriods);

    if (
      form.maxPeriods !== "" &&
      (maxPeriods <= 0 || !Number.isFinite(maxPeriods))
    ) {
      setError("Maximum periods must be greater than zero.");
      return;
    }

    const duplicate = teachers.some(
      (teacher) =>
        teacher.name.toLowerCase() === name.toLowerCase() &&
        teacher.id !== editingId
    );

    if (duplicate) {
      setError("A teacher with this name already exists.");
      return;
    }

    const teacherData = {
      name,
      subjects: form.subjects,
      classes: form.classes,
      maxPeriods: maxPeriods || 0,
    };

    if (editingId) {
      updateTeacher(editingId, teacherData);
    } else {
      addTeacher(teacherData);
    }

    setTeachers(getTeachers());
    resetForm();
  };

  const handleEdit = (teacher) => {
    setEditingId(teacher.id);
    setError("");

    setForm({
      name: teacher.name || "",
      subjects: Array.isArray(teacher.subjects)
        ? teacher.subjects
        : teacher.subject
          ? [teacher.subject]
          : [],
      classes: Array.isArray(teacher.classes)
        ? teacher.classes
        : teacher.classes
          ? [teacher.classes]
          : [],
      maxPeriods: teacher.maxPeriods || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (teacher) => {
    const confirmed = window.confirm(
      `Delete "${teacher.name}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    deleteTeacher(teacher.id);

    setTeachers(getTeachers());

    if (editingId === teacher.id) {
      resetForm();
    }
  };

  return (
    <div className="animate-fadeIn mx-auto max-w-7xl">

      <PageHeader
        eyebrow="Faculty Management"
        title="Teachers"
        description="Manage faculty profiles, subject expertise, class assignments and teaching workload."
        icon={Users}
        highlight={
          <div className="glass flex items-center gap-3 rounded-2xl px-5 py-3">

            <UserRound
              size={18}
              className="text-gold-300"
              aria-hidden="true"
            />

            <span className="text-sm text-[#c7cbd4]">
              {teachers.length} faculty members
            </span>

          </div>
        }
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <StatCard
          label="Teachers"
          value={teachers.length}
          icon={Users}
          tone="gold"
        />

        <StatCard
          label="Subjects Covered"
          value={
            new Set(teachers.flatMap((teacher) => teacher.subjects || []))
              .size
          }
          icon={BookOpen}
        />

        <StatCard
          label="Avg Period Cap"
          value={averageLoad}
          icon={Clock3}
          hint="Per teacher, per day"
        />

        <StatCard
          label="Class Assignments"
          value={teachers.reduce(
            (total, teacher) => total + (teacher.classes?.length || 0),
            0
          )}
          icon={School}
        />

      </div>

      <div className="grid gap-6 xl:grid-cols-[440px_1fr]">

        <Panel
          title={editingId ? "Edit Teacher" : "Add Teacher"}
          subtitle="Create a faculty profile and assign workload."
          icon={editingId ? Pencil : Plus}
        >

          <form
            onSubmit={handleSubmit}
            className="space-y-5 p-6"
          >

            <Field label="Teacher Name">

              <input
                className="field"
                placeholder="e.g. Ananya Rao"
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                required
              />

            </Field>

            <Field label="Maximum Periods / Day" hint="Optional">

              <input
                type="number"
                min="1"
                className="field"
                placeholder="6"
                value={form.maxPeriods}
                onChange={(event) =>
                  setForm({
                    ...form,
                    maxPeriods: event.target.value,
                  })
                }
              />

            </Field>

            <div>

              <p className="mb-2 text-sm font-medium text-[#c7cbd4]">
                Subjects
              </p>

              {subjects.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-white/10 px-4 py-3 text-sm text-[#8d93a1]">
                  Add subjects first to assign expertise.
                </p>
              ) : (
                <div className="flex max-h-52 flex-wrap gap-2 overflow-y-auto pr-1">

                  {subjects.map((subject) => {
                    const active = form.subjects.includes(subject.name);

                    return (
                      <button
                        key={subject.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          toggleValue("subjects", subject.name)
                        }
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                          active
                            ? "border-gold-400/60 bg-gold-400/20 text-gold-200"
                            : "border-white/10 bg-white/[0.03] text-[#9aa0ad] hover:border-white/25 hover:text-white"
                        }`}
                      >
                        {subject.name}
                      </button>
                    );
                  })}

                </div>
              )}

            </div>

            <div>

              <p className="mb-2 text-sm font-medium text-[#c7cbd4]">
                Assigned Classes
              </p>

              {classLabels.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-white/10 px-4 py-3 text-sm text-[#8d93a1]">
                  Create classes to assign them here.
                </p>
              ) : (
                <div className="flex max-h-40 flex-wrap gap-2 overflow-y-auto pr-1">

                  {classLabels.map((label) => {
                    const active = form.classes.includes(label);

                    return (
                      <button
                        key={label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleValue("classes", label)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                          active
                            ? "border-sky-400/50 bg-sky-400/15 text-sky-200"
                            : "border-white/10 bg-white/[0.03] text-[#9aa0ad] hover:border-white/25 hover:text-white"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}

                </div>
              )}

            </div>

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
                    Add Teacher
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
            placeholder="Search teachers, subjects or classes..."
            className="max-w-xl"
          />

          {filteredTeachers.length === 0 ? (
            <EmptyState
              icon={Users}
              title={search ? "No matching teachers" : "No teachers yet"}
              description={
                search
                  ? "Try a different name, subject or class."
                  : "Add your first faculty member to start building the timetable."
              }
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">

              {filteredTeachers.map((teacher) => (
                <Panel
                  key={teacher.id}
                  className="glass-hover"
                >

                  <div className="p-5">

                    <div className="flex items-start justify-between gap-3">

                      <div className="flex items-center gap-3">

                        <span className="font-display flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300/90 to-gold-600/90 text-sm font-bold text-ink-950">

                          {(teacher.name?.[0] || "T").toUpperCase()}

                        </span>

                        <div>

                          <h3 className="font-semibold text-white">
                            {teacher.name}
                          </h3>

                          <p className="text-xs text-[#8d93a1]">
                            {teacher.maxPeriods
                              ? `${teacher.maxPeriods} periods / day`
                              : "No period cap"}
                          </p>

                        </div>

                      </div>

                      <div className="flex gap-1.5">

                        <button
                          type="button"
                          onClick={() => handleEdit(teacher)}
                          aria-label={`Edit ${teacher.name}`}
                          className="rounded-xl bg-white/[0.06] p-2 text-gold-300 transition hover:bg-gold-400 hover:text-ink-950"
                        >
                          <Pencil
                            size={15}
                            aria-hidden="true"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(teacher)}
                          aria-label={`Delete ${teacher.name}`}
                          className="rounded-xl bg-white/[0.06] p-2 text-red-300 transition hover:bg-red-500 hover:text-white"
                        >
                          <Trash2
                            size={15}
                            aria-hidden="true"
                          />
                        </button>

                      </div>

                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">

                      {(teacher.subjects || []).map((subject) => (
                        <span
                          key={subject}
                          className="rounded-full bg-gold-400/10 px-2.5 py-1 text-[11px] text-gold-200"
                        >
                          {subject}
                        </span>
                      ))}

                    </div>

                    <p className="mt-4 flex items-center gap-2 text-xs text-[#767c8a]">

                      <School
                        size={13}
                        aria-hidden="true"
                      />

                      {(teacher.classes || []).length > 0
                        ? (teacher.classes || []).join(", ")
                        : "No classes assigned"}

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

export default TeacherPage;
