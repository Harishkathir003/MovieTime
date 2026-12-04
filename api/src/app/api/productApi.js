import axios from "axios";
import API_BASE_URL from "../config/apiConfig";


// GET ALL PRODUCTS
export const getProducts = async () => {

    try {

        const response = await axios.get(
            `${API_BASE_URL}/fetch_product_list`
        );

        return response.data;

    } catch (error) {

        console.log("Get Products Error:", error);

        throw error;
    }
};


// GET ONE PRODUCT
export const getProduct = async (id) => {

    try {

        const response = await axios.post(
            `${API_BASE_URL}/fetch_one_product_details`, { id }
        );

        return response.data;

    } catch (error) {

        console.log("Get Product Error:", error);

        throw error;
    }
};


// ADD PRODUCT
export const createProduct = async (data) => {

    try {

        const response = await axios.post(
            `${API_BASE_URL}/add_product`,
            data
        );

        return response.data;

    } catch (error) {

        console.log("Create Product Error:", error);

        throw error;
    }
};


// UPDATE PRODUCT
export const updateProduct = async (id, data) => {

    try {

        const response = await axios.post(
            `${API_BASE_URL}/update_product_details`,
            {
                id: id,
                ...data
            }
        );

        return response.data;

    } catch (error) {

        console.log("Update Product Error:", error);

        throw error;
    }
};


// DELETE PRODUCT
export const deleteProduct = async (id) => {

    try {

        const response = await axios.post(
            `${API_BASE_URL}/remove_product_details`,
            {
                id: id
            }
        );

        return response.data;

    } catch (error) {

        console.log("Delete Product Error:", error);

        throw error;
    }
};
