import { Types } from "mongoose";
export interface CreateProjectInput {
    name: string;
    description: string;
    members: string[];
    status: "active" | "completed" | "archived";
}


export class CreateProjectDTO {
    name: string;
    description: string;
    owner: string;
    members: string[];
    status: "active" | "completed" | "archived";

    constructor(project: {
        name: string;
        description: string;
        members: Types.ObjectId[];
        status: "active" | "completed" | "archived";
    }, owner: string) {
        this.name = project.name;
        this.description = project.description;
        this.owner = owner;
        this.members = project.members.map(member => member.toString());
        this.status = project.status;
    }




}

export class ProjectResponseDTO {
    name: string;
    description: string;
    owner: string;
    status: "active" | "completed" | "archived";


    constructor(project: {
        name: string;
        description: string;
        owner: Types.ObjectId;
        status: "active" | "completed" | "archived";
    }) {
        this.name = project.name;
        this.description = project.description;
        this.owner = project.owner.toString();
        this.status = project.status
    }



}