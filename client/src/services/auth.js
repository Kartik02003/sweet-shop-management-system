import api from "./api";

// LOGIN
export const login = async (data) => {
    const res = await api.post("/auth/login", data);

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    return res.data;
};


// REGISTER
export const register = async (data) => {
    const res = await api.post("/auth/register", data);
    return res.data;
};

// LOGOUT
export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
};

export const getUser = () => {
    try {
        const user = localStorage.getItem("user");
        if (!user || user === "undefined") return null;
        return JSON.parse(user);
    } catch (error) {
        return null;
    }
};

export const isAdmin = () => {
    const user = getUser();
    return user?.role === "admin";
};

export const isAuthenticated = () => {
    return !!localStorage.getItem("token");
};

