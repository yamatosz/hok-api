import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { UserService } from "../service/user.service";
import { loginSchema, refreshTokenSchema, registerSchema } from "../user.schema";
import { authenticate } from "../../../shared/middlewares/auth.middleware";

export async function userRoutes(fastify: FastifyInstance) {
    const userService = new UserService(fastify);

    fastify.get('/users', async (req: FastifyRequest, reply: FastifyReply) => {
        const users = await userService.listAll();
        return reply.status(200).send(users);
    })


    // Auth
    fastify.post('/auth/register', async (req: FastifyRequest, reply: FastifyReply) => {
        const body = registerSchema.parse(req.body);
        const user = await userService.register(body);

        return reply.status(201).send({ message: 'Usuário criado com sucesso', user });
    });

    fastify.post('/auth/login', async (req: FastifyRequest, reply: FastifyReply) => {
        const body = loginSchema.parse(req.body);
        const result = await userService.login(body);
        return reply.status(200).send(result);
    });

    fastify.post('/auth/refresh', async (req: FastifyRequest, reply: FastifyReply) => {
        const { refreshToken } = refreshTokenSchema.parse(req.body);
        const tokens = await userService.refresh(refreshToken);
        return reply.status(200).send(tokens);
    })

    fastify.post('/auth/logout', { preHandler: authenticate }, async (req: FastifyRequest, reply: FastifyReply) => {
        const payload = req.user as { sub: string };
        await userService.logout(payload.sub);
        return reply.status(200).send({ message: 'Logout realizado com sucesso' })
    })

    // Profile
    fastify.get('/me', { preHandler: authenticate }, async (req: FastifyRequest, reply: FastifyReply) => {
        const payload = req.user as { sub: string };
        const user = await userService.getProfile(payload.sub);
        return reply.status(200).send({ user });
    });
}