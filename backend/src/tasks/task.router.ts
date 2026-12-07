import { Router } from "express";
import { TaskController } from "./task.controller.js";
import { AuthMiddleWare } from "../middlewares/authMiddleWare.js";

const taskRouter=Router();
const taskController=new TaskController();


taskRouter.post("/create/:projectid",AuthMiddleWare,taskController.createTask);
taskRouter.get("/:projectid",AuthMiddleWare,taskController.getTasksByProject);
export default taskRouter;