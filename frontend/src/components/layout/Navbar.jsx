import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">

      <nav
        aria-label="Primary"
        className="glass mx-auto flex max-w-[1320px] items-center justify-between rounded-2xl px-4 py-3 sm:px-6"
      >

        <Link
          to="/"
          className="flex items-center gap-3"
        >

          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-600">

            <span className="font-display text-sm font-extrabold text-ink-950">
              C
            </span>

          </span>

          <span className="hidden sm:block">

            <span className="font-display block text-sm font-bold tracking-[0.24em] text-white">
              CADENCE
            </span>

            <span className="block text-[9px] uppercase tracking-[0.28em] text-[#767c8a]">
              ERP · Aylith Studios
            </span>

          </span>

        </Link>

        <div className="hidden items-center gap-8 lg:flex">

          <a
            href="#modules"
            className="text-sm text-[#9aa0ad] transition hover:text-white"
          >
            Modules
          </a>

          <a
            href="#engine"
            className="text-sm text-[#9aa0ad] transition hover:text-white"
          >
            Timetable engine
          </a>

          <a
            href="#steps"
            className="text-sm text-[#9aa0ad] transition hover:text-white"
          >
            How it works
          </a>

        </div>

        <div className="flex items-center gap-2">

          <Link
            to="/login"
            className="btn-ghost px-4 py-2 text-sm"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="btn-gold px-4 py-2 text-sm"
          >
            Register
          </Link>

        </div>

      </nav>

    </header>
  );
}

export default Navbar;
