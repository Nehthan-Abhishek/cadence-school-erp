import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import sectionService from "../services/section.service.js";

export const createSection = asyncHandler(

    async (req, res) => {

        const section = await sectionService.createSection(

            req.user.schoolId,

            req.body

        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Section Created Successfully",

                section

            )

        );

    }

);

export const getAllSections = asyncHandler(

    async (req, res) => {

        const sections = await sectionService.getAllSections(

            req.user.schoolId

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Sections Retrieved Successfully",

                sections

            )

        );

    }

);

export const getSectionById = asyncHandler(

    async (req, res) => {

        const section = await sectionService.getSectionById(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Section Retrieved Successfully",

                section

            )

        );

    }

);

export const updateSection = asyncHandler(

    async (req, res) => {

        const section = await sectionService.updateSection(

            req.params.id,

            req.body

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Section Updated Successfully",

                section

            )

        );

    }

);

export const deleteSection = asyncHandler(

    async (req, res) => {

        await sectionService.deleteSection(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Section Deleted Successfully",

                null

            )

        );

    }

);