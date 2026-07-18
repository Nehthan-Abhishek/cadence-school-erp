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

export const verifyOTP = asyncHandler(

    async (req, res) => {

        const { email, otp } = req.body;

        const result = await authService.verifyOTP(

            email,

            otp

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "OTP Verified Successfully",

                result

            )

        );

    }

);

export const login = asyncHandler(

    async (req, res) => {

        const { email, password } = req.body;

        const result = await authService.login(

            email,

            password

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Login Successful",

                result

            )

        );

    }

);

export const getCurrentUser = asyncHandler(

    async (req, res) => {

        const user = await authService.getCurrentUser(
            req.user.id
        );

        return res.status(200).json(

            new ApiResponse(

                200,

                "Current User",

                user

            )

        );

    }

);