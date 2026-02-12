import { PrismaService } from '../prisma/prisma.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { FilterStoresDto } from './dto/filter-stores.dto';
export declare class StoresService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(filters: FilterStoresDto): Promise<{
        averageRating: number;
        totalRatings: number;
        _count: {
            ratings: number;
        };
        email: string;
        name: string;
        address: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }[]>;
    findOne(id: number, userId?: number): Promise<{
        averageRating: number;
        totalRatings: number;
        distribution: {
            1: number;
            2: number;
            3: number;
            4: number;
            5: number;
        };
        userRating: number | null;
        ratings: {
            user: {
                name: string;
            };
            rating: number;
            createdAt: Date;
            id: number;
            userId: number;
        }[];
        _count: {
            ratings: number;
        };
        email: string;
        name: string;
        address: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }>;
    create(createStoreDto: CreateStoreDto): Promise<{
        email: string;
        name: string;
        address: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }>;
}
