import { prisma } from "../../../shared/config/prisma";

export interface CreateUserDTO {
    email: string
    username: string
    password: string
}


export class UserRepository {
    async findByEmail(email: string) {
        return prisma.user.findUnique({ where: { email } });
    };

    async findByUsername(username: string) {
        return prisma.user.findUnique({ where: { username } });
    };

    async findById(id: string) {
        return prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                email: true,
                username: true,
                role: true,
                createdAt: true,
            }
        })
    };

    async findByIdWithPassword(id: string) {
        return prisma.user.findUnique({ where: { id } });
    };

    async create(data: CreateUserDTO) {
        return prisma.user.create({
            data,
            select: {
                id: true,
                email: true,
                username: true,
                role: true,
                createdAt: true,
            }
        });
    };

    async updateRefreshToken(id: string, refreshToken: string | null) {
        return prisma.user.update({
            where: { id },
            data: { refreshToken }
        })
    }

    async findAll() {
        return prisma.user.findMany({
            select: {
                id: true,
                username: true
            },
            orderBy: { role: 'desc' }
        });
    }
}