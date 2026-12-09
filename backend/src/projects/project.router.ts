import { Router } from "express";
import { ProjectController } from "./project.controller.js";
import { AuthMiddleWare } from "../middlewares/authMiddleWare.js";

const projectRouter = Router();
const projectController = new ProjectController();

projectRouter.post("/:workspaceid/create", AuthMiddleWare, projectController.createProject);
projectRouter.get("/:workspaceid/getMyProjects", AuthMiddleWare, projectController.getMyProjects);
projectRouter.get("/workspace/:workspaceid", AuthMiddleWare, projectController.getWorkspaceProjects);
projectRouter.get("/:workspaceid/:projectid", AuthMiddleWare, projectController.getProjectById);
projectRouter.patch("/:workspaceid/update/:projectid", AuthMiddleWare, projectController.updateProject);
projectRouter.delete("/:workspaceid/delete/:projectid", AuthMiddleWare, projectController.deleteProject);

export default projectRouter;

