import prisma from "../config/prisma.js";

const teacherAvailabilityRepository = {

    async create(data) {

        return prisma.teacherAvailability.create({

            data

        });

    },

    async findByTeacherDayPeriod(teacherId, dayOfWeek, periodNumber) {

        return prisma.teacherAvailability.findUnique({

            where: {

                teacherId_dayOfWeek_periodNumber: {

                    teacherId,

                    dayOfWeek,

                    periodNumber

                }

            }

        });

    },

    async findById(id) {

        return prisma.teacherAvailability.findUnique({

            where: {

                id

            },

            include: {

                teacher: true

            }

        });

    },

    async findAll(schoolId) {

        return prisma.teacherAvailability.findMany({

            where: {

                teacher: {

                    schoolId,

                    isDeleted: false

                }

            },

            include: {

                teacher: true

            },

            orderBy: [

                {

                    teacherId: "asc"

                },

                {

                    dayOfWeek: "asc"

                },

                {

                    periodNumber: "asc"

                }

            ]

        });

    },

    async update(id, data) {

        return prisma.teacherAvailability.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.teacherAvailability.delete({

            where: {

                id

            }

        });

    }

};

export default teacherAvailabilityRepository;