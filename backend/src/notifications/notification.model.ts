import mongoose, { Types } from "mongoose";
import { Schema } from "mongoose";

interface INotification {
    recipient: Types.ObjectId,
    sender: Types.ObjectId,
    project: Types.ObjectId,
    task: Types.ObjectId | null;
    type: "project_invitation" | "task_assigned" | "new_comment" | "task_updated";
    message: string,
    isRead: boolean,
    createdAt: Date,
    updatedAt: Date

}

const notificationSchema = new Schema<INotification>({
    recipient: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true

    }, sender: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true

    },
    project: {
        type: Schema.Types.ObjectId,
        ref: "Project",
        required: true

    },
    task: {
        type: Schema.Types.ObjectId,
        ref: "Task",
        default: null

    },
    type: {
        type: String,
        enum: ["project_invitation", "task_assigned", "new_comment", "task_updated"],
        required: true
    },
    message: {
        type: String,
        required: true,
        trim: true
    },
    isRead: {
        type: Boolean,
        default: false
    }






}, { timestamps: true, collection: "notifications" })

const Notification = mongoose.model<INotification>("Notification", notificationSchema);
export default Notification;