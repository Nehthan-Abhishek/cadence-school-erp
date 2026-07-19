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
import generatorRoutes from "./generator.routes.js";

const router = Router();

router.get("/", (req, res) => {

    res.json({

        success: true,

        application: "Cadence",

        version: "1.0.0",

        message: "Cadence Backend Running"

    });

});

/* Authentication */

router.use("/auth", authRoutes);

/* Academic */

router.use("/academic-years", academicYearRoutes);

router.use("/classes", classRoutes);

router.use("/sections", sectionRoutes);

router.use("/subjects", subjectRoutes);

router.use("/subject-requirements", subjectRequirementRoutes);

/* Teachers */

router.use("/teachers", teacherRoutes);

router.use("/teacher-subjects", teacherSubjectRoutes);

router.use("/teacher-availabilities", teacherAvailabilityRoutes);

router.use("/teacher-preferences", teacherPreferenceRoutes);

/* Students */

router.use("/students", studentRoutes);

router.use("/parents", parentRoutes);

router.use("/student-enrollments", studentEnrollmentRoutes);

/* Infrastructure */

router.use("/departments", departmentRoutes);

router.use("/buildings", buildingRoutes);

router.use("/rooms", roomRoutes);

/* Timetable */

router.use("/working-days", workingDayRoutes);

router.use("/periods", periodRoutes);

router.use("/timetables", timetableRoutes);

router.use("/timetable-entries", timetableEntryRoutes);

router.use("/generator", generatorRoutes);

export default router;