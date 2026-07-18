import { z } from "zod";

export const createClassSchema = z.object({

    body: z.object({

        academicYearId: z.string().uuid(),

        name: z.string().min(1, "Class name is required"),

        displayOrder: z.number().int().min(1)

    })

});

export const updateClassSchema = z.object({

    body: z.object({

        academicYearId: z.string().uuid(),

        name: z.string().min(1, "Class name is required"),

        displayOrder: z.number().int().min(1)

    }),

    params: z.object({

        id: z.string().uuid()

    })

});