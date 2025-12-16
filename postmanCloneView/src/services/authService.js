import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api/auth'; // base url to connect with backend

export const registerUser = async (email, password) => {
    try {
        const res = await axios.post(`${API_BASE_URL}/register`, { email, password });
        return res.data;
    } catch (error) {
        return error.response?.data || 'Something went wrong'; // it means if error.response is undefined or null then something went wrong will be thrown. if response is present then data will be thrown. ?. is used for optional chaining.
    }

};

export const loginUser = async (email, password) => {
    try {
        const res = await axios.post(`${API_BASE_URL}/login`, { email, password });
        return res.data;
    } catch (error) {
        throw error.response?.data || 'something went wrong';
    }
}
