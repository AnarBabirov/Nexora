import { TaskService } from "./task.service.js";
import type { Response, Request } from "express";
import type { CreateTaskInput, UpdateTaskInput, AssignTaskInput, StatusInput } from "./task.service.js"
import { AppError } from "../utils/AppError.js";
export class TaskController {
    taskService = new TaskService();

    createTask = async (req: Request<{ projectid: string }>, res: Response) => {
        const { projectid } = req.params;
        const data: CreateTaskInput = req.body;
        try {
            if (!req.user) {
                throw new AppError("User does not exist", 401)
            };
            const userid = req.user._id;
            const task = await this.taskService.createTask(userid, projectid, data);
            res.status(201).json({
                message: "Task has been created successfully!",
                task
            })

        }
        catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).send({
                    message: error.message
                });
            } else {
                res.status(500).send({
                    message: "Internal server error!"
                });
            }
        }
    }
    getTasksByProject = async (req: Request<{ projectid: string }>, res: Response) => {

        const { projectid } = req.params;
        try {
            if (!req.user) {
                throw new AppError("User does not exist", 401)
            };
            const userid = req.user._id;
            const tasks = await this.taskService.getTasksByProject(userid, projectid)
            res.status(200).json({
                message: "Task has been retrieved successfully!",
                tasks
            })



        } catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).send({
                    message: error.message
                });
            } else {
                res.status(500).send({
                    message: "Internal server error!"
                });
            }
        }

    }
    getTasksById = async (req: Request<{ taskid: string, projectid: string }>, res: Response) => {
        const { projectid } = req.params;
        const { taskid } = req.params;
        try {
            if (!req.user) {
                throw new AppError("User does not exist", 401)
            };
            const userid = req.user._id;
            const tasks = await this.taskService.getTasksById(userid, projectid, taskid)
            res.status(200).json({
                message: "Task has been retrieved successfully!",
                tasks
            })



        } catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).send({
                    message: error.message
                });
            } else {
                res.status(500).send({
                    message: "Internal server error!"
                });
            }
        }

    }
    updateTask = async (req: Request<{ taskid: string, projectid: string }>, res: Response) => {
        const { projectid } = req.params;
        const { taskid } = req.params;
        const data: UpdateTaskInput = req.body;
        try {
            if (!req.user) {
                throw new AppError("User does not exist", 401)
            };
            const userid = req.user._id;
            const updatedTasks = await this.taskService.updateTask(userid, projectid, taskid, data)
            res.status(200).json({
                message: "Task has been updated successfully!",
                updatedTasks
            })



        } catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).send({
                    message: error.message
                });
            } else {
                res.status(500).send({
                    message: "Internal server error!"
                });
            }
        }

    }
    deleteTask = async (req: Request<{ taskid: string, projectid: string }>, res: Response) => {
        const { projectid } = req.params;
        const { taskid } = req.params;
        try {
            if (!req.user) {
                throw new AppError("User does not exist", 401)
            };
            const userid = req.user._id;
            const deletedTask = await this.taskService.deleteTask(userid, projectid, taskid)
            res.status(200).json({
                message: deletedTask
            })



        } catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).send({
                    message: error.message
                });
            } else {
                res.status(500).send({
                    message: "Internal server error!"
                });
            }
        }

    }
    assignTask = async (req: Request<{ taskid: string, projectid: string }, {}, AssignTaskInput>, res: Response) => {
        const { projectid } = req.params;
        const { taskid } = req.params;
        const data = req.body;
        try {
            if (!req.user) {
                throw new AppError("User does not exist", 401)
            };
            const userid = req.user._id;
            const assignedTask = await this.taskService.assignTask(userid, projectid, taskid, data)
            res.status(200).json({
                message: "Task assigned successfully!",
                assignedTask
            })



        } catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).send({
                    message: error.message
                });
            } else {
                res.status(500).send({
                    message: "Internal server error!"
                });
            }
        }

    }
    updateStatus = async (req: Request<{ taskid: string, projectid: string }, {}, StatusInput>, res: Response) => {
        const { projectid } = req.params;
        const { taskid } = req.params;
        const status = req.body;
        try {
            if (!req.user) {
                throw new AppError("User does not exist", 401)
            };
            const userid = req.user._id;
            const updatedStatus = await this.taskService.updateTaskStatus(userid, projectid, taskid, status)
            res.status(200).json({
                message: "Status updated successfully!",
                updatedStatus
            })



        } catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).send({
                    message: error.message
                });
            } else {
                res.status(500).send({
                    message: "Internal server error!"
                });
            }
        }

    }



}
