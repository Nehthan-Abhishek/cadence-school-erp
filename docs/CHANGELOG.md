# Changelog

All notable changes to Cadence are documented here.

---

## [1.0.0] - 2026-12-03

### Added

- Students module with admissions register, class placement, guardian details
  and search (`/students`).
- Attendance module with per class and date registers, present/absent/late
  marking, mark-all-present and session persistence (`/attendance`).
- Reports module with teacher workload, subject mix, weekly distribution and
  attendance charts, plus conflict listing (`/reports`).
- Glassmorphism design system: Sora and Manrope typography, glass primitives,
  animated aurora background, reusable `PageHeader`, `Panel`, `StatCard`,
  `Field`, `SearchField` and `EmptyState` components.
- New dashboard shell with grouped navigation, glass sidebar and topbar, mobile
  drawer and logout.
- Functional three-step setup wizard: welcome, school information and academic
  year, wired to `schoolData` and `schoolSettings`.
- Documentation for authentication, academic module, timetable engine, API,
  frontend guidelines and deployment.

### Changed

- Redesigned landing, login, registration, dashboard, teachers, subjects,
  classes, groups, timetable and school settings pages.
- Dashboard routes are now wrapped in `ProtectedRoute`; unknown routes redirect
  home.
- Generator pipeline now calls `roomAllocator`, so persisted entries always have
  a room.
- Generation is scoped to the requested academic year.
- Timetable settings and statistics now drive the reports module.

### Fixed

- `config/env.js` read the wrong JWT variable names and did not expose
  `CLIENT_URL`; `dotenv` added as an explicit dependency.
- `workloadPlanner` filtered subject requirements by a non-existent `classId`,
  producing empty workloads and no scheduled lessons.
- Persistence skipped no invalid slots and inserted entries one by one; it now
  validates required columns, batches inserts and reports empty results.
- `roomAllocator` was an empty file, leaving `roomId` null for every entry.
- Creating a timetable did not verify that the academic year belonged to the
  caller's school.
- `DashboardPage` navigated during render.
- 19 ESLint errors (unused imports and `setState` inside effects) resolved by
  lazy state initialisation.
