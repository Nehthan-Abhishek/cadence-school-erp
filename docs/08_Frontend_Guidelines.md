# Cadence Frontend Guidelines

Version: 1.0

Stack: React 19, React Router 7, Vite 8, Tailwind CSS 4, framer-motion,
lucide-react, recharts.

---

# Structure

```
frontend/src
├── App.jsx                 routing
├── index.css               design tokens, glass primitives, fonts
├── layouts/
│   └── DashboardLayout.jsx glass shell: sidebar, topbar, mobile drawer
├── components/
│   ├── ProtectedRoute.jsx
│   ├── layout/             Navbar, Footer
│   ├── ui/                 PageHeader, Panel, StatCard, Field,
│   │                       SearchField, EmptyState, GlassCard, Button
│   └── wizard/             WizardLayout for the setup flow
├── pages/
│   ├── Landing/            marketing page
│   ├── Login/  Register/   public auth screens
│   ├── setup/              Welcome → SchoolInformation → AcademicYear
│   ├── Dashboard/          overview and setup progress
│   ├── Students/           admissions register
│   ├── Teachers/           faculty and workload
│   ├── Classes/            class sections and strength
│   ├── Subjects/           curriculum
│   ├── Groups/             subject streams
│   ├── Timetable/          generator and weekly grid
│   ├── Attendance/         per class and date register
│   ├── Reports/            workload, coverage and attendance charts
│   └── SchoolSettings/     timings, breaks, constraints
└── services/               localStorage data access per module
```

---

# Routes

| Path | Guard | Page |
| --- | --- | --- |
| `/` | public | Landing |
| `/register` | public | Register school |
| `/login` | public | Sign in |
| `/setup` | public (needs a school) | Setup welcome |
| `/setup/school` | public (needs a school) | School information |
| `/setup/academic-year` | public (needs a school) | Academic year |
| `/dashboard` | protected | Dashboard |
| `/students` | protected | Students |
| `/teachers` | protected | Teachers |
| `/classes` | protected | Classes |
| `/subjects` | protected | Subjects |
| `/groups` | protected | Groups |
| `/timetable` | protected | Timetable |
| `/attendance` | protected | Attendance |
| `/reports` | protected | Reports |
| `/settings` | protected | School settings |
| `*` | — | Redirect to `/` |

`ProtectedRoute` reads the `isLoggedIn` session flag and redirects to `/login`.

---

# Design System

## Typography

| Role | Font | Usage |
| --- | --- | --- |
| Display | Sora | headings, numbers, brand |
| Body | Manrope | paragraphs, labels, controls |

Both are loaded in `index.css` with a system fallback stack.

## Colour

| Token | Value | Usage |
| --- | --- | --- |
| `ink-950 / 900 / 800` | `#07080c` … `#151922` | page and panel bases |
| `gold-300 / 400 / 500` | `#ecd08a` … `#c89b3c` | primary accent |
| emerald / amber / red | Tailwind scales | success, warning, danger |

## Glass primitives

| Class | Purpose |
| --- | --- |
| `.glass` | default panel surface |
| `.glass-strong` | hero cards and modals |
| `.glass-subtle` | nested tiles and inputs |
| `.glass-tint` | accented panel |
| `.glass-hover` | lift + border highlight on hover |
| `.sheen` | diagonal light highlight |
| `.aurora` | fixed animated background |
| `.btn-gold` / `.btn-ghost` | primary and secondary actions |
| `.field` | inputs, selects, textareas |
| `.text-gradient-gold` | gradient headline accent |
| `.eyebrow` | small uppercase section label |

Rules:

- Always put `.aurora` behind a page that is not inside `DashboardLayout`.
- Never hardcode new accent hex values in a page; use `gold-*` tokens.
- All interactive icon-only buttons need `aria-label`.
- All decorative icons need `aria-hidden="true"`.
- Motion respects `prefers-reduced-motion` globally in `index.css`.

---

# Page Conventions

Every dashboard page follows the same skeleton:

```jsx
<div className="animate-fadeIn mx-auto max-w-7xl">
  <PageHeader eyebrow title description icon highlight />
  <div className="mb-8 grid gap-4 ...">{/* StatCard tiles */}</div>
  <div className="grid gap-6 xl:grid-cols-[form_list]">
    <Panel title icon>{/* form */}</Panel>
    {/* search + list or charts */}
  </div>
</div>
```

- Read initial data synchronously with lazy `useState(() => getX())` instead of
  `useEffect` + `setState` (required by the project ESLint rules).
- Validate forms inline and render errors in a `role="alert"` block. Do not add
  new `alert()` calls.
- Destructive actions ask for confirmation and name the record.
- Empty collections render `EmptyState` with a next step.

---

# Services

Each module owns a service in `frontend/src/services` that reads and writes a
single `localStorage` key:

| Service | Key |
| --- | --- |
| `schoolService` | `schoolData` |
| `schoolSettingsService` | `schoolSettings` |
| `classService` | `classes` |
| `subjectService` | `subjects` |
| `teacherService` | `teachers` |
| `groupService` | `groups` |
| `studentService` | `students` |
| `attendanceService` | `attendance` |
| `timetableService` | generated timetable + session flag |

All services expose `get`, `add`, `update`, `delete` and a `clear` helper so they
can later be swapped for HTTP calls without touching page components.

---

# Charts

`reports` uses recharts with the shared dark tooltip style. Keep charts to
`BarChart`, `PieChart` and `AreaChart` unless a new chart type is justified, and
always provide an empty state when there is no data.
