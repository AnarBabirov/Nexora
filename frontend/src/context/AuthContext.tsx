import { createContext, type Dispatch, type SetStateAction } from "react";
import type { UserLoginResponseDTO } from "../types/user";

export interface AuthContextData {
  user: UserLoginResponseDTO | null;
  setUser: Dispatch<SetStateAction<UserLoginResponseDTO | null>>;
}

const AuthContext = createContext<AuthContextData>({
  user: null,
  setUser: () => {},
});

export default AuthContext;