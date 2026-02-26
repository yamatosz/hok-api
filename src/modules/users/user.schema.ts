import z from "zod";

export const registerSchema = z.object({
    email: z.string().email('E-mail inválido'),
    username: z
        .string()
        .min(3, 'Username deve ter no mínimo 3 caracteres')
        .max(20, 'Username deve ter no máximo 20 caracteres')
        .regex(/^[a-zA-Z0-9)]+$/, 'Username só pode conter letras, números e _'),
    password: z
        .string()
        .min(8, 'Senha deve ter no mínimo 8 caracteres')
        .regex(/[A-Z]/, 'Senha deve ter ao menos uma letra maiúscula')
        .regex(/[0-9]/, 'Senha deve ter ao menos um número')
});

export const loginSchema = z.object({
    email: z.string().email('E-mail inválido'),
    password: z.string().min(1, 'Senha obrigatória')
});

export const refreshTokenSchema = z.object({
    refreshToken: z.string().min(1, 'Refresh token obrigatório')
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type refreshTokenInput = z.infer<typeof refreshTokenSchema>;