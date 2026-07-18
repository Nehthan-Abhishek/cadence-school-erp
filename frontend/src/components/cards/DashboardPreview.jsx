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
        rounded-[36px]
        border
        border-slate-800
        bg-slate-900/95
        shadow-[0_0_60px_rgba(37,99,235,.12)]
      "
    >
      {/* Window Header */}

      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-8 py-5">

        <div>

          <h2 className="text-2xl font-bold">
            Cadence Dashboard
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Smart School Management Platform
          </p>

        </div>

        <div className="flex gap-3">

          <div className="h-3 w-3 rounded-full bg-red-500"></div>
          <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
          <div className="h-3 w-3 rounded-full bg-green-500"></div>

        </div>

      </div>

      <div className="grid lg:grid-cols-[260px_1fr]">

        {/* LEFT SIDEBAR */}

        <div className="border-r border-slate-800 bg-slate-950 p-6">

          <div className="mb-8">

            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/30 bg-slate-900">

              <span className="text-3xl font-black text-blue-500">
                C
              </span>

            </div>

            <h3 className="text-xl font-bold">
              CADENCE
            </h3>

            <p className="text-sm text-slate-500">
              School Dashboard
            </p>

          </div>

          <div className="space-y-3">

            {[
              "Dashboard",
              "Students",
              "Teachers",
              "Subjects",
              "Classes",
              "Timetable",
              "Attendance",
              "Reports",
              "Settings",
            ].map((item) => (

              <div
                key={item}
                className="
                  rounded-xl
                  border
                  border-slate-800
                  bg-slate-900
                  px-4
                  py-3
                  text-slate-300
                "
              >
                {item}
              </div>

            ))}

          </div>

        </div>

        {/* MAIN CONTENT */}

        <div className="p-8">

          {/* TOP KPI */}

          <div className="grid gap-5 md:grid-cols-4">

            {[
              ["2,485", "Students"],
              ["148", "Teachers"],
              ["74", "Classes"],
              ["99.8%", "Attendance"],
            ].map(([value, label]) => (

              <div
                key={label}
                className="
                  rounded-2xl
                  border
                  border-slate-800
                  bg-slate-950
                  p-5
                "
              >

                <p className="text-sm text-slate-500">
                  {label}
                </p>

                <h3 className="mt-3 text-4xl font-black">
                  {value}
                </h3>

              </div>

            ))}

          </div>

          {/* CONTENT */}

          <div className="mt-8 grid gap-6 lg:grid-cols-2">

            {/* Timetable */}

            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">

              <h3 className="mb-5 text-lg font-semibold">
                Today's Timetable
              </h3>

              <div className="space-y-3">

                {[
                  ["08:30", "Mathematics"],
                  ["09:30", "Physics"],
                  ["10:45", "English"],
                  ["11:45", "Computer Science"],
                  ["01:30", "Chemistry"],
                ].map(([time, subject]) => (

                  <div
                    key={time}
                    className="
                      flex
                      justify-between
                      rounded-xl
                      border
                      border-slate-800
                      bg-slate-900
                      px-4
                      py-3
                    "
                  >

                    <span className="text-slate-400">
                      {time}
                    </span>

                    <span>
                      {subject}
                    </span>

                  </div>

                ))}

              </div>

            </div>

            {/* Calendar */}

            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">

              <h3 className="mb-5 text-lg font-semibold">
                Upcoming Events
              </h3>

              <div className="space-y-4">

                {[
                  "Unit Test - July 10",
                  "PTA Meeting - July 15",
                  "Science Exhibition",
                  "Sports Day",
                  "Semester Examination",
                ].map((event) => (

                  <div
                    key={event}
                    className="
                      rounded-xl
                      border
                      border-slate-800
                      bg-slate-900
                      px-4
                      py-3
                    "
                  >
                    {event}
                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

    </motion.div>
  );
}

export default DashboardPreview;