import prisma from "../config/prisma.js";

const authRepository = {

    async findSchoolByEmail(email) {

        return prisma.school.findUnique({
            where: {
                email
            }
        });

    },

    async findPendingRegistration(email) {

        return prisma.pendingRegistration.findUnique({
            where: {
                email
            }
        });

    },

    async createPendingRegistration(data) {

        return prisma.pendingRegistration.create({
            data
        });

    },

    async deletePendingRegistration(email) {

        return prisma.pendingRegistration.delete({
            where: {
                email
            }
        });

    },

    async createOTP(data) {

        return prisma.oTP.create({
            data
        });

    },

    async findOTP(email) {

        return prisma.oTP.findFirst({

            where: {

                email,

                isUsed: false

            },

            orderBy: {

                createdAt: "desc"

            }

        });

    },

    async markOTPUsed(id) {

        return prisma.oTP.update({

            where: {
                id
            },

            data: {

                isUsed: true

            }

        });

    },

    async createSchool(data) {

        return prisma.school.create({
            data
        });

    },

    async createRole(data) {

        return prisma.role.create({
            data
        });

    },

    async createUser(data) {

        return prisma.user.create({
            data
        });

    }

};

export default authRepository;