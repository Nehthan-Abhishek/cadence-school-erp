import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {

    createTimetable,
    getAllTimetables,
    getTimetableById,
    updateTimetable,
    deleteTimetable

} from "../controllers/timetable.controller.js";

import {

    createTimetableSchema,
    updateTimetableSchema,
    idParamSchema

} from "../validators/timetable.validator.js";

const router = Router();

router.post(

    "/",

    auth,

    validate(createTimetableSchema),

    createTimetable

);

router.get(

    "/",

    auth,

    getAllTimetables

);

router.get(

    "/:id",

    auth,

    validate(idParamSchema),

    getTimetableById

);

router.put(

    "/:id",

    auth,

    validate(updateTimetableSchema),

    updateTimetable

);

router.delete(

    "/:id",

    auth,

    validate(idParamSchema),

    deleteTimetable

);

export default router;