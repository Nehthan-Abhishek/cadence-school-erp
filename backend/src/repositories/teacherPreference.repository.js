import prisma from "../config/prisma.js";

const teacherPreferenceRepository = {

    async create(data) {

        return prisma.teacherPreference.create({

            data

        });

    },

    async findByTeacherId(teacherId) {

        return prisma.teacherPreference.findUnique({

            where: {

                teacherId

            }

        });

    },

    async findById(id) {

        return prisma.teacherPreference.findUnique({

            where: {

                id

            },

            include: {

                teacher: true

            }

        });

    },

    async findAll(schoolId) {

        return prisma.teacherPreference.findMany({

            where: {

                teacher: {

                    schoolId,

                    isDeleted: false

                }

            },

            include: {

                teacher: true

            },

            orderBy: {

                teacherId: "asc"

            }

        });

    },

    async update(id, data) {

        return prisma.teacherPreference.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.teacherPreference.delete({

            where: {

                id

            }

        });

    }

};

export default teacherPreferenceRepository;