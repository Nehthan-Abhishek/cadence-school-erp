import prisma from "../config/prisma.js";

const buildingRepository = {

    async create(data) {

        return prisma.building.create({

            data

        });

    },

    async findById(id) {

        return prisma.building.findFirst({

            where: {

                id,
                isDeleted: false

            }

        });

    },

    async findByName(schoolId, name) {

        return prisma.building.findFirst({

            where: {

                schoolId,
                name,
                isDeleted: false

            }

        });

    },

    async findByCode(schoolId, code) {

        return prisma.building.findFirst({

            where: {

                schoolId,
                code,
                isDeleted: false

            }

        });

    },

    async findAll(schoolId) {

        return prisma.building.findMany({

            where: {

                schoolId,
                isDeleted: false

            },

            orderBy: {

                name: "asc"

            }

        });

    },

    async update(id, data) {

        return prisma.building.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.building.update({

            where: {

                id

            },

            data: {

                isDeleted: true,
                deletedAt: new Date()

            }

        });

    },

    async countRooms(buildingId) {

        return prisma.room.count({

            where: {

                buildingId,
                isDeleted: false

            }

        });

    }

};

export default buildingRepository;