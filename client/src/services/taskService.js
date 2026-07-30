import api from "../api/axios";

export const getTasks = async (params = {}) => {
    const response = await api.get("/tasks", {
        params,
    })

    return response.data;
}