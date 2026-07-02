import asyncHandler from "../utils/asyncHandler.js";

import ApiResponse from "../utils/ApiResponse.js";

import authService from "../services/auth.service.js";

export const registerSchool = asyncHandler(

    async (req, res) => {

        const result = await authService.registerSchool(
            req.body
        );

        return res.status(201).json(

            new ApiResponse(

                201,

                "Registration Successful",

                result

            )

        );

    }

);