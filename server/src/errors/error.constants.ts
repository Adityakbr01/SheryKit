export const ERRORS = {
    // Auth
    USER_NOT_FOUND: {
        message: "User not found",
        statusCode: 404,
        code: "USER_NOT_FOUND",
    },

    INVALID_CREDENTIALS: {
        message: "Invalid email or password",
        statusCode: 401,
        code: "INVALID_CREDENTIALS",
    },

    UNAUTHORIZED: {
        message: "Unauthorized access",
        statusCode: 401,
        code: "UNAUTHORIZED",
    },

    TOKEN_EXPIRED: {
        message: "Session expired, please login again",
        statusCode: 401,
        code: "TOKEN_EXPIRED",
    },

    INVALID_TOKEN: {
        message: "Invalid token",
        statusCode: 401,
        code: "INVALID_TOKEN",
    },

    // Validation
    VALIDATION_ERROR: {
        message: "Validation failed",
        statusCode: 400,
        code: "VALIDATION_ERROR",
    },

    BAD_REQUEST: {
        message: "Bad request",
        statusCode: 400,
        code: "BAD_REQUEST",
    },

    DUPLICATE_EMAIL: {
        message: "Email already exists",
        statusCode: 400,
        code: "DUPLICATE_EMAIL",
    },

    // DB
    DUPLICATE_FIELD: {
        message: "Duplicate field value",
        statusCode: 400,
        code: "DUPLICATE_FIELD",
    },

    INVALID_ID: {
        message: "Invalid resource ID",
        statusCode: 400,
        code: "INVALID_ID",
    },

    // Default
    INTERNAL_SERVER_ERROR: {
        message: "Something went wrong",
        statusCode: 500,
        code: "INTERNAL_SERVER_ERROR",
    },
} as const;