import axios from "axios";

const API_URL = "http://localhost:8080/api/reminders";

const getToken = () => localStorage.getItem("token");

const config = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`
    }
});

export const getReminders = async () => {
    const response = await axios.get(API_URL, config());
    return response.data;
};

export const addReminder = async (reminder) => {
    const response = await axios.post(API_URL, reminder, config());
    return response.data;
};

export const markAsPaid = async (id) => {
    const response = await axios.put(`${API_URL}/${id}/pay`, {}, config());
    return response.data;
};

export const deleteReminder = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, config());
    return response.data;
};