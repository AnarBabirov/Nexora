export class UserResponseDTO {
    _id: string;
    name: string;
    email: string;
    role: "admin" | "user";
    createdAt: Date;
    updatedAt: Date;

    constructor(user: any) {
        this._id = user._id.toString();
        this.name = user.name;
        this.email = user.email;
        this.role = user.role;
        this.createdAt = user.createdAt;
        this.updatedAt = user.updatedAt;
    }
}


export class UserLoginToken {
    token: string;
    _id: string;
    name: string;
    email: string;
    role: "admin" | "user";
    createdAt: Date;
    updatedAt: Date;

    constructor(user: any, token: string) {
        this.token = token
        this._id = user._id.toString();
        this.name = user.name;
        this.email = user.email;
        this.role = user.role;
        this.createdAt = user.createdAt;
        this.updatedAt = user.updatedAt;


    }



}
