import { z } from 'zod';

export const exampleCategorySchema = z.enum(['guide', 'component', 'architecture']);

export const createExampleSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Tiêu đề cần ít nhất 3 ký tự.')
    .max(80, 'Tiêu đề tối đa 80 ký tự.'),
  summary: z
    .string()
    .trim()
    .min(10, 'Mô tả cần ít nhất 10 ký tự.')
    .max(240, 'Mô tả tối đa 240 ký tự.'),
  category: exampleCategorySchema,
});

export const exampleItemSchema = createExampleSchema.extend({
  id: z.string().min(1),
  createdAt: z.string().min(1),
});

export type CreateExampleSchema = z.infer<typeof createExampleSchema>;
