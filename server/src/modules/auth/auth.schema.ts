import { z } from "zod";

export const registerSchema = z.object({
    body: z.object({
        name: z.string().min(2, "Name must be at least 2 characters"),
        email: z.string().email("Invalid email address"),
        password: z.string().min(6, "Password must be at least 6 characters"),
    }),
});

export const loginSchema = z.object({
    body: z.object({
        email: z.string().email("Invalid email address"),
        password: z.string().min(1, "Password is required"),
    }),
});

export const oauthSchema = z.object({
    body: z.object({
        provider: z.enum(["google", "github"]),
        idToken: z.string().optional(), // For Google
        code: z.string().optional(), // For GitHub
    }),
});
