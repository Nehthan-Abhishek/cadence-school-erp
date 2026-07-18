import { z } from "zod";

export const createSectionSchema = z.object({

    body: z.object({

        classId: z.string().uuid(),

        name: z.string().min(1, "Section name is required"),

        strength: z.number().int().min(0).optional()

    })

});

export const updateSectionSchema = z.object({

    body: z.object({

        classId: z.string().uuid(),

        name: z.string().min(1, "Section name is required"),

        strength: z.number().int().min(0)

    }),

    params: z.object({

        id: z.string().uuid()

    })

});

export const idParamSchema = z.object({

    params: z.object({

        id: z.string().uuid()

    })

});