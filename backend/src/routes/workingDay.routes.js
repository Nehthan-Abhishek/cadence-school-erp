import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {
    createWorkingDay,
    getAllWorkingDays,
    getWorkingDayById,
    updateWorkingDay,
    deleteWorkingDay
} from "../controllers/workingDay.controller.js";

import {
    createWorkingDaySchema,
    updateWorkingDaySchema,
    idParamSchema
} from "../validators/workingDay.validator.js";

const router = Router();

router.post(
    "/",
    auth,
    validate(createWorkingDaySchema),
    createWorkingDay
);

router.get(
    "/",
    auth,
    getAllWorkingDays
);

router.get(
    "/:id",
    auth,
    validate(idParamSchema),
    getWorkingDayById
);

router.put(
    "/:id",
    auth,
    validate(updateWorkingDaySchema),
    updateWorkingDay
);

router.delete(
    "/:id",
    auth,
    validate(idParamSchema),
    deleteWorkingDay
);

export default router;