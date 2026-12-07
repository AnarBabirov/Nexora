import { UserService } from "./user.service.js";
import { type CreateUserInput, type LoginUserInput, type UpdateInput } from "./user.service.js";
import type { Request, Response } from "express";
export class UserController {
    userService = new UserService();

    createUser = async (req: Request, res: Response) => {
        const { name, email, password }: CreateUserInput = req.body;
        try {
            const create = await this.userService.createUser({ name, email, password });
            res.status(201).json({
                message: "Registration is successful!",
                create
            })

        }
        catch (error) {
            if (error instanceof Error)
                res.status(409).send({
                    message: error.message
                })
        }


    }
    loginUser = async (req: Request<{}, {}, LoginUserInput>, res: Response) => {
        const { email, password } = req.body;
        try {
            const login = await this.userService.loginUser({ email, password });
            res.status(200).json({
                message: "You loged in successfuly!",
                login
            })
        }
        catch (error) {
            if (error instanceof Error) {
                res.status(401).json({ message: error.message });
            } else {
                res.status(500).json({ message: "Internal server error" });
            }
        }

    }
    getAllUsers = async (req: Request, res: Response) => {
        try {
            const findAll = await this.userService.getAllUsers();
            res.status(200).json({
                message: "Users retrieved successfuly!",
                findAll
            })
        }
        catch (error) {
            if (error instanceof Error)
                res.status(404).send({
                    message: error.message
                })
        }

    }
    getUserById = async (req: Request<{ id: string }>, res: Response) => {
        const { id } = req.params;
        try {
            const findById = await this.userService.getUserById(id);
            res.status(200).json({
                message: "User retrieved successfuly!",
                findById
            })
        }
        catch (error) {
            if (error instanceof Error)
                res.status(404).send({
                    message: error.message
                })
        }

    }

    updateUsers = async (req: Request<{ id: string }, {}, UpdateInput>, res: Response) => {
        const { id } = req.params;
        const data = req.body;

        try {
            if (!req.user) {
                return res.status(401).json({
                    message: "Unauthorized"
                });
            }
            if (req.user.role !== "admin" && req.user._id !== id) {
                return res.status(403).json({
                    message: "You cannot update another user's account!"
                });
            }
            const update = await this.userService.updateUser(id, data);
            res.status(200).json({
                message: "User updated successfuly!",
                update
            })
        }
        catch (error) {
            if (error instanceof Error)
                res.status(404).send({
                    message: error.message
                })
        }



    }
    deleteUser = async (req: Request<{ id: string }>, res: Response) => {
        const { id } = req.params;


        try {
            const del = await this.userService.deleteUser(id);
            res.status(200).json({
                message: del

            })
        }
        catch (error) {
            if (error instanceof Error)
                res.status(404).send({
                    message: error.message
                })
        }



    }

}