import type { RegistrationInput } from "../pages/Registration";
import type { RegistrationResponse, LoginRegistration, LoginUserInput } from "../types/user";
import type {
    CreateProjectInput, CreateProjectResponseDTO, GetProjectResponseDTO,
    GetProjectResponse, GetProjectByIdResponseDTO, UpdateInput, UpdateProjectResponseDTO,
    delProject
} from "../types/project";
import type {
    WorkspaceResponseDTO, WorkspaceResponse, CreateWorkSpaceInput,
    UpdateWorkspaceInput, WorkspaceResponseDTOx, deleteWorkspaceDTO,
    AddWorkspaceResponseDTO, RemovedWorkspaceResponseDTO
} from "../types/workspace";
import type {
    TaskResponseDTO, TasksResponseDTO, CreateTaskInput,
    UpdateTaskInput, AssignTaskInput, StatusInput, DeleteTaskResponseDTO,
    TaskResponse, UpdateTaskResponseDTO, AssignTaskResponseDTO, StatusTaskResponseDTO
} from "../types/task";
import type {
    CommentResponse, CreateCommentResponseDTO, DeleteCommentResponseDTO,
    UpdateCommentResponseDTO, GetCommentResponseDTO,
    CommentInput
} from "../types/comment";
import type {
    NotificationResponseDTO, NotificationResponse,
    CreateNotificationInput, DeleteNotificationResponseDTO, GetYourNotificationsResponseDTO,
    MarkAllNotificationsResponse,MarkAllNotificationsResponseDTO
} from "../types/notification";

const API: string = "http://localhost:5000";



