import API from "../api/axiosConfig";

export const applyLeave = async (leaveData) => {

    const response = await API.post(
        "/leaves",
        leaveData
    );

    return response.data;
};

export const getLeavesByEmployee = async (
    employeeId
) => {

    const response = await API.get(
        `/leaves/employee/${employeeId}`
    );

    return response.data;
};

export const updateLeaveStatus = async (
    leaveId,
    status
) => {

    const response = await API.put(
        `/leaves/${leaveId}/status?status=${status}`
    );

    return response.data;
};