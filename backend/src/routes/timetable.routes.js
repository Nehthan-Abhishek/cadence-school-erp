import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {

    createTimetable,
    getAllTimetables,
    getTimetableById,
    updateTimetable,
    deleteTimetable,
    getSectionTimetable,
    getTeacherTimetable,
    regenerateTimetable

} from "../controllers/timetable.controller.js";

import {

    createTimetableSchema,
    updateTimetableSchema,
    idParamSchema,
    sectionParamSchema,
    teacherParamSchema

} from "../validators/timetable.validator.js";

const router = Router();

/* ---------------- Create ---------------- */

router.post(

    "/",

    auth,

    validate(createTimetableSchema),

    createTimetable

);

/* ---------------- Read ---------------- */

router.get(

    "/",

    auth,

    getAllTimetables

);

router.get(

    "/section/:sectionId",

    auth,

    validate(sectionParamSchema),

    getSectionTimetable

);

router.get(

    "/teacher/:teacherId",

    auth,

    validate(teacherParamSchema),

    getTeacherTimetable

);

router.get(

    "/:id",

    auth,

    validate(idParamSchema),

    getTimetableById

);

/* ---------------- Update ---------------- */

router.put(

    "/:id",

    auth,

    validate(updateTimetableSchema),

    updateTimetable

);

/* ---------------- Generator ---------------- */

router.post(

    "/:id/regenerate",

    auth,

    validate(idParamSchema),

    regenerateTimetable

);

/* ---------------- Delete ---------------- */

router.delete(

    "/:id",

    auth,

    validate(idParamSchema),

    deleteTimetable

);

export default router;