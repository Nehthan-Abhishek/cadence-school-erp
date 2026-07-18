import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import studentEnrollmentService from "../services/studentEnrollment.service.js";

export const createStudentEnrollment = asyncHandler(

    async (req, res) => {

        const enrollment = await studentEnrollmentService.createStudentEnrollment(

            req.body

        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Student Enrollment Created Successfully",

                enrollment

            )

        );

    }

);

export const getAllStudentEnrollments = asyncHandler(

    async (req, res) => {

        const enrollments = await studentEnrollmentService.getAllStudentEnrollments();

        return res.status(200).json(

            new ApiResponse(

                200,

                "Student Enrollments Retrieved Successfully",

                enrollments

            )

        );

    }

);

export const getStudentEnrollmentById = asyncHandler(

    async (req, res) => {

        const enrollment = await studentEnrollmentService.getStudentEnrollmentById(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Student Enrollment Retrieved Successfully",

                enrollment

            )

        );

    }

);

export const updateStudentEnrollment = asyncHandler(

    async (req, res) => {

        const enrollment = await studentEnrollmentService.updateStudentEnrollment(

            req.params.id,

            req.body

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Student Enrollment Updated Successfully",

                enrollment

            )

        );

    }

);

export const deleteStudentEnrollment = asyncHandler(

    async (req, res) => {

        await studentEnrollmentService.deleteStudentEnrollment(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Student Enrollment Deleted Successfully",

                null

            )

        );

    }

);