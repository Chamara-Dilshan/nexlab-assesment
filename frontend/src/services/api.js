import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Get token from localStorage
const getToken = () => {
    return localStorage.getItem('token');
};

// Configure headers with token
const getConfig = () => {
    const token = getToken();
    return {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    };
};

const api = {
    // ===== AUTH =====
    login: async (email, password) => {
        try {
            const response = await axios.post(`${API_URL}/auth/login`, {
                email,
                password
            });
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    verifyToken: async () => {
        try {
            const response = await axios.get(`${API_URL}/auth/verify`, getConfig());
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    // ===== PROJECTS =====
    getProjects: async () => {
        try {
            const response = await axios.get(`${API_URL}/projects`, getConfig());
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    getRevenue: async () => {
        try {
            const response = await axios.get(`${API_URL}/projects/revenue`, getConfig());
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    createProject: async (projectData) => {
        try {
            const response = await axios.post(`${API_URL}/projects`, projectData, getConfig());
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    updateProject: async (id, status) => {
        try {
            const response = await axios.put(
                `${API_URL}/projects/${id}`,
                { status },
                getConfig()
            );
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    // ===== USERS =====
    getUsers: async () => {
        try {
            const response = await axios.get(`${API_URL}/users`, getConfig());
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    createUser: async (userData) => {
        try {
            const response = await axios.post(`${API_URL}/users`, userData, getConfig());
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};

export default api;