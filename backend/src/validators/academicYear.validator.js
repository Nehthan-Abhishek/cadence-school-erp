import { z } from "zod";

export const createAcademicYearSchema = z.object({

    body: z.object({

        name: z.string().min(2),

        startDate: z.string().datetime(),

        endDate: z.string().datetime(),

        isCurrent: z.boolean().optional()

    })

});

export const updateAcademicYearSchema = z.object({

    body: z.object({

        name: z.string().min(2).optional(),

        startDate: z.string().datetime().optional(),

        endDate: z.string().datetime().optional(),

        isCurrent: z.boolean().optional()

    })

});