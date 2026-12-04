import { Link } from "react-router-dom";

const columns = [
  {
    title: "Product",
    items: [
      "Dashboard",
      "Students",
      "Teachers",
      "Timetable Generator",
      "Attendance",
    ],
  },
  {
    title: "Platform",
    items: [
      "Academic Structure",
      "Subject Groups",
      "Reports",
      "School Settings",
    ],
  },
  {
    title: "Company",
    items: ["About", "Privacy Policy", "Terms of Service", "Contact"],
  },
];

function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07]">

      <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10">

        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">

          <div>

            <div className="flex items-center gap-3">

              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600">

                <span className="font-display text-lg font-extrabold text-ink-950">
                  C
                </span>

              </span>

              <div>

                <p className="font-display text-lg font-bold tracking-[0.22em]">
                  CADENCE
                </p>

                <p className="text-[10px] uppercase tracking-[0.28em] text-gold-300/80">
                  by Aylith Studios
                </p>

              </div>

            </div>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#8d93a1]">
              A premium school ERP built to simplify academic administration
              through intelligent automation and beautifully crafted
              management tools.
            </p>

            <p className="glass-subtle mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[#c7cbd4]">

              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-emerald-400"
              />

              Version 1.0

            </p>

          </div>

          {columns.map((column) => (
            <div key={column.title}>

              <h3 className="text-sm font-semibold text-white">
                {column.title}
              </h3>

              <div className="mt-5 space-y-3 text-sm text-[#8d93a1]">

                {column.items.map((item) => (
                  <p
                    key={item}
                    className="transition hover:text-white"
                  >
                    {item}
                  </p>
                ))}

              </div>

            </div>
          ))}

        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-8 text-xs text-[#767c8a] md:flex-row">

          <p>
            © 2026 Cadence ERP. Crafted with precision by Aylith Studios.
          </p>

          <div className="flex items-center gap-6">

            <Link
              to="/register"
              className="transition hover:text-gold-300"
            >
              Get started
            </Link>

            <Link
              to="/login"
              className="transition hover:text-gold-300"
            >
              Sign in
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
