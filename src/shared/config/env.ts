import { z } from 'zod'

const booleanEnv = z
  .union([z.boolean(), z.string()])
  .optional()
  .transform((value) => value === true || value === 'true')

export const envSchema = z.object({
  GITHUB_TOKEN: z.string().optional(),
  APP_URL: z.string().url().default('http://localhost:3000'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  REPORT_CACHE_TTL_SECONDS: z.coerce.number().int().positive().default(21_600),
  BADGE_CACHE_TTL_SECONDS: z.coerce.number().int().positive().default(3_600),
  USE_MOCK_GITHUB: booleanEnv,
  DISABLE_CACHE: booleanEnv
})

export type AppEnv = z.infer<typeof envSchema> & {
  STACKSIGNAL_KV?: KVNamespace
}

export function parseEnv(env: unknown): AppEnv {
  return envSchema.passthrough().parse(env) as AppEnv
}
