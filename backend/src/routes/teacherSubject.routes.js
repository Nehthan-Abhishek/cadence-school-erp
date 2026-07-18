import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {

    createTeacherSubject,

    getAllTeacherSubjects,

    getTeacherSubjectById,

    updateTeacherSubject,

    deleteTeacherSubject

} from "../controllers/teacherSubject.controller.js";

import {

    createTeacherSubjectSchema,

    updateTeacherSubjectSchema,

    idParamSchema

} from "../validators/teacherSubject.validator.js";

const router = Router();

router.post(

    "/",

    auth,

    validate(createTeacherSubjectSchema),

    createTeacherSubject

);

router.get(

    "/",

    auth,

    getAllTeacherSubjects

);

router.get(

    "/:id",

    auth,

    validate(idParamSchema),

    getTeacherSubjectById

);

router.put(

    "/:id",

    auth,

    validate(updateTeacherSubjectSchema),

    updateTeacherSubject

);

router.delete(

    "/:id",

    auth,

    validate(idParamSchema),

    deleteTeacherSubject

);

export default router;