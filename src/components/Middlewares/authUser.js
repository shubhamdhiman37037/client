
import axios from "axios";

export const verifyToken = async () => {
    const token = localStorage.getItem("token");
    if (!token) return false;

    try {
        const response = await axios.post("http://localhost:1975/isVerified", { token });
        return response.data;
    } catch (error) {
        console.error("Token verification failed:", error.message);
        return false;
    }
};
