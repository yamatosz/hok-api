import { FastifyReply, FastifyRequest } from "fastify";
import { UnauthorizedError } from "../errors/AppError";

export async function authenticate(req: FastifyRequest, reply: FastifyReply) {
    try {
        await req.jwtVerify()
    } catch {
        throw new UnauthorizedError('Token inválido ou expirado')
    };
};

export async function requireAdmin(req: FastifyRequest, reply: FastifyReply) {
    await authenticate(req, reply);
    const payload = req.user as { sub: string; role: string };
    if (payload.role != 'ADMIN') {
        throw new UnauthorizedError('Acesso restrito a administradores')
    }
};