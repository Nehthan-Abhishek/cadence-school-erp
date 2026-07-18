import { z } from "zod";

export const createSubjectRequirementSchema = z.object({

    body: z.object({

        sectionId: z.string().uuid(),

        subjectId: z.string().uuid(),

        periodsPerWeek: z.number().int().positive(),

        isMandatory: z.boolean().optional()

    }),

    params: z.object({}).optional(),

    query: z.object({}).optional()

});

export const updateSubjectRequirementSchema = z.object({

    body: z.object({

        sectionId: z.string().uuid(),

        subjectId: z.string().uuid(),

        periodsPerWeek: z.number().int().positive(),

        isMandatory: z.boolean()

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