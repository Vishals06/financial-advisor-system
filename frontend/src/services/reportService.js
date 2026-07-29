import axios from "axios";

const API_URL = "http://localhost:8080/api/report/monthly";

const getToken = () => localStorage.getItem("token");

const config = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`
    }
});

export const getMonthlyReport = async () => {
    const response = await axios.get(API_URL, config());
    return response.data;
};