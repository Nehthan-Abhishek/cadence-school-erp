import prisma from "../config/prisma.js";

const includeRelations = {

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

};

const timetableEntryRepository = {

    async create(data) {

        return prisma.timetableEntry.create({

            data,

            include: includeRelations

        });

    },

    async createMany(entries) {

        return prisma.timetableEntry.createMany({

            data: entries,

            skipDuplicates: true

        });

    },

    async findById(id) {

        return prisma.timetableEntry.findFirst({

            where: {

                id,

                isDeleted: false

            },

            include: includeRelations

        });

    },

    async findAll(schoolId) {

        return prisma.timetableEntry.findMany({

            where: {

                schoolId,

                isDeleted: false

            },

            include: includeRelations,

            orderBy: {

                createdAt: "asc"

            }

        });

    },

    async findByTimetableId(timetableId) {

        return prisma.timetableEntry.findMany({

            where: {

                timetableId,

                isDeleted: false

            },

            include: includeRelations,

            orderBy: [

                {

                    period: {

                        workingDay: {

                            dayNumber: "asc"

                        }

                    }

                },

                {

                    period: {

                        periodNumber: "asc"

                    }

                }

            ]

        });

    },

    async findBySection(sectionId) {

        return prisma.timetableEntry.findMany({

            where: {

                sectionId,

                isDeleted: false

            },

            include: includeRelations,

            orderBy: [

                {

                    period: {

                        workingDay: {

                            dayNumber: "asc"

                        }

                    }

                },

                {

                    period: {

                        periodNumber: "asc"

                    }

                }

            ]

        });

    },

    async findByTeacher(teacherId) {

        return prisma.timetableEntry.findMany({

            where: {

                teacherId,

                isDeleted: false

            },

            include: includeRelations,

            orderBy: [

                {

                    period: {

                        workingDay: {

                            dayNumber: "asc"

                        }

                    }

                },

                {

                    period: {

                        periodNumber: "asc"

                    }

                }

            ]

        });

    },

    async deleteByTimetable(timetableId) {

        return prisma.timetableEntry.updateMany({

            where: {

                timetableId,

                isDeleted: false

            },

            data: {

                isDeleted: true,

                deletedAt: new Date()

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

            data,

            include: includeRelations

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

            },

            include: includeRelations

        });

    }

};

export default timetableEntryRepository;