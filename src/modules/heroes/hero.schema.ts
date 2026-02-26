import { z } from "zod";

export const createHeroSchema = z.object({
    externalId: z.string().min(1, 'externalId obrigatório'),
    name: z.string().min(1, 'Nome obrigatório'),
    roles: z.array(z.string()).min(1, 'Informe ao menos uma role'),
    description: z.string().optional(),
    imageUrl: z.url('URL inválida').optional()
});

export const updateHeroSchema = createHeroSchema.partial();

export type createHeroInput = z.infer<typeof createHeroSchema>;
export type updateHeroInput = z.infer<typeof updateHeroSchema>;