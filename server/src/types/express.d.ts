import { IUserPopulated } from "@/modules/user/user.types.js";

declare global {
    namespace Express {
        interface Request {
            requestId?: string;
        }

        interface User extends IUserPopulated { }
    }
}