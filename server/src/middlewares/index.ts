import type { Application } from "express";

import { helmetMiddleware } from "./helmet.js";
import { corsMiddleware } from "./cors.js";
import { jsonMiddleware } from "./json.js";
import { rateLimitMiddleware } from "./rateLimit.js";
import { requestLogger } from "./requestLogger.js";
import { requestContextMiddleware } from "./requestContext.js";
import { requestIdMiddleware } from "./requestId.js";

export const registerMiddlewares = (app: Application) => {

    // 🆔 Request ID
    app.use(requestIdMiddleware);
    app.use(requestContextMiddleware);

    // 🔒 Security
    app.use(helmetMiddleware);

    // 🌐 CORS
    app.use(corsMiddleware);

    // 📦 Body parser
    app.use(jsonMiddleware);

    // 🚦 Rate limit
    app.use(rateLimitMiddleware);

    // 📊 Request logging
    app.use(requestLogger);
};