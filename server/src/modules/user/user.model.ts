import mongoose from "mongoose";

export interface IUser extends mongoose.Document {
    name: string;
    email: string;
    password?: string;
    avatar?: string;
    roles: mongoose.Types.ObjectId[]; // Changed from role string to Role reference array
    provider: "local" | "google" | "github";
    providerId?: string;
    createdAt: Date;
    updatedAt: Date;
}

const userSchema = new mongoose.Schema<IUser>(
    {
        name: {
            type: String,
            required: [true, "Please provide your name"], // keeping validations
            trim: true,
            maxLength: [50, "Name cannot exceed 50 characters"],
        },
        email: {
            type: String,
            required: [true, "Please provide your email"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                "Please provide a valid email address",
            ],
        },
        password: {
            type: String,
            select: false,
            minlength: [6, "Password must be at least 6 characters"],
        },
        avatar: {
            type: String,
            default: "https://gravatar.com/avatar/?d=mp",
        },
        roles: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Role",
            },
        ],
        provider: {
            type: String,
            enum: ["local", "google", "github"],
            default: "local",
        },
        providerId: {
            type: String,
            select: false,
        },
    },
    {
        timestamps: true,
    }
);


export const User = mongoose.model<IUser>("User", userSchema);
