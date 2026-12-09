import type { IWorkspace } from "../workspaces/workspace.model.js";

export type CreateWorkSpaceInput = Pick<IWorkspace, "name"> & Partial<Pick<IWorkspace, "description">>;

export class WorkspaceResponseDTO {
    _id:string
    name: string;
    description: string;
    owner: string
    members: string[];

    constructor(data: IWorkspace) {
        this._id = data._id.toString();
        this.name = data.name;
        this.description = data.description;
        this.owner = data.owner.toString();
        this.members = data.members.map(member => member.toString());
    }
}