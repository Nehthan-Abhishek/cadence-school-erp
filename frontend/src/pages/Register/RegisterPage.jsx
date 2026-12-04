import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CalendarDays,
  GraduationCap,
  Mail,
  Phone,
  School,
  ShieldCheck,
  UserRound,
  Lock,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import Field from "../../components/ui/Field";

import {
  getSchoolData,
  saveSchoolData,
} from "../../services/schoolService";

const academicYears = ["2026-2027", "2027-2028", "2028-2029"];

const features = [
  "AI timetable generator",
  "Student information system",
  "Teacher workload planning",
  "Attendance and reports",
  "School-wide analytics",
];

function RegisterPage() {
  const navigate = useNavigate();

  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    schoolName: "",
    email: "",
    phone: "",
    academicYear: "2026-2027",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.schoolName.trim() || !formData.email.trim()) {
      setError("School name and email are required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError("Enter a valid school email address.");
      return;
    }

    if (!formData.username.trim() || !formData.password) {
      setError("Choose an administrator username and password.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (getSchoolData()) {
      setError(
        "A school is already registered on this device. Sign in instead."
      );
      return;
    }

    saveSchoolData({
      schoolName: formData.schoolName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      academicYear: formData.academicYear,
      username: formData.username.trim(),
      password: formData.password,
    });

    navigate("/login");
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-white">

      <div
        aria-hidden="true"
        className="aurora"
      />

      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center justify-center px-5 py-14">

        <div className="grid w-full overflow-hidden rounded-[36px] border border-white/[0.1] bg-white/[0.045] shadow-[0_50px_120px_-60px_rgba(0,0,0,0.95)] backdrop-blur-2xl lg:grid-cols-[1fr_1.05fr]">

          {/* BRAND PANEL */}

          <div className="relative hidden flex-col justify-between bg-gradient-to-br from-white/[0.07] via-white/[0.02] to-transparent p-10 lg:flex">

            <div>

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600">

                  <span className="font-display text-xl font-extrabold text-ink-950">
                    C
                  </span>

                </div>

                <div>

                  <p className="font-display text-lg font-bold tracking-[0.24em]">
                    CADENCE
                  </p>

                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#767c8a]">
                    Aylith Studios
                  </p>

                </div>

              </div>

              <h2 className="mt-14 text-4xl font-bold leading-[1.1]">

                Build your
                <br />

                <span className="text-gradient-gold">
                  digital school.
                </span>

              </h2>

              <p className="mt-6 max-w-sm text-sm leading-7 text-[#9aa0ad]">
                Configure your institution once and let Cadence handle
                academic years, classes, faculty and timetable automation.
              </p>

            </div>

            <div className="mt-12 space-y-3">

              {features.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-sm text-[#c7cbd4]"
                >

                  <CheckCircle2
                    size={16}
                    className="shrink-0 text-gold-300"
                    aria-hidden="true"
                  />

                  {item}

                </div>
              ))}

            </div>

          </div>

          {/* FORM PANEL */}

          <div className="bg-white/[0.02] p-8 sm:p-10">

            <div className="flex items-center gap-3 lg:hidden">

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600">

                <span className="font-display text-lg font-extrabold text-ink-950">
                  C
                </span>

              </div>

              <p className="font-display text-lg font-bold tracking-[0.22em]">
                CADENCE
              </p>

            </div>

            <p className="eyebrow mt-8 lg:mt-0">
              Get started
            </p>

            <h1 className="mt-2 text-3xl font-bold">
              Register School
            </h1>

            <p className="mt-2 text-sm text-[#8d93a1]">
              Create your Cadence workspace in under a minute.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-7"
            >

              {/* SCHOOL */}

              <fieldset className="space-y-4">

                <legend className="mb-3 flex items-center gap-2 text-sm font-semibold text-gold-200">

                  <School
                    size={16}
                    aria-hidden="true"
                  />

                  School Information

                </legend>

                <Field label="School Name">

                  <input
                    className="field"
                    placeholder="Green Valley International School"
                    value={formData.schoolName}
                    onChange={(event) =>
                      handleChange("schoolName", event.target.value)
                    }
                    required
                  />

                </Field>

                <div className="grid gap-4 sm:grid-cols-2">

                  <Field label="School Email">

                    <div className="relative">

                      <Mail
                        size={16}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#767c8a]"
                      />

                      <input
                        type="email"
                        className="field pl-11"
                        placeholder="office@school.edu"
                        value={formData.email}
                        onChange={(event) =>
                          handleChange("email", event.target.value)
                        }
                        required
                      />

                    </div>

                  </Field>

                  <Field label="Contact Number">

                    <div className="relative">

                      <Phone
                        size={16}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#767c8a]"
                      />

                      <input
                        type="tel"
                        className="field pl-11"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(event) =>
                          handleChange("phone", event.target.value)
                        }
                      />

                    </div>

                  </Field>

                </div>

                <Field
                  label="Academic Year"
                  hint="Can be changed later"
                >

                  <div className="relative">

                    <CalendarDays
                      size={16}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#767c8a]"
                    />

                    <select
                      className="field pl-11"
                      value={formData.academicYear}
                      onChange={(event) =>
                        handleChange(
                          "academicYear",
                          event.target.value
                        )
                      }
                    >

                      {academicYears.map((year) => (
                        <option
                          key={year}
                          value={year}
                        >
                          {year}
                        </option>
                      ))}

                    </select>

                  </div>

                </Field>

              </fieldset>

              {/* ADMIN */}

              <fieldset className="space-y-4 border-t border-white/[0.07] pt-6">

                <legend className="mb-3 flex items-center gap-2 text-sm font-semibold text-gold-200">

                  <ShieldCheck
                    size={16}
                    aria-hidden="true"
                  />

                  Administrator Account

                </legend>

                <Field label="Username">

                  <div className="relative">

                    <UserRound
                      size={16}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#767c8a]"
                    />

                    <input
                      className="field pl-11"
                      placeholder="principal"
                      autoComplete="username"
                      value={formData.username}
                      onChange={(event) =>
                        handleChange("username", event.target.value)
                      }
                      required
                    />

                  </div>

                </Field>

                <div className="grid gap-4 sm:grid-cols-2">

                  <Field label="Password" hint="Min 6 characters">

                    <div className="relative">

                      <Lock
                        size={16}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#767c8a]"
                      />

                      <input
                        type="password"
                        className="field pl-11"
                        placeholder="••••••••"
                        autoComplete="new-password"
                        value={formData.password}
                        onChange={(event) =>
                          handleChange("password", event.target.value)
                        }
                        required
                      />

                    </div>

                  </Field>

                  <Field label="Confirm Password">

                    <input
                      type="password"
                      className="field"
                      placeholder="••••••••"
                      autoComplete="new-password"
                      value={formData.confirmPassword}
                      onChange={(event) =>
                        handleChange(
                          "confirmPassword",
                          event.target.value
                        )
                      }
                      required
                    />

                  </Field>

                </div>

              </fieldset>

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
                className="btn-gold w-full"
              >

                Create School

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />

              </button>

            </form>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#767c8a]">

              <span className="flex items-center gap-2">

                <Sparkles
                  size={13}
                  aria-hidden="true"
                />

                No credit card required

              </span>

              <span className="flex items-center gap-2">

                <GraduationCap
                  size={13}
                  aria-hidden="true"
                />

                Already registered?

                <Link
                  to="/login"
                  className="font-semibold text-gold-300 hover:text-gold-200"
                >
                  Sign in
                </Link>

              </span>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default RegisterPage;
