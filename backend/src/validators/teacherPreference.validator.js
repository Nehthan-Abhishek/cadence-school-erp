import { z } from "zod";

export const createTeacherPreferenceSchema = z.object({

    body: z.object({

        teacherId: z.string().uuid(),

        preferredDay: z.number().int().min(1).max(7).optional(),

        preferredPeriod: z.number().int().positive().optional(),

        avoidFirstPeriod: z.boolean().optional(),

        avoidLastPeriod: z.boolean().optional(),

        preferMorning: z.boolean().optional(),

        preferAfternoon: z.boolean().optional()

    }),

    params: z.object({}).optional(),

    query: z.object({}).optional()

});

export const updateTeacherPreferenceSchema = z.object({

    body: z.object({

        teacherId: z.string().uuid(),

        preferredDay: z.number().int().min(1).max(7).optional(),

        preferredPeriod: z.number().int().positive().optional(),

        avoidFirstPeriod: z.boolean(),

        avoidLastPeriod: z.boolean(),

        preferMorning: z.boolean(),

        preferAfternoon: z.boolean()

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