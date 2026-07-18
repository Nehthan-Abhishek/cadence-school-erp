import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {

    createTimetableEntry,
    getAllTimetableEntries,
    getTimetableEntryById,
    deleteTimetableEntry

} from "../controllers/timetableEntry.controller.js";

import {

    createTimetableEntrySchema,
    idParamSchema

} from "../validators/timetableEntry.validator.js";

const router = Router();

router.post(

    "/",

    auth,

    validate(createTimetableEntrySchema),

    createTimetableEntry

);

router.get(

    "/",

    auth,

    getAllTimetableEntries

);

router.get(

    "/:id",

    auth,

    validate(idParamSchema),

    getTimetableEntryById

);

router.delete(

    "/:id",

    auth,

    validate(idParamSchema),

    deleteTimetableEntry

);

export default router;