import type { IAuthPayload } from "../middlewares/authMiddleWare.ts";
declare global {
    namespace Express {
        interface Request {
           user?: IAuthPayload;
        }
    }
}

export {};
