import axios from "axios";
import API_BASE_URL from "../config/apiConfig";


// GET ALL USERS
export const getUsers = async () => {

    try {

        const response = await axios.get(
            `${API_BASE_URL}/fetch_user_list`
            // 'http://127.0.0.1:8000/adm/fetch_user_list'
        );

        return response.data

    } catch (error) {

        console.log("Get Users Error:", error);

        throw error;
    }
};


// GET ONE USER
// export const getUser = async (id) => {

//     try {

//         const response = await axios.post(
//             `${API_BASE_URL}/fetch_one_user_details`, { id }
//         );

//         return response.data;

//     } catch (error) {

//         console.log("Get User Error:", error);

//         throw error;
//     }
// };


// ADD USER
export const createUser = async (data) => {

    try {

        const response = await axios.post(
            `${API_BASE_URL}/add_user`,
            data
        );

        return response.data;

    } catch (error) {

        console.log("Create User Error:", error);

        throw error;
    }
};


// UPDATE USER
export const updateUser = async (id, data) => {

    try {

        const response = await axios.post(
            `${API_BASE_URL}/update_user_details`,
            {
                id: id,
                ...data
            }
        );

        return response.data;

    } catch (error) {

        console.log("Update User Error:", error);

        throw error;
    }
};


// DELETE USER
export const deleteUser = async (id) => {

    try {

        const response = await axios.post(
            `${API_BASE_URL}/remove_user_details`,
            {
                id: id
            }
        );

        return response.data;

    } catch (error) {

        console.log("Delete User Error:", error);

        throw error;
    }
};
