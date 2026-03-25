import { connectDB } from "@/config/db.js";
import { Permission } from "@/modules/rbac/models/permission.model.js";
import { Role } from "@/modules/rbac/models/role.model.js";
import { RolePermission } from "@/modules/rbac/models/rolePermission.model.js";
import { DEFAULT_ROLE_PERMISSIONS, PERMISSIONS, ROLES } from "@/modules/rbac/rbac.constants.js";
import { logger } from "@/utils/logger.js";
import { type Types } from "mongoose";

const initializePermissions = async () => {
    logger.info("🔄 Syncing permissions...");

    const permissionMap = new Map<string, Types.ObjectId>();

    for (const permissionSlug of Object.values(PERMISSIONS)) {
        const [module, action] = permissionSlug.split(":");

        const permission = await Permission.findOneAndUpdate(
            { slug: permissionSlug },
            {
                name: `${action.toUpperCase()} ${module.toUpperCase()}`,
                slug: permissionSlug,
                module: module,
                description: `Allow to ${action} ${module}`,
            },
            { upsert: true, returnDocument: "after" }
        );
        if (permission) {
            permissionMap.set(permissionSlug, permission._id as Types.ObjectId);
        }
    }

    logger.info("✅ Permissions synched.");
    return permissionMap;
};

const initializeRoles = async () => {
    logger.info("🔄 Syncing roles...");

    const roleMap = new Map<string, Types.ObjectId>();

    for (const roleSlug of Object.values(ROLES)) {
        const role = await Role.findOneAndUpdate(
            { slug: roleSlug },
            {
                name: roleSlug.charAt(0).toUpperCase() + roleSlug.slice(1), // Capitalize
                slug: roleSlug,
                isSystem: true,
                description: `Default system role for ${roleSlug}`,
            },
            { upsert: true, returnDocument: "after" }
        );
        if (role) {
            roleMap.set(roleSlug, role._id as Types.ObjectId);
        }
    }

    return roleMap;
};

const assignPermissionsToRoles = async (roleMap: Map<string, Types.ObjectId>, permissionMap: Map<string, Types.ObjectId>) => {
    logger.info("🔄 Assigning default permissions to roles...");

    // Iterate through defined defaults
    // Type assertion to iterate over keys of DEFAULT_ROLE_PERMISSIONS safely
    for (const roleSlug of Object.keys(DEFAULT_ROLE_PERMISSIONS) as Array<keyof typeof DEFAULT_ROLE_PERMISSIONS>) {
        const roleId = roleMap.get(roleSlug);
        if (!roleId) {
            logger.warn(`⚠️ Role ${roleSlug} not found in DB map, skipping assignment.`);
            continue;
        }

        const permissionSlugs = DEFAULT_ROLE_PERMISSIONS[roleSlug];

        for (const permSlug of permissionSlugs) {
            const permId = permissionMap.get(permSlug);

            if (!permId) {
                logger.warn(`⚠️ Permission ${permSlug} not found in DB map, skipping.`);
                continue;
            }

            await RolePermission.findOneAndUpdate(
                { role: roleId, permission: permId },
                { role: roleId, permission: permId },
                { upsert: true, returnDocument: "after" }
            );
        }
    }

    logger.info("✅ Roles & Permissions initialized.");
};

export const initRBAC = async () => {
    try {
        await connectDB();
        const permissionMap = await initializePermissions();
        const roleMap = await initializeRoles();
        await assignPermissionsToRoles(roleMap, permissionMap);
        logger.info("🛡️ RBAC System Initialized Successfully");
        process.exit(0);
    } catch (error) {
        logger.error("❌ RBAC Initialization Failed:", error);
        process.exit(1);
    }
};

// Execute
initRBAC();
