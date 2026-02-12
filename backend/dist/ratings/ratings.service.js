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
exports.RatingsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let RatingsService = class RatingsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, createRatingDto) {
        const { storeId, rating } = createRatingDto;
        const store = await this.prisma.store.findUnique({
            where: { id: storeId },
        });
        if (!store) {
            throw new common_1.NotFoundException('Store not found');
        }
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
    async update(userId, ratingId, updateRatingDto) {
        const existingRating = await this.prisma.rating.findUnique({
            where: { id: ratingId },
        });
        if (!existingRating) {
            throw new common_1.NotFoundException('Rating not found');
        }
        if (existingRating.userId !== userId) {
            throw new common_1.ForbiddenException('You can only update your own ratings');
        }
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
    async findByStore(storeId) {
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
};
exports.RatingsService = RatingsService;
exports.RatingsService = RatingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RatingsService);
//# sourceMappingURL=ratings.service.js.map