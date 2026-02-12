"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let DashboardService = class DashboardService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getAdminDashboard() {
        const totalUsers = await this.prisma.user.count();
        const totalStores = await this.prisma.store.count();
        const totalRatings = await this.prisma.rating.count();
        const lastMonth = new Date();
        lastMonth.setMonth(lastMonth.getMonth() - 1);
        const usersLastMonth = await this.prisma.user.count({
            where: { createdAt: { gte: lastMonth } },
        });
        const storesLastMonth = await this.prisma.store.count({
            where: { createdAt: { gte: lastMonth } },
        });
        const ratingsLastMonth = await this.prisma.rating.count({
            where: { createdAt: { gte: lastMonth } },
        });
        const usersGrowth = totalUsers > 0 ? Math.round((usersLastMonth / totalUsers) * 100) : 0;
        const storesGrowth = totalStores > 0 ? Math.round((storesLastMonth / totalStores) * 100) : 0;
        const ratingsGrowth = totalRatings > 0 ? Math.round((ratingsLastMonth / totalRatings) * 100) : 0;
        const recentUsers = await this.prisma.user.findMany({
            take: 5,
            orderBy: { createdAt: 'desc' },
            select: { id: true, name: true, email: true, role: true, createdAt: true },
        });
        const recentStores = await this.prisma.store.findMany({
            take: 5,
            orderBy: { createdAt: 'desc' },
            select: { id: true, name: true, email: true, createdAt: true },
        });
        const recentRatings = await this.prisma.rating.findMany({
            take: 10,
            orderBy: { createdAt: 'desc' },
            include: {
                user: { select: { name: true } },
                store: { select: { name: true } },
            },
        });
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        const ratingTrends = await this.prisma.rating.groupBy({
            by: ['createdAt'],
            where: { createdAt: { gte: sevenDaysAgo } },
            _count: true,
        });
        return {
            stats: {
                totalUsers,
                totalStores,
                totalRatings,
                activeUsers: totalUsers,
                usersGrowth,
                storesGrowth,
                ratingsGrowth,
            },
            recentActivity: {
                users: recentUsers,
                stores: recentStores,
                ratings: recentRatings,
            },
            ratingTrends,
        };
    }
    async getUserDashboard(userId) {
        const userRatings = await this.prisma.rating.findMany({
            where: { userId },
            include: {
                store: {
                    select: {
                        id: true,
                        name: true,
                        address: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
        const storesRated = userRatings.length;
        const totalRating = userRatings.reduce((sum, r) => sum + r.rating, 0);
        const averageRatingGiven = storesRated > 0 ? totalRating / storesRated : 0;
        return {
            stats: {
                storesRated,
                averageRatingGiven: Math.round(averageRatingGiven * 10) / 10,
            },
            recentRatings: userRatings.slice(0, 5),
            allRatings: userRatings,
        };
    }
    async getStoreOwnerDashboard(storeId) {
        const store = await this.prisma.store.findUnique({
            where: { id: storeId },
            include: {
                ratings: {
                    include: {
                        user: {
                            select: {
                                name: true,
                            },
                        },
                    },
                    orderBy: { createdAt: 'desc' },
                },
            },
        });
        if (!store) {
            return null;
        }
        const totalRating = store.ratings.reduce((sum, r) => sum + r.rating, 0);
        const averageRating = store.ratings.length > 0 ? totalRating / store.ratings.length : 0;
        const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        store.ratings.forEach((r) => {
            distribution[r.rating]++;
        });
        const distributionPercentage = {};
        Object.keys(distribution).forEach((key) => {
            distributionPercentage[key] = store.ratings.length > 0
                ? Math.round((distribution[key] / store.ratings.length) * 100)
                : 0;
        });
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const recentRatings = store.ratings.filter((r) => r.createdAt >= thirtyDaysAgo);
        const recentAverage = recentRatings.length > 0
            ? recentRatings.reduce((sum, r) => sum + r.rating, 0) / recentRatings.length
            : 0;
        const trend = recentAverage - averageRating;
        return {
            store: {
                id: store.id,
                name: store.name,
                email: store.email,
                address: store.address,
            },
            stats: {
                averageRating: Math.round(averageRating * 10) / 10,
                totalRatings: store.ratings.length,
                trend: Math.round(trend * 10) / 10,
            },
            distribution,
            distributionPercentage,
            recentRatings: store.ratings.slice(0, 10),
            ratingTrend: recentRatings,
        };
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map