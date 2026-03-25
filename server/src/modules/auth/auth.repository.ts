import { User, type IUser } from "@/modules/user/user.model.js";
import { IUserPopulated } from "../user/user.types.js";

export const findUserByEmail = async (email: string): Promise<IUser | null> => {
    return await User.findOne({ email }).select("+password").populate("roles");
};

export const findUserById = async (
    id: string
): Promise<IUserPopulated | null> => {
    return await User.findById(id)
        .select("+password")
        .populate("roles")
        .lean() as unknown as IUserPopulated | null; // 🔥 IMPORTANT
};

export const createUser = async (userData: Partial<IUser>): Promise<IUser> => {
    return await User.create(userData);
};

export const findUserByProvider = async (
    provider: string,
    providerId: string
): Promise<IUser | null> => {
    return await User.findOne({ provider, providerId });
};
