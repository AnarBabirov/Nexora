import Notification from "./notification.model.js";
import User from "../user/user.model.js";
import Task from "../tasks/task.model.js";
import Project from "../projects/projects.model.js";
import { NotificationResponseDTO } from "../dto/notification.Dto.js";
import type { CreateNotificationInput } from "../dto/notification.Dto.js";
import { AppError } from "../utils/AppError.js";
export interface MarkAllNotificationsResponseDTO {
    matchedCount: number;
    modifiedCount: number;
}

export class NotificationService {
    async createNotification(data: CreateNotificationInput): Promise<NotificationResponseDTO> {
        const recipient = await User.findById(data.recipient);
        const sender = await User.findById(data.sender);
        const project = await Project.findOne({_id:data.project,$or:[
            {owner:data.sender},
            {members:data.sender}
        ]});


        if (!recipient) {
            throw new AppError("User not found", 404)
        }
        if (!sender) {
            throw new AppError("User not found", 404)
        }
        if (!project) {
            throw new AppError("Project not found or you don't have access", 404)
        }
        if (data.task) {
            const task = await Task.findOne({
                _id: data.task,
                project: data.project
            });

            if (!task) {
                throw new AppError("Task not found in this project", 404);
            }
        }

        const createNotification = await Notification.create(data);

        return new NotificationResponseDTO(createNotification)
    }
    async getYourNotification(userid: string): Promise<NotificationResponseDTO[]> {

        const getNot = await Notification.find({ recipient: userid }).sort({ createdAt: -1 });
        return getNot.map(e => new NotificationResponseDTO(e))



    }
    async markNotificationAsRead(userid: string, notificationid: string): Promise<NotificationResponseDTO> {

        const change = await Notification.findOneAndUpdate({ _id: notificationid, recipient: userid }, {
            $set: { isRead: true }

        }, { returnDocument: "after", runValidators: true })
        if (!change) {
            throw new AppError("Notification not found.", 404)
        }

        return new NotificationResponseDTO(change);
    }
    async markAllNotificationAsRead(userid: string): Promise<MarkAllNotificationsResponseDTO> {

        const changeAll = await Notification.updateMany(
            { recipient: userid },
            { $set: { isRead: true } },
            { runValidators: true }
        );
        return {
            matchedCount: changeAll.matchedCount,
            modifiedCount: changeAll.modifiedCount
        };
    }
    async deleteNotification(userid: string, notificationid: string): Promise<string> {

        const del = await Notification.findOneAndDelete({ recipient: userid, _id: notificationid });
        if (!del) {
            throw new AppError("Failed to delete notification", 404)
        }
        return "Notification has been deleted successfully!"

    }



}