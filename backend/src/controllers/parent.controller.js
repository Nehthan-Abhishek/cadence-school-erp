import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import parentService from "../services/parent.service.js";

export const createParent = asyncHandler(

    async (req, res) => {

        const parent = await parentService.createParent(

            req.user.schoolId,

            req.body

        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Parent Created Successfully",

                parent

            )

        );

    }

);

export const getAllParents = asyncHandler(

    async (req, res) => {

        const parents = await parentService.getAllParents(

            req.user.schoolId

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Parents Retrieved Successfully",

                parents

            )

        );

    }

);

export const getParentById = asyncHandler(

    async (req, res) => {

        const parent = await parentService.getParentById(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Parent Retrieved Successfully",

                parent

            )

        );

    }

);

export const updateParent = asyncHandler(

    async (req, res) => {

        const parent = await parentService.updateParent(

            req.params.id,

            req.body

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Parent Updated Successfully",

                parent

            )

        );

    }

);

export const deleteParent = asyncHandler(

    async (req, res) => {

        await parentService.deleteParent(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Parent Deleted Successfully",

                null

            )

        );

    }

);