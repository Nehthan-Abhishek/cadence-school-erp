import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import teacherAvailabilityService from "../services/teacherAvailability.service.js";

export const createTeacherAvailability = asyncHandler(

    async (req, res) => {

        const availability = await teacherAvailabilityService.createTeacherAvailability(

            req.body

        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Teacher Availability Created Successfully",

                availability

            )

        );

    }

);

export const getAllTeacherAvailabilities = asyncHandler(

    async (req, res) => {

        const availabilities = await teacherAvailabilityService.getAllTeacherAvailabilities();

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Availabilities Retrieved Successfully",

                availabilities

            )

        );

    }

);

export const getTeacherAvailabilityById = asyncHandler(

    async (req, res) => {

        const availability = await teacherAvailabilityService.getTeacherAvailabilityById(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Availability Retrieved Successfully",

                availability

            )

        );

    }

);

export const updateTeacherAvailability = asyncHandler(

    async (req, res) => {

        const availability = await teacherAvailabilityService.updateTeacherAvailability(

            req.params.id,

            req.body

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Availability Updated Successfully",

                availability

            )

        );

    }

);

export const deleteTeacherAvailability = asyncHandler(

    async (req, res) => {

        await teacherAvailabilityService.deleteTeacherAvailability(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Availability Deleted Successfully",

                null

            )

        );

    }

);