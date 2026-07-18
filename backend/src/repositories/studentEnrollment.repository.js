import prisma from "../config/prisma.js";

const studentEnrollmentRepository = {

    async create(data) {

        return prisma.studentEnrollment.create({

            data

        });

    },

    async findByStudentAndAcademicYear(studentId, academicYearId) {

        return prisma.studentEnrollment.findUnique({

            where: {

                studentId_academicYearId: {

                    studentId,

                    academicYearId

                }

            }

        });

    },

    async findById(id) {

        return prisma.studentEnrollment.findUnique({

            where: {

                id

            },

            include: {

                student: true,

                academicYear: true,

                section: {

                    include: {

                        class: true

                    }

                }

            }

        });

    },

    async findAll() {

        return prisma.studentEnrollment.findMany({

            include: {

                student: true,

                academicYear: true,

                section: {

                    include: {

                        class: true

                    }

                }

            },

            orderBy: [

                {

                    joinedOn: "desc"

                }

            ]

        });

    },

    async update(id, data) {

        return prisma.studentEnrollment.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.studentEnrollment.delete({

            where: {

                id

            }

        });

    }

};

export default studentEnrollmentRepository;