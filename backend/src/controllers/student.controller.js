import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import studentService from "../services/student.service.js";

export const createStudent = asyncHandler(

    async (req, res) => {

        const student = await studentService.createStudent(

            req.user.schoolId,

            req.body

        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Student Created Successfully",

                student

            )

        );

    }

);

export const getAllStudents = asyncHandler(

    async (req, res) => {

        const students = await studentService.getAllStudents(

            req.user.schoolId

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Students Retrieved Successfully",

                students

            )

        );

    }

);

export const getStudentById = asyncHandler(

    async (req, res) => {

        const student = await studentService.getStudentById(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Student Retrieved Successfully",

                student

            )

        );

    }

);

export const updateStudent = asyncHandler(

    async (req, res) => {

        const student = await studentService.updateStudent(

            req.params.id,

            req.body

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Student Updated Successfully",

                student

            )

        );

    }

);

export const deleteStudent = asyncHandler(

    async (req, res) => {

        await studentService.deleteStudent(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Student Deleted Successfully",

                null

            )

        );

    }

);