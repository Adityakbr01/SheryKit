import type { Request, Response, NextFunction } from "express";
import { AppError } from "./appError.js";
import { ERRORS } from "./error.constants.js";
import { log } from "@/utils/logger.js";
import { env } from "@/config/env.js";

export const errorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    let error = err;

    // 🧠 ZOD ERROR
    if (error.name === "ZodError") {
        const message = error.errors
            .map((e: any) => `${e.path.join(".")}: ${e.message}`)
            .join(", ");

        error = new AppError({
            ...ERRORS.VALIDATION_ERROR,
            message,
        });
    }

    // 🧠 MONGOOSE CAST ERROR (invalid ObjectId)
    else if (error.name === "CastError") {
        error = new AppError(ERRORS.INVALID_ID);
    }

    // 🧠 MONGOOSE DUPLICATE KEY
    else if (error.code === 11000) {
        const field = Object.keys(error.keyValue)[0];

        error = new AppError({
            ...ERRORS.DUPLICATE_FIELD,
            message: `${field} already exists`,
        });
    }

    // 🧠 JWT ERROR
    else if (error.name === "JsonWebTokenError") {
        error = new AppError(ERRORS.INVALID_TOKEN);
    }

    else if (error.name === "TokenExpiredError") {
        error = new AppError(ERRORS.TOKEN_EXPIRED);
    }

    // 🧠 NORMAL ERROR → convert
    else if (!(error instanceof AppError)) {
        log.error(error);

        error = new AppError(ERRORS.INTERNAL_SERVER_ERROR);
    }

    // 🔥 LOGGING
    log.error(error.message, {
        code: error.code,
        path: req.path,
        method: req.method,
        stack: error.stack,
    });

    // 🚀 RESPONSE
    if (env.NODE_ENV === "development") {
        res.json({
            success: false,
            message: error.message,
            errorCode: error.code,
            stack: error.stack,
        });
    } else {
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
            errorCode: error.code,
        });
    }
};