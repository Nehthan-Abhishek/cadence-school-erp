import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import roomService from "../services/room.service.js";

export const createRoom = asyncHandler(async (req, res) => {

    const room = await roomService.createRoom(

        req.user.schoolId,

        req.body

    );

    return res.status(201).json(

        new ApiResponse(

            201,

            room,

            "Room Created Successfully"

        )

    );

});

export const getAllRooms = asyncHandler(async (req, res) => {

    const rooms = await roomService.getAllRooms(

        req.user.schoolId

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            rooms,

            "Rooms Retrieved Successfully"

        )

    );

});

export const getRoomById = asyncHandler(async (req, res) => {

    const room = await roomService.getRoomById(

        req.params.id

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            room,

            "Room Retrieved Successfully"

        )

    );

});

export const updateRoom = asyncHandler(async (req, res) => {

    const room = await roomService.updateRoom(

        req.params.id,

        req.body

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            room,

            "Room Updated Successfully"

        )

    );

});

export const deleteRoom = asyncHandler(async (req, res) => {

    await roomService.deleteRoom(

        req.params.id

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            null,

            "Room Deleted Successfully"

        )

    );

});