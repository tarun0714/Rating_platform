import { RatingsService } from './ratings.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';
export declare class RatingsController {
    private readonly ratingsService;
    constructor(ratingsService: RatingsService);
    create(user: any, createRatingDto: CreateRatingDto): Promise<{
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
    update(user: any, id: string, updateRatingDto: UpdateRatingDto): Promise<{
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
    findByStore(storeId: string): Promise<({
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
