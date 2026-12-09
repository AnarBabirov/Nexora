
import Project from "./projects.model.js";
import { CreateProjectDTO, ProjectResponseDTO } from "../dto/project.DTO.js";
import type { CreateProjectInput } from "../dto/project.DTO.js";
import User from "../user/user.model.js";
import Workspace from "../workspaces/workspace.model.js";
import { AppError } from "../utils/AppError.js";


export type UpdateProjectInput = Partial<Pick<CreateProjectInput, "name" | "description" | "status">>;

export class ProjectService {

    async createProject(data: CreateProjectInput, owner: string, workspaceid: string): Promise<CreateProjectDTO> {

        const user = await User.findById(owner);
        if (!user) {
            throw new AppError("User does not exist!", 404);
        }

        const workspace = await Workspace.findOne({
            _id: workspaceid,
            members: owner
        });

        if (!workspace) {
            throw new AppError("Workspace not found or access denied!", 404);
        }

        const createPr = await Project.create({
            ...data,
            owner,
            workspace: workspaceid,
            members: [owner]
        });

        return new CreateProjectDTO(createPr, owner);
    }

    async getAllProject(userid: string, workspaceid: string): Promise<ProjectResponseDTO[]> {

        const workspace = await Workspace.findOne({
            _id: workspaceid,
            members: userid
        });

        if (!workspace) {
            throw new AppError("Workspace not found or access denied!", 404);
        }

        const findPr = await Project.find({
            workspace: workspaceid,
            members: userid
        });

        return findPr.map(i => new ProjectResponseDTO(i));
    }

    async getProjectById(projectId: string, userid: string, workspaceid: string): Promise<ProjectResponseDTO> {

        const project = await Project.findOne({
            _id: projectId,
            workspace: workspaceid,
            members: userid
        });

        if (!project) {
            throw new AppError("Project not found or access denied!", 404);
        }

        return new ProjectResponseDTO(project);
    }

    async updateProject(projectid: string, userid: string, workspaceid: string, data: UpdateProjectInput): Promise<ProjectResponseDTO> {

        const project = await Project.findOneAndUpdate({
            _id: projectid,
            workspace: workspaceid,
            owner: userid
        }, {
            $set: data
        }, {
            returnDocument: "after",
            runValidators: true
        });

        if (!project) {
            throw new AppError("Project not found or access denied!", 404);
        }

        return new ProjectResponseDTO(project);
    }

    async deleteProject(projectid: string, userid: string, workspaceid: string): Promise<string> {

        const del = await Project.findOneAndDelete({
            _id: projectid,
            workspace: workspaceid,
            owner: userid
        });

        if (!del) {
            throw new AppError("Project not found or access denied!", 404);
        }

        return "Project has been deleted successfully!";
    }
    async getWorkspaceProjects(userid: string, workspaceid: string): Promise<ProjectResponseDTO[]> {
        const user = await User.findById(userid);
        if (!user) {
            throw new AppError("User does not exist!", 404);
        }

        const find = await Workspace.findOne({
            _id: workspaceid,
            $or: [
                { owner: userid },
                { members: userid }
            ]
        });

        if (!find) {
            throw new AppError("Workspace not found or access denied!", 404);
        }

        const findAll = await Project.find({ workspace: workspaceid }); 
        return findAll.map(e => new ProjectResponseDTO(e));
    }
}
