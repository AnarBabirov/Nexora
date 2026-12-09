import type { IComment } from "../comments/comment.model.js"
import { Types } from "mongoose";
type PopulatedComment = Omit<IComment, "author"> & {
    author: {
        _id: Types.ObjectId;
        name: string;
    };
    _id: Types.ObjectId;
};
export class CommentResponseDTO {
    _id: string;
    task: string;
    author: string;
    text: string;
    createdAt: Date;
    updatedAt: Date;

    constructor(comment: PopulatedComment) {
        this._id = comment._id.toString();
        this.task = comment.task.toString();
       this.author = comment.author.name;
        this.text = comment.text;
        this.createdAt = comment.createdAt;
        this.updatedAt = comment.updatedAt;
    }




}