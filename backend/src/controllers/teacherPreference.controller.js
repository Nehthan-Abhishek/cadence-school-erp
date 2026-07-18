import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import teacherPreferenceService from "../services/teacherPreference.service.js";

export const createTeacherPreference = asyncHandler(

    async (req, res) => {

        const preference = await teacherPreferenceService.createTeacherPreference(

            req.body

        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Teacher Preference Created Successfully",

                preference

            )

        );

    }

);

export const getAllTeacherPreferences = asyncHandler(

    async (req, res) => {

        const preferences = await teacherPreferenceService.getAllTeacherPreferences();

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Preferences Retrieved Successfully",

                preferences

            )

        );

    }

);

export const getTeacherPreferenceById = asyncHandler(

    async (req, res) => {

        const preference = await teacherPreferenceService.getTeacherPreferenceById(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Preference Retrieved Successfully",

                preference

            )

        );

    }

);

export const updateTeacherPreference = asyncHandler(

    async (req, res) => {

        const preference = await teacherPreferenceService.updateTeacherPreference(

            req.params.id,

            req.body

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Preference Updated Successfully",

                preference

            )

        );

    }

);

export const deleteTeacherPreference = asyncHandler(

    async (req, res) => {

        await teacherPreferenceService.deleteTeacherPreference(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Preference Deleted Successfully",

                null

            )

        );

    }

);