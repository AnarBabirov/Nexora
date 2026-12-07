import { Router } from "express";
import { UserController } from "./user.controller.js";
import { AuthMiddleWare,adminMiddleWare } from "../middlewares/authMiddleWare.js";

const userController = new UserController();
const router = Router();


router.post("/register", userController.createUser);
router.post("/login", userController.loginUser);
router.get("/getAllUsers",AuthMiddleWare,adminMiddleWare, userController.getAllUsers);
router.get("/getById/:id",AuthMiddleWare, userController.getUserById);
router.patch("/:id",AuthMiddleWare, userController.updateUsers);
router.delete("/delete/:id",AuthMiddleWare,adminMiddleWare, userController.deleteUser);

export default router;