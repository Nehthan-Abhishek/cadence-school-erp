import {
  Bell,
  Search,
  Settings,
} from "lucide-react";

import { getSchoolData } from "../../services/schoolService";

function Topbar() {
  const school = getSchoolData();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-xl">

      <div className="flex h-20 items-center justify-between px-8">

        {/* LEFT */}

        <div className="flex items-center gap-8">

          <div>

            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
              Cadence
            </p>

            <h2 className="mt-1 text-lg font-semibold text-white">
              School Administration Platform
            </h2>

          </div>

          {/* Search */}

          <div className="hidden lg:flex">

            <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 px-5 py-3 transition focus-within:border-[#C89B3C]/40">

              <Search
                size={18}
                className="text-slate-500"
              />

              <input
                type="text"
                placeholder="Search..."
                className="w-64 bg-transparent text-sm outline-none placeholder:text-slate-500"
              />

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-4">

          <button
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-2xl
              border
              border-slate-800
              bg-slate-900
              transition
              hover:border-[#C89B3C]/40
              hover:text-[#C89B3C]
            "
          >
            <Bell size={19} />
          </button>

          <button
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-2xl
              border
              border-slate-800
              bg-slate-900
              transition
              hover:border-[#C89B3C]/40
              hover:text-[#C89B3C]
            "
          >
            <Settings size={19} />
          </button>

          {/* Profile */}

          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#181B20] px-4 py-2">

            <div className="text-right">

              <p className="text-sm font-semibold">
                {school?.schoolName || "School"}
              </p>

              <p className="text-xs text-slate-500">
                {school?.academicYear || "-"}
              </p>

            </div>

            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                bg-[#C89B3C]
                font-bold
                text-slate-950
                shadow-[0_0_20px_rgba(200,155,60,0.35)]
              "
            >
              {school?.schoolName
                ? school.schoolName.charAt(0).toUpperCase()
                : "S"}
            </div>

          </div>

        </div>

      </div>

    </header>
  );
}

export default Topbar;