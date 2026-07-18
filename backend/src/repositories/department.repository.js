import prisma from "../config/prisma.js";

const departmentRepository = {

    async create(data) {

        return prisma.department.create({
            data
        });

    },

    async findByName(schoolId, name) {

        return prisma.department.findFirst({

            where: {

                schoolId,
                name,
                isDeleted: false

            }

        });

    },

    async findById(id) {

        return prisma.department.findFirst({

            where: {

                id,
                isDeleted: false

            }

        });

    },

    async findAll(schoolId) {

        return prisma.department.findMany({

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

        return prisma.department.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.department.update({

            where: {

                id

            },

            data: {

                isDeleted: true,
                deletedAt: new Date()

            }

        });

    },

    async countTeachers(departmentId) {

        return prisma.teacher.count({

            where: {

                departmentId,
                isDeleted: false

            }

        });

    }

};

export default departmentRepository;