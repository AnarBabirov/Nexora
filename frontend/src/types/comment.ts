export interface CommentResponse {
    _id: string;
    task: string;
    author: string;
    text: string;
    createdAt: string;
    updatedAt: string;
}

export interface CreateCommentResponseDTO {
    message: string,
    createCom: CommentResponse
}
export interface GetCommentResponseDTO {
    message: string,
    getAllCom: CommentResponse[]
}
export interface UpdateCommentResponseDTO {
    message: string,
    updatedComment: CommentResponse
}
export interface DeleteCommentResponseDTO {
    message: string,

}
export type CommentInput = Pick<CommentResponse, "text">;



