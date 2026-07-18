import prisma from "../config/prisma.js";

const timetableRepository = {

    async create(data) {

        return prisma.timetable.create({

            data

        });

    },

    async findById(id) {

        return prisma.timetable.findFirst({

            where: {

                id,
                isDeleted: false

            },

            include: {

                academicYear: true

            }

        });

    },

    async findAll(schoolId) {

        return prisma.timetable.findMany({

            where: {

                schoolId,
                isDeleted: false

            },

            include: {

                academicYear: true

            },

            orderBy: {

                createdAt: "desc"

            }

        });

    },

    async findByName(schoolId, academicYearId, name) {

        return prisma.timetable.findFirst({

            where: {

                schoolId,
                academicYearId,
                name,
                isDeleted: false

            }

        });

    },

    async update(id, data) {

        return prisma.timetable.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.timetable.update({

            where: {

                id

            },

            data: {

                isDeleted: true,

                deletedAt: new Date()

            }

        });

    }

};

export default timetableRepository;