import API from "../api/axiosConfig";

// CHECK IN

export const checkIn = async (
    employeeId
) => {

    const response = await API.post(

        "/attendance/check-in",

        {
            employeeId: Number(employeeId),
        }
    );

    return response.data;
};

// CHECK OUT

export const checkOut = async (
    attendanceId
) => {

    const response = await API.put(

        `/attendance/check-out/${attendanceId}`
    );

    return response.data;
};

// GET EMPLOYEE ATTENDANCE

export const getAttendanceByEmployee = async (
    employeeId
) => {

    const response = await API.get(

        `/attendance/employee/${employeeId}`
    );

    return response.data;
};