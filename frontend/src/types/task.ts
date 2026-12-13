export interface TaskResponse {
    title: string;
    description: string;
    project: string;
    createdBy: string;
    assignedTo: string | null;
    status: "todo" | "in-progress" | "completed" | "cancelled";
    priority: "low" | "medium" | "high" | "urgent";
    dueDate?: string | null;
}
export type CreateTaskInput = Pick<TaskResponse, "title" | "description" | "priority" | "dueDate"> & {
    assignedTo?: string | null;
};
export type UpdateTaskInput = Partial<Pick<TaskResponse, "title" | "description">>;

export type AssignTaskInput = {
    assignedTo: string;
};

export interface StatusInput {
    status: "todo" | "in-progress" | "completed" | "cancelled";
}
export interface TaskResponseDTO{
    message:string,
    task:TaskResponse
}
export interface UpdateTaskResponseDTO{
    message:string,
    updatedTask:TaskResponse
}
export interface TasksResponseDTO{
    message:string,
    tasks:TaskResponse[]
}
export interface DeleteTaskResponseDTO {
    message: string;
}
export interface AssignTaskResponseDTO{
    message:string,
    assignedTask:TaskResponse
}
export interface StatusTaskResponseDTO{
    message:string,
    updatedStatus:TaskResponse
}