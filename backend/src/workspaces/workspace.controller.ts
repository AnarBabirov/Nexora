import { WorkspaceService } from "./workspace.service.js";
import type { Request, Response } from "express";
import { AppError } from "../utils/AppError.js";
import type { UpdateWorkspaceInput } from "./workspace.service.js";
export class WorkspaceController {
    workspaceService = new WorkspaceService();

    createWorkspace = async (req: Request, res: Response) => {
        const data = req.body;
        try {
            if (!req.user) {
                throw new AppError("user does not exist", 401)
            }
            const userid = req.user._id;
            const workspace = await this.workspaceService.createWorkspace(userid, data)
            res.status(201).json({
                message: "Workspace created successfully!",
                workspace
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
    getMyWorkspaces = async (req: Request, res: Response) => {
        try {
            if (!req.user) {
                throw new AppError("user does not exist", 401)
            }
            const userid = req.user._id;
            const workspaces= await this.workspaceService.getMyWorkspaces(userid)
            res.status(200).json({
                message: "Workspaces are retrieved successfully!",
                workspaces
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
    getWorkspaceById= async (req: Request<{workspaceid:string}>, res: Response) => {
        const {workspaceid}=req.params
        try {
            if (!req.user) {
                throw new AppError("user does not exist", 401)
            }
            const userid = req.user._id;
            const workspace= await this.workspaceService.getWorkspaceById(userid,workspaceid)
            res.status(200).json({
                message: "Workspaces are retrieved successfully!",
                workspace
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
 updateWorkspace= async (req: Request<{workspaceid:string},{},UpdateWorkspaceInput>, res: Response) => {
        const {workspaceid}=req.params;
        const data=req.body
        try {
            if (!req.user) {
                throw new AppError("user does not exist", 401)
            }
            const userid = req.user._id;
            const workspace= await this.workspaceService.updateWorkspace(userid,workspaceid,data)
            res.status(200).json({
                message: "Workspace updated successfully!",
                workspace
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
  deleteWorkspace= async (req: Request<{workspaceid:string}>, res: Response) => {
        const {workspaceid}=req.params
        try {
            if (!req.user) {
                throw new AppError("user does not exist", 401)
            }
            const userid = req.user._id;
            const delWorkspace= await this.workspaceService.deleteWorkspace(userid,workspaceid)
            res.status(200).json({
                 message: "Workspace deleted successfully!",
                 delWorkspace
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
   addMember= async (req: Request<{workspaceid:string},{},{memberid:string}>, res: Response) => {
        const {workspaceid}=req.params
        const {memberid}=req.body
        try {
            if (!req.user) {
                throw new AppError("user does not exist", 401)
            }
            const userid = req.user._id;
          
            const add= await this.workspaceService.addMember(userid,workspaceid,memberid)
            res.status(200).json({
                 message: "Added member successfully!",
                 add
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
  removeMember= async (req: Request<{workspaceid:string},{},{memberid:string}>, res: Response) => {
        const {workspaceid}=req.params
        const {memberid}=req.body
        try {
            if (!req.user) {
                throw new AppError("Unauthorized", 401)
            }
            const userid = req.user._id;
          
            const removed= await this.workspaceService.removeMember(userid,workspaceid,memberid)
            res.status(200).json({
                 message: "Removed member successfully!",
                 removed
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

}