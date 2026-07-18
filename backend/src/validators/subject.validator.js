import { z } from "zod";

export const createSubjectSchema = z.object({

    body: z.object({

        name: z.string().min(1, "Subject name is required"),

        shortName: z.string().optional(),

        isLab: z.boolean().optional()

    }),

    params: z.object({}).optional(),

    query: z.object({}).optional()

});

export const updateSubjectSchema = z.object({

    body: z.object({

        name: z.string().min(1, "Subject name is required"),

        shortName: z.string().optional(),

        isLab: z.boolean().optional()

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