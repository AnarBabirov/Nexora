import type { ITask } from "../tasks/task.model.js";

export interface TaskResponseDTO {
    title: string;
    description: string;
    project: string;
    createdBy: string;
    assignedTo: string | null;
    status: "todo" | "in-progress" | "completed" | "cancelled";
    priority: "low" | "medium" | "high" | "urgent";
    dueDate?: Date | null;
}

export class TaskDTO {
    title: string;
    description: string;
    project: string;
    createdBy: string;
    assignedTo: string | null;
    status: TaskResponseDTO["status"];
    priority: TaskResponseDTO["priority"];
    dueDate: Date | null | undefined;

   constructor(task: ITask) {
    this.title = task.title;
    this.description = task.description;
    this.project = task.project.toString();
    this.createdBy = task.createdBy.toString();
    this.assignedTo = task.assignedTo?.toString() ?? null;
    this.status = task.status;
    this.priority = task.priority;
    this.dueDate = task.dueDate;
}
}