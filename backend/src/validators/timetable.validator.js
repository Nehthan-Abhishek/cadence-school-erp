import { z } from "zod";

export const createTimetableSchema = z.object({

    body: z.object({

        academicYearId: z.string().uuid(),

        name: z.string()

            .min(2)

            .max(100),

        isPublished: z.boolean()

            .optional()

    })

});

export const updateTimetableSchema = z.object({

    params: z.object({

        id: z.string().uuid()

    }),

    body: z.object({

        academicYearId: z.string().uuid(),

        name: z.string()

            .min(2)

            .max(100),

        isPublished: z.boolean()

    })

});

export const idParamSchema = z.object({

    params: z.object({

        id: z.string().uuid()

    })

});

export const sectionParamSchema = z.object({

    params: z.object({

        sectionId: z.string().uuid()

    })

});

export const teacherParamSchema = z.object({

    params: z.object({

        teacherId: z.string().uuid()

    })

});