import prisma from "../config/prisma.js";

const academicYearRepository = {

    async create(data) {

        return prisma.academicYear.create({
            data
        });

    },

    async findByName(schoolId, name) {

        return prisma.academicYear.findFirst({

            where: {

                schoolId,
                name,
                isDeleted: false

            }

        });

    },

    async findById(id) {

        return prisma.academicYear.findFirst({

            where: {

                id,
                isDeleted: false

            }

        });

    },

    async findAll(schoolId) {

        return prisma.academicYear.findMany({

            where: {

                schoolId,
                isDeleted: false

            },

            orderBy: {

                createdAt: "desc"

            }

        });

    },

    async update(id, data) {

        return prisma.academicYear.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.academicYear.update({

            where: {

                id

            },

            data: {

                isDeleted: true,
                deletedAt: new Date()

            }

        });

    },

    async resetCurrent(schoolId) {

        return prisma.academicYear.updateMany({

            where: {

                schoolId,
                isCurrent: true

            },

            data: {

                isCurrent: false

            }

        });

    },

    async countClasses(academicYearId) {

        return prisma.class.count({

            where: {

                academicYearId,
                isDeleted: false

            }

        });

    }

};

export default academicYearRepository;