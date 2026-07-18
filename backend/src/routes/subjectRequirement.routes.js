import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {

    createSubjectRequirement,

    getAllSubjectRequirements,

    getSubjectRequirementById,

    updateSubjectRequirement,

    deleteSubjectRequirement

} from "../controllers/subjectRequirement.controller.js";

import {

    createSubjectRequirementSchema,

    updateSubjectRequirementSchema,

    idParamSchema

} from "../validators/subjectRequirement.validator.js";

const router = Router();

router.post(

    "/",

    auth,

    validate(createSubjectRequirementSchema),

    createSubjectRequirement

);

router.get(

    "/",

    auth,

    getAllSubjectRequirements

);

router.get(

    "/:id",

    auth,

    validate(idParamSchema),

    getSubjectRequirementById

);

router.put(

    "/:id",

    auth,

    validate(updateSubjectRequirementSchema),

    updateSubjectRequirement

);

router.delete(

    "/:id",

    auth,

    validate(idParamSchema),

    deleteSubjectRequirement

);

export default router;