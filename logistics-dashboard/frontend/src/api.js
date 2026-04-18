import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const fetchRoutes = async () => {
    try {
        const response = await axios.get(`${API_URL}/routes`);
        return response.data;
    } catch (error) {
        console.error("Error fetching routes:", error);
        throw error;
    }
};

export const fetchAIRecommendation = async (routeId) => {
    try {
        const response = await axios.post(`${API_URL}/recommendations`, { routeId });
        return response.data;
    } catch (error) {
        console.error("Error fetching AI recommendation:", error);
        throw error;
    }
};
