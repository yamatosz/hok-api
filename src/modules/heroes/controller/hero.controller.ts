import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { HeroService } from "../service/hero.service";
import { authenticate, requireAdmin } from "../../../shared/middlewares/auth.middleware";
import { createHeroSchema, updateHeroSchema } from "../hero.schema";

export async function heroRoutes(fastify: FastifyInstance) {
    const heroService = new HeroService();

    // Usuarios logados
    fastify.get('/heroes', async (req: FastifyRequest, reply: FastifyReply) => {
        const heroes = await heroService.listAll();
        return reply.status(200).send({ heroes });
    });

    fastify.get('/hero/:id', { preHandler: authenticate }, async (req: FastifyRequest, reply: FastifyReply) => {
        const { id } = req.params as { id: string };
        const hero = await heroService.getById(id);
        return reply.status(200).send({ hero });
    });

    // Administradores
    fastify.post('/heroes', async (req: FastifyRequest, reply: FastifyReply) => {
        const body = createHeroSchema.parse(req.body);
        const hero = await heroService.create(body);
        return reply.status(201).send({ message: 'Herói criado com sucesso', hero })
    });

    fastify.patch('/heroes/:id', async (req: FastifyRequest, reply: FastifyReply) => {
        const { id } = req.params as { id: string };
        const body = updateHeroSchema.parse(req.body);
        const hero = await heroService.update(id, body);
        return reply.status(200).send({ message: 'Herói atualizado', hero })
    });

    fastify.delete('/heroes/:id', async (req: FastifyRequest, reply: FastifyReply) => {
        const { id } = req.params as { id: string };
        await heroService.delete(id);
        return reply.status(200).send({ message: 'Herói removido com sucesso' })
    });

}