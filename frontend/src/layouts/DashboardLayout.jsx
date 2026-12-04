import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Layers3,
  CalendarDays,
  CalendarCheck2,
  BarChart3,
  Settings,
  School,
  Search,
  Bell,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import { getSchoolData } from "../services/schoolService";

const navigation = [
  {
    section: "Overview",
    items: [
      { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
      { name: "Reports", path: "/reports", icon: BarChart3 },
    ],
  },
  {
    section: "People",
    items: [
      { name: "Students", path: "/students", icon: GraduationCap },
      { name: "Teachers", path: "/teachers", icon: Users },
    ],
  },
  {
    section: "Academics",
    items: [
      { name: "Classes", path: "/classes", icon: School },
      { name: "Subjects", path: "/subjects", icon: BookOpen },
      { name: "Groups", path: "/groups", icon: Layers3 },
      { name: "Timetable", path: "/timetable", icon: CalendarDays },
      { name: "Attendance", path: "/attendance", icon: CalendarCheck2 },
    ],
  },
  {
    section: "System",
    items: [{ name: "School Settings", path: "/settings", icon: Settings }],
  },
];

function Brand() {
  return (
    <div className="flex items-center gap-3">

      <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600 shadow-[0_12px_30px_-12px_rgba(200,155,60,0.9)]">

        <span className="font-display text-lg font-extrabold text-ink-950">
          C
        </span>

      </div>

      <div>

        <p className="font-display text-lg font-bold tracking-[0.22em] text-white">
          CADENCE
        </p>

        <p className="text-[10px] uppercase tracking-[0.3em] text-[#767c8a]">
          Aylith Studios
        </p>

      </div>

    </div>
  );
}

function SidebarContent({ onNavigate }) {
  return (
    <div className="flex h-full flex-col">

      <div className="px-6 py-6">

        <Brand />

      </div>

      <nav
        aria-label="Main navigation"
        className="flex-1 space-y-6 overflow-y-auto px-4 pb-6"
      >

        {navigation.map((group) => (
          <div key={group.section}>

            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#5f6573]">
              {group.section}
            </p>

            <div className="space-y-1">

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-r from-gold-400/25 to-transparent text-white shadow-[inset_0_0_0_1px_rgba(200,155,60,0.35)]"
                          : "text-[#9aa0ad] hover:bg-white/[0.05] hover:text-white"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          size={18}
                          aria-hidden="true"
                          className={
                            isActive
                              ? "text-gold-300"
                              : "text-[#767c8a] transition group-hover:text-gold-300"
                          }
                        />

                        <span className="font-medium">
                          {item.name}
                        </span>

                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="ml-auto h-1.5 w-1.5 rounded-full bg-gold-300 shadow-[0_0_10px_rgba(236,208,138,0.9)]"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}

            </div>

          </div>
        ))}

      </nav>

      <div className="border-t border-white/[0.07] p-4">

        <div className="glass-subtle rounded-2xl px-4 py-3">

          <p className="text-[10px] uppercase tracking-[0.24em] text-[#767c8a]">
            Platform
          </p>

          <p className="mt-1 flex items-center gap-2 text-xs text-[#c7cbd4]">

            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            />

            Cadence v1.0 · Online

          </p>

        </div>

      </div>

    </div>
  );
}

function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);

  const school = getSchoolData();

  const current =
    navigation
      .flatMap((group) => group.items)
      .find((item) => item.path === location.pathname)?.name || "Dashboard";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className="relative min-h-screen text-white">

      <div
        aria-hidden="true"
        className="aurora"
      />

      <div className="flex min-h-screen">

        {/* DESKTOP SIDEBAR */}

        <aside className="glass sticky top-0 hidden h-screen w-[272px] shrink-0 rounded-none border-y-0 border-l-0 lg:block">

          <SidebarContent />

        </aside>

        {/* MOBILE DRAWER */}

        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">

            <button
              type="button"
              aria-label="Close navigation"
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <div className="glass-strong relative h-full w-[280px] rounded-none border-y-0 border-l-0">

              <button
                type="button"
                aria-label="Close navigation"
                onClick={() => setMobileOpen(false)}
                className="absolute right-3 top-4 rounded-xl p-2 text-[#9aa0ad] transition hover:bg-white/10 hover:text-white"
              >
                <X
                  size={18}
                  aria-hidden="true"
                />
              </button>

              <SidebarContent onNavigate={() => setMobileOpen(false)} />

            </div>

          </div>
        )}

        {/* MAIN */}

        <div className="flex min-w-0 flex-1 flex-col">

          <header className="glass sticky top-0 z-40 rounded-none border-x-0 border-t-0">

            <div className="flex h-[72px] items-center gap-4 px-4 sm:px-6 lg:px-8">

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation"
                className="rounded-xl bg-white/[0.06] p-2.5 text-[#c7cbd4] transition hover:text-white lg:hidden"
              >
                <Menu
                  size={20}
                  aria-hidden="true"
                />
              </button>

              <div className="min-w-0">

                <p className="truncate text-[10px] font-semibold uppercase tracking-[0.28em] text-[#767c8a]">
                  {school?.schoolName || "Cadence"}
                </p>

                <h1 className="truncate text-base font-semibold text-white">
                  {current}
                </h1>

              </div>

              <div className="ml-auto hidden items-center gap-3 md:flex">

                <label className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 transition focus-within:border-gold-400/50">

                  <Search
                    size={16}
                    aria-hidden="true"
                    className="text-[#767c8a]"
                  />

                  <span className="sr-only">
                    Search
                  </span>

                  <input
                    type="search"
                    placeholder="Search students, teachers..."
                    className="w-56 bg-transparent text-sm text-white outline-none placeholder:text-[#6f7482]"
                  />

                </label>

                <button
                  type="button"
                  aria-label="Notifications"
                  className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-2.5 text-[#c7cbd4] transition hover:border-gold-400/40 hover:text-white"
                >

                  <Bell
                    size={18}
                    aria-hidden="true"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-gold-300"
                  />

                </button>

              </div>

              <div className="ml-auto flex items-center gap-3 md:ml-0">

                <div className="hidden text-right sm:block">

                  <p className="max-w-[160px] truncate text-sm font-semibold text-white">
                    {school?.adminName || school?.schoolName || "Administrator"}
                  </p>

                  <p className="text-[11px] text-[#767c8a]">
                    {school?.academicYear || "Academic Year"}
                  </p>

                </div>

                <div className="font-display flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600 text-sm font-bold text-ink-950">

                  {(school?.schoolName || "S")
                    .charAt(0)
                    .toUpperCase()}

                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Logout"
                  className="rounded-2xl border border-red-400/20 bg-red-500/10 p-2.5 text-red-300 transition hover:border-red-400/50 hover:bg-red-500/20"
                >
                  <LogOut
                    size={18}
                    aria-hidden="true"
                  />
                </button>

              </div>

            </div>

          </header>

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">

            <Outlet />

          </main>

        </div>

      </div>

    </div>
  );
}

export default DashboardLayout;
