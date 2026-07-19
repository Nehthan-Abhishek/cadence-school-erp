import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";

import routes from "./routes/index.js";
import notFound from "./middleware/notFound.middleware.js";
import errorHandler from "./middleware/error.middleware.js";

const app = express();

/* ---------------- Security ---------------- */

app.use(helmet());

app.use(compression());

app.use(
    cors({

        origin: process.env.CLIENT_URL || "http://localhost:5173",

        credentials: true

    })
);

/* ---------------- Parsers ---------------- */

app.use(express.json({ limit: "10mb" }));

app.use(express.urlencoded({

    extended: true,

    limit: "10mb"

}));

app.use(cookieParser());

/* ---------------- Logger ---------------- */

app.use(morgan("dev"));

/* ---------------- Health Check ---------------- */

app.get("/health", (req, res) => {

    res.status(200).json({

        success: true,

        message: "Cadence Backend Healthy"

    });

});

/* ---------------- API ---------------- */

app.use("/api", routes);

/* ---------------- Errors ---------------- */

app.use(notFound);

app.use(errorHandler);

export default app;