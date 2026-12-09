import { AppError } from "../utils/AppError.js";
import { NotificationService } from "./notification.service.js";
import type { Request, Response } from "express";
export class NotificationController {
    notificationService = new NotificationService();
    createNotification = async (req: Request, res: Response) => {
        if (!req.user) {
            throw new AppError("User not found", 401)
        }
        const notification = await this.notificationService.createNotification({
            ...req.body,
            sender: req.user._id
        });
        res.status(201).json({
            message: "Notification has been created successfully!",
            notification
        })


    }
    getYourNotification = async (req: Request, res: Response) => {
        if (!req.user) {
            throw new AppError("User not found", 401)
        }
        const userid = req.user._id;

        const notification = await this.notificationService.getYourNotification(userid);
        res.status(200).json({
            message: "Notification has been retrieved successfully!",
            notification
        })


    }
    updateIsRead = async (req: Request<{ notificationid: string }>, res: Response) => {
        const { notificationid } = req.params;
        if (!req.user) {
            throw new AppError("User not found", 401)
        }
        const userid = req.user._id;

        const notification = await this.notificationService.markNotificationAsRead(userid, notificationid);
        res.status(200).json({
            message: "Notification marked as read successfully!",
            notification
        })


    }
    markAllNotificationAsRead = async (req: Request, res: Response) => {
        if (!req.user) {
            throw new AppError("User not found", 401)
        }
        const userid = req.user._id;

        const notification = await this.notificationService.markAllNotificationAsRead(userid);
        res.status(200).json({
            message: "All notifications marked as read successfully!",
            notification
        })


    }
    deleteNotification = async (req: Request<{ notificationid: string }>, res: Response) => {
        const { notificationid } = req.params
        if (!req.user) {
            throw new AppError("User not found", 401)
        }
        const userid = req.user._id;

        const notification = await this.notificationService.deleteNotification(userid, notificationid);
        res.status(200).json({
            message: notification

        })


    }




}