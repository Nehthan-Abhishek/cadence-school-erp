import { useMemo, useState } from "react";

import {
  GraduationCap,
  Plus,
  Pencil,
  Trash2,
  Save,
  Users,
  UserRound,
  School,
} from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Panel from "../../components/ui/Panel";
import StatCard from "../../components/ui/StatCard";
import Field from "../../components/ui/Field";
import SearchField from "../../components/ui/SearchField";
import EmptyState from "../../components/ui/EmptyState";

import { getClasses } from "../../services/classService";

import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../../services/studentService";

const emptyForm = {
  firstName: "",
  lastName: "",
  admissionNumber: "",
  className: "",
  section: "",
  gender: "MALE",
  guardianName: "",
  phone: "",
};

function StudentsPage() {
  const [students, setStudents] = useState(() => getStudents());

  const [classes] = useState(() => getClasses());

  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [error, setError] = useState("");

  const [form, setForm] = useState(emptyForm);

  const classOptions = useMemo(() => {
    return classes.map((item) => ({
      className: item.className,
      section: item.section,
      key: `${item.className}-${item.section}`,
    }));
  }, [classes]);

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return students;

    return students.filter((student) => {
      const haystack = [
        student.firstName,
        student.lastName,
        student.admissionNumber,
        student.className,
        student.section,
        student.guardianName,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [students, search]);

  const boys = students.filter(
    (student) => student.gender === "MALE"
  ).length;

  const girls = students.filter(
    (student) => student.gender === "FEMALE"
  ).length;

  const handleChange = (fieldName, value) => {
    setForm((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  };

  const handleClassChange = (key) => {
    const [className, section] = key.split("::");

    setForm((prev) => ({
      ...prev,
      className: className || "",
      section: section || "",
    }));
  };

  const resetForm = () => {
    setEditingId(null);
    setError("");
    setForm(emptyForm);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const firstName = form.firstName.trim();
    const lastName = form.lastName.trim();
    const admissionNumber = form.admissionNumber.trim();

    if (!firstName || !lastName) {
      setError("Enter the student's first and last name.");
      return;
    }

    if (!admissionNumber) {
      setError("An admission number is required.");
      return;
    }

    if (!form.className || !form.section) {
      setError("Select the student's class and section.");
      return;
    }

    const duplicate = students.some(
      (student) =>
        student.admissionNumber.toLowerCase() ===
          admissionNumber.toLowerCase() &&
        student.id !== editingId
    );

    if (duplicate) {
      setError(
        `Admission number ${admissionNumber} already belongs to another student.`
      );
      return;
    }

    const studentData = {
      firstName,
      lastName,
      admissionNumber,
      className: form.className,
      section: form.section,
      gender: form.gender,
      guardianName: form.guardianName.trim(),
      phone: form.phone.trim(),
      status: "ACTIVE",
    };

    if (editingId) {
      updateStudent(editingId, studentData);
    } else {
      addStudent(studentData);
    }

    setStudents(getStudents());
    resetForm();
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setError("");

    setForm({
      firstName: student.firstName || "",
      lastName: student.lastName || "",
      admissionNumber: student.admissionNumber || "",
      className: student.className || "",
      section: student.section || "",
      gender: student.gender || "MALE",
      guardianName: student.guardianName || "",
      phone: student.phone || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (student) => {
    const confirmed = window.confirm(
      `Delete "${student.firstName} ${student.lastName}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    deleteStudent(student.id);

    setStudents(getStudents());

    if (editingId === student.id) {
      resetForm();
    }
  };

  return (
    <div className="animate-fadeIn mx-auto max-w-7xl">

      <PageHeader
        eyebrow="Student Information"
        title="Students"
        description="Maintain admission records, class placement and guardian details for every student in your school."
        icon={GraduationCap}
        highlight={
          <div className="glass flex items-center gap-3 rounded-2xl px-5 py-3">
            <Users
              size={18}
              className="text-gold-300"
              aria-hidden="true"
            />
            <span className="text-sm text-[#c7cbd4]">
              {students.length} enrolled
            </span>
          </div>
        }
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <StatCard
          label="Total Students"
          value={students.length}
          icon={Users}
          tone="gold"
        />

        <StatCard
          label="Boys"
          value={boys}
          icon={UserRound}
        />

        <StatCard
          label="Girls"
          value={girls}
          icon={UserRound}
        />

        <StatCard
          label="Classes Covered"
          value={
            new Set(
              students.map(
                (student) =>
                  `${student.className}-${student.section}`
              )
            ).size
          }
          icon={School}
        />

      </div>

      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">

        <Panel
          title={editingId ? "Edit Student" : "Admit Student"}
          subtitle={
            editingId
              ? "Update the student's record."
              : "Add a student to a class and section."
          }
          icon={editingId ? Pencil : Plus}
        >

          <form
            onSubmit={handleSubmit}
            className="space-y-4 p-6"
          >

            <div className="grid gap-4 sm:grid-cols-2">

              <Field label="First Name">

                <input
                  className="field"
                  placeholder="Aarav"
                  value={form.firstName}
                  onChange={(event) =>
                    handleChange("firstName", event.target.value)
                  }
                  required
                />

              </Field>

              <Field label="Last Name">

                <input
                  className="field"
                  placeholder="Sharma"
                  value={form.lastName}
                  onChange={(event) =>
                    handleChange("lastName", event.target.value)
                  }
                  required
                />

              </Field>

            </div>

            <Field label="Admission Number">

              <input
                className="field"
                placeholder="ADM-2026-014"
                value={form.admissionNumber}
                onChange={(event) =>
                  handleChange(
                    "admissionNumber",
                    event.target.value
                  )
                }
                required
              />

            </Field>

            <Field
              label="Class & Section"
              hint={
                classOptions.length === 0
                  ? "Create a class first"
                  : undefined
              }
            >

              <select
                className="field"
                value={
                  form.className && form.section
                    ? `${form.className}::${form.section}`
                    : ""
                }
                onChange={(event) =>
                  handleClassChange(event.target.value)
                }
                disabled={classOptions.length === 0}
              >

                <option value="">
                  Select class
                </option>

                {classOptions.map((option) => (
                  <option
                    key={option.key}
                    value={`${option.className}::${option.section}`}
                  >
                    {option.className} · {option.section}
                  </option>
                ))}

              </select>

            </Field>

            <div className="grid gap-4 sm:grid-cols-2">

              <Field label="Gender">

                <select
                  className="field"
                  value={form.gender}
                  onChange={(event) =>
                    handleChange("gender", event.target.value)
                  }
                >

                  <option value="MALE">
                    Male
                  </option>

                  <option value="FEMALE">
                    Female
                  </option>

                  <option value="OTHER">
                    Other
                  </option>

                </select>

              </Field>

              <Field label="Phone">

                <input
                  className="field"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(event) =>
                    handleChange("phone", event.target.value)
                  }
                />

              </Field>

            </div>

            <Field label="Guardian Name">

              <input
                className="field"
                placeholder="Rohit Sharma"
                value={form.guardianName}
                onChange={(event) =>
                  handleChange(
                    "guardianName",
                    event.target.value
                  )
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
                    Admit Student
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
            placeholder="Search by name, admission number or class..."
            className="max-w-xl"
          />

          {filteredStudents.length === 0 ? (
            <EmptyState
              icon={GraduationCap}
              title={
                search
                  ? "No matching students"
                  : "No students yet"
              }
              description={
                search
                  ? "Try a different name, admission number or class."
                  : "Admit your first student to start building the school register."
              }
            />
          ) : (
            <Panel className="divide-y divide-white/[0.06]">

              {filteredStudents.map((student) => (
                <div
                  key={student.id}
                  className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 transition hover:bg-white/[0.03]"
                >

                  <div className="flex items-center gap-4">

                    <span className="font-display flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300/90 to-gold-600/90 text-sm font-bold text-ink-950">

                      {(student.firstName?.[0] || "S").toUpperCase()}
                      {(student.lastName?.[0] || "").toUpperCase()}

                    </span>

                    <div>

                      <p className="font-semibold text-white">
                        {student.firstName} {student.lastName}
                      </p>

                      <p className="mt-0.5 text-xs text-[#8d93a1]">
                        {student.admissionNumber} · {student.className}-{student.section}
                      </p>

                    </div>

                  </div>

                  <div className="flex items-center gap-6">

                    <div className="hidden text-right sm:block">

                      <p className="text-sm text-[#c7cbd4]">
                        {student.guardianName || "No guardian listed"}
                      </p>

                      <p className="text-xs text-[#767c8a]">
                        {student.phone || "No phone"}
                      </p>

                    </div>

                    <div className="flex gap-2">

                      <button
                        type="button"
                        onClick={() => handleEdit(student)}
                        aria-label={`Edit ${student.firstName} ${student.lastName}`}
                        className="rounded-xl bg-white/[0.06] p-2.5 text-gold-300 transition hover:bg-gold-400 hover:text-ink-950"
                      >
                        <Pencil
                          size={16}
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(student)}
                        aria-label={`Delete ${student.firstName} ${student.lastName}`}
                        className="rounded-xl bg-white/[0.06] p-2.5 text-red-300 transition hover:bg-red-500 hover:text-white"
                      >
                        <Trash2
                          size={16}
                          aria-hidden="true"
                        />
                      </button>

                    </div>

                  </div>

                </div>
              ))}

            </Panel>
          )}

        </div>

      </div>

    </div>
  );
}

export default StudentsPage;
