import { z } from "zod";

export const createRoomSchema = z.object({

    body: z.object({

        buildingId: z.string().uuid(),

        roomName: z.string()

            .min(2)

            .max(100),

        roomNumber: z.string()

            .optional(),

        capacity: z.number()

            .int()

            .positive()

            .optional(),

        isLab: z.boolean()

    })

});

export const updateRoomSchema = z.object({

    params: z.object({

        id: z.string().uuid()

    }),

    body: z.object({

        buildingId: z.string().uuid(),

        roomName: z.string()

            .min(2)

            .max(100),

        roomNumber: z.string()

            .optional(),

        capacity: z.number()

            .int()

            .positive()

            .optional(),

        isLab: z.boolean()

    })

});

export const idParamSchema = z.object({

    params: z.object({

        id: z.string().uuid()

    })

});