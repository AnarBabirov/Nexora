import Task from "./task.model.js";
import { TaskDTO } from "../dto/task.DTO.js";
import type { ITask } from "./task.model.js";
import User from "../user/user.model.js";
import Project from "../projects/projects.model.js";
import { AppError } from "../utils/AppError.js";

export type CreateTaskInput = Pick<ITask, "title" | "description" | "priority" | "dueDate"> & {
    assignedTo?: string | null;
};

export type UpdateTaskInput = Partial<Pick<ITask, "title" | "description">>;

export type AssignTaskInput = {
    assignedTo: string;
};

export interface StatusInput {
    status: "todo" | "in-progress" | "completed" | "cancelled";
}

export class TaskService {

    async createTask(userid: string, projectid: string, data: CreateTaskInput): Promise<TaskDTO> {

        const user = await User.findById(userid);

        if (!user) {
            throw new AppError("User not found", 404);
        }

        const project = await Project.findOne({
            _id: projectid,
            $or: [{ owner: userid }, { members: userid }]
        });

        if (!project) {
            throw new AppError("You are not a member or owner of this project", 403);
        }

        if (data.assignedTo) {
            const assignedUser = await Project.findOne({
                _id: projectid,
                $or: [
                    { owner: data.assignedTo },
                    { members: data.assignedTo }
                ]
            });

            if (!assignedUser) {
                throw new AppError("Assigned user is not a member of this project", 403);
            }
        }

        const task = await Task.create({
            title: data.title,
            description: data.description,
            project: projectid,
            createdBy: userid,
            assignedTo: data.assignedTo ?? null,
            priority: data.priority,
            dueDate: data.dueDate ?? null
        });

        return new TaskDTO(task);
    }

    async getTasksByProject(userid: string, projectid: string): Promise<TaskDTO[]> {

        const user = await User.findById(userid);

        if (!user) {
            throw new AppError("User not found", 404);
        }

        const project = await Project.findOne({
            _id: projectid,
            $or: [{ owner: userid }, { members: userid }]
        });

        if (!project) {
            throw new AppError("You are not a member or owner of this project", 403);
        }

        const tasks = await Task.find({ project: projectid });

        return tasks.map(task => new TaskDTO(task));
    }

    async getTasksById(userid: string, projectid: string, taskid: string): Promise<TaskDTO> {

        const user = await User.findById(userid);

        if (!user) {
            throw new AppError("User not found", 404);
        }

        const project = await Project.findOne({
            _id: projectid,
            $or: [{ owner: userid }, { members: userid }]
        });

        if (!project) {
            throw new AppError("You are not a member or owner of this project", 403);
        }

        const task = await Task.findOne({
            _id: taskid,
            project: projectid
        });

        if (!task) {
            throw new AppError("Task not found", 404);
        }

        return new TaskDTO(task);
    }

    async updateTask(userid: string, projectid: string, taskid: string, data: UpdateTaskInput): Promise<TaskDTO> {

        const user = await User.findById(userid);

        if (!user) {
            throw new AppError("User not found", 404);
        }

        const project = await Project.findOne({
            _id: projectid,
            $or: [{ owner: userid }, { members: userid }]
        });

        if (!project) {
            throw new AppError("You are not a member or owner of this project", 403);
        }

        const task = await Task.findOneAndUpdate(
            { _id: taskid, project: projectid },
            { $set: { ...data } },
            { returnDocument: "after", runValidators: true }
        );

        if (!task) {
            throw new AppError("Task not found", 404);
        }

        return new TaskDTO(task);
    }

    async deleteTask(userid: string, projectid: string, taskid: string): Promise<string> {

        const user = await User.findById(userid);

        if (!user) {
            throw new AppError("User not found", 404);
        }

        const project = await Project.findOne({
            _id: projectid,
            owner: userid
        });

        if (!project) {
            throw new AppError("You are not owner of this project", 403);
        }

        const task = await Task.findOneAndDelete({
            _id: taskid,
            project: projectid
        });

        if (!task) {
            throw new AppError("Task not found", 404);
        }

        return "Task is removed successfully!";
    }

    async assignTask(userid: string, projectid: string, taskid: string, data: AssignTaskInput): Promise<TaskDTO> {

        const user = await User.findById(userid);

        if (!user) {
            throw new AppError("User not found", 404);
        }

        const project = await Project.findOne({
            _id: projectid,
            owner: userid
        });

        if (!project) {
            throw new AppError("You are not owner of this project", 403);
        }

        const task = await Task.findOne({
            _id: taskid,
            project: projectid
        });

        if (!task) {
            throw new AppError("Task not found", 404);
        }

        const assignedUser = await Project.findOne({
            _id: projectid,
            $or: [
                { owner: data.assignedTo },
                { members: data.assignedTo }
            ]
        });

        if (!assignedUser) {
            throw new AppError("Assigned user is not a member of this project", 403);
        }

        const updatedTask = await Task.findOneAndUpdate(
            { _id: taskid, project: projectid },
            { $set: { assignedTo: data.assignedTo } },
            { returnDocument: "after", runValidators: true }
        );

        if (!updatedTask) {
            throw new AppError("Failed to assign task", 404);
        }

        return new TaskDTO(updatedTask);
    }

    async updateTaskStatus(userid: string, projectid: string, taskid: string, status: StatusInput): Promise<TaskDTO> {

        const user = await User.findById(userid);

        if (!user) {
            throw new AppError("User not found", 404);
        }

        const project = await Project.findOne({
            _id: projectid,
            $or: [{ owner: userid }, { members: userid }]
        });

        if (!project) {
            throw new AppError("You are not a member or owner of this project", 403);
        }

        const task = await Task.findOneAndUpdate(
            { _id: taskid, project: projectid },
            { $set: { status: status.status } },
            { returnDocument: "after", runValidators: true }
        );

        if (!task) {
            throw new AppError("Task not found", 404);
        }

        return new TaskDTO(task);
    }
}
