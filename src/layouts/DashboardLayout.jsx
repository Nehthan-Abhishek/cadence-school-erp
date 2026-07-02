import { Link, Outlet, useLocation } from "react-router-dom";

function DashboardLayout() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) =>
    `px-3 py-2 rounded transition-all duration-200 ${
      isActive(path)
        ? "bg-blue-600 text-white shadow-md"
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      {/* SIDEBAR */}
      <div className="w-64 bg-slate-900/70 backdrop-blur-lg border-r border-slate-800 p-6">

        <h1 className="text-xl font-bold mb-8 tracking-wide">
          School Manager
        </h1>

        <nav className="flex flex-col gap-2">

          <Link to="/dashboard" className={linkClass("/dashboard")}>
            Dashboard
          </Link>

          <Link to="/teachers" className={linkClass("/teachers")}>
            Teachers
          </Link>

          <Link to="/subjects" className={linkClass("/subjects")}>
            Subjects
          </Link>

          <Link to="/classes" className={linkClass("/classes")}>
            Classes
          </Link>

          <Link to="/groups" className={linkClass("/groups")}>
            Groups
            </Link>

            <Link to="/settings" className={linkClass("/settings")}>
              School Settings
            </Link>

        </nav>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-6 animate-fadeIn">
        <Outlet />
      </div>

    </div>
  );
}

export default DashboardLayout;