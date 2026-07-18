import prisma from "../config/prisma.js";

const subjectRepository = {

    async create(data) {

        return prisma.subject.create({
            data
        });

    },

    async findByName(schoolId, name) {

        return prisma.subject.findFirst({

            where: {

                schoolId,
                name,
                isDeleted: false

            }

        });

    },

    async findById(id) {

        return prisma.subject.findFirst({

            where: {

                id,
                isDeleted: false

            }

        });

    },

    async findAll(schoolId) {

        return prisma.subject.findMany({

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

        return prisma.subject.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.subject.update({

            where: {

                id

            },

            data: {

                isDeleted: true,
                deletedAt: new Date()

            }

        });

    },

    async countTeacherSubjects(subjectId) {

        return prisma.teacherSubject.count({

            where: {

                subjectId

            }

        });

    },

    async countSubjectRequirements(subjectId) {

        return prisma.subjectRequirement.count({

            where: {

                subjectId

            }

        });

    },

    async countTimetableEntries(subjectId) {

        return prisma.timetableEntry.count({

            where: {

                subjectId

            }

        });

    }

};

export default subjectRepository;