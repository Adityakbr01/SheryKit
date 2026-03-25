import mongoose, { Schema, Document } from "mongoose";

export interface IRolePermission extends Document {
    role: mongoose.Types.ObjectId;
    permission: mongoose.Types.ObjectId;
    grantedBy?: mongoose.Types.ObjectId; // User who granted this permission
    createdAt: Date;
    updatedAt: Date;
}

const rolePermissionSchema = new Schema<IRolePermission>(
    {
        role: {
            type: Schema.Types.ObjectId,
            ref: "Role",
            required: true,
        },
        permission: {
            type: Schema.Types.ObjectId,
            ref: "Permission",
            required: true,
        },
        grantedBy: {
            type: Schema.Types.ObjectId,
            ref: "User",
        },
    },
    {
        timestamps: true,
    }
);

// Prevent duplicate permissions for the same role
rolePermissionSchema.index({ role: 1, permission: 1 }, { unique: true });

export const RolePermission = mongoose.model<IRolePermission>("RolePermission", rolePermissionSchema);
