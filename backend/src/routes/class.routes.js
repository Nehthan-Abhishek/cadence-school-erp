import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {

    createClassSchema,
    updateClassSchema

} from "../validators/class.validator.js";

import {

    createClass,
    getAllClasses,
    getClassById,
    updateClass,
    deleteClass

} from "../controllers/class.controller.js";

const router = Router();

router.post(

    "/",

    auth,

    validate(createClassSchema),

    createClass

);

router.get(

    "/",

    auth,

    getAllClasses

);

router.get(

    "/:id",

    auth,

    getClassById

);

router.put(

    "/:id",

    auth,

    validate(updateClassSchema),

    updateClass

);

router.delete(

    "/:id",

    auth,

    deleteClass

);

export default router;