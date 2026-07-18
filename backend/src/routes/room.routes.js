import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {

    createRoom,
    getAllRooms,
    getRoomById,
    updateRoom,
    deleteRoom

} from "../controllers/room.controller.js";

import {

    createRoomSchema,
    updateRoomSchema,
    idParamSchema

} from "../validators/room.validator.js";

const router = Router();

router.post(

    "/",

    auth,

    validate(createRoomSchema),

    createRoom

);

router.get(

    "/",

    auth,

    getAllRooms

);

router.get(

    "/:id",

    auth,

    validate(idParamSchema),

    getRoomById

);

router.put(

    "/:id",

    auth,

    validate(updateRoomSchema),

    updateRoom

);

router.delete(

    "/:id",

    auth,

    validate(idParamSchema),

    deleteRoom

);

export default router;