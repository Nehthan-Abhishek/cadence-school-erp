import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {

    createTeacherAvailability,

    getAllTeacherAvailabilities,

    getTeacherAvailabilityById,

    updateTeacherAvailability,

    deleteTeacherAvailability

} from "../controllers/teacherAvailability.controller.js";

import {

    createTeacherAvailabilitySchema,

    updateTeacherAvailabilitySchema,

    idParamSchema

} from "../validators/teacherAvailability.validator.js";

const router = Router();

router.post(

    "/",

    auth,

    validate(createTeacherAvailabilitySchema),

    createTeacherAvailability

);

router.get(

    "/",

    auth,

    getAllTeacherAvailabilities

);

router.get(

    "/:id",

    auth,

    validate(idParamSchema),

    getTeacherAvailabilityById

);

router.put(

    "/:id",

    auth,

    validate(updateTeacherAvailabilitySchema),

    updateTeacherAvailability

);

router.delete(

    "/:id",

    auth,

    validate(idParamSchema),

    deleteTeacherAvailability

);

export default router;