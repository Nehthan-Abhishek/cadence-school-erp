# Cadence API Design

Version: 1.0

Base URL: `/api`

---

# Conventions

- JSON request and response bodies.
- Responses use `{ success, message, data }` through `utils/ApiResponse.js`.
- Errors use `{ success: false, message }` through `middleware/error.middleware.js`.
- All routes except `/auth/register`, `/auth/verify-otp` and `/auth/login`
  require `Authorization: Bearer <accessToken>`.
- Bodies are validated with zod (`middleware/validate.middleware.js`).
- `schoolId` always comes from the token, never from the request body.

---

# Health

| Method | Path | Description |
| --- | --- | --- |
| GET | `/health` | Liveness probe |
| GET | `/api` | Application metadata |

---

# Authentication

| Method | Path | Description |
| --- | --- | --- |
| POST | `/auth/register` | Create pending registration and OTP |
| POST | `/auth/verify-otp` | Verify OTP, create school, role and admin user |
| POST | `/auth/login` | Issue access and refresh tokens |
| GET | `/auth/me` | Current user with school and roles |

---

# Resource Groups

Each group exposes the standard CRUD shape unless noted.

| Group | Mount |
| --- | --- |
| Academic years | `/academic-years` |
| Classes | `/classes` |
| Sections | `/sections` |
| Subjects | `/subjects` |
| Subject requirements | `/subject-requirements` |
| Teachers | `/teachers` |
| Teacher subjects | `/teacher-subjects` |
| Teacher availability | `/teacher-availabilities` |
| Teacher preferences | `/teacher-preferences` |
| Students | `/students` |
| Parents | `/parents` |
| Student enrollments | `/student-enrollments` |
| Departments | `/departments` |
| Buildings | `/buildings` |
| Rooms | `/rooms` |
| Working days | `/working-days` |
| Periods | `/periods` |
| Timetables | `/timetables` |
| Timetable entries | `/timetable-entries` |
| Generator | `/generator` |

Standard CRUD:

| Method | Path | Description |
| --- | --- | --- |
| GET | `/` | List records for the caller's school |
| POST | `/` | Create a record |
| GET | `/:id` | Read one record |
| PUT | `/:id` | Update a record |
| DELETE | `/:id` | Soft delete a record |

---

# Timetable Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/timetables/section/:sectionId` | Entries for a section |
| GET | `/timetables/teacher/:teacherId` | Entries for a teacher |
| POST | `/timetables/:id/regenerate` | Rerun generation |
| POST | `/generator/generate` | Generate for `{ timetableId, academicYearId }` |

---

# Example

```
POST /api/timetables
Authorization: Bearer <token>

{ "academicYearId": "uuid", "name": "Term 1", "isPublished": false }
```

```
POST /api/generator/generate
Authorization: Bearer <token>

{ "timetableId": "uuid", "academicYearId": "uuid" }
```

Response

```json
{
  "success": true,
  "message": "Timetable Generated Successfully",
  "data": {
    "success": true,
    "generatedEntries": 312,
    "matrix": { "...": "..." }
  }
}
```

---

# Errors

| Status | Meaning |
| --- | --- |
| 400 | Validation failed or generator prerequisites missing |
| 401 | Missing or invalid access token |
| 403 | Inactive account or cross-school access |
| 404 | Record not found |
| 409 | Duplicate record, OTP already issued, timetable already generated |
