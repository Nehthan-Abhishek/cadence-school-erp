import { z } from "zod";

export const createStudentSchema = z.object({

    body: z.object({

        parentId: z.string().uuid().optional(),

        admissionNumber: z.string().min(1, "Admission Number is required"),

        rollNumber: z.string().optional(),

        firstName: z.string().min(1, "First Name is required"),

        lastName: z.string().min(1, "Last Name is required"),

        gender: z.enum(["MALE", "FEMALE", "OTHER"]),

        dateOfBirth: z.string().datetime(),

        bloodGroup: z.string().optional(),

        email: z.string().email().optional(),

        phoneNumber: z.string().optional(),

        admissionDate: z.string().datetime()

    }),

    params: z.object({}).optional(),

    query: z.object({}).optional()

});

export const updateStudentSchema = z.object({

    body: z.object({

        parentId: z.string().uuid().optional(),

        admissionNumber: z.string().min(1),

        rollNumber: z.string().optional(),

        firstName: z.string().min(1),

        lastName: z.string().min(1),

        gender: z.enum(["MALE", "FEMALE", "OTHER"]),

        dateOfBirth: z.string().datetime(),

        bloodGroup: z.string().optional(),

        email: z.string().email().optional(),

        phoneNumber: z.string().optional(),

        admissionDate: z.string().datetime(),

        status: z.enum(["ACTIVE", "INACTIVE"]).optional()

    }),

    params: z.object({

        id: z.string().uuid()

    }),

    query: z.object({}).optional()

});

export const idParamSchema = z.object({

    body: z.object({}).optional(),

    params: z.object({

        id: z.string().uuid()

    }),

    query: z.object({}).optional()

});