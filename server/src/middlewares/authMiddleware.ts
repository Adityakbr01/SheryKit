import { type Request, type Response, type NextFunction } from "express";
import { AppError } from "@/errors/appError.js";
import { ERRORS } from "@/errors/error.constants.js";
import { verifyToken } from "@/utils/auth.js";
import { findUserById } from "@/modules/auth/auth.repository.js";
import { asyncHandler } from "@/utils/asyncHandler.js";
import { Permission } from "@/modules/rbac/models/permission.model.js";
import { RolePermission } from "@/modules/rbac/models/rolePermission.model.js";

export const protect = asyncHandler(async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        token = req.headers.authorization.split(" ")[1];
    } else if (req.cookies && req.cookies.token) {
        token = req.cookies.token;
    }

    if (!token) {
        return next(new AppError(ERRORS.UNAUTHORIZED));
    }

    const decoded = verifyToken(token);

    if (!decoded) {
        return next(new AppError(ERRORS.INVALID_TOKEN));
    }

    const user = await findUserById(decoded.id);

    if (!user) {
        return next(new AppError(ERRORS.USER_NOT_FOUND));
    }

    req.user = user;
    next();
});

export const authorize = (...allowedRoles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user || !req.user.roles) {
            return next(
                new AppError(ERRORS.UNAUTHORIZED)
            );
        }

        // Check if user has any of the allowed roles
        // Assuming user.roles is populated
        const userRoles = req.user.roles;
        const hasRole = userRoles.some((role: any) => allowedRoles.includes(role.slug));

        if (!hasRole) {
            return next(
                new AppError({
                    message: "User role is not authorized to access this route",
                    statusCode: 403,
                    code: "FORBIDDEN",
                })
            );
        }

        next();
    };
};

export const checkPermission = (requiredPermissionSlug: string) => {
    return asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
        if (!req.user || !req.user.roles) {
            return next(new AppError(ERRORS.UNAUTHORIZED));
        }

        const userRoles = req.user.roles;
        const roleIds = userRoles.map((r: any) => r._id);

        // 1. Find the permission ID for the slug
        const permission = await Permission.findOne({ slug: requiredPermissionSlug });

        if (!permission) {
            console.error(`Permission '${requiredPermissionSlug}' not found in DB`);
            return next(new AppError({
                message: "Permission denied (System Error)",
                statusCode: 403,
                code: "FORBIDDEN"
            }));
        }

        // 2. Check if any of user's roles has this permission
        const rolePermission = await RolePermission.findOne({
            role: { $in: roleIds },
            permission: permission._id
        });

        if (!rolePermission) {
            return next(
                new AppError({
                    message: "You do not have permission to perform this action",
                    statusCode: 403,
                    code: "FORBIDDEN",
                })
            );
        }

        next();
    });
};
