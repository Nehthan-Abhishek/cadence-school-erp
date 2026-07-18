import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} from "../controllers/student.controller.js";

import {
    createStudentSchema,
    updateStudentSchema,
    idParamSchema
} from "../validators/student.validator.js";

const router = Router();

router.post(
    "/",
    auth,
    validate(createStudentSchema),
    createStudent
);

router.get(
    "/",
    auth,
    getAllStudents
);

router.get(
    "/:id",
    auth,
    validate(idParamSchema),
    getStudentById
);

router.put(
    "/:id",
    auth,
    validate(updateStudentSchema),
    updateStudent
);

router.delete(
    "/:id",
    auth,
    validate(idParamSchema),
    deleteStudent
);

export default router;