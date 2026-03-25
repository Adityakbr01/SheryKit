import { z } from "zod";
import dotenv from "dotenv";

dotenv.config();

const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),

    PORT: z.string().default("5000"),
    CORS_ORIGIN: z.string().default("*"),

    // Database
    MONGO_URI: z.string().min(1, "MONGO_URI is required"),

    // JWT
    JWT_SECRET: z.string().min(6, "JWT_SECRET must be at least 6 chars"),

    // OAuth
    GOOGLE_CLIENT_ID: z.string().min(1).default("test"),
    GOOGLE_CLIENT_SECRET: z.string().min(1).default("test"),
    GOOGLE_CALLBACK_URL: z.string().default("/api/v1/auth/google/callback"),

    GITHUB_CLIENT_ID: z.string().min(1).default("test"),
    GITHUB_CLIENT_SECRET: z.string().min(1).default("test"),
    GITHUB_CALLBACK_URL: z.string().default("/api/v1/auth/github/callback"),

    // AWS
    AWS_ACCESS_KEY_ID: z.string().min(1).optional(),
    AWS_SECRET_ACCESS_KEY: z.string().min(1).optional(),
    AWS_REGION: z.string().default("ap-south-1"),
    AWS_BUCKET_NAME: z.string().min(1),

    // Redis (BullMQ)
    REDIS_HOST: z.string().default("127.0.0.1"),
    REDIS_PORT: z.string().default("6379"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    console.error("❌ Invalid environment variables:");
    console.error(parsed.error.format());
    process.exit(1);
}

export const env = parsed.data;