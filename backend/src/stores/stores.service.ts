import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { FilterStoresDto } from './dto/filter-stores.dto';

@Injectable()
export class StoresService {
    constructor(private prisma: PrismaService) { }

    async findAll(filters: FilterStoresDto) {
        const where: any = {};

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

        // Calculate average rating for each store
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

    async findOne(id: number, userId?: number) {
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
            throw new NotFoundException('Store not found');
        }

        // Calculate average rating
        const totalRating = store.ratings.reduce((sum, r) => sum + r.rating, 0);
        const averageRating = store.ratings.length > 0 ? totalRating / store.ratings.length : 0;

        // Calculate rating distribution
        const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        store.ratings.forEach((r) => {
            distribution[r.rating]++;
        });

        // Find user's rating if userId provided
        let userRating: { id: number; rating: number; userId: number; user: { name: string }; createdAt: Date } | null = null;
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

    async create(createStoreDto: CreateStoreDto) {
        const store = await this.prisma.store.create({
            data: createStoreDto,
        });

        return store;
    }
}
