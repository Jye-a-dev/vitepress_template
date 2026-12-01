import { z } from 'zod';

const envSchema = z.object({
  VITE_APP_URL: z.url().default('http://localhost:5000'),
  VITE_API_BASE_URL: z.url().default('http://localhost:8000/api'),
});

export type AppEnv = z.infer<typeof envSchema>;

function parseEnv(): AppEnv {
  const rawEnv = {
    VITE_APP_URL: import.meta.env.VITE_APP_URL || undefined,
    VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL || undefined,
  };

  const parsed = envSchema.safeParse(rawEnv);

  if (!parsed.success) {
    const formatted = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`[env] Invalid environment variables: ${formatted}`);
  }

  return parsed.data;
}

export const env: AppEnv = parseEnv();
