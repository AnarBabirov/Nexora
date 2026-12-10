import { Router } from "express";
import { TaskController } from "./task.controller.js";
import { AuthMiddleWare } from "../middlewares/authMiddleWare.js";

const taskRouter=Router();
const taskController=new TaskController();


taskRouter.post("/create/:projectid",AuthMiddleWare,taskController.createTask);
taskRouter.get("/get/:taskid/:projectid",AuthMiddleWare,taskController.getTasksById);
taskRouter.patch("/update/:taskid/:projectid",AuthMiddleWare,taskController.updateTask);
taskRouter.delete("/delete/:taskid/:projectid",AuthMiddleWare,taskController.deleteTask);
taskRouter.patch("/assign/:taskid/:projectid", AuthMiddleWare, taskController.assignTask);
taskRouter.patch("/status/:taskid/:projectid", AuthMiddleWare, taskController.updateStatus);
taskRouter.get("/:projectid",AuthMiddleWare,taskController.getTasksByProject);

export default taskRouter;