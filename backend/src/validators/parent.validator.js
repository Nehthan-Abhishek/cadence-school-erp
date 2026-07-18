import { z } from "zod";

export const createParentSchema = z.object({

    body: z.object({

        fatherName: z.string().optional(),

        motherName: z.string().optional(),

        guardianName: z.string().optional(),

        email: z.string().email().optional(),

        phoneNumber: z.string().min(10, "Phone Number is required"),

        occupation: z.string().optional(),

        address: z.string().optional(),

        relationship: z.string().optional()

    }),

    params: z.object({}).optional(),

    query: z.object({}).optional()

});

export const updateParentSchema = z.object({

    body: z.object({

        fatherName: z.string().optional(),

        motherName: z.string().optional(),

        guardianName: z.string().optional(),

        email: z.string().email().optional(),

        phoneNumber: z.string().min(10),

        occupation: z.string().optional(),

        address: z.string().optional(),

        relationship: z.string().optional()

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