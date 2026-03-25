import { env } from "@/config/env.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const hashPassword = async (password: string): Promise<string> => {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
};

export const comparePassword = async (
    plain: string,
    hashed?: string
): Promise<boolean> => {
    if (!hashed) return false;
    return bcrypt.compare(plain, hashed);
};

export const signToken = (id: string): string => {
    return jwt.sign({ id }, env.JWT_SECRET, {
        expiresIn: "7d", // Default expiration
    });
};

export const verifyToken = (token: string): any => {
    try {
        return jwt.verify(token, env.JWT_SECRET);
    } catch (err) {
        return null;
    }
};
