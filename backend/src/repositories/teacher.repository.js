import prisma from "../config/prisma.js";

const teacherRepository = {

    async create(data) {

        return prisma.teacher.create({
            data
        });

    },

    async findByEmployeeId(schoolId, employeeId) {

        return prisma.teacher.findFirst({

            where: {

                schoolId,
                employeeId,
                isDeleted: false

            }

        });

    },

    async findByEmail(schoolId, email) {

        if (!email) return null;

        return prisma.teacher.findFirst({

            where: {

                schoolId,
                email,
                isDeleted: false

            }

        });

    },

    async findByPhone(schoolId, phoneNumber) {

        if (!phoneNumber) return null;

        return prisma.teacher.findFirst({

            where: {

                schoolId,
                phoneNumber,
                isDeleted: false

            }

        });

    },

    async findById(id) {

        return prisma.teacher.findFirst({

            where: {

                id,
                isDeleted: false

            },

            include: {

                department: true,
                user: true

            }

        });

    },

    async findAll(schoolId) {

        return prisma.teacher.findMany({

            where: {

                schoolId,
                isDeleted: false

            },

            include: {

                department: true,
                user: true

            },

            orderBy: [

                {

                    firstName: "asc"

                }

            ]

        });

    },

    async update(id, data) {

        return prisma.teacher.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.teacher.update({

            where: {

                id

            },

            data: {

                isDeleted: true,
                deletedAt: new Date()

            }

        });

    },

    async countTeacherSubjects(id) {

        return prisma.teacherSubject.count({

            where: {

                teacherId: id

            }

        });

    },

    async countTimetableEntries(id) {

        return prisma.timetableEntry.count({

            where: {

                teacherId: id

            }

        });

    }

};

export default teacherRepository;