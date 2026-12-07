import jwt from "jsonwebtoken";
import type { Response, Request, NextFunction } from "express";


export interface IAuthPayload {
    _id: string;
    role: "admin" | "user";
}


export function AuthMiddleWare(req: Request, res: Response, next: NextFunction): void {
    try {
        const authorization = req.headers.authorization;
        if (!authorization) {
            throw new Error("No access to this endpoint")
        }
        if (!authorization.startsWith("Bearer ")) {
            throw new Error("Invalid authorization format");
        }
        const token = authorization.split(" ")[1];
        if (!token) {
            throw new Error("Invalid authorization format");
        }
        const secret = process.env.MY_SECRET_KEY;
        if (!secret) {
            throw new Error("jwt is invalid!")
        }
        const decoded = jwt.verify(token, secret);
        if (typeof decoded === "string") {
            throw new Error("Invalid token payload");
        }

        if (
            typeof decoded._id !== "string" ||
            (decoded.role !== "admin" && decoded.role !== "user")
        ) {
            throw new Error("Invalid token payload");
        }
        const user: IAuthPayload = {
            _id: decoded._id,
            role: decoded.role
        };
        req.user = user;

        next();



    }
    catch (error) {
        if (error instanceof Error)
            console.log(error.message)
        res.status(401).json({
            message: "Unauthorized"
        });
    }

}
export function adminMiddleWare(req: Request, res: Response, next: NextFunction): void {
    if (!req.user) {
        res.status(401).send({
            message: "No user found"
        })
        return
    }
    if (req.user.role !== "admin") {
        res.status(403).send({
            message: "You are not admin!"
        })
        return
    }


    next();


}