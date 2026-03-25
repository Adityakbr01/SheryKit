
import { env } from "@/config/env.js";
import cors from "cors";

const getCorsOptions = (): cors.CorsOptions => {
    const allowedOrigins = env.CORS_ORIGIN.split(",").map((o) => o.trim());

    return {
        origin: (origin, callback) => {
            // Allow requests with no origin (like mobile apps, curl, or Postman)
            if (!origin) return callback(null, true);

            // Allow all origins if configured (e.g. development)
            if (env.CORS_ORIGIN === "*") return callback(null, true);

            if (allowedOrigins.indexOf(origin) !== -1) {
                callback(null, true);
            } else {
                const msg = "The CORS policy for this site does not allow access from the specified Origin.";
                callback(new Error(msg), false);
            }
        },
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    };
};

export const corsMiddleware = cors(getCorsOptions());