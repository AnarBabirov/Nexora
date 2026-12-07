import { Router } from "express";
import { ProjectController } from "./project.controller.js";
import { AuthMiddleWare } from "../middlewares/authMiddleWare.js";

const projectRouter=Router();
const projectController=new ProjectController();
projectRouter.post("/create",AuthMiddleWare,projectController.createProject);
projectRouter.get("/getMyProjects",AuthMiddleWare,projectController.getMyProjects);
projectRouter.get("/:projectid",AuthMiddleWare,projectController.getProjectById);
projectRouter.patch("/update/:projectid", AuthMiddleWare, projectController.updateProject);
projectRouter.delete("/delete/:projectid", AuthMiddleWare, projectController.deleteProject);

export default projectRouter;