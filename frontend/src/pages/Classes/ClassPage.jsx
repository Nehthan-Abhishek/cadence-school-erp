import { useMemo, useState } from "react";

import {
  School,
  Plus,
  Pencil,
  Trash2,
  Save,
  Users,
  UserRound,
  Grid2x2,
} from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Panel from "../../components/ui/Panel";
import StatCard from "../../components/ui/StatCard";
import Field from "../../components/ui/Field";
import SearchField from "../../components/ui/SearchField";
import EmptyState from "../../components/ui/EmptyState";

import {
  getClasses,
  addClass,
  updateClass,
  deleteClass,
} from "../../services/classService";

const classNumbers = [
  "Nursery",
  "LKG",
  "UKG",
  ...Array.from({ length: 12 }, (_, index) => String(index + 1)),
];

const sections = ["A", "B", "C", "D", "E", "F"];

const emptyForm = {
  className: "",
  section: "",
  boys: "",
  girls: "",
};

function ClassPage() {
  const [classes, setClasses] = useState(() => getClasses());

  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [error, setError] = useState("");

  const [form, setForm] = useState(emptyForm);

  const filteredClasses = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return classes;

    return classes.filter((item) =>
      `${item.className}${item.section}`
        .toLowerCase()
        .includes(query)
    );
  }, [classes, search]);

  const totalStudents = classes.reduce(
    (total, item) =>
      total + (Number(item.totalStudents) || 0),
    0
  );

  const totalBoys = classes.reduce(
    (total, item) => total + (Number(item.boys) || 0),
    0
  );

  const totalGirls = classes.reduce(
    (total, item) => total + (Number(item.girls) || 0),
    0
  );

  const resetForm = () => {
    setEditingId(null);
    setError("");
    setForm(emptyForm);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.className || !form.section) {
      setError("Select both a class and a section.");
      return;
    }

    const duplicate = classes.some(
      (item) =>
        item.className === form.className &&
        item.section === form.section &&
        item.id !== editingId
    );

    if (duplicate) {
      setError(
        `Class ${form.className} ${form.section} already exists.`
      );
      return;
    }

    const boys = Number(form.boys || 0);
    const girls = Number(form.girls || 0);

    const classData = {
      className: form.className,
      section: form.section,
      boys,
      girls,
      totalStudents: boys + girls,
    };

    if (editingId) {
      updateClass(editingId, classData);
    } else {
      addClass(classData);
    }

    setClasses(getClasses());
    resetForm();
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setError("");

    setForm({
      className: item.className,
      section: item.section,
      boys: item.boys ?? "",
      girls: item.girls ?? "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (item) => {
    const confirmed = window.confirm(
      `Delete class ${item.className} ${item.section}?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    deleteClass(item.id);

    setClasses(getClasses());

    if (editingId === item.id) {
      resetForm();
    }
  };

  return (
    <div className="animate-fadeIn mx-auto max-w-7xl">

      <PageHeader
        eyebrow="Academic Structure"
        title="Classes & Sections"
        description="Build the school's class structure with section-wise strength used by the timetable engine."
        icon={School}
        highlight={
          <div className="glass flex items-center gap-3 rounded-2xl px-5 py-3">

            <Grid2x2
              size={18}
              className="text-gold-300"
              aria-hidden="true"
            />

            <span className="text-sm text-[#c7cbd4]">
              {classes.length} sections
            </span>

          </div>
        }
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <StatCard
          label="Sections"
          value={classes.length}
          icon={School}
          tone="gold"
        />

        <StatCard
          label="Students"
          value={totalStudents}
          icon={Users}
        />

        <StatCard
          label="Boys"
          value={totalBoys}
          icon={UserRound}
        />

        <StatCard
          label="Girls"
          value={totalGirls}
          icon={UserRound}
        />

      </div>

      <div className="grid gap-6 xl:grid-cols-[400px_1fr]">

        <Panel
          title={editingId ? "Edit Class" : "Create Class"}
          subtitle="A class section is the scheduling unit for the timetable."
          icon={editingId ? Pencil : Plus}
        >

          <form
            onSubmit={handleSubmit}
            className="space-y-5 p-6"
          >

            <div className="grid gap-4 sm:grid-cols-2">

              <Field label="Class">

                <select
                  className="field"
                  value={form.className}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      className: event.target.value,
                    })
                  }
                  required
                >

                  <option value="">
                    Select
                  </option>

                  {classNumbers.map((item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  ))}

                </select>

              </Field>

              <Field label="Section">

                <select
                  className="field"
                  value={form.section}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      section: event.target.value,
                    })
                  }
                  required
                >

                  <option value="">
                    Select
                  </option>

                  {sections.map((item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  ))}

                </select>

              </Field>

            </div>

            <div className="grid gap-4 sm:grid-cols-2">

              <Field label="Boys">

                <input
                  type="number"
                  min="0"
                  className="field"
                  placeholder="0"
                  value={form.boys}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      boys: event.target.value,
                    })
                  }
                />

              </Field>

              <Field label="Girls">

                <input
                  type="number"
                  min="0"
                  className="field"
                  placeholder="0"
                  value={form.girls}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      girls: event.target.value,
                    })
                  }
                />

              </Field>

            </div>

            <p className="glass-subtle rounded-2xl px-4 py-3 text-xs text-[#8d93a1]">
              Total strength:{" "}
              <span className="text-gold-200">
                {Number(form.boys || 0) + Number(form.girls || 0)} students
              </span>
            </p>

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
                    Create Class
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
            placeholder="Search class or section..."
            className="max-w-xl"
          />

          {filteredClasses.length === 0 ? (
            <EmptyState
              icon={School}
              title={search ? "No matching classes" : "No classes yet"}
              description={
                search
                  ? "Try another class or section."
                  : "Create your first class section to start scheduling."
              }
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">

              {filteredClasses.map((item) => {
                const strength = Number(item.totalStudents) || 0;

                const boys = Number(item.boys) || 0;

                const boysShare =
                  strength > 0
                    ? Math.round((boys / strength) * 100)
                    : 0;

                return (
                  <Panel
                    key={item.id}
                    className="glass-hover"
                  >

                    <div className="p-5">

                      <div className="flex items-start justify-between gap-3">

                        <div>

                          <h3 className="font-display text-xl font-bold text-white">
                            {item.className}
                            <span className="ml-1.5 text-gold-300">
                              {item.section}
                            </span>
                          </h3>

                          <p className="mt-1 text-xs text-[#8d93a1]">
                            {strength} students · {boys} boys ·{" "}
                            {item.girls || 0} girls
                          </p>

                        </div>

                        <div className="flex gap-1.5">

                          <button
                            type="button"
                            onClick={() => handleEdit(item)}
                            aria-label={`Edit class ${item.className} ${item.section}`}
                            className="rounded-xl bg-white/[0.06] p-2 text-gold-300 transition hover:bg-gold-400 hover:text-ink-950"
                          >
                            <Pencil
                              size={15}
                              aria-hidden="true"
                            />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(item)}
                            aria-label={`Delete class ${item.className} ${item.section}`}
                            className="rounded-xl bg-white/[0.06] p-2 text-red-300 transition hover:bg-red-500 hover:text-white"
                          >
                            <Trash2
                              size={15}
                              aria-hidden="true"
                            />
                          </button>

                        </div>

                      </div>

                      <div className="mt-5">

                        <div className="h-2 overflow-hidden rounded-full bg-white/10">

                          <div
                            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-gold-300"
                            style={{ width: `${boysShare}%` }}
                          />

                        </div>

                        <p className="mt-2 text-[11px] text-[#767c8a]">
                          {boysShare}% boys · {100 - boysShare}% girls
                        </p>

                      </div>

                    </div>

                  </Panel>
                );
              })}

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default ClassPage;
