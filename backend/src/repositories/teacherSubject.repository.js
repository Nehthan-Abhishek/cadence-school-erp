import prisma from "../config/prisma.js";

const teacherSubjectRepository = {

    async create(data) {

        return prisma.teacherSubject.create({

            data

        });

    },

    async findByTeacherAndSubject(teacherId, subjectId) {

        return prisma.teacherSubject.findUnique({

            where: {

                teacherId_subjectId: {

                    teacherId,

                    subjectId

                }

            }

        });

    },

    async findById(id) {

        return prisma.teacherSubject.findUnique({

            where: {

                id

            },

            include: {

                teacher: true,

                subject: true

            }

        });

    },

    async findAll(schoolId) {

        return prisma.teacherSubject.findMany({

            where: {

                teacher: {

                    schoolId,

                    isDeleted: false

                }

            },

            include: {

                teacher: true,

                subject: true

            },

            orderBy: [

                {

                    priority: "asc"

                }

            ]

        });

    },

    async update(id, data) {

        return prisma.teacherSubject.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.teacherSubject.delete({

            where: {

                id

            }

        });

    }

};

export default teacherSubjectRepository;