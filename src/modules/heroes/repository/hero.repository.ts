import { prisma } from "../../../shared/config/prisma";
import { createHeroInput, updateHeroInput } from "../hero.schema";

export class HeroRepository {
    async findAll() {
        return prisma.hero.findMany({
            orderBy: { name: 'asc' }
        })
    };

    async findById(id: string) {
        return prisma.hero.findUnique({ where: { id } });
    };

    async findByExternalId(externalId: string) {
        return prisma.hero.findUnique({ where: { externalId } })
    };

    async create(data: createHeroInput) {
        return prisma.hero.create({ data });
    };

    async update(id: string, data: updateHeroInput) {
        return prisma.hero.update({ where: { id }, data });
    };

    async delete(id: string) {
        return prisma.hero.delete({ where: { id } });
    };

}