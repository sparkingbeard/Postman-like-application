import axios from "axios"

const API_Base_URL = 'http://localhost:3000/api/workspaces'

export const getAllWorkspaces = async () => {
    const token = localStorage.getItem('token');
    return axios.get(API_Base_URL, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};

export const getWorspaceById = async (workspaceId) => {
    return axios.get(`${API_Base_URL}/${workspaceId}`);
};

export const createWorkspace = async (workspaceData) => {
    const token = localStorage.getItem('token');
    return axios.post(API_Base_URL, workspaceData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};

export const updateWorkspace = async (workspaceId, workspaceData) => {
    const token = localStorage.getItem('token');
    return axios.put(`${API_Base_URL}/${workspaceId}`, workspaceData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

}

export const deleteWorkspaceById = async (workspaceId) => {
    const token = localStorage.getItem('token');
    return axios.delete(`${API_Base_URL}/${workspaceId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}