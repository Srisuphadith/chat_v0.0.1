import React, { createContext, useContext, useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

type UserType = {
    id: number;
    username: string;
};

type ContextType = {
    isLogin: boolean;
    loading: boolean;
    userData: UserType | null;
    getAuth: () => Promise<void>;
};

const AuthContext = createContext<ContextType | null>(null);

export const AuthProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const [userData, setUserData] = useState<UserType | null>(null);
    const [loading, setLoading] = useState(true);

    const getAuth = async () => {
        try {
            const res = await fetch(`${API_URL}/auth/me`, {
                method: "GET",
                credentials: "include",
            });

            const data = await res.json();

            if (res.ok) {
                setUserData(data);
            } else {
                setUserData(null);
                console.log("Auth failed");
                console.log(data.detail);
            }
        } catch (err) {
            console.error(err);
            setUserData(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getAuth();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                isLogin: userData !== null,
                loading,
                userData,
                getAuth,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useUserContext = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useUserContext must be used inside AuthProvider"
        );
    }

    return context;
};