import Project from "./projects.model.js";
import { CreateProjectDTO, ProjectResponseDTO } from "../dto/project.DTO.js";
import type { CreateProjectInput } from "../dto/project.DTO.js";
import User from "../user/user.model.js";
export type UpdateProjectInput = Partial<Pick<CreateProjectInput, "name" | "description">>

export class ProjectService {

    async createProject(data: CreateProjectInput, owner: string): Promise<CreateProjectDTO> {

        const user = await User.findById(owner);
        if (!user) {
            throw new Error("You should register first!")
        }
        const createPr = await Project.create({
            ...data,
            owner,
            members: [owner]
        });
        return new CreateProjectDTO(createPr, owner);

    }
    async getAllProject(userid: string): Promise<ProjectResponseDTO[]> {

        const findPr = await Project.find({ members: userid })
        if (findPr.length === 0) {
            throw new Error("No project is found!")
        }

        return findPr.map((i) => new ProjectResponseDTO(i))


    }
    async getProjectById(projectId: string, userid: string): Promise<ProjectResponseDTO> {

        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new Error("You should register first!")
        }
        const findPrById = await Project.findOne({
            _id: projectId,
            $or: [
                { members: userid },
                { owner: userid }
            ]
        });
        if (!findPrById) {
            throw new Error(`Project with id ${projectId} does not exist`);

        }
        return new ProjectResponseDTO(findPrById);

    }
    async updateProject(projectid: string, userid: string, data: UpdateProjectInput): Promise<ProjectResponseDTO> {

        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new Error("User does not exist!")
        };

        const updPr = { ...data };

        const project = await Project.findOneAndUpdate({ _id: projectid, owner: userid }, {
            $set: updPr

        }, {
            returnDocument: "after",
            runValidators: true
        })
        if (!project) {
            throw new Error("Project not found or access denied!");
        }

        return new ProjectResponseDTO(project);



    }
    async deleteProject(projectid: string, userid: string): Promise<string> {
        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new Error("User does not exist!")
        };
        const del = await Project.findOneAndDelete({ _id: projectid, owner: userid });
        if (!del) {
            throw new Error("Project not found or access denied!")
        }
        return "Projects has been deleted successfuly!"

    }

}