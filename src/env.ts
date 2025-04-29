import { z } from 'zod';

const envSchema = z.object({
    NODE_ENV: z.enum(['dev', 'test', 'production']).default('dev'),
    PORT: z.coerce.number()
});

const createTaskSchema = z.object({
    title: z.string(),
    description: z.string(),
})


export const env = envSchema.parse(process.env);
export const createTask = createTaskSchema.parse(createTaskSchema);