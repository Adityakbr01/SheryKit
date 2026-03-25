import { AppError } from "@/errors/appError.js";
import { ERRORS } from "@/errors/error.constants.js";
import { Role } from "@/modules/rbac/models/role.model.js";
import { ROLES } from "@/modules/rbac/rbac.constants.js";
import { type IUser } from "@/modules/user/user.model.js";
import { comparePassword, hashPassword, signToken } from "@/utils/auth.js";
import {
    createUser,
    findUserByEmail,
    findUserByProvider
} from "./auth.repository.js";

export const registerService = async (
    userData: Partial<IUser>
): Promise<{ user: IUser; token: string }> => {
    const existingUser = await findUserByEmail(userData.email!);
    if (existingUser) {
        throw new AppError(ERRORS.DUPLICATE_EMAIL);
    }

    // Hash password
    if (userData.password) {
        userData.password = await hashPassword(userData.password);
    }

    // Assign default role 'user'
    const userRole = await Role.findOne({ slug: ROLES.USER });
    if (!userRole) {
        throw new AppError({
            message: "System roles are not initialized. Please contact support.",
            statusCode: 500,
            code: "INTERNAL_SERVER_ERROR"
        });
    }

    const user = await createUser({
        ...userData,
        roles: [userRole._id] as any, // Assign role ID
    });

    const token = signToken((user._id as unknown) as string);

    return { user, token };
};

export const loginService = async (
    email: string,
    ifPassword?: string
): Promise<{ user: IUser; token: string }> => {
    const user = await findUserByEmail(email);

    if (!user || !user.password) {
        throw new AppError(ERRORS.INVALID_CREDENTIALS);
    }

    const isMatch = await comparePassword(ifPassword!, user.password);
    if (!isMatch) {
        throw new AppError(ERRORS.INVALID_CREDENTIALS);
    }

    const token = signToken((user._id as unknown) as string);

    return { user, token };
};

export const oauthLoginService = async (
    provider: "google" | "github",
    providerId: string,
    email: string,
    name: string,
    avatar?: string
): Promise<{ user: IUser; token: string }> => {
    let user = await findUserByProvider(provider, providerId);

    if (!user) {
        // Check if email exists
        const existingUser = await findUserByEmail(email);
        if (existingUser) {
            // Link account (optional: separate flow often wanted, but auto-linking common for MVP)
            // For now, if local user exists, we might error or just return token.
            // Better: if provider matches, return. If not, error "Email taken".
            if (existingUser.provider !== provider) {
                throw new AppError({
                    statusCode: 400,
                    code: "EMAIL_ALREADY_EXISTS",
                    message: "Account with this email already exists via different method",
                });
            }
            user = existingUser;
        } else {
            // Get default role
            const userRole = await Role.findOne({ slug: ROLES.USER });
            if (!userRole) {
                throw new AppError({
                    message: "System roles are not initialized. Please contact support.",
                    statusCode: 500,
                    code: "INTERNAL_SERVER_ERROR"
                });
            }

            // Create new user
            user = await createUser({
                email,
                name,
                avatar,
                provider,
                providerId,
                roles: [userRole._id] as any,
            });
        }
    }

    const token = signToken((user._id as unknown) as string);
    return { user, token };
};
