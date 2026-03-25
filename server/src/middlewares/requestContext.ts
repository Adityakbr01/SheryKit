import type { Request, Response, NextFunction } from "express";
import { asyncLocalStorage } from "@/utils/logger.js";

export const requestContextMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    asyncLocalStorage.run(
        {
            requestId: req.requestId,
        },
        () => next()
    );
};