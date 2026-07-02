import { Router } from "express";

import authRoutes from "./auth.routes.js";

const router = Router();

router.get("/", (req, res) => {
    res.json({
        success: true,
        application: "Cadence",
        message: "Backend Running",
    });
});

router.use("/auth", authRoutes);

export default router;