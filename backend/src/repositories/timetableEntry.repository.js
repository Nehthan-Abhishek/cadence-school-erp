import prisma from "../config/prisma.js";

const timetableEntryRepository = {

    async create(data) {

        return prisma.timetableEntry.create({

            data,

            include: {

                timetable: true,
                section: true,
                subject: true,
                teacher: true,
                room: true,
                period: {
                    include: {
                        workingDay: true
                    }
                }

            }

        });

    },

    async findById(id) {

        return prisma.timetableEntry.findFirst({

            where: {

                id,
                isDeleted: false

            },

            include: {

                timetable: true,
                section: true,
                subject: true,
                teacher: true,
                room: true,
                period: {
                    include: {
                        workingDay: true
                    }
                }

            }

        });

    },

    async findAll(schoolId) {

        return prisma.timetableEntry.findMany({

            where: {

                schoolId,
                isDeleted: false

            },

            include: {

                timetable: true,
                section: true,
                subject: true,
                teacher: true,
                room: true,
                period: {
                    include: {
                        workingDay: true
                    }
                }

            },

            orderBy: {

                createdAt: "asc"

            }

        });

    },

    async findTeacherConflict(teacherId, periodId) {

        return prisma.timetableEntry.findFirst({

            where: {

                teacherId,
                periodId,
                isDeleted: false

            }

        });

    },

    async findRoomConflict(roomId, periodId) {

        return prisma.timetableEntry.findFirst({

            where: {

                roomId,
                periodId,
                isDeleted: false

            }

        });

    },

    async findSectionConflict(sectionId, periodId) {

        return prisma.timetableEntry.findFirst({

            where: {

                sectionId,
                periodId,
                isDeleted: false

            }

        });

    },

    async update(id, data) {

        return prisma.timetableEntry.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.timetableEntry.update({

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

export default timetableEntryRepository;