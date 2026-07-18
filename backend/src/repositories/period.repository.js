import prisma from "../config/prisma.js";

const periodRepository = {

    async create(data) {

        return prisma.period.create({

            data

        });

    },

    async findById(id) {

        return prisma.period.findFirst({

            where: {

                id,
                isDeleted: false

            },

            include: {

                workingDay: true

            }

        });

    },

    async findAll(schoolId) {

        return prisma.period.findMany({

            where: {

                schoolId,
                isDeleted: false

            },

            include: {

                workingDay: true

            },

            orderBy: [

                {

                    workingDay: {

                        dayNumber: "asc"

                    }

                },

                {

                    periodNumber: "asc"

                }

            ]

        });

    },

    async findByWorkingDayAndPeriod(workingDayId, periodNumber) {

        return prisma.period.findFirst({

            where: {

                workingDayId,
                periodNumber,
                isDeleted: false

            }

        });

    },

    async update(id, data) {

        return prisma.period.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.period.update({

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

export default periodRepository;