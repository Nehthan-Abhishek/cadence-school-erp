import { Router } from "express";

import authRoutes from "./auth.routes.js";
import academicYearRoutes from "./academicYear.routes.js";
import classRoutes from "./class.routes.js";
import sectionRoutes from "./section.routes.js";
import subjectRoutes from "./subject.routes.js";
import teacherRoutes from "./teacher.routes.js";
import departmentRoutes from "./department.routes.js";
import studentRoutes from "./student.routes.js";
import parentRoutes from "./parent.routes.js";
import teacherSubjectRoutes from "./teacherSubject.routes.js";
import studentEnrollmentRoutes from "./studentEnrollment.routes.js";
import subjectRequirementRoutes from "./subjectRequirement.routes.js";
import teacherAvailabilityRoutes from "./teacherAvailability.routes.js";
import teacherPreferenceRoutes from "./teacherPreference.routes.js";
import workingDayRoutes from "./workingDay.routes.js";
import periodRoutes from "./period.routes.js";
import buildingRoutes from "./building.routes.js";
import roomRoutes from "./room.routes.js";
import timetableRoutes from "./timetable.routes.js";
import timetableEntryRoutes from "./timetableEntry.routes.js";

const router = Router();

router.get("/", (req, res) => {
    res.json({
        success: true,
        application: "Cadence",
        message: "Backend Running",
    });
});

router.use("/auth", authRoutes);

router.use("/academic-year", academicYearRoutes);

router.use("/classes", classRoutes);

router.use("/sections", sectionRoutes);

router.use("/subjects", subjectRoutes);

router.use("/teachers", teacherRoutes);

router.use("/departments", departmentRoutes);

router.use("/students", studentRoutes);

router.use("/parents", parentRoutes);

router.use("/teacher-subjects", teacherSubjectRoutes);

router.use("/student-enrollments", studentEnrollmentRoutes);

router.use("/subject-requirements", subjectRequirementRoutes);

router.use("/teacher-availabilities", teacherAvailabilityRoutes);

router.use("/teacher-preferences", teacherPreferenceRoutes);

router.use("/working-day", workingDayRoutes);

router.use("/period", periodRoutes);

router.use("/building", buildingRoutes);

router.use("/room", roomRoutes);

router.use("/timetable", timetableRoutes);

router.use("/timetable-entry", timetableEntryRoutes);

export default router;