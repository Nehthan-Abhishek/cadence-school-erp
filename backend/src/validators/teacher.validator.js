import { z } from "zod";

export const createTeacherSchema = z.object({

    body: z.object({

        departmentId: z.string().uuid(),

        employeeId: z.string().min(1, "Employee ID is required"),

        firstName: z.string().min(2, "First Name is required"),

        lastName: z.string().min(1, "Last Name is required"),

        gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(),

        email: z.string().email().optional(),

        phoneNumber: z.string().optional(),

        qualification: z.string().optional(),

        specialization: z.string().optional(),

        experienceYears: z.number().int().min(0).optional(),

        joiningDate: z.string().datetime(),

        employmentType: z.string().optional(),

        maxPeriodsPerDay: z.number().int().min(1).optional(),

        maxPeriodsPerWeek: z.number().int().min(1).optional(),

        isClassTeacher: z.boolean().optional()

    }),

    params: z.object({}).optional(),

    query: z.object({}).optional()

});

export const updateTeacherSchema = z.object({

    body: z.object({

        departmentId: z.string().uuid(),

        employeeId: z.string().min(1),

        firstName: z.string().min(2),

        lastName: z.string().min(1),

        gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(),

        email: z.string().email().optional(),

        phoneNumber: z.string().optional(),

        qualification: z.string().optional(),

        specialization: z.string().optional(),

        experienceYears: z.number().int().min(0).optional(),

        joiningDate: z.string().datetime(),

        employmentType: z.string().optional(),

        maxPeriodsPerDay: z.number().int().min(1).optional(),

        maxPeriodsPerWeek: z.number().int().min(1).optional(),

        isClassTeacher: z.boolean().optional()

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