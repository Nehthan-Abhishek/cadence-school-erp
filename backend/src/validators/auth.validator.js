import { z } from "zod";

export const registerSchoolSchema = z.object({

    schoolName: z.string().min(3),

    email: z.string().email(),

    phoneNumber: z.string().min(10),

    board: z.string(),

    address: z.string(),

    city: z.string(),

    state: z.string(),

    country: z.string(),

    postalCode: z.string(),

    adminFirstName: z.string(),

    adminLastName: z.string(),

    adminEmail: z.string().email(),

    adminPhone: z.string().min(10)

});

export const verifyOTPSchema = z.object({

    email: z.string().email(),

    otp: z.string().length(6)

});

export const loginSchema = z.object({

    email: z.string().email(),

    password: z.string().min(6)

});