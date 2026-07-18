import { z } from "zod";

export const createWorkingDaySchema = z.object({

    body: z.object({

        dayNumber: z.number()

            .min(1)

            .max(7),

        dayName: z.string()

            .min(3)

            .max(20),

        isWorking: z.boolean()

    })

});

export const updateWorkingDaySchema = z.object({

    params: z.object({

        id: z.string().uuid()

    }),

    body: z.object({

        dayNumber: z.number()

            .min(1)

            .max(7),

        dayName: z.string()

            .min(3)

            .max(20),

        isWorking: z.boolean()

    })

});

export const idParamSchema = z.object({

    params: z.object({

        id: z.string().uuid()

    })

});