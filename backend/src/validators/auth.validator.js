import { z } from "zod";

export const registerSchoolSchema = z.object({

    body: z.object({

        schoolName: z.string().min(3, "School name is required"),

        email: z.string().email(),

        phoneNumber: z.string().min(10),

        boardId: z.string().uuid(),

        address: z.string().min(5),

        cityId: z.string().uuid(),

        postalCode: z.string().min(4),

        adminFirstName: z.string().min(2),

        adminLastName: z.string().min(1),

        adminEmail: z.string().email(),

        adminPhone: z.string().min(10),

        password: z.string().min(8),

        website: z.string().optional(),

        logo: z.string().optional()

    })

});

export const verifyOTPSchema = z.object({

    body: z.object({

        email: z.string().email(),

        otp: z.string().length(6)

    })

});

export const loginSchema = z.object({

    body: z.object({

        email: z.string().email(),

        password: z.string().min(8)

    })

});