import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import buildingService from "../services/building.service.js";

export const createBuilding = asyncHandler(async (req, res) => {

    const building = await buildingService.createBuilding(

        req.user.schoolId,

        req.body

    );

    return res.status(201).json(

        new ApiResponse(

            201,

            building,

            "Building Created Successfully"

        )

    );

});

export const getAllBuildings = asyncHandler(async (req, res) => {

    const buildings = await buildingService.getAllBuildings(

        req.user.schoolId

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            buildings,

            "Buildings Retrieved Successfully"

        )

    );

});

export const getBuildingById = asyncHandler(async (req, res) => {

    const building = await buildingService.getBuildingById(

        req.params.id

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            building,

            "Building Retrieved Successfully"

        )

    );

});

export const updateBuilding = asyncHandler(async (req, res) => {

    const building = await buildingService.updateBuilding(

        req.params.id,

        req.body

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            building,

            "Building Updated Successfully"

        )

    );

});

export const deleteBuilding = asyncHandler(async (req, res) => {

    await buildingService.deleteBuilding(

        req.params.id

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            null,

            "Building Deleted Successfully"

        )

    );

});