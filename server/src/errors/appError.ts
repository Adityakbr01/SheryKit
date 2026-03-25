type ErrorType = {
    message: string;
    statusCode: number;
    code: string;
};

export class AppError extends Error {
    statusCode: number;
    code: string;
    isOperational: boolean;

    constructor(error: ErrorType) {
        super(error.message);

        this.statusCode = error.statusCode;
        this.code = error.code;
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}