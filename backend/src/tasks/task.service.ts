import Task from "./task.model.js";
import { TaskDTO } from "../dto/task.DTO.js";
import type { ITask } from "./task.model.js";
import User from "../user/user.model.js";
import Project from "../projects/projects.model.js";
import { AppError } from "../utils/AppError.js";
export type CreateTaskInput = Pick<ITask, "title" | "description" | "priority" | "dueDate"> & {
    assignedTo?: string | null;
};



export class TaskService {
    async createTask(userid: string, projectid: string, data: CreateTaskInput): Promise<TaskDTO> {
        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User not found", 404)
        }
        const proj = await Project.findOne({
            _id: projectid, $or: [
                { owner: userid },
                { members: userid }
            ]
        })
        if (!proj) {
            throw new AppError("You are not member or owner of a project", 403)
        }
        const task = await Task.create({
            title: data.title,
            description: data.description,
            project: projectid,
            createdBy: userid,
            assignedTo: data.assignedTo ?? null,
            priority: data.priority,
            dueDate: data.dueDate ?? null,

        });

        return new TaskDTO(task);


    }
    async getTasksByProject(userid: string, projectid: string): Promise<TaskDTO[]> {
        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User not found", 404)
        }
        const proj = await Project.findOne({
            _id: projectid, $or: [
                { owner: userid },
                { members: userid }
            ]
        })
        if (!proj) {
            throw new AppError("You are not member or owner of a project", 403)
        }
        const getTask = await Task.find({ project: projectid });
        return getTask.map(e => new TaskDTO(e));

    }




}