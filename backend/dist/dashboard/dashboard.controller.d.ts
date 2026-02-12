import { DashboardService } from './dashboard.service';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
    getAdminDashboard(): Promise<{
        stats: {
            totalUsers: number;
            totalStores: number;
            totalRatings: number;
            activeUsers: number;
            usersGrowth: number;
            storesGrowth: number;
            ratingsGrowth: number;
        };
        recentActivity: {
            users: {
                email: string;
                name: string;
                role: import(".prisma/client").$Enums.Role;
                createdAt: Date;
                id: number;
            }[];
            stores: {
                email: string;
                name: string;
                createdAt: Date;
                id: number;
            }[];
            ratings: ({
                user: {
                    name: string;
                };
                store: {
                    name: string;
                };
            } & {
                rating: number;
                createdAt: Date;
                updatedAt: Date;
                id: number;
                storeId: number;
                userId: number;
            })[];
        };
        ratingTrends: (import(".prisma/client").Prisma.PickEnumerable<import(".prisma/client").Prisma.RatingGroupByOutputType, "createdAt"[]> & {
            _count: number;
        })[];
    }>;
    getUserDashboard(user: any): Promise<{
        stats: {
            storesRated: number;
            averageRatingGiven: number;
        };
        recentRatings: ({
            store: {
                name: string;
                address: string | null;
                id: number;
            };
        } & {
            rating: number;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            storeId: number;
            userId: number;
        })[];
        allRatings: ({
            store: {
                name: string;
                address: string | null;
                id: number;
            };
        } & {
            rating: number;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            storeId: number;
            userId: number;
        })[];
    }>;
    getStoreOwnerDashboard(user: any): Promise<{
        store: {
            id: number;
            name: string;
            email: string;
            address: string | null;
        };
        stats: {
            averageRating: number;
            totalRatings: number;
            trend: number;
        };
        distribution: {
            1: number;
            2: number;
            3: number;
            4: number;
            5: number;
        };
        distributionPercentage: {};
        recentRatings: ({
            user: {
                name: string;
            };
        } & {
            rating: number;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            storeId: number;
            userId: number;
        })[];
        ratingTrend: ({
            user: {
                name: string;
            };
        } & {
            rating: number;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            storeId: number;
            userId: number;
        })[];
    }>;
}
