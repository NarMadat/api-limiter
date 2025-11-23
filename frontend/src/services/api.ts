import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:3000', // Adjust the base URL as needed
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getUsers = async () => {
  const response = await apiClient.get('/users');
  return response.data;
};

export const createUser = async (userData) => {
  const response = await apiClient.post('/users', userData);
  return response.data;
};

// Add more API functions as needed
