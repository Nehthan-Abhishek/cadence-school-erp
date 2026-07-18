import prisma from "../config/prisma.js";

const subjectRequirementRepository = {

    async create(data) {

        return prisma.subjectRequirement.create({

            data

        });

    },

    async findBySectionAndSubject(sectionId, subjectId) {

        return prisma.subjectRequirement.findUnique({

            where: {

                sectionId_subjectId: {

                    sectionId,

                    subjectId

                }

            }

        });

    },

    async findById(id) {

        return prisma.subjectRequirement.findUnique({

            where: {

                id

            },

            include: {

                section: {

                    include: {

                        class: true

                    }

                },

                subject: true

            }

        });

    },

    async findAll() {

        return prisma.subjectRequirement.findMany({

            include: {

                section: {

                    include: {

                        class: true

                    }

                },

                subject: true

            },

            orderBy: [

                {

                    sectionId: "asc"

                },

                {

                    subjectId: "asc"

                }

            ]

        });

    },

    async update(id, data) {

        return prisma.subjectRequirement.update({

            where: {

                id

            },

            data

        });

    },

    async delete(id) {

        return prisma.subjectRequirement.delete({

            where: {

                id

            }

        });

    }

};

export default subjectRequirementRepository;