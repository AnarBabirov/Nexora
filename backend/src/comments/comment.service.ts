import User from "../user/user.model.js";
import { Types } from "mongoose";
import type { IComment } from "./comment.model.js";
import Task from "../tasks/task.model.js";
import Project from "../projects/projects.model.js";
import Comment from "./comment.model.js";
import { CommentResponseDTO } from "../dto/commentDTO.js";
import { AppError } from "../utils/AppError.js";
export type CommentInput = Pick<IComment, "text">;

export class CommentService {
    async createComment(userid: string, taskid: string, projectid: string, data: CommentInput): Promise<CommentResponseDTO> {
        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User not found", 404)
        }
        const proj = await Project.findOne({
            _id: projectid, $or: [
                { owner: userid },
                { members: userid }
            ]
        })
        if (!proj) {
            throw new AppError("You are not member or owner of a project", 403)
        }
        const task = await Task.findOne({ _id: taskid, project: projectid });
        if (!task) {
            throw new AppError("Task not found", 404)
        }
        const create = await Comment.create({ task: taskid, author: userid, text: data.text })
        const populatedComment = await create.populate<{
            author: {
                _id: Types.ObjectId;
                name: string;
            }
        }>("author", "name");

        return new CommentResponseDTO(populatedComment);



    }
    async getAllComments(userid: string, taskid: string, projectid: string): Promise<CommentResponseDTO[]> {
        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User not found", 404)
        }
        const proj = await Project.findOne({
            _id: projectid, $or: [
                { owner: userid },
                { members: userid }
            ]
        })
        if (!proj) {
            throw new AppError("You are not member or owner of a project", 403)
        }
        const task = await Task.findOne({
            _id: taskid,
            project: projectid
        });

        if (!task) {
            throw new AppError("Task not found", 404);
        }

        const comments = await Comment.find({ task: taskid })
            .populate<{
                author: {
                    _id: Types.ObjectId;
                    name: string;
                };
            }>("author", "name");

        return comments.map(e => new CommentResponseDTO(e));

    }
    async updateComment(userid: string, taskid: string, projectid: string, commentid: string, data: CommentInput): Promise<CommentResponseDTO> {
        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User not found", 404)
        }
        const proj = await Project.findOne({
            _id: projectid, $or: [
                { owner: userid },
                { members: userid }
            ]
        })
        if (!proj) {
            throw new AppError("You are not member or owner of a project", 403)
        }
        const task = await Task.findOne({
            _id: taskid,
            project: projectid
        });

        if (!task) {
            throw new AppError("Task not found", 404);
        }
        const upCom = await Comment.findOneAndUpdate({ _id: commentid, task: taskid, author: userid }, {
            $set: { text: data.text }
        }, { returnDocument: "after", runValidators: true })

        if (!upCom) {
            throw new AppError("Failed to update comment", 404)
        };
        const populatedComment = await upCom.populate<{
            author: {
                _id: Types.ObjectId;
                name: string;
            }
        }>("author", "name");

        return new CommentResponseDTO(populatedComment);

    }
    async deleteComment(userid: string, taskid: string, projectid: string, commentid: string): Promise<string> {
        const user = await User.findOne({ _id: userid });
        if (!user) {
            throw new AppError("User not found", 404)
        }
        const proj = await Project.findOne({
            _id: projectid, $or: [
                { owner: userid },
                { members: userid }
            ]
        })
        if (!proj) {
            throw new AppError("You are not member or owner of a project", 403)
        }
        const task = await Task.findOne({
            _id: taskid,
            project: projectid
        });

        if (!task) {
            throw new AppError("Task not found", 404);
        }
        const deleteCom = await Comment.findOneAndDelete({ _id: commentid, task: taskid, author: userid })

        if (!deleteCom) {
            throw new AppError("Comment not found or you are not its author", 404);
        };
        return "Comment deleted successfully!"

    }
}