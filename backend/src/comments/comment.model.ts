import mongoose, { Types } from "mongoose"
import { Schema } from "mongoose"



export interface IComment {
    task: Types.ObjectId;
    author: Types.ObjectId;
    text: string;
    createdAt: Date;
    updatedAt: Date;
}

const commentSchema = new Schema<IComment>({
    task: {
        type: Schema.Types.ObjectId,
        ref: "Task"
    },
    author: {
        type: Schema.Types.ObjectId,
        ref: "User"
    },
    text: {
        type: String,
        required: true,
        trim: true
    }



}, { timestamps: true, collection: "comments" });

const Comment = mongoose.model<IComment>("Comment", commentSchema);
export default Comment;