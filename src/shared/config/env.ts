import { z } from 'zod';

const envSchema = z.object({
    DATABASE_URL: z.url(),
    JWT_SECRET: z.string().min(16),
    JWT_REFRESH_SECRET: z.string().min(16),
    PORT: z.coerce.number().default(3000),
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development')
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
    console.error('Variáveis de ambiente inválidas: ');
    console.error(_env.error.flatten().fieldErrors);
    process.exit(1)
}

export const env = _env.data