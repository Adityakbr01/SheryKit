import { type Response } from "express";

type MetaType = {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
    [key: string]: any;
};

export class AppResponse {
    static success(
        res: Response,
        data: any = null,
        message: string = "Success",
        statusCode: number = 200,
        meta?: MetaType
    ) {
        return res.status(statusCode).json({
            success: true,
            message,
            data,
            ...(meta && { meta }), // only include if exists
        });
    }

    static created(
        res: Response,
        data: any = null,
        message: string = "Created"
    ) {
        return this.success(res, data, message, 201);
    }

    static noContent(res: Response) {
        return res.status(204).send();
    }

    // 🔥 Pagination helper (IMPORTANT)
    static paginated(
        res: Response,
        data: any[],
        total: number,
        page: number,
        limit: number,
        message: string = "Data fetched successfully"
    ) {
        const totalPages = Math.ceil(total / limit);

        const meta: MetaType = {
            page,
            limit,
            total,
            totalPages,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1,
        };

        return res.status(200).json({
            success: true,
            message,
            data,
            meta,
        });
    }
}