import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import departmentService from "../services/department.service.js";

export const createDepartment = asyncHandler(

    async (req, res) => {

        const department = await departmentService.createDepartment(

            req.user.schoolId,

            req.body

        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Department Created Successfully",

                department

            )

        );

    }

);

export const getAllDepartments = asyncHandler(

    async (req, res) => {

        const departments = await departmentService.getAllDepartments(

            req.user.schoolId

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Departments Retrieved Successfully",

                departments

            )

        );

    }

);

export const getDepartmentById = asyncHandler(

    async (req, res) => {

        const department = await departmentService.getDepartmentById(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Department Retrieved Successfully",

                department

            )

        );

    }

);

export const updateDepartment = asyncHandler(

    async (req, res) => {

        const department = await departmentService.updateDepartment(

            req.params.id,

            req.body

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Department Updated Successfully",

                department

            )

        );

    }

);

export const deleteDepartment = asyncHandler(

    async (req, res) => {

        await departmentService.deleteDepartment(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Department Deleted Successfully",

                null

            )

        );

    }

);