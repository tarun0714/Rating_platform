export interface User {
    id: number;
    name: string;
    email: string;
    address?: string;
    role: 'ADMIN' | 'USER' | 'STORE_OWNER';
    storeId?: number;
    createdAt: string;
}

export interface Store {
    id: number;
    name: string;
    email: string;
    address?: string;
    averageRating?: number;
    totalRatings?: number;
    userRating?: number | null;
    createdAt: string;
}

export interface Rating {
    id: number;
    userId: number;
    storeId: number;
    rating: number;
    createdAt: string;
    store?: {
        name: string;
    };
    user?: {
        name: string;
    };
}

export interface AuthResponse {
    user: User;
    access_token: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    name: string;
    email: string;
    password: string;
    address?: string;
    role?: 'ADMIN' | 'USER' | 'STORE_OWNER';
}

export interface DashboardStats {
    totalUsers?: number;
    totalStores?: number;
    totalRatings?: number;
    storesRated?: number;
    averageRatingGiven?: number;
    averageRating?: number;
    usersGrowth?: number;
    storesGrowth?: number;
    ratingsGrowth?: number;
}
