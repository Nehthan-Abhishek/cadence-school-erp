import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";

import generatorService from "../generator/generator.service.js";

const generatorController = {

    generate: asyncHandler(async (req, res) => {

        const {

            timetableId,

            academicYearId

        } = req.body;

        if (!timetableId || !academicYearId) {

            throw new ApiError(

                400,

                "Timetable Id And Academic Year Id Are Required"

            );

        }

        const result = await generatorService.generate(

            req.user.schoolId,

            academicYearId,

            timetableId

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                result,

                "Timetable Generated Successfully"

            )

        );

    })

};

export default generatorController;