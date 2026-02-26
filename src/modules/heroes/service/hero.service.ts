import { HeroRepository } from "../repository/hero.repository";
import { createHeroInput, updateHeroInput } from "../hero.schema";
import { ConflictError, NotFoundError } from "../../../shared/errors/AppError";

export class HeroService {
    private repository: HeroRepository;

    constructor() {
        this.repository = new HeroRepository();
    };

    async listAll() {
        return this.repository.findAll();
    };

    async getById(id: string) {
        const hero = await this.repository.findById(id) || await this.repository.findByExternalId(id);
        if (!hero) throw new NotFoundError('Herói');
        return hero;
    };

    async create(data: createHeroInput) {
        const exists = await this.repository.findByExternalId(data.externalId);
        if (exists) throw new ConflictError('Já existe um herói com esse externalId');
        return this.repository.create(data);
    };

    async update(id: string, data: updateHeroInput) {
        const hero = await this.getById(id);
        if (!hero) throw new NotFoundError('Herói');
        return this.repository.update(hero.id, data);
    };

    async delete(id: string) {
        await this.getById(id);
        await this.repository.delete(id);
    };
};