import { getSchoolData } from "../../services/schoolService";

function Topbar() {
  const school = getSchoolData();

  return (
    <div
      className="
        flex
        items-center
        justify-between
        border-b
        border-slate-800
        bg-slate-950
        px-8
        py-5
      "
    >
      <div>
        <h1 className="text-2xl font-bold">
          Dashboard
        </h1>

        <p className="text-sm text-slate-400 mt-1">
          School Timetable Management System
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="text-right">
          <p className="font-medium">
            {school?.schoolName || "School"}
          </p>

          <p className="text-sm text-slate-400">
            {school?.academicYear || "-"}
          </p>
        </div>

        <div
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-blue-600
            font-bold
          "
        >
          {school?.schoolName
            ? school.schoolName.charAt(0).toUpperCase()
            : "S"}
        </div>

      </div>
    </div>
  );
}

export default Topbar;