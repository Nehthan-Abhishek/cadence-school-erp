import authRepository from "../repositories/auth.repository.js";

import generateOTP from "../utils/generateOTP.js";

const registerSchool = async (data) => {

    const school = await authRepository.findSchoolByEmail(
        data.email
    );

    if (school) {

        throw new Error("School already exists.");

    }

    const pending = await authRepository.findPendingRegistration(
        data.email
    );

    if (pending) {

        throw new Error("OTP already generated.");

    }

    const otp = generateOTP();

    const expiresAt = new Date(
        Date.now() + 10 * 60 * 1000
    );

    await authRepository.createPendingRegistration({

        ...data,

        expiresAt

    });

    await authRepository.createOTP({

        email: data.email,

        otp,

        expiresAt

    });

    return {

        message: "OTP Generated",

        otp

    };

};

export default {

    registerSchool

};