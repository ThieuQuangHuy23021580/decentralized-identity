import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface LoginResponse {
  success: boolean;
  message: string;
  user?: {
    name: string;
    email: string;
    createdAt: number;
    verified: boolean;
    active: boolean;
  };
  isAdmin?: boolean;
}

export const identityAPI = {
  hello: async () => {
    const response = await api.get('/hello');
    return response.data;
  },

  login: async (address: string): Promise<LoginResponse> => {
    const response = await api.post('/login', { address });
    return response.data;
  },

  getUser: async (address: string) => {
    const response = await api.get(`/user/${address}`);
    return response.data;
  },

  checkPermission: async (address: string, permission: string) => {
    const response = await api.get(`/user/${address}/permission/${permission}`);
    return response.data;
  },

  isRegistered: async (address: string) => {
    const response = await api.get(`/user/${address}/registered`);
    return response.data;
  },

  isAdmin: async (address: string) => {
    const response = await api.get(`/admin/${address}`);
    return response.data;
  },

  setContractAddress: async (address: string) => {
    const response = await api.post('/contract/address', { address });
    return response.data;
  },
};


