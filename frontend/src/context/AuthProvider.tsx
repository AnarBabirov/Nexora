import AuthContext from "./AuthContext";
import { useState, type ReactNode } from "react";
import type { UserLoginResponseDTO } from "../types/user";

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [user, setUser] = useState<UserLoginResponseDTO | null>(null);

    return (
        <AuthContext.Provider value={{ user, setUser }}>
            {children}
        </AuthContext.Provider>
    )
}
