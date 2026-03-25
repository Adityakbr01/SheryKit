export const ROLES = {
    ADMIN: "admin",
    USER: "user",
    MANAGER: "manager",
} as const;

export const PERMISSIONS = {
    // User Management
    USER_CREATE: "user:create",
    USER_READ: "user:read",
    USER_UPDATE: "user:update",
    USER_DELETE: "user:delete",

    // Role Management
    ROLE_CREATE: "role:create",
    ROLE_READ: "role:read",
    ROLE_UPDATE: "role:update",
    ROLE_DELETE: "role:delete",

    // Media/Assets
    MEDIA_UPLOAD: "media:upload",
    MEDIA_DELETE: "media:delete",
    MEDIA_READ: "media:read",
} as const;

export const DEFAULT_ROLE_PERMISSIONS = {
    [ROLES.ADMIN]: Object.values(PERMISSIONS),
    [ROLES.MANAGER]: [
        PERMISSIONS.USER_READ,
        PERMISSIONS.MEDIA_UPLOAD,
        PERMISSIONS.MEDIA_READ,
        PERMISSIONS.MEDIA_DELETE,
    ],
    [ROLES.USER]: [
        PERMISSIONS.MEDIA_READ,
        PERMISSIONS.MEDIA_UPLOAD, // Own media only usually
        PERMISSIONS.USER_READ, // Own profile
        PERMISSIONS.USER_UPDATE, // Own profile
    ],
};
