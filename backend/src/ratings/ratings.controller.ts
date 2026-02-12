import { Controller, Get, Post, Body, Param, Patch, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { RatingsService } from './ratings.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Ratings')
@Controller('ratings')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class RatingsController {
    constructor(private readonly ratingsService: RatingsService) { }

    @Post()
    @ApiOperation({ summary: 'Create or update rating for a store' })
    @ApiResponse({ status: 201, description: 'Rating created/updated successfully' })
    @ApiResponse({ status: 404, description: 'Store not found' })
    async create(@CurrentUser() user: any, @Body() createRatingDto: CreateRatingDto) {
        return this.ratingsService.create(user.id, createRatingDto);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update existing rating' })
    @ApiResponse({ status: 200, description: 'Rating updated successfully' })
    @ApiResponse({ status: 403, description: 'Forbidden - not your rating' })
    @ApiResponse({ status: 404, description: 'Rating not found' })
    async update(
        @CurrentUser() user: any,
        @Param('id') id: string,
        @Body() updateRatingDto: UpdateRatingDto,
    ) {
        return this.ratingsService.update(user.id, +id, updateRatingDto);
    }

    @Get('store/:storeId')
    @ApiOperation({ summary: 'Get all ratings for a store' })
    @ApiResponse({ status: 200, description: 'Returns list of ratings' })
    async findByStore(@Param('storeId') storeId: string) {
        return this.ratingsService.findByStore(+storeId);
    }
}
