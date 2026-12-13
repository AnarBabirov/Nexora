export interface UserResponseDTO {
    _id: string;
    name: string;
    email: string;
    role: "admin" | "user";
    createdAt: string;
    updatedAt: string;
}
export interface RegistrationResponse{
    message:string,
    create:UserResponseDTO
}
export interface UserLoginResponseDTO{
     token: string;
    _id: string;
    name: string;
    email: string;
    role: "admin" | "user";
    createdAt: string ;
    updatedAt: string;
}
export interface LoginRegistration {
    message:string;
    login:UserLoginResponseDTO;
}
export interface LoginUserInput{
    email:string;
    password:string;
}