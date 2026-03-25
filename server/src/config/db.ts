import { logger } from "@/utils/logger.js";
import mongoose from "mongoose";
import { env } from "./env.js";

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(env.MONGO_URI);
        logger.info(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        logger.error("❌ MongoDB connection failed:", error);
        process.exit(1);
    }
};
