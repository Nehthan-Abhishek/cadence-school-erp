import prisma from "../config/prisma.js";

const workingDayRepository = {

    async create(data) {

        return prisma.workingDay.create({

            data

        });

    },

    async findByDayNumber(schoolId, dayNumber) {

        return prisma.workingDay.findFirst({

            where: {

                schoolId,
                dayNumber,
                isDeleted: false

            }

        });

    },

    async findById(id) {

        return prisma.workingDay.findFirst({

            where: {

                id,
                isDeleted: false

            }

        });

    },

    async findAll(schoolId) {

        return prisma.workingDay.findMany({

            where: {

                schoolId,
                isDeleted: false

            },

            orderBy: {

                dayNumber: "asc"

            }

        });

    },

    async update(id, data) {

        return prisma.workingDay.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.workingDay.update({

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

export default workingDayRepository;