import jwt from "jsonwebtoken";

import prisma from "../config/prisma.js";

import ApiError from "../utils/ApiError.js";

const auth = async (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {

            throw new ApiError(

                401,

                "Access token missing."

            );

        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(

            token,

            process.env.JWT_ACCESS_SECRET

        );

        const user = await prisma.user.findUnique({

            where: {

                id: decoded.id

            },

            include: {

                school: true,

                userRoles: {

                    include: {

                        role: true

                    }

                }

            }

        });

        if (!user) {

            throw new ApiError(

                401,

                "Invalid token."

            );

        }

        if (user.isDeleted || user.status !== "ACTIVE") {

            throw new ApiError(

                403,

                "User account is inactive."

            );

        }

        req.user = user;

        next();

    } catch (error) {

        next(error);

    }

};

export default auth;
