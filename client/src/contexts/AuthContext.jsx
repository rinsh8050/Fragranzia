import { createContext, useState, useEffect, useContext } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [auth, setAuth] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const accessToken = localStorage.getItem("token");
        const image = localStorage.getItem("profileImage");
        const name = localStorage.getItem("name");
        const role = localStorage.getItem("role");
        const id = localStorage.getItem("userId");

        if (accessToken && role) {
            setAuth({
                accessToken,
                role,
                image,
                name,
                id
            });
        }

        setLoading(false);
    }, []);

    return (
        <AuthContext.Provider value={{ auth, setAuth, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);