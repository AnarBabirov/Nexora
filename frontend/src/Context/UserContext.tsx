import { createContext } from "react";


export  interface User {
    name: string,
    email: string
}
interface UserContextType  {
    user:User,
    setUser:React.Dispatch<React.SetStateAction<User>>
}

export const UserContext = createContext<UserContextType | null>(null)