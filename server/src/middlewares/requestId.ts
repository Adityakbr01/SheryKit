import type { Request, Response, NextFunction } from "express";
import { v4 as uuidv4 } from "uuid";

export const requestIdMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const requestId = uuidv4();

    // attach to request
    req.requestId = requestId;

    // also send in response header
    res.setHeader("x-request-id", requestId);

    next();
};