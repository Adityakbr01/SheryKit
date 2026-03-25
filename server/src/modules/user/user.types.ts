import mongoose from "mongoose";
import { IUser } from "./user.model.js";

export type IUserPopulated = Omit<IUser, "roles"> & {
    roles: Array<{
        _id: mongoose.Types.ObjectId;
        slug: string;
        name?: string;
    }>;
};