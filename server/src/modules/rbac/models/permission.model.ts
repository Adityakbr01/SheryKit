import mongoose, { Schema, Document } from "mongoose";

export interface IPermission extends Document {
    name: string;
    slug: string; // e.g. "user:create"
    description?: string;
    module: string; // e.g. "user", "order"
    createdAt: Date;
    updatedAt: Date;
}

const permissionSchema = new Schema<IPermission>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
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
        module: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
        },
    },
    {
        timestamps: true,
    }
);

export const Permission = mongoose.model<IPermission>("Permission", permissionSchema);
