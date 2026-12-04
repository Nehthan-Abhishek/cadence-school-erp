import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Public Pages
import LandingPage from "./pages/Landing/LandingPage";
import RegisterPage from "./pages/Register/RegisterPage";
import LoginPage from "./pages/Login/LoginPage";

// Dashboard Shell
import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";

// Dashboard Pages
import DashboardPage from "./pages/Dashboard/DashboardPage";
import TeacherPage from "./pages/Teachers/TeacherPage";
import StudentPage from "./pages/Students/StudentsPage";
import SubjectPage from "./pages/Subjects/SubjectPage";
import ClassPage from "./pages/Classes/ClassPage";
import GroupPage from "./pages/Groups/GroupPage";
import TimetablePage from "./pages/Timetable/TimetablePage";
import AttendancePage from "./pages/Attendance/AttendancePage";
import ReportsPage from "./pages/Reports/ReportsPage";
import SchoolSettingsPage from "./pages/SchoolSettings/SchoolSettingsPage";
import Welcome from "./pages/setup/Welcome";
import SchoolInformation from "./pages/setup/SchoolInformation";
import AcademicYearSetup from "./pages/setup/AcademicYear";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =========================
            PUBLIC ROUTES
        ========================== */}

        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/register"
          element={<RegisterPage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        {/* =========================
            SETUP WIZARD
        ========================== */}

        <Route
          path="/setup"
          element={<Welcome />}
        />

        <Route
          path="/setup/school"
          element={<SchoolInformation />}
        />

        <Route
          path="/setup/academic-year"
          element={<AcademicYearSetup />}
        />

        {/* =========================
            DASHBOARD ROUTES
        ========================== */}

        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >

          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

          <Route
            path="/teachers"
            element={<TeacherPage />}
          />

          <Route
            path="/students"
            element={<StudentPage />}
          />

          <Route
            path="/subjects"
            element={<SubjectPage />}
          />

          <Route
            path="/classes"
            element={<ClassPage />}
          />

          <Route
            path="/groups"
            element={<GroupPage />}
          />

          <Route
            path="/timetable"
            element={<TimetablePage />}
          />

          <Route
            path="/attendance"
            element={<AttendancePage />}
          />

          <Route
            path="/reports"
            element={<ReportsPage />}
          />

          <Route
            path="/settings"
            element={<SchoolSettingsPage />}
          />

        </Route>

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
