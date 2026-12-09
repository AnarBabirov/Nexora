import { ProjectService } from "./project.service.js";
import type { Request, Response } from "express";
import type { UpdateProjectInput } from "./project.service.js";
import { AppError } from "../utils/AppError.js";

export class ProjectController {
    projectService = new ProjectService();

    createProject = async (req: Request<{ workspaceid: string }>, res: Response) => {
        const { workspaceid } = req.params;
        const data = req.body;

        try {
            if (!req.user) {
                throw new Error("User does not exist!");
            }

            const owner = req.user._id.toString();

            const createPr = await this.projectService.createProject(data, owner, workspaceid);

            res.status(201).json({
                message: "Successfully created a project!",
                createPr
            });

        } catch (error) {
            res.status(404).json({
                message: error instanceof Error ? error.message : "Failed to create project!"
            });
        }
    };

    getMyProjects = async (req: Request<{ workspaceid: string }>, res: Response) => {
        const { workspaceid } = req.params;

        try {
            if (!req.user) {
                throw new Error("User does not exist!");
            }

            const userid = req.user._id.toString();

            const getAll = await this.projectService.getAllProject(userid, workspaceid);

            res.status(200).json({
                message: "Projects retrieved successfully!",
                getAll
            });

        } catch (error) {
            res.status(404).json({
                message: error instanceof Error ? error.message : "Failed to get projects!"
            });
        }
    };

    getProjectById = async (req: Request<{ workspaceid: string; projectid: string }>, res: Response) => {
        const { workspaceid, projectid } = req.params;

        try {
            if (!req.user) {
                throw new Error("User does not exist!");
            }

            const userid = req.user._id.toString();

            const project = await this.projectService.getProjectById(projectid, userid, workspaceid);

            res.status(200).json({
                message: "Project retrieved successfully!",
                project
            });

        } catch (error) {
            res.status(404).json({
                message: error instanceof Error ? error.message : "Failed to get project!"
            });
        }
    };

    updateProject = async (req: Request<{ workspaceid: string; projectid: string }>, res: Response) => {
        const { workspaceid, projectid } = req.params;
        const data: UpdateProjectInput = req.body;

        try {
            if (!req.user) {
                throw new Error("User does not exist!");
            }

            const userid = req.user._id.toString();

            const updProject = await this.projectService.updateProject(projectid, userid, workspaceid, data);

            res.status(200).json({
                message: "Project updated successfully!",
                updProject
            });

        } catch (error) {
            res.status(404).json({
                message: error instanceof Error ? error.message : "Failed to update project!"
            });
        }
    };

    deleteProject = async (req: Request<{ workspaceid: string; projectid: string }>, res: Response) => {
        const { workspaceid, projectid } = req.params;

        try {
            if (!req.user) {
                throw new Error("User does not exist!");
            }

            const userid = req.user._id.toString();

            const del = await this.projectService.deleteProject(projectid, userid, workspaceid);

            res.status(200).json({
                message: del
            });

        } catch (error) {
            res.status(404).json({
                message: error instanceof Error ? error.message : "Failed to delete project!"
            });
        }
    };
    getWorkspaceProjects = async (req: Request<{ workspaceid: string }>, res: Response) => {
        const { workspaceid } = req.params;

        try {
            if (!req.user) {
                throw new AppError("User does not exist!", 401);
            }

            const userid = req.user._id.toString();

            const getAll = await this.projectService.getWorkspaceProjects(userid, workspaceid);

            res.status(200).json({
                message: "Projects retrieved successfully!",
                getAll
            });

        } catch (error) {
            res.status(error instanceof AppError ? error.statusCode : 500).json({
                message: error instanceof Error ? error.message : "Failed to get projects!"
            });
        };
    }
};

