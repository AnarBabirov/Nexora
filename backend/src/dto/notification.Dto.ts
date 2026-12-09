import type { Types } from "mongoose";

export type NotificationType = "project_invitation" | "task_assigned" | "new_comment" | "task_updated";
export interface NotificationDTO {
    _id: Types.ObjectId;
    recipient: Types.ObjectId;
    sender: Types.ObjectId;
    project: Types.ObjectId;
    task: Types.ObjectId | null;
    type: NotificationType;
    message: string;
    isRead: boolean;
    createdAt: Date;
}
export type CreateNotificationInput = Omit<
    NotificationDTO,
    "_id" | "isRead" | "createdAt"
>;


export class NotificationResponseDTO {
    _id: string;
    recipient: string;
    sender: string;
    project: string;
    task: string | null;
    type: NotificationType;
    message: string;
    isRead: boolean;
    createdAt: Date;

    constructor(notification: NotificationDTO) {
        this._id = notification._id.toString();
        this.recipient = notification.recipient.toString();
        this.sender = notification.sender.toString();
        this.project = notification.project.toString();
        this.task = notification.task?.toString() ?? null;
        this.type = notification.type;
        this.message = notification.message;
        this.isRead = notification.isRead;
        this.createdAt = notification.createdAt;


    }
}
