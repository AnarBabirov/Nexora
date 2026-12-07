import { TaskService } from "./task.service.js";
import type { Response, Request } from "express";
import type { CreateTaskInput } from "./task.service.js"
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



}
