import { useState } from "react";
import { useNavigate } from "react-router-dom";

import TextInput from "../../components/forms/TextInput";
import PrimaryButton from "../../components/forms/PrimaryButton";
import FileUpload from "../../components/forms/FileUpload";
import SelectInput from "../../components/forms/SelectInput";

import { saveSchoolData } from "../../services/schoolService";

function RegisterPage() {
  const navigate = useNavigate();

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
  };

  const handleSubmit = () => {
    if (!formData.schoolName || !formData.email || !formData.username) {
      alert("Please fill required fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    saveSchoolData(formData);

    localStorage.setItem("isLoggedIn", "true");
    
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-800 bg-slate-900/60 p-10 shadow-2xl">
        
        <h1 className="text-4xl font-bold">
          Register Your School
        </h1>

        <p className="mt-3 text-slate-400">
          Create your school's timetable management workspace.
        </p>

        <div className="mt-10 space-y-8">

          {/* SCHOOL INFO */}
          <h2 className="text-xl font-semibold">
            School Information
          </h2>

          <TextInput
            label="School Name"
            placeholder="Enter school name"
            value={formData.schoolName}
            onChange={(e) =>
              handleChange("schoolName", e.target.value)
            }
          />

          <FileUpload label="School Logo" />

          <TextInput
            label="School Email"
            placeholder="school@email.com"
            value={formData.email}
            onChange={(e) =>
              handleChange("email", e.target.value)
            }
          />

          <TextInput
            label="Contact Number"
            placeholder="+91 XXXXX XXXXX"
            value={formData.phone}
            onChange={(e) =>
              handleChange("phone", e.target.value)
            }
          />

          <SelectInput
            label="Academic Year"
            options={[
              "2026-2027",
              "2027-2028",
              "2028-2029",
            ]}
            value={formData.academicYear}
            onChange={(e) =>
              handleChange("academicYear", e.target.value)
            }
          />

          {/* ADMIN */}
          <h2 className="pt-6 text-xl font-semibold">
            Administrator Account
          </h2>

          <TextInput
            label="Username"
            placeholder="Username"
            value={formData.username}
            onChange={(e) =>
              handleChange("username", e.target.value)
            }
          />

          <TextInput
            label="Password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              handleChange("password", e.target.value)
            }
          />

          <TextInput
            label="Confirm Password"
            type="password"
            placeholder="Password"
            value={formData.confirmPassword}
            onChange={(e) =>
              handleChange("confirmPassword", e.target.value)
            }
          />

          {/* SUBMIT */}
          <div onClick={handleSubmit}>
            <PrimaryButton>
              Create School
            </PrimaryButton>
          </div>

        </div>
      </div>
    </div>
  );
}

export default RegisterPage;