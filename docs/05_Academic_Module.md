# Cadence Academic Module

Version: 1.0

---

# Purpose

The academic module describes *what* is taught, *to whom* and *by whom*. It is
the input of the timetable engine.

---

# Hierarchy

```
AcademicYear
    │
    └── Class            (e.g. Class 9)
            │
            └── Section  (e.g. 9-A, strength 42)
                    │
                    └── SubjectRequirement (subject + periods per week)

Subject  ── TeacherSubject ── Teacher
Group    ── collection of subjects (Science, Commerce, ...)
```

- `AcademicYear` owns classes. Only classes of the requested year take part in
  timetable generation.
- `Class` is unique per academic year by name.
- `Section` is unique per class by name and carries `strength`, used for room
  capacity checks.
- `SubjectRequirement` is unique per section + subject and stores
  `periodsPerWeek`, `isMandatory` and lab flags.
- `TeacherSubject` links teachers to the subjects they can teach, with an
  optional `priority` used when resolving conflicts.
- `TeacherAvailability` blocks specific day/period combinations.
- `TeacherPreference` stores soft preferences (avoid first/last period, prefer
  mornings).

---

# Validation Rules

| Resource | Rule |
| --- | --- |
| Academic year | Start date before end date, one current year per school |
| Class | Name required, unique inside the academic year |
| Section | Name required, unique inside the class, strength >= 0 |
| Subject | Name required, one per school |
| Subject requirement | Unique per section + subject, periods per week >= 1 |
| Teacher | Employee id unique per school, department required |
| Teacher subject | Unique per teacher + subject |

All rules are enforced in `backend/src/validators/*.validator.js` and again in
the service layer.

---

# Frontend Prototype Model

The browser workspace keeps the same concepts in flat `localStorage` keys:

| Key | Shape |
| --- | --- |
| `classes` | `{ id, className, section, boys, girls, totalStudents }` |
| `subjects` | `{ id, name, category, teacher, periodsPerWeek }` |
| `teachers` | `{ id, name, subjects[], classes[], maxPeriods }` |
| `groups` | `{ id, name, subjects[] }` |
| `students` | `{ id, firstName, lastName, admissionNumber, className, section, gender, guardianName, phone }` |
| `schoolSettings` | Academic year, timings, working days, breaks, constraints |
| `attendance` | One record per class + date with per-student status |

The mapping to the Prisma models is:

- `classes` → `Class` + `Section`
- `subjects` → `Subject` + (implied) `SubjectRequirement`
- `teachers` → `Teacher` + `TeacherSubject`
- `groups` → subject grouping for streams (frontend-only concept)
- `students` → `Student` + `StudentEnrollment`
- `attendance` → `Attendance` per timetable entry
