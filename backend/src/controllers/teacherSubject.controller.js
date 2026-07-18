import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import teacherSubjectService from "../services/teacherSubject.service.js";

export const createTeacherSubject = asyncHandler(

    async (req, res) => {

        const teacherSubject = await teacherSubjectService.createTeacherSubject(

            req.body

        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Teacher Subject Created Successfully",

                teacherSubject

            )

        );

    }

);

export const getAllTeacherSubjects = asyncHandler(

    async (req, res) => {

        const teacherSubjects = await teacherSubjectService.getAllTeacherSubjects();

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Subjects Retrieved Successfully",

                teacherSubjects

            )

        );

    }

);

export const getTeacherSubjectById = asyncHandler(

    async (req, res) => {

        const teacherSubject = await teacherSubjectService.getTeacherSubjectById(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Subject Retrieved Successfully",

                teacherSubject

            )

        );

    }

);

export const updateTeacherSubject = asyncHandler(

    async (req, res) => {

        const teacherSubject = await teacherSubjectService.updateTeacherSubject(

            req.params.id,

            req.body

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Subject Updated Successfully",

                teacherSubject

            )

        );

    }

);

export const deleteTeacherSubject = asyncHandler(

    async (req, res) => {

        await teacherSubjectService.deleteTeacherSubject(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Teacher Subject Deleted Successfully",

                null

            )

        );

    }

);