import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {

    createBuilding,
    getAllBuildings,
    getBuildingById,
    updateBuilding,
    deleteBuilding

} from "../controllers/building.controller.js";

import {

    createBuildingSchema,
    updateBuildingSchema,
    idParamSchema

} from "../validators/building.validator.js";

const router = Router();

router.post(

    "/",

    auth,

    validate(createBuildingSchema),

    createBuilding

);

router.get(

    "/",

    auth,

    getAllBuildings

);

router.get(

    "/:id",

    auth,

    validate(idParamSchema),

    getBuildingById

);

router.put(

    "/:id",

    auth,

    validate(updateBuildingSchema),

    updateBuilding

);

router.delete(

    "/:id",

    auth,

    validate(idParamSchema),

    deleteBuilding

);

export default router;