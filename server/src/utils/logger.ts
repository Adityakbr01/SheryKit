import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";
import { env } from "../config/env.js";
import { AsyncLocalStorage } from "node:async_hooks";

const { combine, timestamp, printf, colorize, errors, json } = winston.format;

// 🧠 Async context store (for requestId)
export const asyncLocalStorage = new AsyncLocalStorage<{
    requestId?: string;
}>();

// 🔑 Get requestId from context
const getRequestId = () => {
    const store = asyncLocalStorage.getStore();
    return store?.requestId || "no-req-id";
};

// 🖥️ Console format (dev only)
const consoleFormat = printf(({ level, message, timestamp, stack, ...meta }) => {
    const requestId = getRequestId();

    return `${timestamp} [${level}] [reqId:${requestId}]: ${stack || message
        } ${Object.keys(meta).length ? JSON.stringify(meta) : ""}`;
});

// 📦 Base format
const baseFormat = combine(
    timestamp(),
    errors({ stack: true })
);

// 🧠 Logger
export const logger = winston.createLogger({
    level: env.NODE_ENV === "production" ? "info" : "debug",
    format: baseFormat,
    defaultMeta: {
        service: "assets-store-api",
        env: env.NODE_ENV,
    },

    transports: [
        // 🖥️ Console (dev only)
        ...(env.NODE_ENV !== "production"
            ? [
                new winston.transports.Console({
                    format: combine(colorize(), consoleFormat),
                }),
            ]
            : []),

        // 📁 Error logs
        new DailyRotateFile({
            filename: "logs/error-%DATE%.log",
            datePattern: "YYYY-MM-DD",
            level: "error",
            maxSize: "10m",
            maxFiles: "14d",
            format: json(),
        }),

        // 📁 Combined logs
        new DailyRotateFile({
            filename: "logs/combined-%DATE%.log",
            datePattern: "YYYY-MM-DD",
            maxSize: "20m",
            maxFiles: "30d",
            format: json(),
        }),
    ],

    exitOnError: false,
});


// 🔥 Wrapper (with requestId auto attach)
export const log = {
    info: (msg: string, meta?: Record<string, any>) =>
        logger.info(msg, addMeta(meta)),

    error: (msg: string | Error, meta?: Record<string, any>) =>
        logger.error(
            msg instanceof Error ? msg.stack || msg.message : msg,
            addMeta(meta)
        ),

    warn: (msg: string, meta?: Record<string, any>) =>
        logger.warn(msg, addMeta(meta)),

    debug: (msg: string, meta?: Record<string, any>) =>
        logger.debug(msg, addMeta(meta)),
};


// 🔐 Sanitize + attach requestId
function addMeta(meta?: Record<string, any>) {
    const sanitized = sanitize(meta);

    return {
        ...sanitized,
        requestId: getRequestId(),
    };
}


// 🔐 Remove sensitive data
function sanitize(meta?: Record<string, any>) {
    if (!meta) return {};

    const clone = { ...meta };

    const sensitiveKeys = ["password", "token", "accessToken", "refreshToken"];

    for (const key of sensitiveKeys) {
        if (clone[key]) {
            clone[key] = "***";
        }
    }

    return clone;
}