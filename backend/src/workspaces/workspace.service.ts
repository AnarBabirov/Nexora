import User from "../user/user.model.js";
import Workspace from "./workspace.model.js";
import type { CreateWorkSpaceInput } from "../dto/workspace.dto.js";
import { WorkspaceResponseDTO } from "../dto/workspace.dto.js";
import { AppError } from "../utils/AppError.js";
export type UpdateWorkspaceInput = Partial<CreateWorkSpaceInput>;


export class WorkspaceService {
    async createWorkspace(userid: string, data: CreateWorkSpaceInput): Promise<WorkspaceResponseDTO> {

        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User does not exist!", 404)
        };

        const cr = await Workspace.create({ ...data, owner: userid, members: [userid] })
        return new WorkspaceResponseDTO(cr);



    }
    async getMyWorkspaces(userid: string,): Promise<WorkspaceResponseDTO[]> {

        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User does not exist!", 404)
        };

        const getMyW = await Workspace.find({
            $or: [
                { owner: userid },
                { members: userid }
            ]
        })
        return getMyW.map(e => new WorkspaceResponseDTO(e));



    }
    async getWorkspaceById(userid: string, workspaceid: string): Promise<WorkspaceResponseDTO> {

        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User does not exist!", 404)
        };
        const check = await Workspace.findOne({ _id: workspaceid, $or: [{ owner: userid }, { members: userid }] })
        if (!check) {
            throw new AppError("You are not an owner or member!", 403);
        }

        return new WorkspaceResponseDTO(check);

    }
    async updateWorkspace(userid: string, workspaceid: string, data: UpdateWorkspaceInput): Promise<WorkspaceResponseDTO> {
        const { name, description } = data;
        if (name === undefined && description === undefined) {
            throw new AppError("You can change only name or description", 400);
        }
        const update: UpdateWorkspaceInput = {};

        if (name !== undefined) {
            update.name = name;
        }

        if (description !== undefined) {
            update.description = description;
        }
        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User does not exist!", 404)
        };

        const updateW = await Workspace.findOneAndUpdate({ owner: userid, _id: workspaceid },
            { $set: update },
            { returnDocument: "after", runValidators: true })
        if (!updateW) {
            throw new AppError("Failed to update workspace!", 404);
        }

        return new WorkspaceResponseDTO(updateW);

    }
    async deleteWorkspace(userid: string, workspaceid: string): Promise<boolean> {

        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User does not exist!", 404)
        };

        const deleteW = await Workspace.findOneAndDelete({ owner: userid, _id: workspaceid })

        if (!deleteW) {
            throw new AppError("Failed to delete workspace!", 404);
        }

        return true;

    }
    async addMember(userid: string, workspaceid: string, memberid: string): Promise<WorkspaceResponseDTO> {

        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User does not exist!", 404)
        };

        const member = await User.findOne({ _id: memberid });

        if (!member) {
            throw new AppError("Member does not exist!", 404);
        }

        const add = await Workspace.findOneAndUpdate({ _id: workspaceid, owner: userid },
            {
                $addToSet: { members: memberid }
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );
        if (add === null) {
            throw new AppError("Failed to add member to the workplace", 404)
        }
        return new WorkspaceResponseDTO(add);



    }
    async removeMember(userid: string, workspaceid: string, memberid: string): Promise<WorkspaceResponseDTO> {
        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User does not exist!", 404)
        };
        if (userid === memberid) {
            throw new AppError("Owner cannot remove himself from workspace!", 400);
        }
        const member = await User.findOne({ _id: memberid });

        if (!member) {
            throw new AppError("Member does not exist!", 404);
        }

        const remove = await Workspace.findOneAndUpdate({ _id: workspaceid, owner: userid },
            {
                $pull: { members: memberid }
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );
        if (remove === null) {
            throw new AppError("Failed to remove member from the workspace", 404)
        }
        return new WorkspaceResponseDTO(remove);



    }



}