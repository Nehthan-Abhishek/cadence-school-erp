import { z } from "zod";

export const createBuildingSchema = z.object({

    body: z.object({

        name: z.string()

            .min(2)

            .max(100),

        description: z.string()

            .optional()

    })

});

export const updateBuildingSchema = z.object({

    params: z.object({

        id: z.string().uuid()

    }),

    body: z.object({

        name: z.string()

            .min(2)

            .max(100),

        description: z.string()

            .optional()

    })

});

export const idParamSchema = z.object({

    params: z.object({

        id: z.string().uuid()

    })

});