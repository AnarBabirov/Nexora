import Task from "./task.model.js";
import { TaskDTO } from "../dto/task.DTO.js";
import type { ITask } from "./task.model.js";
import User from "../user/user.model.js";
import Project from "../projects/projects.model.js";
import { AppError } from "../utils/AppError.js";
export type CreateTaskInput = Pick<ITask, "title" | "description" | "priority" | "dueDate"> & {
    assignedTo?: string | null;
};
export type UpdateTaskInput = Partial<Pick<ITask, "title" | "description">>
export type AssignTaskInput = { assignedTo: string; };
export interface StatusInput { status: "todo" | "in-progress" | "completed" | "cancelled"; };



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

    async getTasksById(userid: string, projectid: string, taskid: string): Promise<TaskDTO> {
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
        const getIt = await Task.findOne({
            _id: taskid,
            project: projectid
        });
        if (!getIt) {
            throw new AppError("Failed to get tasks", 404)
        }
        return new TaskDTO(getIt);



    }
    async updateTask(userid: string, projectid: string, taskid: string, data: UpdateTaskInput): Promise<TaskDTO> {
        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User not found", 404)
        }
        const project = await Project.findOne({ _id: projectid, owner: userid })
        if (!project) {
            throw new AppError("You are not owner of a project", 403)
        }
        const updateData = { ...data }
        const upTask = await Task.findOneAndUpdate({ _id: taskid, project: projectid }, {

            $set: updateData


        }, { returnDocument: "after", runValidators: true })

        if (!upTask) {
            throw new AppError("Failed to update!", 404)
        }
        return new TaskDTO(upTask);

    }
    async deleteTask(userid: string, projectid: string, taskid: string): Promise<string> {
        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User not found", 404)
        }
        const project = await Project.findOne({ _id: projectid, owner: userid })
        if (!project) {
            throw new AppError("You are not owner of a project", 403)
        }

        const delTask = await Task.findOneAndDelete({ _id: taskid, project: projectid })
        if (!delTask) {
            throw new AppError("Failed to delete!", 404)
        }
        return "Task is removed successfully!"

    }
    async assignTask(userid: string, projectid: string, taskid: string, data: AssignTaskInput): Promise<TaskDTO> {
        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User not found", 404)
        }
        const project = await Project.findOne({ _id: projectid, owner: userid })
        if (!project) {
            throw new AppError("You are not owner of a project", 403)
        }

        const checkTask = await Task.findOne({ _id: taskid, project: projectid })
        if (!checkTask) {
            throw new AppError("Task does not exist!", 404)
        }
        const asign = await User.findById(data.assignedTo);
        if (!asign) {
            throw new AppError("Assigned user not found", 404)
        }
        const checkasign = await Project.findOne({
            _id: projectid, $or: [
                { owner: data.assignedTo },
                { members: data.assignedTo }
            ]
        })
        if (!checkasign) {
            throw new AppError("Assigned  not a member of a project", 403)
        }

        const updateAssign = await Task.findOneAndUpdate({ _id: taskid, project: projectid }, {
            $set: data
        }, { returnDocument: "after", runValidators: true })
        if (!updateAssign) {
            throw new AppError("Failed to update ", 404)
        }
        return new TaskDTO(updateAssign);

    }
    async updateTaskStatus(userid: string, projectid: string, taskid: string, status: StatusInput): Promise<TaskDTO> {
        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User not found", 404)
        }
        const project = await Project.findOne({ _id: projectid, owner: userid })
        if (!project) {
            throw new AppError("You are not owner of a project", 403)
        }
        const updateStatus = await Task.findOneAndUpdate({ _id: taskid, project: projectid }, {
            $set: { status: status.status }
        }, { returnDocument: "after", runValidators: true })

        if (!updateStatus) {
            throw new AppError("Failed to update status", 404)
        }
        return new TaskDTO(updateStatus);


    }
}