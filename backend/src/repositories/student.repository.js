import prisma from "../config/prisma.js";

const studentRepository = {

    async create(data) {

        return prisma.student.create({
            data
        });

    },

    async findByAdmissionNumber(schoolId, admissionNumber) {

        return prisma.student.findFirst({

            where: {

                schoolId,
                admissionNumber,
                isDeleted: false

            }

        });

    },

    async findByEmail(schoolId, email) {

        if (!email) return null;

        return prisma.student.findFirst({

            where: {

                schoolId,
                email,
                isDeleted: false

            }

        });

    },

    async findByPhone(schoolId, phoneNumber) {

        if (!phoneNumber) return null;

        return prisma.student.findFirst({

            where: {

                schoolId,
                phoneNumber,
                isDeleted: false

            }

        });

    },

    async findById(id) {

        return prisma.student.findFirst({

            where: {

                id,
                isDeleted: false

            },

            include: {

                parent: true

            }

        });

    },

    async findAll(schoolId) {

        return prisma.student.findMany({

            where: {

                schoolId,
                isDeleted: false

            },

            include: {

                parent: true

            },

            orderBy: [

                {

                    firstName: "asc"

                }

            ]

        });

    },

    async update(id, data) {

        return prisma.student.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.student.update({

            where: {

                id

            },

            data: {

                isDeleted: true,
                deletedAt: new Date()

            }

        });

    },

    async countEnrollments(studentId) {

        return prisma.studentEnrollment.count({

            where: {

                studentId

            }

        });

    },

    async countAttendances(studentId) {

        return prisma.attendance.count({

            where: {

                studentId

            }

        });

    }

};

export default studentRepository;