import { z } from "zod";

export const createTeacherSubjectSchema = z.object({

    body: z.object({

        teacherId: z.string().uuid(),

        subjectId: z.string().uuid(),

        priority: z.number().int().min(1).optional()

    }),

    params: z.object({}).optional(),

    query: z.object({}).optional()

});

export const updateTeacherSubjectSchema = z.object({

    body: z.object({

        teacherId: z.string().uuid(),

        subjectId: z.string().uuid(),

        priority: z.number().int().min(1)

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