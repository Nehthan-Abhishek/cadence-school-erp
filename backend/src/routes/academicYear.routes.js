import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {
    createAcademicYearSchema,
    updateAcademicYearSchema
} from "../validators/academicYear.validator.js";

import {
    createAcademicYear,
    getAcademicYears,
    updateAcademicYear,
    deleteAcademicYear
} from "../controllers/academicYear.controller.js";

const router = Router();

router.post(
    "/",
    auth,
    validate(createAcademicYearSchema),
    createAcademicYear
);

router.get(
    "/",
    auth,
    getAcademicYears
);

router.put(
    "/:id",
    auth,
    validate(updateAcademicYearSchema),
    updateAcademicYear
);

router.delete(
    "/:id",
    auth,
    deleteAcademicYear
);

export default router;
