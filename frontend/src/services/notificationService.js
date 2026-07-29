import axios from "axios";

const API_URL = "http://localhost:8080/api/notifications";

const getToken = () => localStorage.getItem("token");

const config = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`
    }
});

export const getNotifications = async () => {
    const response = await axios.get(API_URL, config());
    return response.data;
};

export const markAsRead = async (id) => {
    const response = await axios.put(`${API_URL}/${id}/read`, {}, config());
    return response.data;
};

export const deleteNotification = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, config());
    return response.data;
};
