import jwt from "jsonwebtoken";

const ACCESS_TOKEN_EXPIRES = "15m";
const REFRESH_TOKEN_EXPIRES = "7d";

export const generateAccessToken = (user) => {

    return jwt.sign(

        {
            id: user.id,
            schoolId: user.schoolId,
            email: user.email
        },

        process.env.JWT_ACCESS_SECRET,

        {
            expiresIn: ACCESS_TOKEN_EXPIRES
        }

    );

};

export const generateRefreshToken = (user) => {

    return jwt.sign(

        {
            id: user.id
        },

        process.env.JWT_REFRESH_SECRET,

        {
            expiresIn: REFRESH_TOKEN_EXPIRES
        }

    );

};