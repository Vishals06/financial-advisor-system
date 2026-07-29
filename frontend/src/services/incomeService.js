import axios from "axios";

const API_URL = "http://localhost:8080/api/transactions";

const getToken = () => localStorage.getItem("token");

export const getTransactions = async () => {
    const response = await axios.get(API_URL, {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    });
    return response.data;
};

export const addTransaction = async (transaction) => {
    const response = await axios.post(API_URL, transaction, {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    });
    return response.data;
};

export const deleteTransaction = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    });
    return response.data;
};

export const updateTransaction = async (id, transaction) => {
    const response = await axios.put(`${API_URL}/${id}`, transaction, {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    });
    return response.data;
};