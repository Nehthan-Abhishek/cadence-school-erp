import { motion } from "framer-motion";

function DashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="
        overflow-hidden
        rounded-[34px]
        border
        border-white/[0.06]
        bg-[#17191D]/80
        backdrop-blur-2xl
        shadow-[0_20px_80px_rgba(0,0,0,.35)]
      "
    >

      {/* Window Header */}

      <div className="flex items-center justify-between border-b border-white/[0.05] px-7 py-4">

        <div className="flex items-center gap-3">

          <div className="flex gap-2">

            <div className="h-3 w-3 rounded-full bg-red-400/70" />
            <div className="h-3 w-3 rounded-full bg-amber-400/80" />
            <div className="h-3 w-3 rounded-full bg-emerald-400/70" />

          </div>

          <span className="ml-4 text-sm tracking-[0.25em] text-slate-500 uppercase">
            Cadence Dashboard
          </span>

        </div>

        <div className="rounded-lg border border-white/[0.05] bg-[#1D2025] px-3 py-1 text-xs text-slate-400">
          Academic Year 2026–2027
        </div>

      </div>

      <div className="grid lg:grid-cols-[90px_1fr]">

        {/* Premium Sidebar */}

        <aside className="border-r border-white/[0.05] bg-[#15171A]">

          <div className="flex h-full flex-col items-center py-7">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/20 bg-[#1E2126]">

              <span className="text-lg font-black text-amber-400">
                C
              </span>

            </div>

            <div className="mt-10 flex flex-col gap-5">

              {[
                "⌂",
                "👨",
                "📖",
                "🏫",
                "📅",
                "📊",
                "⚙",
              ].map((icon) => (

                <button
                  key={icon}
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    text-lg
                    text-slate-500
                    transition
                    hover:bg-[#23262C]
                    hover:text-amber-300
                  "
                >
                  {icon}
                </button>

              ))}

            </div>

          </div>

        </aside>

        {/* MAIN CONTENT */}

        <div className="p-7">
        
    {/* TOP BAR */}

    <div className="mb-7 flex items-center justify-between">

      <div>

        <h2 className="text-2xl font-semibold tracking-wide">
          Welcome Back
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          School Administration Dashboard
        </p>

      </div>

      <div className="flex items-center gap-3">

        <button className="rounded-xl border border-white/[0.05] bg-[#1D2025] px-4 py-2 text-sm text-slate-300 transition hover:border-amber-500/30 hover:text-white">
          Export
        </button>

        <button className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-amber-400">
          Generate Timetable
        </button>

      </div>

    </div>

    {/* KPI Cards */}

    <div className="grid gap-5 md:grid-cols-4">

      {[
        ["2,485", "Students"],
        ["148", "Teachers"],
        ["74", "Classes"],
        ["98.9%", "Attendance"],
      ].map(([value, label]) => (

        <div
          key={label}
          className="
            rounded-2xl
            border
            border-white/[0.05]
            bg-[#1D2025]/90
            p-5
          "
        >

          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
            {label}
          </p>

          <h3 className="mt-3 text-3xl font-bold text-white">
            {value}
          </h3>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#2A2D33]">

            <div className="h-full w-3/4 rounded-full bg-amber-400" />

          </div>

        </div>

      ))}

    </div>

    {/* Analytics */}

    <div className="mt-7 grid gap-6 lg:grid-cols-[1.4fr_.9fr]">

      <div className="rounded-3xl border border-white/[0.05] bg-[#1D2025]/90 p-6">

        <div className="mb-6 flex items-center justify-between">

          <div>

            <h3 className="text-lg font-semibold">
              Weekly Attendance
            </h3>

            <p className="text-sm text-slate-500">
              Overall School Performance
            </p>

          </div>

          <span className="rounded-lg bg-amber-500/10 px-3 py-1 text-xs text-amber-300">
            +6%
          </span>

        </div>

        <div className="flex h-52 items-end justify-between gap-3">

          {[48,62,74,58,81,88,76].map((h,index)=>(

            <div
              key={index}
              className="flex flex-1 flex-col items-center gap-3"
            >

              <div
                className="w-full rounded-full bg-amber-400"
                style={{
                  height:`${h}%`
                }}
              />

              <span className="text-xs text-slate-500">
                {["M","T","W","T","F","S","S"][index]}
              </span>

            </div>

          ))}

        </div>

      </div>

      <div className="rounded-3xl border border-white/[0.05] bg-[#1D2025]/90 p-6">

        <h3 className="text-lg font-semibold">
          Today's Schedule
        </h3>

        <p className="mb-5 text-sm text-slate-500">
          Upcoming Classes
        </p>

        <div className="space-y-3">

          {[
            ["08:30","Mathematics"],
            ["09:30","Physics"],
            ["10:45","English"],
            ["11:45","Computer Science"],
            ["01:30","Chemistry"],
          ].map(([time,subject])=>(

            <div
              key={time}
              className="
                flex
                items-center
                justify-between
                rounded-xl
                border
                border-white/[0.05]
                bg-[#23262C]
                px-4
                py-3
              "
            >

              <span className="text-sm text-slate-400">
                {time}
              </span>

              <span className="text-sm">
                {subject}
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>



          {/* Bottom Section */}

<div className="mt-7 grid gap-6 lg:grid-cols-[1fr_.9fr]">

  {/* Upcoming Events */}

  <div className="rounded-3xl border border-white/[0.05] bg-[#1D2025]/90 p-6">

    <div className="mb-5 flex items-center justify-between">

      <h3 className="text-lg font-semibold">
        Upcoming Events
      </h3>

      <button className="text-sm text-amber-400 hover:text-amber-300">
        View All
      </button>

    </div>

    <div className="space-y-4">

      {[
        ["10 Jul","Unit Test Begins"],
        ["15 Jul","Parent Teacher Meeting"],
        ["18 Jul","Science Exhibition"],
        ["22 Jul","Sports Day"],
        ["29 Jul","Semester Examination"],
      ].map(([date,event])=>(

        <div
          key={event}
          className="
            flex
            items-center
            justify-between
            rounded-2xl
            border
            border-white/[0.05]
            bg-[#23262C]
            px-5
            py-4
          "
        >

          <div>

            <p className="font-medium">
              {event}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Academic Calendar
            </p>

          </div>

          <span className="rounded-lg bg-amber-500/10 px-3 py-1 text-xs text-amber-300">
            {date}
          </span>

        </div>

      ))}

    </div>

  </div>

  {/* Activity + Quick Actions */}

  <div className="space-y-6">

    <div className="rounded-3xl border border-white/[0.05] bg-[#1D2025]/90 p-6">

      <h3 className="mb-5 text-lg font-semibold">
        Recent Activity
      </h3>

      <div className="space-y-4">

        {[
          "New teacher added",
          "Timetable regenerated",
          "Academic year updated",
          "Attendance report exported",
        ].map((item,index)=>(

          <div
            key={index}
            className="flex items-center gap-3"
          >

            <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />

            <p className="text-sm text-slate-300">
              {item}
            </p>

          </div>

        ))}

      </div>

    </div>

    <div className="rounded-3xl border border-white/[0.05] bg-[#1D2025]/90 p-6">

      <h3 className="mb-5 text-lg font-semibold">
        Quick Actions
      </h3>

      <div className="grid grid-cols-2 gap-3">

        {[
          "Add Teacher",
          "Create Class",
          "Generate TT",
          "Export Report",
        ].map((item)=>(

          <button
            key={item}
            className="
              rounded-2xl
              border
              border-white/[0.05]
              bg-[#23262C]
              py-4
              text-sm
              font-medium
              transition
              hover:border-amber-500/30
              hover:bg-[#2A2D33]
            "
          >
            {item}
          </button>

        ))}

      </div>

    </div>

  </div>

</div>

      </div>
    </div>
  </motion.div>
  );
}

export default DashboardPreview;