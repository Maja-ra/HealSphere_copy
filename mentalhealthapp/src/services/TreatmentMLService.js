import axios from "axios";

const API_BASE_URL = 'http://localhost:8000'; 
//const API_BASE_URL = 'http://127.0.0.1:8000';

// export const fetchQuestionOptions = async (token) => {
//     const res = await axios.get(`${BASE_URL}/crisis/descriptions`, {
//         headers: { Authorization: `Bearer ${token}` },
//     });
//     return res.data;
// };

export const predictTreatment = async (questionData) => {
    return axios.post(`${API_BASE_URL}/predict`, questionData);
};

export const getFeatures = async () => {
    return axios.get(`${API_BASE_URL}/features`);
};

export const healthCheck = async () => {
    return axios.get(`${API_BASE_URL}/health`);
};