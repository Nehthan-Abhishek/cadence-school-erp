import authRepository from "../repositories/auth.repository.js";

import {
    generateAccessToken,
    generateRefreshToken
} from "../utils/generateTokens.js";

import ApiError from "../utils/ApiError.js";

import generateOTP from "../utils/generateOTP.js";
import generateSchoolCode from "../utils/generateSchoolCode.js";
import generatePassword from "../utils/generatePassword.js";
import hashPassword from "../utils/hashPassword.js";
import comparePassword from "../utils/comparePassword.js";
import crypto from "crypto";

const registerSchool = async (data) => {

    const school = await authRepository.findSchoolByEmail(
        data.email
    );

    if (school) {

        throw new ApiError(
            409,
            "School already exists."
        );

    }

    const pending = await authRepository.findPendingRegistration(
        data.email
    );

    if (pending) {

        throw new ApiError(
            409,
            "OTP already generated. Please verify your email first."
        );

    }

    const otp = generateOTP();

    const expiresAt = new Date(
        Date.now() + 10 * 60 * 1000
    );

    await authRepository.createPendingRegistration({

        ...data

    });

    await authRepository.createOTP({

        email: data.email,

        otp,

        expiresAt

    });

    return {

        message: "OTP Generated Successfully",

        otp

    };

};

const verifyOTP = async (email, otp) => {

    const otpRecord = await authRepository.findOTP(email);

    if (!otpRecord) {

        throw new ApiError(
            404,
            "OTP not found."
        );

    }

    if (otpRecord.isUsed) {

        throw new ApiError(
            400,
            "OTP already used."
        );

    }

    if (otpRecord.expiresAt < new Date()) {

        throw new ApiError(
            400,
            "OTP expired."
        );

    }

    if (otpRecord.otp !== otp) {

        throw new ApiError(
            400,
            "Invalid OTP."
        );

    }

    const pending = await authRepository.findPendingRegistration(
        email
    );

    if (!pending) {

        throw new ApiError(
            404,
            "Registration not found."
        );

    }

    const hashedPassword = await hashPassword(
        pending.password
    );

    const school = await authRepository.createSchool({

        code: generateSchoolCode(),

        schoolName: pending.schoolName,

        email: pending.email,

        phoneNumber: pending.phoneNumber,

        website: pending.website,

        logo: pending.logo,

        address: pending.address,

        postalCode: pending.postalCode,

        cityId: pending.cityId,

        boardId: pending.boardId,

        isVerified: true,

        status: "ACTIVE"

    });

    let adminRole = await authRepository.findRoleByName(
        "SUPER_ADMIN"
    );

    if (!adminRole) {

        adminRole = await authRepository.createRole({

            schoolId: school.id,

            code: "SUPER_ADMIN",

            name: "SUPER_ADMIN",

            description: "System Super Administrator"

        });

    }

    const user = await authRepository.createUser({

        schoolId: school.id,

        code: crypto.randomUUID(),

        firstName: pending.adminFirstName,

        lastName: pending.adminLastName,

        email: pending.adminEmail,

        phoneNumber: pending.adminPhone,

        password: hashedPassword,

        isVerified: true,

        isFirstLogin: true

    });

    await authRepository.assignRoleToUser({

        userId: user.id,

        roleId: adminRole.id

    });

    await authRepository.markOTPUsed(
        otpRecord.id
    );

    await authRepository.deletePendingRegistration(
        email
    );

    return {

        message: "School Registered Successfully",

        school,

        user

    };

};

const login = async (email, password) => {

    const user = await authRepository.findUserByEmail(
        email
    );

    if (!user) {

        throw new ApiError(
            401,
            "Invalid email or password."
        );

    }

    const passwordMatched = await comparePassword(

        password,

        user.password

    );

    if (!passwordMatched) {

        throw new ApiError(
            401,
            "Invalid email or password."
        );

    }

    if (user.status !== "ACTIVE") {

        throw new ApiError(
            403,
            "User account is inactive."
        );

    }

    const accessToken = generateAccessToken(user);

    const refreshToken = generateRefreshToken(user);
    
    await authRepository.createRefreshToken({

    userId: user.id,

    token: refreshToken,

    expiresAt: new Date(

        Date.now() + 7 * 24 * 60 * 60 * 1000

    )

    });

    await authRepository.updateLastLogin(
        user.id
    );

    const {

        password: _,

        ...safeUser

    } = user;

    return {

        message: "Login Successful",

        user: safeUser,

        accessToken,

        refreshToken

    };

};

const getCurrentUser = async (userId) => {

    const user = await authRepository.findUserById(
        userId
    );

    if (!user) {

        throw new ApiError(
            404,
            "User not found."
        );

    }

    return user;

};

export default {

    registerSchool,

    verifyOTP,

    login,

    getCurrentUser

};