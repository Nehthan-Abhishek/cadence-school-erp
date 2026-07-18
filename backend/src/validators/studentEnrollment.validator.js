import { z } from "zod";

export const createStudentEnrollmentSchema = z.object({

    body: z.object({

        studentId: z.string().uuid(),

        academicYearId: z.string().uuid(),

        sectionId: z.string().uuid(),

        rollNumber: z.number().int().positive().optional(),

        joinedOn: z.string().datetime().optional()

    }),

    params: z.object({}).optional(),

    query: z.object({}).optional()

});

export const updateStudentEnrollmentSchema = z.object({

    body: z.object({

        studentId: z.string().uuid(),

        academicYearId: z.string().uuid(),

        sectionId: z.string().uuid(),

        rollNumber: z.number().int().positive().optional(),

        joinedOn: z.string().datetime().optional()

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