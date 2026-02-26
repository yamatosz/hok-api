import { FastifyInstance } from "fastify";
import { UserRepository } from "../repository/user.repository";
import { LoginInput, RegisterInput } from "../user.schema";
import { ConflictError, UnauthorizedError } from "../../../shared/errors/AppError";
import bcrypt from "bcryptjs";
import { hash } from "node:crypto";

export class UserService {
    private userRepository: UserRepository;

    constructor(private fastify: FastifyInstance) {
        this.userRepository = new UserRepository();
    };

    async register(data: RegisterInput) {
        const emailExists = await this.userRepository.findByEmail(data.email);
        if (emailExists) throw new ConflictError('Este e-mail já está em uso')

        const usernameExists = await this.userRepository.findByUsername(data.username);
        if (usernameExists) throw new ConflictError('Este username já está em uso')

        const hashedPassword = await bcrypt.hash(data.password, 10);

        return this.userRepository.create({ ...data, password: hashedPassword });

    };

    async login(data: LoginInput) {
        const user = await this.userRepository.findByEmail(data.email);
        if (!user) throw new UnauthorizedError('E-mail ou senha inválidos');

        const passwordMatch = await bcrypt.compare(data.password, user.password);
        if (!passwordMatch) throw new UnauthorizedError('E-mail ou senha inválidos');

        const accessToken = this.fastify.jwt.sign(
            { sub: user.id, role: user.role },
            { expiresIn: '15m' }
        );

        const refreshToken = this.fastify.jwt.sign(
            { sub: user.id },
            { expiresIn: '7d' }
        );

        const hashedRefresh = await bcrypt.hash(refreshToken, 6);
        await this.userRepository.updateRefreshToken(user.id, hashedRefresh);

        return {
            accessToken,
            refreshToken,
            user: {
                id: user.id,
                email: user.email,
                username: user.username,
                role: user.role,
            }
        }

    }

    async refresh(token: string) {
        let payload: { sub: string }
        try {
            payload = this.fastify.jwt.verify(token) as { sub: string };
        } catch {
            throw new UnauthorizedError('Refresh token inválido ou expirado')
        }

        const user = await this.userRepository.findByIdWithPassword(payload.sub);
        if (!user || !user.refreshToken) {
            throw new UnauthorizedError('Sessão inválida. Faça login novamente')
        };

        const tokenMatch = await bcrypt.compare(token, user.refreshToken);
        if (!tokenMatch) throw new UnauthorizedError('Refresh token inválido');

        const newAccessToken = this.fastify.jwt.sign(
            { sub: user.id, role: user.role },
            { expiresIn: '15m' }
        );

        const newRefreshToken = this.fastify.jwt.sign(
            { sub: user.id },
            { expiresIn: '7d' }
        );

        const hashedRefresh = await bcrypt.hash(newRefreshToken, 6);
        await this.userRepository.updateRefreshToken(user.id, hashedRefresh);


        return { newAccessToken: newAccessToken, refreshToken: newRefreshToken };
    };

    async logout(userId: string) {
        await this.userRepository.updateRefreshToken(userId, null);
    }

    async getProfile(userId: string) {
        const user = await this.userRepository.findById(userId);
        if (!user) throw new UnauthorizedError('Usuário não encontrado');
        return user;
    }

    async listAll() {
        const users = await this.userRepository.findAll();
        return users
    }
};