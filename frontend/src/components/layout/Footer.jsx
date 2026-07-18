function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">

      <div className="mx-auto max-w-[1500px] px-8 py-20">

        <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">

          {/* BRAND */}

          <div>

            <div className="flex items-center gap-5">

              {/* Logo Placeholder */}

              <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-blue-500/30 bg-slate-900 shadow-[0_0_35px_rgba(37,99,235,.25)]">

                {/* Replace with Cadence Logo */}

                <span className="text-3xl font-black text-blue-500">
                  C
                </span>

              </div>

              <div>

                <h2 className="text-3xl font-black tracking-wide">
                  CADENCE
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  A Product of
                  <span className="ml-1 font-medium text-slate-300">
                    Aylith Studios
                  </span>
                </p>

              </div>

            </div>

            <p className="mt-8 max-w-md leading-8 text-slate-400">

              A modern School Management Platform built to simplify
              student administration, teacher management, timetable
              generation, attendance, academic planning and institutional
              operations through one intelligent workspace.

            </p>

          </div>

          {/* PRODUCT */}

          <div>

            <h3 className="mb-6 text-lg font-semibold">
              Product
            </h3>

            <div className="space-y-4 text-slate-400">

              <p>Dashboard</p>
              <p>Students</p>
              <p>Teachers</p>
              <p>Classes</p>
              <p>Timetable Generator</p>
              <p>Academic Calendar</p>

            </div>

          </div>

          {/* COMPANY */}

          <div>

            <h3 className="mb-6 text-lg font-semibold">
              Company
            </h3>

            <div className="space-y-4 text-slate-400">

              <p>About</p>
              <p>Roadmap</p>
              <p>Privacy Policy</p>
              <p>Terms of Service</p>
              <p>Contact</p>

            </div>

          </div>

          {/* SUPPORT */}

          <div>

            <h3 className="mb-6 text-lg font-semibold">
              Support
            </h3>

            <div className="space-y-4 text-slate-400">

              <p>Documentation</p>
              <p>Help Center</p>
              <p>Email Support</p>
              <p>Community</p>

            </div>

          </div>

        </div>

        <div className="mt-16 border-t border-slate-800 pt-8">

          <div className="flex flex-col items-center justify-between gap-5 text-sm text-slate-500 md:flex-row">

            <p>
              © 2026 Cadence. All Rights Reserved.
            </p>

            <p>
              Designed & Developed by Aylith Studios
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;