export interface CreateProjectInput {
    name: string;
    description: string;
    status: "active" | "completed" | "archived";
}
export interface CreateProjectResponse {
    name: string;
    description: string;
    owner: string;
    members: string[];
    workspace: string;
    status: "active" | "completed" | "archived";
}

export interface CreateProjectResponseDTO {
      message:string,
      createPr:CreateProjectResponse




}
export interface GetProjectResponse{

    name: string;
    description: string;
    owner: string;
    workspace: string;
    status: "active" | "completed" | "archived";
}
export interface GetProjectResponseDTO{
    message:string,
    getAll:GetProjectResponse []
}
export interface GetProjectByIdResponseDTO{
    message:string,
    project:GetProjectResponse 
}
export type UpdateInput=Partial<Pick<CreateProjectResponse,"name"| "description" | "status">>
export interface UpdateProjectResponseDTO{
    message:string,
    updProject:GetProjectResponse 
}
export interface delProject {
     message:string
}