import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import academicYearService from "../services/academicYear.service.js";

export const createAcademicYear = asyncHandler(

    async (req, res) => {

        const result = await academicYearService.createAcademicYear(

            req.user.schoolId,

            req.body

        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Academic Year Created Successfully",

                result

            )

        );

    }

);

export const getAcademicYears = asyncHandler(

    async (req, res) => {

        const result = await academicYearService.getAcademicYears(

            req.user.schoolId

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Academic Years Retrieved Successfully",

                result

            )

        );

    }

);

export const updateAcademicYear = asyncHandler(

    async (req, res) => {

        const result = await academicYearService.updateAcademicYear(

            req.user.schoolId,

            req.params.id,

            req.body

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Academic Year Updated Successfully",

                result

            )

        );

    }

);

export const deleteAcademicYear = asyncHandler(

    async (req, res) => {

        await academicYearService.deleteAcademicYear(

            req.user.schoolId,

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Academic Year Deleted Successfully"

            )

        );

    }

);