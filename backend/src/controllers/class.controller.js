import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import classService from "../services/class.service.js";

export const createClass = asyncHandler(

    async (req, res) => {

        const result = await classService.createClass(

            req.user.schoolId,

            req.body

        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Class Created Successfully",

                result

            )

        );

    }

);

export const getAllClasses = asyncHandler(

    async (req, res) => {

        const result = await classService.getAllClasses(

            req.user.schoolId

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Classes Retrieved Successfully",

                result

            )

        );

    }

);

export const getClassById = asyncHandler(

    async (req, res) => {

        const result = await classService.getClassById(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Class Retrieved Successfully",

                result

            )

        );

    }

);

export const updateClass = asyncHandler(

    async (req, res) => {

        const result = await classService.updateClass(

            req.params.id,

            req.body

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Class Updated Successfully",

                result

            )

        );

    }

);

export const deleteClass = asyncHandler(

    async (req, res) => {

        await classService.deleteClass(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Class Deleted Successfully",

                null

            )

        );

    }

);