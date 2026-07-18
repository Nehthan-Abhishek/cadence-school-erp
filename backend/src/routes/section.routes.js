import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {

    createSectionSchema,
    updateSectionSchema,
    idParamSchema

} from "../validators/section.validator.js";

import {

    createSection,
    getAllSections,
    getSectionById,
    updateSection,
    deleteSection

} from "../controllers/section.controller.js";

const router = Router();

router.post(

    "/",

    auth,

    validate(createSectionSchema),

    createSection

);

router.get(

    "/",

    auth,

    getAllSections

);

router.get(

    "/:id",

    auth,

    validate(idParamSchema),

    getSectionById

);

router.put(

    "/:id",

    auth,

    validate(updateSectionSchema),

    updateSection

);

router.delete(

    "/:id",

    auth,

    validate(idParamSchema),

    deleteSection

);

export default router;