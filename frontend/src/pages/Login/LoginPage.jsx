import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  UserRound,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Field from "../../components/ui/Field";

import { getSchoolData } from "../../services/schoolService";

function LoginPage() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");

  if (localStorage.getItem("isLoggedIn") === "true") {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );
  }

  const handleLogin = (event) => {
    event.preventDefault();

    const school = getSchoolData();

    if (!school) {
      setError(
        "No school is registered on this device yet. Create your school first."
      );

      return;
    }

    if (
      username.trim() === school.username &&
      password === school.password
    ) {
      localStorage.setItem("isLoggedIn", "true");

      navigate("/dashboard");

      return;
    }

    setError("Invalid username or password. Please try again.");
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-white">

      <div
        aria-hidden="true"
        className="aurora"
      />

      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center justify-center px-5 py-14">

        <div className="grid w-full items-stretch gap-8 lg:grid-cols-[1fr_460px]">

          {/* BRAND PANEL */}

          <div className="glass-strong sheen relative hidden flex-col justify-between overflow-hidden rounded-[36px] p-10 lg:flex">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600">

                <span className="font-display text-xl font-extrabold text-ink-950">
                  C
                </span>

              </div>

              <div>

                <p className="font-display text-xl font-bold tracking-[0.24em]">
                  CADENCE
                </p>

                <p className="text-[10px] uppercase tracking-[0.32em] text-[#767c8a]">
                  Aylith Studios
                </p>

              </div>

            </div>

            <div>

              <p className="eyebrow">
                School ERP · Timetable Automation
              </p>

              <h1 className="mt-4 text-5xl font-bold leading-[1.05]">
                Every period,
                <br />

                <span className="text-gradient-gold">
                  perfectly placed.
                </span>
              </h1>

              <p className="mt-6 max-w-sm text-sm leading-7 text-[#9aa0ad]">
                Sign in to manage teachers, students, attendance and
                generate conflict-aware timetables in seconds.
              </p>

            </div>

            <div className="grid gap-3 sm:grid-cols-2">

              {[
                "Conflict-aware scheduling",
                "Attendance and reports",
                "Teacher workload balance",
                "Multi-section classes",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-xs text-[#c7cbd4]"
                >

                  <ShieldCheck
                    size={15}
                    className="shrink-0 text-gold-300"
                    aria-hidden="true"
                  />

                  {item}

                </div>
              ))}

            </div>

          </div>

          {/* FORM */}

          <div className="glass-strong sheen rounded-[32px] p-8 sm:p-10">

            <div className="mb-8 flex items-center justify-between">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600 lg:hidden">

                <span className="font-display text-xl font-extrabold text-ink-950">
                  C
                </span>

              </div>

              <span className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-[#c7cbd4] lg:flex">

                <Sparkles
                  size={13}
                  className="text-gold-300"
                  aria-hidden="true"
                />

                Welcome back

              </span>

            </div>

            <h2 className="text-3xl font-bold">
              Sign in
            </h2>

            <p className="mt-2 text-sm text-[#8d93a1]">
              Access your school's administration workspace.
            </p>

            <form
              onSubmit={handleLogin}
              className="mt-8 space-y-5"
            >

              <Field label="Username">

                <div className="relative">

                  <UserRound
                    size={17}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#767c8a]"
                  />

                  <input
                    className="field pl-11"
                    placeholder="Administrator username"
                    autoComplete="username"
                    value={username}
                    onChange={(event) => {
                      setUsername(event.target.value);
                      setError("");
                    }}
                    required
                  />

                </div>

              </Field>

              <Field label="Password">

                <div className="relative">

                  <Lock
                    size={17}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#767c8a]"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    className="field pl-11 pr-12"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setError("");
                    }}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl p-2 text-[#8d93a1] transition hover:bg-white/10 hover:text-white"
                  >

                    {showPassword ? (
                      <EyeOff
                        size={16}
                        aria-hidden="true"
                      />
                    ) : (
                      <Eye
                        size={16}
                        aria-hidden="true"
                      />
                    )}

                  </button>

                </div>

              </Field>

              {error && (
                <p
                  role="alert"
                  className="rounded-2xl border border-red-400/25 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={!username.trim() || !password}
                className="btn-gold w-full"
              >

                Sign in

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />

              </button>

            </form>

            <div className="mt-8 border-t border-white/[0.07] pt-6 text-center text-sm text-[#8d93a1]">

              Don't have a school account?{" "}

              <Link
                to="/register"
                className="font-semibold text-gold-300 transition hover:text-gold-200"
              >
                Register School
              </Link>

            </div>

            <Link
              to="/"
              className="mt-5 block text-center text-xs text-[#767c8a] transition hover:text-white"
            >
              ← Back to home
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default LoginPage;
