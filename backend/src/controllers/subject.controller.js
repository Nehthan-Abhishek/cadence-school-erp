import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import subjectService from "../services/subject.service.js";

export const createSubject = asyncHandler(

    async (req, res) => {

        const subject = await subjectService.createSubject(

            req.user.schoolId,

            req.body

        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Subject Created Successfully",

                subject

            )

        );

    }

);

export const getAllSubjects = asyncHandler(

    async (req, res) => {

        const subjects = await subjectService.getAllSubjects(

            req.user.schoolId

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Subjects Retrieved Successfully",

                subjects

            )

        );

    }

);

export const getSubjectById = asyncHandler(

    async (req, res) => {

        const subject = await subjectService.getSubjectById(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Subject Retrieved Successfully",

                subject

            )

        );

    }

);

export const updateSubject = asyncHandler(

    async (req, res) => {

        const subject = await subjectService.updateSubject(

            req.params.id,

            req.body

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Subject Updated Successfully",

                subject

            )

        );

    }

);

export const deleteSubject = asyncHandler(

    async (req, res) => {

        await subjectService.deleteSubject(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Subject Deleted Successfully",

                null

            )

        );

    }

);