import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {
    createTeacher,
    getAllTeachers,
    getTeacherById,
    updateTeacher,
    deleteTeacher
} from "../controllers/teacher.controller.js";

import {
    createTeacherSchema,
    updateTeacherSchema,
    idParamSchema
} from "../validators/teacher.validator.js";

const router = Router();

router.post(
    "/",
    auth,
    validate(createTeacherSchema),
    createTeacher
);

router.get(
    "/",
    auth,
    getAllTeachers
);

router.get(
    "/:id",
    auth,
    validate(idParamSchema),
    getTeacherById
);

router.put(
    "/:id",
    auth,
    validate(updateTeacherSchema),
    updateTeacher
);

router.delete(
    "/:id",
    auth,
    validate(idParamSchema),
    deleteTeacher
);

export default router;