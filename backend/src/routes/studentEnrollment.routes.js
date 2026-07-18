import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {

    createStudentEnrollment,

    getAllStudentEnrollments,

    getStudentEnrollmentById,

    updateStudentEnrollment,

    deleteStudentEnrollment

} from "../controllers/studentEnrollment.controller.js";

import {

    createStudentEnrollmentSchema,

    updateStudentEnrollmentSchema,

    idParamSchema

} from "../validators/studentEnrollment.validator.js";

const router = Router();

router.post(

    "/",

    auth,

    validate(createStudentEnrollmentSchema),

    createStudentEnrollment

);

router.get(

    "/",

    auth,

    getAllStudentEnrollments

);

router.get(

    "/:id",

    auth,

    validate(idParamSchema),

    getStudentEnrollmentById

);

router.put(

    "/:id",

    auth,

    validate(updateStudentEnrollmentSchema),

    updateStudentEnrollment

);

router.delete(

    "/:id",

    auth,

    validate(idParamSchema),

    deleteStudentEnrollment

);

export default router;