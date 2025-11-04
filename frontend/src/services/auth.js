import axios from 'axios';

const API_URL = 'http://localhost:8000/api/auth';

export const SignUp = async (userData) => {
  try {
    const response = await axios.post(`${API_URL}/SignUp`, userData, {
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Registration failed');
  }
};

export const SignIn = async (credentials) => {
  try {
    const response = await axios.post(`${API_URL}/SignIn`, credentials, {
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Login failed');
  }
};

export const SignOut = async () => {
  try {
    const response = await axios.post(`${API_URL}/SignOut`, {}, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Logout failed');
  }
};
