import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.url({
    protocol: /^https?$/,
    error: (issue) =>
      issue.input === undefined
        ? "Missing. Add it to .env.local (see .env.example)."
        : "Must be a full URL, e.g. http://localhost:3000",
  }),
});

const result = envSchema.safeParse({
  // Written out in full on purpose: Next.js only inlines NEXT_PUBLIC_ values
  // into browser code when it sees the exact text `process.env.NAME`.
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
});

if (!result.success) {
  throw new Error(
    `Invalid environment variables:\n${z.prettifyError(result.error)}`,
  );
}

export const env = result.data;
