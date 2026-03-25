import mongoose from "mongoose";
import { Permission } from "@/modules/rbac/models/permission.model.js";
import { Role } from "@/modules/rbac/models/role.model.js";
import { RolePermission } from "@/modules/rbac/models/rolePermission.model.js";
import { ROLES, PERMISSIONS, DEFAULT_ROLE_PERMISSIONS } from "@/modules/rbac/rbac.constants.js";
import { logger } from "@/utils/logger.js";
import { env } from "@/config/env.js";

const initializePermissions = async () => {
    logger.info("🔄 Syncing permissions...");

    for (const permissionSlug of Object.values(PERMISSIONS)) {
        const [module, action] = permissionSlug.split(":");

        await Permission.findOneAndUpdate(
            { slug: permissionSlug },
            {
                name: `${action.toUpperCase()} ${module.toUpperCase()}`,
                slug: permissionSlug,
                module: module,
                description: `Allow to ${action} ${module}`,
            },
            { upsert: true, new: true }
        );
    }

    logger.info("✅ Permissions synched.");
};

const initializeRoles = async () => {
    logger.info("🔄 Syncing roles...");

    const roleMap = new Map();

    for (const roleSlug of Object.values(ROLES)) {
        const role = await Role.findOneAndUpdate(
            { slug: roleSlug },
            {
                name: roleSlug.charAt(0).toUpperCase() + roleSlug.slice(1), // Capitalize
                slug: roleSlug,
                isSystem: true,
                description: `Default system role for ${roleSlug}`,
            },
            { upsert: true, new: true }
        );
        roleMap.set(roleSlug, role._id);
    }

    return roleMap;
};

const assignPermissionsToRoles = async (roleMap: Map<string, mongoose.Types.ObjectId>) => {
    logger.info("🔄 Assigning default permissions to roles...");

    for (const [roleSlug, permissions] of Object.entries(DEFAULT_ROLE_PERMISSIONS)) {
        const roleId = roleMap.get(roleSlug);
        if (!roleId) continue;

        // Find permission IDs
        const permissionDocs = await Permission.find({ slug: { $in: permissions } });
        const permissionIds = permissionDocs.map(p => p._id);

        for (const permissionId of permissionIds) {
            await RolePermission.findOneAndUpdate(
                { role: roleId, permission: permissionId },
                { role: roleId, permission: permissionId },
                { upsert: true }
            );
        }
    }

    logger.info("✅ Roles & Permissions initialized.");
};

export const initRBAC = async () => {
    try {
        await initializePermissions();
        const roleMap = await initializeRoles();
        await assignPermissionsToRoles(roleMap);
        logger.info("🛡️ RBAC System Initialized Successfully");
    } catch (error) {
        logger.error("❌ RBAC Initialization Failed:", error);
        throw error;
    }
};

// Standalone script execution if run directly
if (import.meta.main) {
    // This allows running: bun src/scripts/initRBAC.ts
    // Need to connect DB first if running standalone
    const { connectDB } = await import("@/config/db.js");
    await connectDB();
    await initRBAC();
    process.exit(0);
}
