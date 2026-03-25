import express from "express";
import { errorHandler } from "./errors/error.middleware.js";
import { registerMiddlewares } from "./middlewares/index.js";
import routes from "./routes/index.js";
import passport from "./config/passport.js";

const app = express();

// Middlewares
registerMiddlewares(app);

// Initialize Passport
app.use(passport.initialize());

// Routes
app.use("/api/v1", routes);


// Error handling middleware (should be after all routes and other middlewares)
app.use(errorHandler as any);

export default app;