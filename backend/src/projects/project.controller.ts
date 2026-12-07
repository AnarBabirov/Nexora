import { ProjectService } from "./project.service.js";
import type { Request, Response } from "express";
import type {UpdateProjectInput} from "./project.service.js"
export class ProjectController {
    projectService = new ProjectService();

    createProject = async (req: Request, res: Response) => {
        const data = req.body;

        try {
            if (!req.user) {
                throw new Error("User does not exist!")
            }
            const owner = req.user._id.toString();

            const createPr = await this.projectService.createProject(data, owner)
            res.status(200).json({
                message: "Successfuly created a project!",
                createPr
            })

        }
        catch (error) {
            if (error instanceof Error)

                res.status(404).send({
                    message: "Falied to create project!"
                })


        }



    }
    getMyProjects = async (req: Request, res: Response) => {
        try {
            if (!req.user) {
                throw new Error("User does not exist!")
            }
            const userid = req.user._id.toString();

            const getAll = await this.projectService.getAllProject(userid);
            res.status(200).json({
                message: "Projects retrieved successfully!",
                getAll
            })

        } catch (error) {
            if (error instanceof Error)

                res.status(404).send({
                    message: "Falied to get project!"
                })


        }
    }
    getProjectById = async (req: Request<{ projectid: string }>, res: Response) => {

        const { projectid } = req.params;
        try {
            if (!req.user) {
                throw new Error("User does not exist!")
            }
            const userid = req.user._id.toString();

            const project= await this.projectService.getProjectById(projectid, userid);
            res.status(200).json({
                message: "Projects retrieved successfully!",
                project
            })

        } catch (error) {
            if (error instanceof Error)

                res.status(404).send({
                    message: "Falied to get project!"
                })
        }

    }
    updateProject = async (req: Request<{projectid:string}>, res: Response) => {

        const { projectid } = req.params;
        const data:UpdateProjectInput=req.body;
        try {
            if (!req.user) {
                throw new Error("User does not exist!")
            }
            const userid = req.user._id.toString();

            const updProject= await this.projectService.updateProject(projectid, userid,data);
            res.status(200).json({
                message: "Projects updated successfully!",
                updProject
            })

        } catch (error) {
            if (error instanceof Error)

                res.status(404).send({
                    message: "Falied to update project!"
                })
        }

    }
    deleteProject = async (req: Request<{projectid:string}>, res: Response) => {
        const { projectid } = req.params;
        try {
           if (!req.user) {
                throw new Error("User does not exist!")
            }
            const userid = req.user._id.toString();

            const del = await this.projectService.deleteProject(projectid,userid);
            res.status(200).json({
                message: del
               
            })

        } catch (error) {
            if (error instanceof Error)

                res.status(404).send({
                    message: "Falied to delete project!"
                })


        }
    }




}