import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {
    createSubject,
    getAllSubjects,
    getSubjectById,
    updateSubject,
    deleteSubject
} from "../controllers/subject.controller.js";

import {
    createSubjectSchema,
    updateSubjectSchema,
    idParamSchema
} from "../validators/subject.validator.js";

const router = Router();

router.post(
    "/",
    auth,
    validate(createSubjectSchema),
    createSubject
);

router.get(
    "/",
    auth,
    getAllSubjects
);

router.get(
    "/:id",
    auth,
    validate(idParamSchema),
    getSubjectById
);

router.put(
    "/:id",
    auth,
    validate(updateSubjectSchema),
    updateSubject
);

router.delete(
    "/:id",
    auth,
    validate(idParamSchema),
    deleteSubject
);

export default router;