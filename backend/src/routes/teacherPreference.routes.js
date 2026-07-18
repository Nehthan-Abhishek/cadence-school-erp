import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {

    createTeacherPreference,

    getAllTeacherPreferences,

    getTeacherPreferenceById,

    updateTeacherPreference,

    deleteTeacherPreference

} from "../controllers/teacherPreference.controller.js";

import {

    createTeacherPreferenceSchema,

    updateTeacherPreferenceSchema,

    idParamSchema

} from "../validators/teacherPreference.validator.js";

const router = Router();

router.post(

    "/",

    auth,

    validate(createTeacherPreferenceSchema),

    createTeacherPreference

);

router.get(

    "/",

    auth,

    getAllTeacherPreferences

);

router.get(

    "/:id",

    auth,

    validate(idParamSchema),

    getTeacherPreferenceById

);

router.put(

    "/:id",

    auth,

    validate(updateTeacherPreferenceSchema),

    updateTeacherPreference

);

router.delete(

    "/:id",

    auth,

    validate(idParamSchema),

    deleteTeacherPreference

);

export default router;