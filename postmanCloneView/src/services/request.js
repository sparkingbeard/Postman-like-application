import axios from "axios";

const API_BASE_URL = "http://localhost:3000/api/requests";

export const fetchAllRequestsByCollection = async (collection_id) => {
  const token = localStorage.getItem("token");
  return axios.get(`${API_BASE_URL}/collection/${collection_id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
