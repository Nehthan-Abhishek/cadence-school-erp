import { z } from "zod";

export const createTeacherAvailabilitySchema = z.object({

    body: z.object({

        teacherId: z.string().uuid(),

        dayOfWeek: z.number().int().min(1).max(7),

        periodNumber: z.number().int().positive(),

        available: z.boolean().optional()

    }),

    params: z.object({}).optional(),

    query: z.object({}).optional()

});

export const updateTeacherAvailabilitySchema = z.object({

    body: z.object({

        teacherId: z.string().uuid(),

        dayOfWeek: z.number().int().min(1).max(7),

        periodNumber: z.number().int().positive(),

        available: z.boolean()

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