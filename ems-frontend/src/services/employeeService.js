import API from "../api/axiosConfig";

export const getEmployees = async() =>{
    const response = await API.get("/employees");

    return response.data;
};

export const addEmployee = async (employeeData) =>{
    const response = await API.post(
        "/employees",
        employeeData
    );

    return response.data;
};

export const deleteEmployee = async (id) =>{
    const response = await API.delete(
        `/employees/${id}`
    );
};