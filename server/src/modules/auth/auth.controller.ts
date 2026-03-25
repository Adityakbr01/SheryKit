import { type Request, type Response } from "express";
import { registerService, loginService, oauthLoginService } from "./auth.service.js";
import { AppResponse } from "@/response/appResponse.js";
import { asyncHandler } from "@/utils/asyncHandler.js";
import { AppError } from "@/errors/appError.js";
import { env } from "@/config/env.js";


export const register = asyncHandler(async (req: Request, res: Response) => {
    const { user, token } = await registerService(req.body);


    // Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;

    // Set cookie
    res.cookie("token", token, {
        httpOnly: true,
        secure: env.NODE_ENV === "production",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return AppResponse.success(
        res,
        { user: userResponse, token },
        "User registered successfully",
        201
    );
});

export const login = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const { user, token } = await loginService(email, password);

    const userResponse = user.toObject();
    delete userResponse.password;

    res.cookie("token", token, {
        httpOnly: true,
        secure: env.NODE_ENV === "production",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return AppResponse.success(res, { user: userResponse, token }, "Login successful");
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
    res.clearCookie("token");
    return AppResponse.success(res, null, "Logged out successfully");
});

export const oauthCallback = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user as any;

    if (!user || !user.token) {
        throw new AppError({
            message: "Authentication failed",
            statusCode: 401,
            code: "UNAUTHORIZED",
        });
    }

    // Set token cookie
    res.cookie("token", user.token, {
        httpOnly: true,
        secure: env.NODE_ENV === "production",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // Clean user object before sending
    const userResponse = { ...user };
    delete userResponse.token;
    delete userResponse.password;

    // Typically you'd redirect to frontend, e.g. /dashboard?token=...
    // res.redirect(`http://localhost:3000/auth/callback?token=${user.token}`);

    return AppResponse.success(res, { user: userResponse, token: user.token }, "OAuth Login successful");
});

export const getMe = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    if (!user) {
        throw new AppError({
            message: "Not authenticated",
            statusCode: 401,
            code: "UNAUTHORIZED"
        });
    }

    return AppResponse.success(res, { user }, "User profile fetched");
});
