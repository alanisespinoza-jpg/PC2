import { useLocalStorage } from "@/hooks/useLocalStorage"
import type { ReactNode } from "react"
import type { LoginRequest, RegisterRequest, AuthResponse } from "@/types/auth"
import api from "@/services/api";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({children}:{children:ReactNode}) =>{
    const[token, setToken] = useLocalStorage("token","");

    const login = async(data:LoginRequest) => {
        const response = await api.post<AuthResponse>("/auth/login", data);
        setToken(response.data.token);};

    const register = async(data:RegisterRequest) => {
        const response = await api.post<AuthResponse>("/auth/register", data);
        setToken(response.data.token);};
    const logout = () => {setToken("");};


    return (<AuthContext.Provider value={{token, login, register, logout}}>
{children}
    </AuthContext.Provider>)

}