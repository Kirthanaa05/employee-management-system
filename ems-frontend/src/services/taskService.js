import API from "../api/axiosConfig";

export const getTasks = async () =>{
    const response = await API.get("/tasks");

    return response.data;
};

export const createTask = async (taskData) =>{
    const response = await API.post(
        "/tasks",
        taskData
    );

    return response.data;
};

export const updateTaskStatus = async(
    taskId,
    status
) => {
    const response = await API.put(
        `/tasks/${taskId}/status?status=${status}`
    );

    return response.data;
};

export const deleteTask = async (taskId) =>{
    const response = await API.delete(
        `/tasks/${taskId}`
    );

    return response.data;
}