const registerUser = async (data: RegistrationInput): Promise<RegistrationResponse> => {
    const response = await fetch(`${API}/users/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    const datas: RegistrationResponse = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas;
}
const loginUser = async (data: LoginUserInput): Promise<LoginRegistration> => {
    const response = await fetch(`${API}/users/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    const datas: LoginRegistration = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas;
}
const createProject = async (data: CreateProjectInput, workspaceid: string): Promise<CreateProjectResponseDTO> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/projects/${workspaceid}/create`, {

        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })
    const datas: CreateProjectResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas;
}
const getMyProjects = async (workspaceid: string): Promise<GetProjectResponse[]> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/projects/${workspaceid}/getMyProjects`, {

        method: "GET",
        headers: {

            Authorization: `Bearer ${token}`
        },

    })
    const datas: GetProjectResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.getAll;
}
const getWorkspaceProjects = async (workspaceid: string): Promise<GetProjectResponse[]> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/projects/workspace/${workspaceid}`, {

        method: "GET",
        headers: {

            Authorization: `Bearer ${token}`
        },

    })
    const datas: GetProjectResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.getAll;
}
const getProjectById = async (workspaceid: string, projectid: string): Promise<GetProjectResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/projects/${workspaceid}/${projectid}`, {

        method: "GET",
        headers: {

            Authorization: `Bearer ${token}`
        },

    })
    const datas: GetProjectByIdResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.project;
}
const updateProject = async (workspaceid: string, projectid: string, data: UpdateInput): Promise<GetProjectResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/projects/${workspaceid}/update/${projectid}`, {

        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })
    const datas: UpdateProjectResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.updProject;
}
const deleteProject = async (workspaceid: string, projectid: string): Promise<string> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/projects/${workspaceid}/delete/${projectid}`, {

        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },

    })
    const datas: delProject = await response.json();
    if (!response.ok) {
        throw new Error(datas.message)
    }
    return datas.message
}
const createWorkspace = async (data: CreateWorkSpaceInput): Promise<WorkspaceResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/workspaces/create`, {

        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })
    const datas: WorkspaceResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.workspace;
}
const getMyWorkspaces = async (): Promise<WorkspaceResponse[]> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/workspaces/my`, {

        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        },

    })
    const datas: WorkspaceResponseDTOx = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.workspaces;
}
const getWorkspaceById = async (workspaceid: string): Promise<WorkspaceResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/workspaces/${workspaceid}`, {

        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        },

    })
    const datas: WorkspaceResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.workspace;
}
const updateWorkspace = async (workspaceid: string, data: UpdateWorkspaceInput): Promise<WorkspaceResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/workspaces/${workspaceid}/update`, {

        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })
    const datas: WorkspaceResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.workspace;
}
const deleteWorkspace = async (workspaceid: string): Promise<boolean> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/workspaces/${workspaceid}/delete`, {

        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        },

    })
    const datas: deleteWorkspaceDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.delWorkspace;
}
const addToWorkspace = async (workspaceid: string, memberid: string): Promise<WorkspaceResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/workspaces/${workspaceid}/add`, {

        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ memberid })
    })
    const datas: AddWorkspaceResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.add;
}
const deleteWorkspaceMember = async (workspaceid: string, memberid: string): Promise<WorkspaceResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/workspaces/${workspaceid}/remove`, {

        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ memberid })
    })
    const datas: RemovedWorkspaceResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.removed;
}
const createTask = async (projectid: string, data: CreateTaskInput): Promise<TaskResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/tasks/create/${projectid}`, {

        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })
    const datas: TaskResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.task
}
const getTasksByProject = async (projectid: string): Promise<TaskResponse[]> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/tasks/${projectid}`, {

        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        },

    })
    const datas: TasksResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.tasks;
}
const getTasksByProjectsId = async (projectid: string, taskid: string): Promise<TaskResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/tasks/get/${taskid}/${projectid}`, {

        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        },

    })
    const datas: TaskResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.task;
}
const updateTask = async (projectid: string, taskid: string, data: UpdateTaskInput): Promise<TaskResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/tasks/update/${taskid}/${projectid}`, {

        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)

    })
    const datas: UpdateTaskResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.updatedTask;
}
const deleteTask = async (projectid: string, taskid: string): Promise<string> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/tasks/delete/${taskid}/${projectid}`, {

        method: "DELETE",
        headers: {

            Authorization: `Bearer ${token}`
        },


    })
    const datas: DeleteTaskResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.message;
}
const assignTask = async (projectid: string, taskid: string, data: AssignTaskInput): Promise<TaskResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/tasks/assign/${taskid}/${projectid}`, {

        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)

    })
    const datas: AssignTaskResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.assignedTask;
}
const updateTaskStatus = async (projectid: string, taskid: string, data: StatusInput): Promise<TaskResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/tasks/status/${taskid}/${projectid}`, {

        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)

    })
    const datas: StatusTaskResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.updatedStatus;
}
const createComment = async (projectid: string, taskid: string, data: CommentInput): Promise<CommentResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/comments/create/${projectid}/${taskid}`, {

        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })
    const datas: CreateCommentResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.createCom;
}
const getAllComments = async (projectid: string, taskid: string): Promise<CommentResponse[]> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/comments/getAllComments/${projectid}/${taskid}`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        },

    })
    const datas: GetCommentResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.getAllCom;
}
const updateComment = async (projectid: string, taskid: string, commentid: string, data: CommentInput): Promise<CommentResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/comments/updateComment/${commentid}/${projectid}/${taskid}`, {

        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })
    const datas: UpdateCommentResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.updatedComment;
}
const deleteComment = async (taskid: string, projectid: string, commentid: string,): Promise<string> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/comments/deleteComment/${commentid}/${projectid}/${taskid}`, {

        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        },

    })
    const datas: DeleteCommentResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.message;
}
const createNotification = async (data: CreateNotificationInput): Promise<NotificationResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/api/notifications/`, {

        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })
    const datas: NotificationResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.notification;
}
const getYourNotification = async (): Promise<NotificationResponse[]> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/api/notifications/getYourNotification`, {

        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        },
    })
    const datas: GetYourNotificationsResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.notification;
}
const markAllNotificationAsRead = async (): Promise<MarkAllNotificationsResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/api/notifications/read-all`, {

        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`
        },
    })
    const datas: MarkAllNotificationsResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.notification;
}
const updateIsReadNotification= async (notificationid:string): Promise<NotificationResponse> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/api/notifications/${notificationid}/read`, {

        method: "PATCH",
        headers: {
            Authorization: `Bearer ${token}`
        },
        
    })
    const datas: NotificationResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.notification;
}
const deleteNotification= async (notificationid:string): Promise<string> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API}/api/notifications/${notificationid}`, {

        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        },
        
    })
    const datas: DeleteNotificationResponseDTO = await response.json();
    if (!response.ok) {
        throw new Error(datas.message);
    }
    return datas.message;
}

export {
    registerUser, loginUser, createProject, getMyProjects,
    getWorkspaceProjects, getProjectById, updateProject, deleteProject, createWorkspace,
    getMyWorkspaces, getWorkspaceById, updateWorkspace, deleteWorkspace, addToWorkspace, deleteWorkspaceMember,
    createTask, getTasksByProject, getTasksByProjectsId, updateTask, deleteTask, assignTask, updateTaskStatus,
    createComment, getAllComments, updateComment, deleteComment, createNotification,getYourNotification,
    markAllNotificationAsRead,updateIsReadNotification,deleteNotification

};