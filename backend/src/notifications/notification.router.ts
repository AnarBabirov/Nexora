import { Router } from "express";
import { NotificationController } from "./notification.controller.js";
import { AuthMiddleWare } from "../middlewares/authMiddleWare.js";

const notificationRouter=Router();
const notificationController=new NotificationController();

notificationRouter.post("/",AuthMiddleWare,notificationController.createNotification);
notificationRouter.patch("/read-all", AuthMiddleWare, notificationController.markAllNotificationAsRead);
notificationRouter.get("/getYourNotification",AuthMiddleWare,notificationController.getYourNotification);
notificationRouter.patch("/:notificationid/read", AuthMiddleWare, notificationController.updateIsRead);
notificationRouter.delete("/:notificationid", AuthMiddleWare, notificationController.deleteNotification);
export default notificationRouter;