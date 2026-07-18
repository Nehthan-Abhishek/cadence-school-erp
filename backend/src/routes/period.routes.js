import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {

    createPeriod,
    getAllPeriods,
    getPeriodById,
    updatePeriod,
    deletePeriod

} from "../controllers/period.controller.js";

import {

    createPeriodSchema,
    updatePeriodSchema,
    idParamSchema

} from "../validators/period.validator.js";

const router = Router();

router.post(

    "/",

    auth,

    validate(createPeriodSchema),

    createPeriod

);

router.get(

    "/",

    auth,

    getAllPeriods

);

router.get(

    "/:id",

    auth,

    validate(idParamSchema),

    getPeriodById

);

router.put(

    "/:id",

    auth,

    validate(updatePeriodSchema),

    updatePeriod

);

router.delete(

    "/:id",

    auth,

    validate(idParamSchema),

    deletePeriod

);

export default router;