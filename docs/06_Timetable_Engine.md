# Cadence Timetable Engine

Version: 1.0

---

# Purpose

The engine converts academic data into a weekly timetable in which:

- every section has one lesson per period,
- no teacher teaches two sections in the same period,
- no room hosts two sections in the same period,
- required weekly periods per subject are respected where possible.

The engine is deterministic apart from day shuffling used to avoid bias.

---

# Pipeline

`backend/src/generator/generator.service.js`

```
dataLoader.load(schoolId, academicYearId)
        │
        ▼
constraintValidator.validate(data)
        │
        ▼
matrixBuilder.build(data)            section × day × period grid
        │
        ▼
workloadPlanner.build(data)          required periods per section/subject
        │
        ▼
subjectAllocator.allocate(...)       picks the best slot per subject
        │
        ▼
teacherAllocator.allocate(...)       least-loaded eligible teacher
        │
        ▼
teacherConflictResolver.resolve(...) reassigns clashing teachers
        │
        ▼
roomAllocator.allocate(...)          lab/theory room with capacity check
        │
        ▼
optimizer.optimize(...)              flags consecutive/repeated subjects
        │
        ▼
persistence.save(matrix, timetableId, schoolId)
```

---

# Stages

## dataLoader

Loads working days, periods, classes, sections, subjects, requirements,
teachers, teacher-subject mapping, availability, preferences and rooms in one
`Promise.all`. When `academicYearId` is supplied it keeps only classes of that
year (and their sections) so old or future years never leak into a timetable.

## constraintValidator

Requires every input collection to be non-empty and returns a readable report
listing missing data. A validation failure aborts generation with HTTP 400.

## matrixBuilder

Creates `matrix[sectionId][dayNumber][periodNumber]`, one slot per section,
non-working day filtered, periods grouped by working day.

Each slot starts as:

```js
{ sectionId, classId, dayNumber, periodNumber, periodId,
  subjectId: null, teacherId: null, roomId: null, locked: false }
```

## workloadPlanner

Builds `workload[sectionId] = [{ subjectId, requiredPeriods, remainingPeriods,
priority, isLab, avoidConsecutive, lastAllocatedDay, ... }]` from
`SubjectRequirement` rows filtered by `sectionId`. Requirements are sorted by
priority, then by weekly demand.

## slotEvaluator (used by subjectAllocator)

Scores candidate slots:

| Rule | Effect |
| --- | --- |
| Slot already filled | rejected (`-1000`) |
| Same subject directly before/after | `-60` |
| Later period in the day | `-(periodNumber - 1) * 2` |
| Same subject already that day | `-50` |
| Same day as last placement | `-40` |
| Neighbouring day | `-15` |
| Far from last placement | `+10` |
| Preferred day / period | `+20` each |
| Daily load balance | from `dailyLoadAnalyzer` |
| Subject distribution | from `distributionAnalyzer` |

## teacherAllocator

For each filled slot, filters `TeacherSubject` by subject and assigns the
eligible teacher with the lowest current load.

## teacherConflictResolver

Tracks `teacher-day-period`. When two sections claim the same teacher in the
same period, it re-tries eligible teachers ordered by `priority`. If none is
free the slot is flagged `teacherConflict`.

## roomAllocator

Assigns a room per filled slot:

- lab subjects require `isLab` rooms, theory subjects require non-lab rooms,
- room capacity must cover section strength when both are known,
- a room is used at most once per day + period,
- a section keeps the same room for the same subject where possible,
- when no room is free the slot is flagged `roomConflict`.

## optimizer

Adds `optimizationFlag` values used by the UI and reports:
`EMPTY_SLOT`, `DOUBLE_PERIOD_WARNING`, `CONSECUTIVE_WARNING`,
`SAME_DAY_REPEAT`, `TEACHER_CONFLICT`.

## persistence

- Refuses to overwrite an existing timetable (HTTP 409).
- Persists only complete slots: subject, teacher, room and period present and no
  conflict flag.
- Inserts entries in one batch (`createMany`, `skipDuplicates`) and returns the
  number of saved periods.
- Throws HTTP 400 when nothing could be scheduled.

---

# Endpoint

`POST /api/generator/generate`

```json
{ "timetableId": "uuid", "academicYearId": "uuid" }
```

`POST /api/timetables/:id/regenerate` deletes existing entries and reruns the
pipeline for the timetable's academic year.

---

# Limitations

- The allocator is heuristic, not an exhaustive constraint solver; dense schools
  may leave unscheduled periods, reported as conflicts.
- `TeacherAvailability` and `TeacherPreference` are loaded and available to the
  scorer but only preferences are currently scored.
- Room allocation ignores room-type requirements beyond lab vs theory.
