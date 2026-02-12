import api from './api';
import type { Store } from '../types';

export const storesService = {
    getAll: async (filters?: { name?: string; address?: string }): Promise<Store[]> => {
        const response = await api.get('/stores', { params: filters });
        return response.data;
    },

    getById: async (id: number): Promise<Store> => {
        const response = await api.get(`/stores/${id}`);
        return response.data;
    },

    create: async (data: { name: string; email: string; address?: string }): Promise<Store> => {
        const response = await api.post('/stores', data);
        return response.data;
    },
};
