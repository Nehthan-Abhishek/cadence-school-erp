import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import subjectRequirementService from "../services/subjectRequirement.service.js";

export const createSubjectRequirement = asyncHandler(

    async (req, res) => {

        const requirement = await subjectRequirementService.createSubjectRequirement(

            req.body

        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Subject Requirement Created Successfully",

                requirement

            )

        );

    }

);

export const getAllSubjectRequirements = asyncHandler(

    async (req, res) => {

        const requirements = await subjectRequirementService.getAllSubjectRequirements();

        return res.status(200).json(

            new ApiResponse(

                200,

                "Subject Requirements Retrieved Successfully",

                requirements

            )

        );

    }

);

export const getSubjectRequirementById = asyncHandler(

    async (req, res) => {

        const requirement = await subjectRequirementService.getSubjectRequirementById(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Subject Requirement Retrieved Successfully",

                requirement

            )

        );

    }

);

export const updateSubjectRequirement = asyncHandler(

    async (req, res) => {

        const requirement = await subjectRequirementService.updateSubjectRequirement(

            req.params.id,

            req.body

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Subject Requirement Updated Successfully",

                requirement

            )

        );

    }

);

export const deleteSubjectRequirement = asyncHandler(

    async (req, res) => {

        await subjectRequirementService.deleteSubjectRequirement(

            req.params.id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Subject Requirement Deleted Successfully",

                null

            )

        );

    }

);