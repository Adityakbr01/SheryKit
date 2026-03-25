import mongoose, { Schema, Document } from "mongoose";

export interface IRole extends Document {
    name: string;
    slug: string; // e.g. "super-admin"
    description?: string;
    isSystem: boolean; // Prevent deletion of system roles
    createdAt: Date;
    updatedAt: Date;
}

const roleSchema = new Schema<IRole>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            unique: true,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },
        description: {
            type: String,
            trim: true,
        },
        isSystem: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

export const Role = mongoose.model<IRole>("Role", roleSchema);
