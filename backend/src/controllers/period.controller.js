import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import periodService from "../services/period.service.js";

export const createPeriod = asyncHandler(async (req, res) => {

    const period = await periodService.createPeriod(

        req.user.schoolId,

        req.body

    );

    return res.status(201).json(

        new ApiResponse(

            201,

            period,

            "Period Created Successfully"

        )

    );

});

export const getAllPeriods = asyncHandler(async (req, res) => {

    const periods = await periodService.getAllPeriods(

        req.user.schoolId

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            periods,

            "Periods Retrieved Successfully"

        )

    );

});

export const getPeriodById = asyncHandler(async (req, res) => {

    const period = await periodService.getPeriodById(

        req.params.id

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            period,

            "Period Retrieved Successfully"

        )

    );

});

export const updatePeriod = asyncHandler(async (req, res) => {

    const period = await periodService.updatePeriod(

        req.params.id,

        req.body

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            period,

            "Period Updated Successfully"

        )

    );

});

export const deletePeriod = asyncHandler(async (req, res) => {

    await periodService.deletePeriod(

        req.params.id

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            null,

            "Period Deleted Successfully"

        )

    );

});