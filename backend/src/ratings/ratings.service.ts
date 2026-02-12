import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';

@Injectable()
export class RatingsService {
    constructor(private prisma: PrismaService) { }

    async create(userId: number, createRatingDto: CreateRatingDto) {
        const { storeId, rating } = createRatingDto;

        // Check if store exists
        const store = await this.prisma.store.findUnique({
            where: { id: storeId },
        });

        if (!store) {
            throw new NotFoundException('Store not found');
        }

        // Upsert rating (create or update if exists)
        const ratingRecord = await this.prisma.rating.upsert({
            where: {
                userId_storeId: {
                    userId,
                    storeId,
                },
            },
            update: {
                rating,
            },
            create: {
                userId,
                storeId,
                rating,
            },
            include: {
                store: {
                    select: {
                        name: true,
                    },
                },
            },
        });

        return ratingRecord;
    }

    async update(userId: number, ratingId: number, updateRatingDto: UpdateRatingDto) {
        // Find rating
        const existingRating = await this.prisma.rating.findUnique({
            where: { id: ratingId },
        });

        if (!existingRating) {
            throw new NotFoundException('Rating not found');
        }

        // Check if user owns this rating
        if (existingRating.userId !== userId) {
            throw new ForbiddenException('You can only update your own ratings');
        }

        // Update rating
        const updatedRating = await this.prisma.rating.update({
            where: { id: ratingId },
            data: { rating: updateRatingDto.rating },
            include: {
                store: {
                    select: {
                        name: true,
                    },
                },
            },
        });

        return updatedRating;
    }

    async findByStore(storeId: number) {
        const ratings = await this.prisma.rating.findMany({
            where: { storeId },
            include: {
                user: {
                    select: {
                        name: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });

        return ratings;
    }
}
