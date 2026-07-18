import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import teacherService from "../services/teacher.service.js";

export const createTeacher = asyncHandler(

    async (req, res) => {

        const teacher = await teacherService.createTeacher(

            req.user.schoolId,

            req.body

        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Teacher Created Successfully",

                teacher

            )

        );

    }

);

export const getAllTeachers = asyncHandler(

    async (req, res) => {

        const teachers = await teacherService.getAllTeachers(

            req.user.schoolId

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teachers Retrieved Successfully",

                teachers

            )

        );

    }

);

export const getTeacherById = asyncHandler(

    async (req, res) => {

        const teacher = await teacherService.getTeacherById(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Retrieved Successfully",

                teacher

            )

        );

    }

);

export const updateTeacher = asyncHandler(

    async (req, res) => {

        const teacher = await teacherService.updateTeacher(

            req.params.id,

            req.body

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Updated Successfully",

                teacher

            )

        );

    }

);

export const deleteTeacher = asyncHandler(

    async (req, res) => {

        await teacherService.deleteTeacher(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Deleted Successfully",

                null

            )

        );

    }

);