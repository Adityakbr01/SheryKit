import app from "@/app.js"; // using baseUrl resolution
import { env } from "./config/env.js";
import { logger } from "./utils/logger.js";
import { connectDB } from "./config/db.js";

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
    logger.error("UNCAUGHT EXCEPTION! 💥 Shutting down...");
    logger.error(err);
    process.exit(1);
});

// Connect to Database
connectDB();

const port = env.PORT || 5000;

const server = app.listen(port, () => {
    logger.info(`🚀 Server running on port ${port}`);
    logger.info(`Environment: ${env.NODE_ENV}`);
});

// Handle unhandled rejections
process.on("unhandledRejection", (err: any) => {
    logger.error("UNHANDLED REJECTION! 💥 Shutting down...");
    logger.error(err);
    server.close(() => {
        process.exit(1);
    });
});



