import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8080/api/tasks",
    headers: {
        "Content-Type": "application/json"
    }
});

export const getTasks = async () => {
    const response = await API.get("");
    return response.data;
};

export const getTaskById = async (id) => {
    const response = await API.get(`/${id}`);
    return response.data;
};

export const createTask = async (task) => {
    const response = await API.post("", task);
    return response.data;
};

export const updateTask = async (id, task) => {
    const response = await API.put(`/${id}`, task);
    return response.data;
};

export const deleteTask = async (id) => {
    await API.delete(`/${id}`);
};