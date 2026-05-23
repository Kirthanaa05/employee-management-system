import API from "../api/axiosConfig";

export const loginUser = async(loginData) =>{
    const response = await API.post(
        "/auth/login",
        loginData
    );

    return response.data;
}