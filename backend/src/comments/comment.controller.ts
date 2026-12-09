import type { Request, Response } from "express";
import { CommentService } from "./comment.service.js";
import { AppError } from "../utils/AppError.js";
import type { CommentInput } from "./comment.service.js";


export class CommentController {
    commentService = new CommentService();
    createComment = async (req: Request<{ taskid: string, projectid: string }, {}, CommentInput>, res: Response) => {
        const { taskid } = req.params;
        const { projectid } = req.params;
        const data = req.body;
        try {
            if (!req.user) {
                throw new AppError("User not found", 401)
            }
            const userid = req.user._id;
            const createCom = await this.commentService.createComment(userid, taskid, projectid, data)
            res.status(201).json({
                message: "Comment created successfully",
                createCom
            })


        }
        catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).send({
                    message: error.message
                });
            } else {
                res.status(500).send({
                    message: "Internal server error!"
                });
            }
        }

    }
    getAllComments = async (req: Request<{ taskid: string, projectid: string }>, res: Response) => {
        const { taskid, projectid } = req.params;
        try {
            if (!req.user) {
                throw new AppError("User not found", 401)
            }
            const userid = req.user._id;
            const getAllCom = await this.commentService.getAllComments(userid, taskid, projectid)
            res.status(200).json({
                message: "Comments retrieved successfully",
                getAllCom
            })


        }
        catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).send({
                    message: error.message
                });
            } else {
                res.status(500).send({
                    message: "Internal server error!"
                });
            }
        }

    }
    updateComments = async (req: Request<{ taskid: string, projectid: string, commentid: string }, {}, CommentInput>, res: Response) => {
        const { taskid, projectid, commentid } = req.params;
        const data = req.body;
        try {
            if (!req.user) {
                throw new AppError("Unauthorized", 401);
            }
            const userid = req.user._id;
            const updatedComment = await this.commentService.updateComment(userid, taskid, projectid, commentid, data)
            res.status(200).json({
                message: "Comment has been updated successfully",
                updatedComment
            })


        }
        catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).send({
                    message: error.message
                });
            } else {
                res.status(500).send({
                    message: "Internal server error!"
                });
            }
        }

    }
    deleteComments = async (req: Request<{ taskid: string, projectid: string, commentid: string }>, res: Response) => {
        const { taskid, projectid, commentid } = req.params;

        try {
            if (!req.user) {
                throw new AppError("Unauthorized", 401);
            }
            const userid = req.user._id;
            const del = await this.commentService.deleteComment(userid, taskid, projectid, commentid,)
            res.status(200).json({
                message: del
            })
 }
        catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).send({
                    message: error.message
                });
            } else {
                res.status(500).send({
                    message: "Internal server error!"
                });
            }
        }

    }



}