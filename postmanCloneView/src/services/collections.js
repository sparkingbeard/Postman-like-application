import axios from "axios";

const API_BASE_URL = "http://localhost:3000/api/collections";

export const getCollectionsByWorkspace = async (workspaceId) => {
  const token = localStorage.getItem("token");
  return axios.get(`${API_BASE_URL}/workspace/${workspaceId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const createCollection = async (collectionData, workspace_id) => {
  const token = localStorage.getItem("token");
  return axios.post(`${API_BASE_URL}/workspace/${workspace_id}`, collectionData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const deleteById = async (collection_id)=>{
  const token = localStorage.getItem('token');
  return axios.delete(`${API_BASE_URL}/${collection_id}`, {
    headers: {
     Authorization: `Bearer ${token}`,
    },
  });
}

export const updateCollectionById = async (colection_id, data)=>{
  const token = localStorage.getItem('token');
  return axios.put(`${API_BASE_URL}/${colection_id}`, data, {
    headers:{
      Authorization: `Bearer ${token} `
    }
  });

}