import axios from "axios";

const API_URL = "http://localhost:8080/api/goals";

const getToken = () => localStorage.getItem("token");

const config = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
});

export const getGoals = async () => {
  const response = await axios.get(API_URL, config());
  return response.data;
};

export const addGoal = async (goal) => {
  const response = await axios.post(API_URL, goal, config());
  return response.data;
};

export const updateGoal = async (id, goal) => {
  const response = await axios.put(`${API_URL}/${id}`, goal, config());
  return response.data;
};

export const deleteGoal = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`, config());
  return response.data;
};