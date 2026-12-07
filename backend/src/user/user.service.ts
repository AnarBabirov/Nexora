import User, { type IUser } from "./user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserResponseDTO } from "../dto/user.Dto.js";
import { UserLoginToken } from "../dto/user.Dto.js";
export type CreateUserInput = Pick<IUser, "name" | "email" | "password">
export type LoginUserInput = Pick<IUser, "email" | "password">
export type UpdateInput = Partial<Pick<IUser, "name" | "email" | "password">>
export class UserService {

    async createUser({ name, email, password }: CreateUserInput): Promise<UserResponseDTO> {

        const findByEmail = await User.findOne({ email });
        if (findByEmail) {
            throw new Error("Email already exists")
        }
        const hashedPassword = await bcrypt.hash(password, 10);


        const create = (await User.create({ name, email, password: hashedPassword }));
        return new UserResponseDTO(create);



    }
    async loginUser({ email, password }: LoginUserInput): Promise<UserLoginToken> {
        const findEmail = await User.findOne({ email })
        if (!findEmail) {
            throw new Error("Email or password is not valid")
        }
        const pass = await bcrypt.compare(password, findEmail.password);
        if (!pass) {
            throw new Error("Email or password is not valid")
        }
        const secret = process.env.MY_SECRET_KEY;

        if (!secret) {
            throw new Error("JWT secret is not defined");
        }
        const token = jwt.sign(
            {
                _id: findEmail._id.toString(),
                role: findEmail.role
            },
            secret,
            { expiresIn: "10h" }
        );
        return new UserLoginToken(findEmail, token);


    }
    async getAllUsers(): Promise<UserResponseDTO[]> {
        const findAll = await User.find();
        if (findAll.length === 0) {
            throw new Error("No user found!")
        }
        return findAll.map(user => new UserResponseDTO(user));
    }
    async getUserById(id: string): Promise<UserResponseDTO> {
        const findById = await User.findById(id);
        if (!findById) {
            throw new Error(`No user found with ${id} id!`)
        }
        return new UserResponseDTO(findById);

    }
    async updateUser(id: string, data: UpdateInput): Promise<UserResponseDTO> {

        const updateData = { ...data };
        if (data.password) {
            updateData.password = await bcrypt.hash(data.password, 10)
        }



        const updatedUser = await User.findOneAndUpdate(
            { _id: id },
            {
                $set: {
                    ...updateData
                }
            },
            {
                returnDocument: "after",
                runValidators: true,
            }
        );

        if (!updatedUser) {
            throw new Error(`User with id ${id} not found`);
        }

        return new UserResponseDTO(updatedUser)
    }

  async deleteUser(id: string): Promise<string> {
    const del = await User.findOneAndDelete({ _id: id });

    if (!del) {
        throw new Error(`User with this ${id} does not exist!`);
    } else {
        return `User with this ${id} has been deleted!`;
    }
}


}