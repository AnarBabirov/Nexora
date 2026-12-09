import { Router } from "express";
import { CommentController } from "./comment.controller.js";
import { AuthMiddleWare } from "../middlewares/authMiddleWare.js";

const commentRouter = Router();
const commentController = new CommentController();

commentRouter.post("/create/:projectid/:taskid", AuthMiddleWare, commentController.createComment);
commentRouter.get("/getAllComments/:projectid/:taskid", AuthMiddleWare, commentController.getAllComments);
commentRouter.patch("/updateComment/:commentid/:projectid/:taskid", AuthMiddleWare, commentController.updateComments);
commentRouter.delete("/deleteComment/:commentid/:projectid/:taskid", AuthMiddleWare, commentController.deleteComments);

export default commentRouter;