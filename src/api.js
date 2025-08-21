// src/api.js
import axios from 'axios';

const API_URL = 'http://localhost:5000';

export const login = (username, password) =>
  axios.post(`${API_URL}/login`, { username, password });

export const getUsers = () => axios.get(`${API_URL}/users`);

export const getTasks = () => axios.get(`${API_URL}/tasks`);

export const createTask = (taskData) => axios.post(`${API_URL}/tasks`, taskData);

export const updateTask = (taskId, status) => axios.put(`${API_URL}/tasks/${taskId}`, { status });
