import 'dotenv/config';
import fastifyJwt from '@fastify/jwt';
import Fastify, { FastifyReply, FastifyRequest } from 'fastify';
import { env } from './shared/config/env';
import { userRoutes } from './modules/users/controller/user.controller';
import { ZodError } from 'zod';
import { AppError } from './shared/errors/AppError';
import { heroRoutes } from './modules/heroes/controller/hero.controller';
import fastifyCors from '@fastify/cors';

const app = Fastify({ logger: env.NODE_ENV === 'development' });

app.register(fastifyCors, {
    origin: '*',
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
})

app.register(fastifyJwt, { secret: env.JWT_SECRET })

app.register(userRoutes, { prefix: '/v1' });
app.register(heroRoutes, { prefix: '/v1' })

app.get('/health', async () => ({ status: 'ok', timestamp: new Date().toISOString() }));

app.setErrorHandler((error: any, req: FastifyRequest, reply: FastifyReply) => {
    if (error instanceof ZodError) {
        return reply.status(400).send({
            error: 'Dados inválidos',
            details: error.flatten().fieldErrors
        });
    }

    if (error instanceof AppError) {
        return reply.status(error.statusCode).send({ error: error.message })
    }

    console.error(error);
    return reply.status(500).send({ error: 'Erro interno do servidor' });

});

const start = async () => {
    try {
        await app.listen({ port: env.PORT, host: 'localhost' });
        console.log(`API rodando em http://localhost:${env.PORT}`);
        console.log(`Health check: http://localhost:${env.PORT}/health`);
    } catch (err) {
        app.log.error(err);
        process.exit(1);
    }
}

start();