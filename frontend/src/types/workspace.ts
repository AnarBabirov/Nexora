export interface WorkspaceResponse {
    _id: string;
    name: string;
    description: string;
    owner: string
    members: string[];
}
export interface WorkspaceResponseDTO {
    message: string,
    workspace: WorkspaceResponse

}
export interface AddWorkspaceResponseDTO {
    message: string,
    add: WorkspaceResponse

}
export interface RemovedWorkspaceResponseDTO {
    message: string,
    removed: WorkspaceResponse

}
export interface WorkspaceResponseDTOx {
    message: string,
    workspaces: WorkspaceResponse[]

}
export interface deleteWorkspaceDTO {
    message:string,
    delWorkspace:boolean
}

export type CreateWorkSpaceInput = Pick<WorkspaceResponse, "name"> & Partial<Pick<WorkspaceResponse, "description">>;

export type UpdateWorkspaceInput = Partial<Pick<WorkspaceResponse, "name" | "description">>;