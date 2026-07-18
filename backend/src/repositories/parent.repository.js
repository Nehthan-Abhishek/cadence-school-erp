import prisma from "../config/prisma.js";

const parentRepository = {

    async create(data) {

        return prisma.parent.create({
            data
        });

    },

    async findByPhone(schoolId, phoneNumber) {

        return prisma.parent.findFirst({

            where: {

                schoolId,
                phoneNumber,
                isDeleted: false

            }

        });

    },

    async findByEmail(schoolId, email) {

        if (!email) return null;

        return prisma.parent.findFirst({

            where: {

                schoolId,
                email,
                isDeleted: false

            }

        });

    },

    async findById(id) {

        return prisma.parent.findFirst({

            where: {

                id,
                isDeleted: false

            },

            include: {

                students: true

            }

        });

    },

    async findAll(schoolId) {

        return prisma.parent.findMany({

            where: {

                schoolId,
                isDeleted: false

            },

            include: {

                students: true

            },

            orderBy: {

                createdAt: "desc"

            }

        });

    },

    async update(id, data) {

        return prisma.parent.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.parent.update({

            where: {

                id

            },

            data: {

                isDeleted: true,
                deletedAt: new Date()

            }

        });

    },

    async countStudents(parentId) {

        return prisma.student.count({

            where: {

                parentId,
                isDeleted: false

            }

        });

    }

};

export default parentRepository;