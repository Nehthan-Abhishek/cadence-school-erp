import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/Landing/LandingPage";
import RegisterPage from "./pages/Register/RegisterPage";
import LoginPage from "./pages/Login/LoginPage";

import DashboardLayout from "./layouts/DashboardLayout";

import DashboardPage from "./pages/Dashboard/DashboardPage";
import TeacherPage from "./pages/Teachers/TeacherPage";
import SubjectPage from "./pages/Subjects/SubjectPage";
import ClassPage from "./pages/Classes/ClassPage";
import GroupPage from "./pages/Groups/GroupPage";
import SchoolSettingsPage from "./pages/SchoolSettings/SchoolSettingsPage";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC PAGES */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* DASHBOARD WRAPPER (SIDEBAR LAYOUT) */}
        <Route path="/" element={<DashboardLayout />}>

          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="teachers" element={<TeacherPage />} />
          <Route path="subjects" element={<SubjectPage />} />
          <Route path="classes" element={<ClassPage />} />
          <Route path="/groups" element={<GroupPage />} />
          <Route path="settings" element={<SchoolSettingsPage />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;