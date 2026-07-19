import prisma from "../config/prisma.js";

const timetableRepository = {

    async create(data) {

        return prisma.timetable.create({

            data,

            include: {

                academicYear: true

            }

        });

    },

    async findById(id) {

        return prisma.timetable.findFirst({

            where: {

                id,

                isDeleted: false

            },

            include: {

                academicYear: true,

                entries: {

                    where: {

                        isDeleted: false

                    },

                    include: {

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

                }

            }

        });

    },

    async findAll(schoolId) {

        return prisma.timetable.findMany({

            where: {

                schoolId,

                isDeleted: false

            },

            include: {

                academicYear: true

            },

            orderBy: {

                createdAt: "desc"

            }

        });

    },

    async findByName(schoolId, academicYearId, name) {

        return prisma.timetable.findFirst({

            where: {

                schoolId,

                academicYearId,

                name,

                isDeleted: false

            }

        });

    },

    async update(id, data) {

        return prisma.timetable.update({

            where: {

                id

            },

            data,

            include: {

                academicYear: true

            }

        });

    },

    async delete(id) {

        return prisma.timetable.update({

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

export default timetableRepository;