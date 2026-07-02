import { Router } from "express";

import validate from "../middleware/validate.middleware.js";

import { registerSchoolSchema } from "../validators/auth.validator.js";

import { registerSchool } from "../controllers/auth.controller.js";

const router = Router();

router.post(
    "/register",
    validate(registerSchoolSchema),
    registerSchool
);

export default router;