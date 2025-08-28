import { createContext, useState } from "react";
import { supabase } from '../utils/supabase';

interface AuthContextProps {
    user: any,
    isLoading: boolean,
    login: (email: string, password: string) => Promise<boolean>,
    register: (email: string, password: string) => Promise<void>,
    logout: () => void

}

const fakeDataSource = [
    {
        email: "test@test.com",
        password: "12345678",
        name: "TEST"
    },
    {
        email: "test1@test.com",
        password: "12345678",
        name: "TEST"
    },
    {
        email: "test2@test.com",
        password: "12345678",
        name: "TEST"
    }
]

export const AuthContext = createContext({} as AuthContextProps);

export const AuthProvider = ({ children }: any) => {

    const [user, setUser] = useState<{ email: string; password: string; name: string } | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const login = async (email: string, password: string) => {
    const foundUser = fakeDataSource.find(
        (u) => u.email === email && u.password === password
    );
    
    if (foundUser) {
        setUser(foundUser);
        return true;
    } else {
        setUser(null);
        return false;
    }
    }

    const register = async (email: string, password: string) => {
        const response = await supabase.auth.signUp({ email, password });
    }

    const logout = async () => {
        setUser(null);
    }

    return <AuthContext.Provider
        value={{
            user,
            isLoading,
            login,
            register,
            logout
        }}
    >
        {children}
    </AuthContext.Provider>
}