import prisma from "../config/prisma.js";

const sectionRepository = {

    async create(data) {

        return prisma.section.create({

            data

        });

    },

    async findByName(schoolId, classId, name) {

        return prisma.section.findFirst({

            where: {

                schoolId,
                classId,
                name,
                isDeleted: false

            }

        });

    },

    async findClassById(id) {

        return prisma.class.findFirst({

            where: {

                id,
                isDeleted: false

            }

        });

    },

    async findById(id) {

        return prisma.section.findFirst({

            where: {

                id,
                isDeleted: false

            },

            include: {

                class: true

            }

        });

    },

    async findAll(schoolId) {

        return prisma.section.findMany({

            where: {

                schoolId,
                isDeleted: false

            },

            include: {

                class: true

            },

            orderBy: [

                {

                    name: "asc"

                }

            ]

        });

    },

    async update(id, data) {

        return prisma.section.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.section.update({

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

export default sectionRepository;