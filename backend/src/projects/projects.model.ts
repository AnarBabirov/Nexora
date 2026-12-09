import mongoose, { Schema, Types } from "mongoose";

interface IProject {
    name: string,
    description: string,
    owner: Types.ObjectId;
    members: Types.ObjectId[];
    workspace: Types.ObjectId;
    status: "active" | "completed" | "archived",
    createdAt: Date,
    updatedAt: Date;
}
const projectSchema = new Schema<IProject>({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        default: "",
        trim: true
    },
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,

    },
    members: [{
        type: Schema.Types.ObjectId,
        ref: "User"
    }],
    workspace: {
        type: Schema.Types.ObjectId,
        ref: "Workspace",
        required: true
    },
    status: {
        type: String,
        enum: ["active", "completed", "archived"],
        required: true,
        default: "active"
    }


}, { timestamps: true, collection: "projects" });


const Project = mongoose.model<IProject>("Project", projectSchema);
export default Project;