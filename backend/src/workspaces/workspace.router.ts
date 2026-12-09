import { WorkspaceController } from "./workspace.controller.js";
import { AuthMiddleWare } from "../middlewares/authMiddleWare.js";
import { Router } from "express";
const workspaceController= new WorkspaceController();
const workspaceRouter=Router();

workspaceRouter.post("/create",AuthMiddleWare,workspaceController.createWorkspace);
workspaceRouter.get("/my",AuthMiddleWare,workspaceController.getMyWorkspaces);
workspaceRouter.get("/:workspaceid",AuthMiddleWare,workspaceController.getWorkspaceById);
workspaceRouter.patch("/:workspaceid/update",AuthMiddleWare,workspaceController.updateWorkspace);
workspaceRouter.delete("/:workspaceid/delete",AuthMiddleWare,workspaceController.deleteWorkspace);
workspaceRouter.put("/:workspaceid/add",AuthMiddleWare,workspaceController.addMember);
workspaceRouter.delete("/:workspaceid/remove",AuthMiddleWare,workspaceController.removeMember);
export default workspaceRouter;