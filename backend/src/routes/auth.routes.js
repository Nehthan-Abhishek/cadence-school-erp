import { Router } from "express";

import validate from "../middleware/validate.middleware.js";
import auth from "../middleware/auth.middleware.js";

import {
    registerSchoolSchema,
    verifyOTPSchema,
    loginSchema
} from "../validators/auth.validator.js";

import {
    registerSchool,
    verifyOTP,
    login,
    getCurrentUser
} from "../controllers/auth.controller.js";

const router = Router();

router.post(
    "/register",
    validate(registerSchoolSchema),
    registerSchool
);

router.post(
    "/verify-otp",
    validate(verifyOTPSchema),
    verifyOTP
);

router.post(
    "/login",
    validate(loginSchema),
    login
);

router.get(
    "/me",
    auth,
    getCurrentUser
);

export default router;