import { createEnv } from "@t3-oss/env-nextjs";
import * as z from "zod";

export const env = createEnv({
  server: {
    API_URL: z.url().default("http://127.0.0.1:8000"),
  },
  experimental__runtimeEnv: process.env,
});
