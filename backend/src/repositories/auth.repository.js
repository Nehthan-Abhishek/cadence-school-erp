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

    async findRoleByName(name) {

        return prisma.role.findFirst({

            where: {

                name

            }

        });

    },

    async assignRoleToUser(data) {

        return prisma.userRole.create({

            data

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

    },

    async findUserByEmail(email) {

        return prisma.user.findFirst({

            where: {

                email,

                isDeleted: false

            },

            include: {

                school: true,

                userRoles: {

                    include: {

                        role: true

                    }

                }

            }

        });

    },

    async findUserById(id) {

    return prisma.user.findUnique({

        where: {

            id

        },

        include: {

            school: true,

            userRoles: {

                include: {

                    role: true

                }

            }

        }

    });

    },
    
    async updateLastLogin(id) {

        return prisma.user.update({

            where: {

                id

            },

            data: {

                lastLogin: new Date()

            }

        });

    },

    async createRefreshToken(data) {

        return prisma.refreshToken.create({

            data

        });

    },

    async findRefreshToken(token) {

        return prisma.refreshToken.findUnique({

            where: {

                token

            }

        });

    },

    async revokeRefreshToken(id) {

        return prisma.refreshToken.update({

            where: {

                id

            },

            data: {

                isRevoked: true

            }

        });

    }

};

export default authRepository;