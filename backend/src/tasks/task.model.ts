import mongoose, { Types } from "mongoose";
import { Schema } from "mongoose";
export interface ITask {
    title: string,
    description: string,
    project: Types.ObjectId,
    createdBy: Types.ObjectId,
    assignedTo: Types.ObjectId | null,
    status: "todo" | "in-progress" | "completed" | "cancelled",
    priority: "low" | "medium" | "high" | "urgent",
    dueDate?: Date | null;

}

const taskSchema = new Schema<ITask>({
    title: {
        type: String,
        required: true,
        trim: true
    }, description: {
        type: String,
        default: "",
        trim: true
    }, project: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "Project"
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    assignedTo: {
        type: Schema.Types.ObjectId,
        ref: "User",
        default: null
    },
    status: {
        type: String,
        enum: ["todo", "in-progress", "completed", "cancelled"],
        default: "todo"
    },
    priority: {
        type: String,
        enum: ["low", "medium", "high", "urgent"],
        default: "low"
    },
    dueDate: {
        type: Date,
        default: null

    }
}, { timestamps: true, collection: "task" });

const Task = mongoose.model<ITask>("Task", taskSchema);
export default Task;