import api from './api';
import type { Rating } from '../types';

export const ratingsService = {
    create: async (data: { storeId: number; rating: number }): Promise<Rating> => {
        const response = await api.post('/ratings', data);
        return response.data;
    },

    update: async (id: number, rating: number): Promise<Rating> => {
        const response = await api.patch(`/ratings/${id}`, { rating });
        return response.data;
    },

    getByStore: async (storeId: number): Promise<Rating[]> => {
        const response = await api.get(`/ratings/store/${storeId}`);
        return response.data;
    },
};
