import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/90 backdrop-blur-2xl">
      <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-8">

        {/* LEFT */}

        <Link
          to="/"
          className="flex items-center gap-5"
        >

          {/* Cadence Logo Placeholder */}

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/25 bg-slate-900 shadow-[0_0_35px_rgba(37,99,235,.25)]">

            {/* Replace with logo later */}

            <span className="text-2xl font-black text-blue-500">
              C
            </span>

          </div>

          <div>

            <h1 className="text-2xl font-black tracking-wide">
              CADENCE
            </h1>

            <p className="text-sm text-slate-500">
              A Product of
              <span className="ml-1 font-medium text-slate-300">
                Aylith Studios
              </span>
            </p>

          </div>

        </Link>

        {/* RIGHT */}

        <div className="flex items-center gap-4">

          <Link
            to="/login"
            className="
              rounded-2xl
              border
              border-slate-700
              bg-slate-900
              px-6
              py-3
              font-medium
              text-slate-300
              transition
              duration-200
              hover:border-blue-500
              hover:text-white
            "
          >
            Login
          </Link>

          <Link
            to="/register"
            className="
              rounded-2xl
              bg-blue-600
              px-6
              py-3
              font-semibold
              text-white
              shadow-[0_0_25px_rgba(37,99,235,.35)]
              transition
              duration-200
              hover:scale-[1.03]
              hover:bg-blue-500
            "
          >
            Register School
          </Link>

        </div>

      </div>
    </header>
  );
}

export default Navbar;