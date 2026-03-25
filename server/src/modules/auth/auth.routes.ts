import passport from "@/config/passport.js";
import { protect } from "@/middlewares/authMiddleware.js";
import express from "express";
import { z } from "zod";
import { getMe, login, logout, oauthCallback, register } from "./auth.controller.js";
import { loginSchema, registerSchema } from "./auth.schema.js";

const router = express.Router();

const validate = (schema: z.ZodSchema<any>) => (req: any, res: any, next: any) => {
    try {
        schema.parse({
            body: req.body,
            params: req.params,
            query: req.query,
        });
        next();
    } catch (error) {
        next(error);
    }
};

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

// OAuth Routes
// 1. Google
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"], session: false }));
router.get(
    "/google/callback",
    passport.authenticate("google", { session: false, failureRedirect: "/login" }),
    oauthCallback
);

// 2. GitHub
router.get("/github", passport.authenticate("github", { scope: ["user:email"], session: false }));
router.get(
    "/github/callback",
    passport.authenticate("github", { session: false, failureRedirect: "/login" }),
    oauthCallback
);

// Protected routes
router.post("/logout", protect, logout);
router.get("/me", protect, getMe);

export default router;
