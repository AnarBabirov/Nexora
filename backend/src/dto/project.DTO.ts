import { Types } from "mongoose";

export interface CreateProjectInput {
    name: string;
    description: string;
    status: "active" | "completed" | "archived";
}

export class CreateProjectDTO {
    name: string;
    description: string;
    owner: string;
    members: string[];
    workspace: string;
    status: "active" | "completed" | "archived";

    constructor(project: {
        name: string;
        description: string;
        members: Types.ObjectId[];
        workspace: Types.ObjectId;
        status: "active" | "completed" | "archived";
    }, owner: string) {
        this.name = project.name;
        this.description = project.description;
        this.owner = owner;
        this.members = project.members.map(member => member.toString());
        this.workspace = project.workspace.toString();
        this.status = project.status;
    }
}

export class ProjectResponseDTO {
    name: string;
    description: string;
    owner: string;
    workspace: string;
    status: "active" | "completed" | "archived";

    constructor(project: {
        name: string;
        description: string;
        owner: Types.ObjectId;
        workspace: Types.ObjectId;
        status: "active" | "completed" | "archived";
    }) {
        this.name = project.name;
        this.description = project.description;
        this.owner = project.owner.toString();
        this.workspace = project.workspace.toString();
        this.status = project.status;
    }
}