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
exports.StoresService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let StoresService = class StoresService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(filters) {
        const where = {};
        if (filters.name) {
            where.name = { contains: filters.name, mode: 'insensitive' };
        }
        if (filters.address) {
            where.address = { contains: filters.address, mode: 'insensitive' };
        }
        const stores = await this.prisma.store.findMany({
            where,
            include: {
                ratings: {
                    select: {
                        rating: true,
                    },
                },
                _count: {
                    select: {
                        ratings: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
        const storesWithAverage = stores.map((store) => {
            const totalRating = store.ratings.reduce((sum, r) => sum + r.rating, 0);
            const averageRating = store.ratings.length > 0 ? totalRating / store.ratings.length : 0;
            const { ratings, ...storeData } = store;
            return {
                ...storeData,
                averageRating: Math.round(averageRating * 10) / 10,
                totalRatings: store._count.ratings,
            };
        });
        return storesWithAverage;
    }
    async findOne(id, userId) {
        const store = await this.prisma.store.findUnique({
            where: { id },
            include: {
                ratings: {
                    select: {
                        id: true,
                        rating: true,
                        userId: true,
                        user: {
                            select: {
                                name: true,
                            },
                        },
                        createdAt: true,
                    },
                    orderBy: { createdAt: 'desc' },
                },
                _count: {
                    select: {
                        ratings: true,
                    },
                },
            },
        });
        if (!store) {
            throw new common_1.NotFoundException('Store not found');
        }
        const totalRating = store.ratings.reduce((sum, r) => sum + r.rating, 0);
        const averageRating = store.ratings.length > 0 ? totalRating / store.ratings.length : 0;
        const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        store.ratings.forEach((r) => {
            distribution[r.rating]++;
        });
        let userRating = null;
        if (userId) {
            userRating = store.ratings.find((r) => r.userId === userId) || null;
        }
        return {
            ...store,
            averageRating: Math.round(averageRating * 10) / 10,
            totalRatings: store._count.ratings,
            distribution,
            userRating: userRating ? userRating.rating : null,
        };
    }
    async create(createStoreDto) {
        const store = await this.prisma.store.create({
            data: createStoreDto,
        });
        return store;
    }
};
exports.StoresService = StoresService;
exports.StoresService = StoresService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StoresService);
//# sourceMappingURL=stores.service.js.map