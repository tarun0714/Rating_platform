import api from './api';
import type { AuthResponse, LoginCredentials, RegisterData } from '../types';

export const authService = {
    login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
        try {
            console.log('Sending login request to:', api.defaults.baseURL + '/auth/login');
            const response = await api.post('/auth/login', credentials);
            console.log('Login API response:', response.data);
            return response.data;
        } catch (error: any) {
            console.error('Login API error:', error);
            if (error.response) {
                console.error('Response status:', error.response.status);
                console.error('Response data:', error.response.data);
            } else if (error.request) {
                console.error('No response received. Request:', error.request);
            }
            throw error;
        }
    },

    register: async (data: RegisterData): Promise<AuthResponse> => {
        const response = await api.post('/auth/register', data);
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },
};
