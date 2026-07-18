import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {
    createDepartment,
    getAllDepartments,
    getDepartmentById,
    updateDepartment,
    deleteDepartment
} from "../controllers/department.controller.js";

import {
    createDepartmentSchema,
    updateDepartmentSchema,
    idParamSchema
} from "../validators/department.validator.js";

const router = Router();

router.post(
    "/",
    auth,
    validate(createDepartmentSchema),
    createDepartment
);

router.get(
    "/",
    auth,
    getAllDepartments
);

router.get(
    "/:id",
    auth,
    validate(idParamSchema),
    getDepartmentById
);

router.put(
    "/:id",
    auth,
    validate(updateDepartmentSchema),
    updateDepartment
);

router.delete(
    "/:id",
    auth,
    validate(idParamSchema),
    deleteDepartment
);

export default router;