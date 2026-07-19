import { Router } from "express";

import authMiddleware from "../middleware/auth.middleware.js";

import generatorController from "../controllers/generator.controller.js";

const router = Router();

router.post(

    "/generate",

    authMiddleware,

    generatorController.generate

);

export default router;