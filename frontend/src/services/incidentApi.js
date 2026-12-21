import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/incidents';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Fetch all incidents
export const getIncidents = async () => {
  const response = await apiClient.get('/');
  return response.data;
};

// Create a new incident
export const createIncident = async (incidentData) => {
  const response = await apiClient.post('/', incidentData);
  return response.data;
};

// Update an existing incident (e.g., status or severity)
export const updateIncident = async (id, updates) => {
  const response = await apiClient.patch(`/${id}`, updates);
  return response.data;
};

// Delete an incident by ID
export const deleteIncident = async (id) => {
  const response = await apiClient.delete(`/${id}`);
  return response.data;
};
