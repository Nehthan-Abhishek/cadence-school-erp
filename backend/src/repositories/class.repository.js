import prisma from "../config/prisma.js";

const classRepository = {

    async create(data) {

        return prisma.class.create({
            data
        });

    },

    async findByName(schoolId, academicYearId, name) {

        return prisma.class.findFirst({

            where: {

                schoolId,
                academicYearId,
                name,
                isDeleted: false

            }

        });

    },

    async findAcademicYearById(id) {

        return prisma.academicYear.findFirst({

            where: {

                id,
                isDeleted: false

            }

        });

    },

    async findById(id) {

        return prisma.class.findFirst({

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

        return prisma.class.findMany({

            where: {

                schoolId,
                isDeleted: false

            },

            include: {

                academicYear: true

            },

            orderBy: [

                {
                    displayOrder: "asc"
                }

            ]

        });

    },

    async update(id, data) {

        return prisma.class.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.class.update({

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

export default classRepository;