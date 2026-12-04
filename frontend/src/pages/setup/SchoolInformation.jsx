import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import {
  Building2,
  Globe,
  Mail,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react";

import WizardLayout from "../../components/wizard/WizardLayout";
import Field from "../../components/ui/Field";

import {
  getSchoolData,
  updateSchoolData,
} from "../../services/schoolService";

const boards = [
  "CBSE",
  "ICSE",
  "State Board",
  "IB",
  "Cambridge International",
  "Other",
];

function SchoolInformation() {
  const navigate = useNavigate();

  const school = getSchoolData();

  const [form, setForm] = useState(() => ({
    schoolName: school?.schoolName || "",
    email: school?.email || "",
    phone: school?.phone || "",
    website: school?.website || "",
    address: school?.address || "",
    board: school?.board || "CBSE",
    principalName: school?.principalName || "",
  }));

  const [error, setError] = useState("");

  if (!school) {
    return (
      <Navigate
        to="/register"
        replace
      />
    );
  }

  const handleChange = (field, value) => {
    setError("");

    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleNext = () => {
    if (!form.schoolName.trim() || !form.email.trim()) {
      setError("School name and email are required.");
      return;
    }

    updateSchoolData({
      schoolName: form.schoolName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      website: form.website.trim(),
      address: form.address.trim(),
      board: form.board,
      principalName: form.principalName.trim(),
    });

    navigate("/setup/academic-year");
  };

  return (
    <WizardLayout
      step={2}
      totalSteps={3}
      title="School Information"
      subtitle="These details appear across the platform and on generated timetables."
      onBack={() => navigate("/setup")}
      onNext={handleNext}
      footerNote="All fields can be edited later"
    >

      <div className="space-y-5">

        <Field label="School Name">

          <div className="relative">

            <Building2
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#767c8a]"
            />

            <input
              className="field pl-11"
              placeholder="Green Valley International School"
              value={form.schoolName}
              onChange={(event) =>
                handleChange("schoolName", event.target.value)
              }
              required
            />

          </div>

        </Field>

        <div className="grid gap-5 sm:grid-cols-2">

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
                value={form.email}
                onChange={(event) =>
                  handleChange("email", event.target.value)
                }
              />

            </div>

          </Field>

          <Field label="Phone">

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
                value={form.phone}
                onChange={(event) =>
                  handleChange("phone", event.target.value)
                }
              />

            </div>

          </Field>

        </div>

        <div className="grid gap-5 sm:grid-cols-2">

          <Field label="Website" hint="Optional">

            <div className="relative">

              <Globe
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#767c8a]"
              />

              <input
                className="field pl-11"
                placeholder="https://school.edu"
                value={form.website}
                onChange={(event) =>
                  handleChange("website", event.target.value)
                }
              />

            </div>

          </Field>

          <Field label="Education Board">

            <select
              className="field"
              value={form.board}
              onChange={(event) =>
                handleChange("board", event.target.value)
              }
            >

              {boards.map((board) => (
                <option
                  key={board}
                  value={board}
                >
                  {board}
                </option>
              ))}

            </select>

          </Field>

        </div>

        <Field label="Principal / Head">

          <div className="relative">

            <UserRound
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#767c8a]"
            />

            <input
              className="field pl-11"
              placeholder="Dr. Kavita Menon"
              value={form.principalName}
              onChange={(event) =>
                handleChange("principalName", event.target.value)
              }
            />

          </div>

        </Field>

        <Field label="Address">

          <div className="relative">

            <MapPin
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-3 text-[#767c8a]"
            />

            <textarea
              rows={3}
              className="field resize-none pl-11"
              placeholder="Street, city, state, postal code"
              value={form.address}
              onChange={(event) =>
                handleChange("address", event.target.value)
              }
            />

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

      </div>

    </WizardLayout>
  );
}

export default SchoolInformation;
