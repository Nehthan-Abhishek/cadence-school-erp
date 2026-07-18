import { z } from "zod";

export const createTimetableEntrySchema = z.object({

    body: z.object({

        timetableId: z.string().uuid(),

        sectionId: z.string().uuid(),

        subjectId: z.string().uuid(),

        teacherId: z.string().uuid(),

        roomId: z.string().uuid(),

        periodId: z.string().uuid()

    })

});

export const updateTimetableEntrySchema = z.object({

    params: z.object({

        id: z.string().uuid()

    }),

    body: z.object({

        timetableId: z.string().uuid(),

        sectionId: z.string().uuid(),

        subjectId: z.string().uuid(),

        teacherId: z.string().uuid(),

        roomId: z.string().uuid(),

        periodId: z.string().uuid()

    })

});

export const idParamSchema = z.object({

    params: z.object({

        id: z.string().uuid()

    })

});