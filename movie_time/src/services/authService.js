
const API_URL = "http://127.0.0.1:8000/api";

// Signup
export const signupUser = async (fullName, email, password) => {
    const response = await fetch(`${API_URL}/signup/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            fullName,
            email,
            password,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Signup failed");
    }

    localStorage.setItem("authToken", data.token);
    localStorage.setItem("authUser", JSON.stringify(data.user));

    return data;
};


// Login
export const loginUser = async (email, password) => {
    const response = await fetch(`${API_URL}/login/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email,
            password,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Login failed");
    }

    localStorage.setItem("authToken", data.token);
    localStorage.setItem("authUser", JSON.stringify(data.user));

    return data;
};


// Logout
export const logoutUser = async () => {
    const token = localStorage.getItem("authToken");

    if (token) {
        const response = await fetch(`${API_URL}/logout/`, {
            method: "POST",
            headers: {
                Authorization: `Token ${token}`,
            },
        });

        if (!response.ok) {
            throw new Error("Logout failed");
        }
    }

    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
};
