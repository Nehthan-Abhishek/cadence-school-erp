import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import workingDayService from "../services/workingDay.service.js";

export const createWorkingDay = asyncHandler(

    async (req, res) => {

        const workingDay = await workingDayService.createWorkingDay(

            req.user.schoolId,

            req.body

        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Working Day Created Successfully",

                workingDay

            )

        );

    }

);

export const getAllWorkingDays = asyncHandler(

    async (req, res) => {

        const workingDays = await workingDayService.getAllWorkingDays(

            req.user.schoolId

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Working Days Retrieved Successfully",

                workingDays

            )

        );

    }

);

export const getWorkingDayById = asyncHandler(

    async (req, res) => {

        const workingDay = await workingDayService.getWorkingDayById(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Working Day Retrieved Successfully",

                workingDay

            )

        );

    }

);

export const updateWorkingDay = asyncHandler(

    async (req, res) => {

        const workingDay = await workingDayService.updateWorkingDay(

            req.params.id,

            req.body

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Working Day Updated Successfully",

                workingDay

            )

        );

    }

);

export const deleteWorkingDay = asyncHandler(

    async (req, res) => {

        await workingDayService.deleteWorkingDay(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Working Day Deleted Successfully",

                null

            )

        );

    }

);