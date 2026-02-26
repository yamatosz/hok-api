import { FastifyReply, FastifyRequest } from "fastify";
import { UnauthorizedError } from "../errors/AppError";

export async function authenticate(req: FastifyRequest, reply: FastifyReply) {
    try {
        await req.jwtVerify()
    } catch {
        throw new UnauthorizedError('Token inválido ou expirado')
    }
}