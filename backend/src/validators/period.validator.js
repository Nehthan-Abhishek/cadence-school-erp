import { z } from "zod";

export const createPeriodSchema = z.object({

    body: z.object({

        workingDayId: z.string().uuid(),

        periodNumber: z.number()
            .min(1)
            .max(20),

        startTime: z.string(),

        endTime: z.string(),

        isBreak: z.boolean()

    })

});

export const updatePeriodSchema = z.object({

    params: z.object({

        id: z.string().uuid()

    }),

    body: z.object({

        workingDayId: z.string().uuid(),

        periodNumber: z.number()
            .min(1)
            .max(20),

        startTime: z.string(),

        endTime: z.string(),

        isBreak: z.boolean()

    })

});

export const idParamSchema = z.object({

    params: z.object({

        id: z.string().uuid()

    })

});