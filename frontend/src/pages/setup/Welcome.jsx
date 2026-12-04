import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import WizardLayout from "../../components/wizard/WizardLayout";

const steps = [
  "School profile and contacts",
  "Academic year and daily schedule",
  "Review and open the dashboard",
];

function Welcome() {
  const navigate = useNavigate();

  return (
    <WizardLayout
      step={1}
      totalSteps={3}
      title="Welcome to Cadence"
      subtitle="A short guided setup configures your institution and academic schedule. Everything can be edited later in School Settings."
      onNext={() => navigate("/setup/school")}
      nextLabel="Start Setup"
      footerNote="Takes about two minutes"
    >

      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">

        <div>

          <span className="glass-subtle inline-flex items-center gap-2 rounded-full px-4 py-2">

            <Sparkles
              size={14}
              className="text-gold-300"
              aria-hidden="true"
            />

            <span className="text-[11px] uppercase tracking-[0.22em] text-gold-200">
              Initial setup
            </span>

          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">

            Every great school

            <br />

            starts with

            <span className="text-gradient-gold">
              {" "}one setup.
            </span>

          </h2>

          <p className="mt-5 text-sm leading-7 text-[#9aa0ad]">
            We will configure your institution, academic year, working days
            and period timings. After that Cadence is ready to schedule.
          </p>

          <div className="mt-8 space-y-3">

            {steps.map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-3 text-sm text-[#c7cbd4]"
              >

                <CheckCircle2
                  size={16}
                  className="text-gold-300"
                  aria-hidden="true"
                />

                <span className="text-[#767c8a]">
                  0{index + 1}
                </span>

                {item}

              </div>
            ))}

          </div>

        </div>

        <div className="glass-subtle rounded-3xl p-7 text-center">

          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gold-400/12 text-gold-300">

            <Building2
              size={36}
              aria-hidden="true"
            />

          </span>

          <h3 className="mt-6 text-xl font-semibold">
            New School
          </h3>

          <p className="mt-2 text-sm leading-7 text-[#8d93a1]">
            Build your school's administration system exactly the way your
            institution works.
          </p>

          <button
            type="button"
            onClick={() => navigate("/setup/school")}
            className="btn-gold mt-7 w-full"
          >
            Start Setup

            <ArrowRight
              size={17}
              aria-hidden="true"
            />
          </button>

        </div>

      </div>

    </WizardLayout>
  );
}

export default Welcome;
