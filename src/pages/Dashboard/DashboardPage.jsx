import { useNavigate } from "react-router-dom";

import Topbar from "../../components/layout/Topbar";

import { getSchoolData } from "../../services/schoolService";

import { getTeachers } from "../../services/teacherService";
import { getSubjects } from "../../services/subjectService";
import { getClasses } from "../../services/classService";

function DashboardPage() {
  const navigate = useNavigate();

  const school = getSchoolData();

  const teachersCount = getTeachers().length;
  const subjectsCount = getSubjects().length;
  const classesCount = getClasses().length;

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className="text-white">


      {/* MAIN CONTENT */}
      <div className="flex-1">

        <Topbar />

        <div className="p-8">

          {/* PAGE HEADER */}
          <div className="flex items-center justify-between">

            <div>
              <h2 className="text-3xl font-bold">
                Welcome Back
              </h2>

              <p className="mt-2 text-slate-400">
                Manage your school timetable system.
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="
                rounded-xl
                bg-red-600
                px-5
                py-3
                font-semibold
                transition-all
                hover:bg-red-500
              "
            >
              Logout
            </button>

          </div>

          {/* SCHOOL INFO */}
          <div
            className="
              mt-8
              rounded-3xl
              border
              border-slate-800
              bg-slate-900/60
              p-6
              backdrop-blur
            "
          >
            <h3 className="text-xl font-semibold">
              School Information
            </h3>

            <div className="mt-6 grid gap-6 md:grid-cols-2">

              <div>
                <p className="text-slate-400">
                  School Name
                </p>

                <p className="text-lg font-medium">
                  {school?.schoolName || "-"}
                </p>
              </div>

              <div>
                <p className="text-slate-400">
                  Academic Year
                </p>

                <p className="text-lg font-medium">
                  {school?.academicYear || "-"}
                </p>
              </div>

              <div>
                <p className="text-slate-400">
                  Email
                </p>

                <p className="text-lg font-medium">
                  {school?.email || "-"}
                </p>
              </div>

              <div>
                <p className="text-slate-400">
                  Contact Number
                </p>

                <p className="text-lg font-medium">
                  {school?.phone || "-"}
                </p>
              </div>

            </div>
          </div>

          {/* DASHBOARD STATS */}
          <div className="mt-8 grid gap-4 md:grid-cols-4">

            <div
              className="
                rounded-2xl
                border
                border-slate-800
                bg-slate-900/60
                p-5
                backdrop-blur
                transition-all
                hover:border-blue-500
              "
            >
              <h4 className="text-slate-400">
                Teachers
              </h4>

              <p className="mt-3 text-4xl font-bold">
                {teachersCount}
              </p>
            </div>

            <div
              className="
                rounded-2xl
                border
                border-slate-800
                bg-slate-900/60
                p-5
                backdrop-blur
                transition-all
                hover:border-blue-500
              "
            >
              <h4 className="text-slate-400">
                Subjects
              </h4>

              <p className="mt-3 text-4xl font-bold">
                {subjectsCount}
              </p>
            </div>

            <div
              className="
                rounded-2xl
                border
                border-slate-800
                bg-slate-900/60
                p-5
                backdrop-blur
                transition-all
                hover:border-blue-500
              "
            >
              <h4 className="text-slate-400">
                Classes
              </h4>

              <p className="mt-3 text-4xl font-bold">
                {classesCount}
              </p>
            </div>

            <div
              className="
                rounded-2xl
                border
                border-slate-800
                bg-slate-900/60
                p-5
                backdrop-blur
                transition-all
                hover:border-blue-500
              "
            >
              <h4 className="text-slate-400">
                Groups
              </h4>

              <p className="mt-3 text-4xl font-bold">
                0
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default DashboardPage;