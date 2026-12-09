import type { Types } from "mongoose";
import mongoose from "mongoose";
import { Schema } from "mongoose";



export interface IWorkspace {
     _id: Types.ObjectId;
    name: string;
    description: string;
    owner: Types.ObjectId
    members: Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}

const workSpaceSchema = new Schema<IWorkspace>({
    name: {
        type: String,
        trim: true,
        required: true
    }, description: {
        type: String,
        trim: true,
        default: ""
    },
    owner: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User"

    }, members: [{
        type: Schema.Types.ObjectId,
        ref: "User"

    }]

}, { timestamps: true, collection: "workspaces" });

const Workspace=mongoose.model<IWorkspace>("Workspace",workSpaceSchema);
export default Workspace;