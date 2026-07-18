import prisma from "../config/prisma.js";

const roomRepository = {

    async create(data) {

        return prisma.room.create({

            data,

            include: {

                building: true

            }

        });

    },

    async findById(id) {

        return prisma.room.findFirst({

            where: {

                id,

                isDeleted: false

            },

            include: {

                building: true

            }

        });

    },

    async findAll(schoolId) {

        return prisma.room.findMany({

            where: {

                schoolId,

                isDeleted: false

            },

            include: {

                building: true

            },

            orderBy: {

                roomName: "asc"

            }

        });

    },

    async findByName(schoolId, roomName) {

        return prisma.room.findFirst({

            where: {

                schoolId,

                roomName,

                isDeleted: false

            }

        });

    },

    async findByNumber(buildingId, roomNumber) {

        return prisma.room.findFirst({

            where: {

                buildingId,

                roomNumber,

                isDeleted: false

            }

        });

    },

    async update(id, data) {

        return prisma.room.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.room.update({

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

export default roomRepository;