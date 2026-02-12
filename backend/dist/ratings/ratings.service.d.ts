import { PrismaService } from '../prisma/prisma.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';
export declare class RatingsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: number, createRatingDto: CreateRatingDto): Promise<{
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
    }>;
    update(userId: number, ratingId: number, updateRatingDto: UpdateRatingDto): Promise<{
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
    }>;
    findByStore(storeId: number): Promise<({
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
    })[]>;
}
