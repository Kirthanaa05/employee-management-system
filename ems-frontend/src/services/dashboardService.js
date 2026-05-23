import api from "../api/axiosConfig";

export const getEmployeeCount = async () => {
    const response =
        await api.get("/employees/count");

    return response.data;
};

export const getTaskCount = async () => {
    const response =
        await api.get("/tasks/count");

    return response.data;
};

export const getAttendanceCount = async () => {
    const response =
        await api.get("/attendance/count");

    return response.data;
};

export const getLeaveCount = async () => {
    const response =
        await api.get("/leaves/count");

    return response.data;
};