import { useMemo, useState } from "react";

import {
  Layers3,
  Plus,
  Pencil,
  Trash2,
  Save,
  BookOpen,
  Sparkles,
} from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Panel from "../../components/ui/Panel";
import StatCard from "../../components/ui/StatCard";
import Field from "../../components/ui/Field";
import SearchField from "../../components/ui/SearchField";
import EmptyState from "../../components/ui/EmptyState";

import {
  getGroups,
  addGroup,
  updateGroup,
  deleteGroup,
} from "../../services/groupService";

import { getSubjects } from "../../services/subjectService";

const emptyForm = {
  name: "",
  subjects: [],
};

function GroupPage() {
  const [groups, setGroups] = useState(() => getGroups());

  const [subjects] = useState(() => getSubjects());

  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [error, setError] = useState("");

  const [form, setForm] = useState(emptyForm);

  const filteredGroups = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return groups;

    return groups.filter((group) =>
      [group.name, ...(group.subjects || [])]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [groups, search]);

  const resetForm = () => {
    setEditingId(null);
    setError("");
    setForm(emptyForm);
  };

  const toggleSubject = (subjectName) => {
    setForm((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(subjectName)
        ? prev.subjects.filter((item) => item !== subjectName)
        : [...prev.subjects, subjectName],
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const name = form.name.trim();

    if (!name) {
      setError("Enter a group name, for example Science or Commerce.");
      return;
    }

    if (form.subjects.length === 0) {
      setError("Select at least one subject for this group.");
      return;
    }

    const duplicate = groups.some(
      (group) =>
        group.name.toLowerCase() === name.toLowerCase() &&
        group.id !== editingId
    );

    if (duplicate) {
      setError("A group with this name already exists.");
      return;
    }

    const groupData = {
      name,
      subjects: form.subjects,
    };

    if (editingId) {
      updateGroup(editingId, groupData);
    } else {
      addGroup(groupData);
    }

    setGroups(getGroups());
    resetForm();
  };

  const handleEdit = (group) => {
    setEditingId(group.id);
    setError("");

    setForm({
      name: group.name,
      subjects: group.subjects || [],
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (group) => {
    const confirmed = window.confirm(
      `Delete "${group.name}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    deleteGroup(group.id);

    setGroups(getGroups());

    if (editingId === group.id) {
      resetForm();
    }
  };

  return (
    <div className="animate-fadeIn mx-auto max-w-7xl">

      <PageHeader
        eyebrow="Subject Streams"
        title="Academic Groups"
        description="Bundle subjects into streams for higher classes — Science, Commerce, Humanities and more."
        icon={Layers3}
        highlight={
          <div className="glass flex items-center gap-3 rounded-2xl px-5 py-3">

            <Sparkles
              size={18}
              className="text-gold-300"
              aria-hidden="true"
            />

            <span className="text-sm text-[#c7cbd4]">
              {groups.length} groups
            </span>

          </div>
        }
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-3">

        <StatCard
          label="Groups"
          value={groups.length}
          icon={Layers3}
          tone="gold"
        />

        <StatCard
          label="Subject Assignments"
          value={groups.reduce(
            (total, group) => total + (group.subjects?.length || 0),
            0
          )}
          icon={BookOpen}
        />

        <StatCard
          label="Unique Subjects"
          value={
            new Set(groups.flatMap((group) => group.subjects || []))
              .size
          }
          icon={BookOpen}
        />

      </div>

      <div className="grid gap-6 xl:grid-cols-[400px_1fr]">

        <Panel
          title={editingId ? "Edit Group" : "Create Group"}
          subtitle="Combine the subjects a stream should study."
          icon={editingId ? Pencil : Plus}
        >

          <form
            onSubmit={handleSubmit}
            className="space-y-5 p-6"
          >

            <Field label="Group Name">

              <input
                className="field"
                placeholder="e.g. Computer Science"
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                required
              />

            </Field>

            <div>

              <p className="mb-2 text-sm font-medium text-[#c7cbd4]">
                Subjects
              </p>

              {subjects.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-white/10 px-4 py-3 text-sm text-[#8d93a1]">
                  Add subjects first to build a group.
                </p>
              ) : (
                <div className="flex max-h-64 flex-wrap gap-2 overflow-y-auto pr-1">

                  {subjects.map((subject) => {
                    const active = form.subjects.includes(subject.name);

                    return (
                      <button
                        key={subject.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleSubject(subject.name)}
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
                disabled={!form.name || form.subjects.length === 0}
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
                    Create Group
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
            placeholder="Search groups or subjects..."
            className="max-w-xl"
          />

          {filteredGroups.length === 0 ? (
            <EmptyState
              icon={Layers3}
              title={search ? "No matching groups" : "No groups yet"}
              description={
                search
                  ? "Try another group or subject name."
                  : "Create a stream to group subjects for higher classes."
              }
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">

              {filteredGroups.map((group) => (
                <Panel
                  key={group.id}
                  className="glass-hover"
                >

                  <div className="p-5">

                    <div className="flex items-start justify-between gap-3">

                      <div>

                        <h3 className="text-lg font-semibold text-white">
                          {group.name}
                        </h3>

                        <p className="mt-1 text-xs text-[#8d93a1]">
                          {(group.subjects || []).length} subjects
                        </p>

                      </div>

                      <div className="flex gap-1.5">

                        <button
                          type="button"
                          onClick={() => handleEdit(group)}
                          aria-label={`Edit ${group.name}`}
                          className="rounded-xl bg-white/[0.06] p-2 text-gold-300 transition hover:bg-gold-400 hover:text-ink-950"
                        >
                          <Pencil
                            size={15}
                            aria-hidden="true"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(group)}
                          aria-label={`Delete ${group.name}`}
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

                      {(group.subjects || []).map((subject) => (
                        <span
                          key={subject}
                          className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-[#c7cbd4]"
                        >
                          {subject}
                        </span>
                      ))}

                    </div>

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

export default GroupPage;
