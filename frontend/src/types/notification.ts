export interface NotificationResponse {
    _id: string;
    recipient: string;
    sender: string;
    project: string;
    task: string | null;
    type: "project_invitation" | "task_assigned" | "new_comment" | "task_updated";
    message: string;
    isRead: boolean;
    createdAt: string;
}
export type CreateNotificationInput = Omit<
    NotificationResponse,
    "_id" | "isRead" | "createdAt" | "sender"
>;




export interface NotificationResponseDTO {
    message: string,
    notification: NotificationResponse
}
export interface DeleteNotificationResponseDTO {
    message: string,

}


export interface GetYourNotificationsResponseDTO{
    message: string,
    notification: NotificationResponse[]
}
export interface MarkAllNotificationsResponse {
    matchedCount: number;
    modifiedCount: number;
}
export interface MarkAllNotificationsResponseDTO{
    message: string,
    notification: MarkAllNotificationsResponse
}