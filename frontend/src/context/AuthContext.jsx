import { createContext, useState, useEffect } from "react";

const AuthContext = createContext();

export default AuthContext;

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [authTokens, setAuthTokens] = useState(null);

    useEffect(() => {
        let token = localStorage.getItem("authTokens");
        let userData = localStorage.getItem("userData");
        
        if (token) {
            setAuthTokens(JSON.parse(token));
            setUser(JSON.parse(userData));
        }
    }, []);

    // 👇 FIXED LOGIN FUNCTION
    const loginUser = async (userInfo) => {
        // Note: Yahan koi e.preventDefault() NAHI hai.
        
        try {
            let response = await fetch("http://127.0.0.1:8000/api/login/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userInfo),
            });
            
            let data = await response.json();

            if (response.status === 200) {
                setAuthTokens(data);
                
                const userData = {
                    username: data.username, 
                    email: data.email,
                    isAdmin: data.is_admin // Backend se aa raha hai
                };
                
                localStorage.setItem("authTokens", JSON.stringify(data));
                localStorage.setItem("userData", JSON.stringify(userData));
                
                setUser(userData);
                alert("Login Success!");
                return true;
            } else {
                alert("Login Failed: " + JSON.stringify(data));
                return false;
            }
        } catch (error) {
            alert("Something went wrong!");
            return false;
        }
    };

    const logoutUser = () => {
        localStorage.removeItem("authTokens");
        localStorage.removeItem("userData");
        setAuthTokens(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, authTokens, loginUser, logoutUser }}>
            {children}
        </AuthContext.Provider>
    );
};