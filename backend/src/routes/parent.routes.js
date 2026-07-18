import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {
    createParent,
    getAllParents,
    getParentById,
    updateParent,
    deleteParent
} from "../controllers/parent.controller.js";

import {
    createParentSchema,
    updateParentSchema,
    idParamSchema
} from "../validators/parent.validator.js";

const router = Router();

router.post(
    "/",
    auth,
    validate(createParentSchema),
    createParent
);

router.get(
    "/",
    auth,
    getAllParents
);

router.get(
    "/:id",
    auth,
    validate(idParamSchema),
    getParentById
);

router.put(
    "/:id",
    auth,
    validate(updateParentSchema),
    updateParent
);

router.delete(
    "/:id",
    auth,
    validate(idParamSchema),
    deleteParent
);

export default router;