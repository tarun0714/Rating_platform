import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { StoresService } from './stores.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { FilterStoresDto } from './dto/filter-stores.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Role } from '@prisma/client';

@ApiTags('Stores')
@Controller('stores')
export class StoresController {
    constructor(private readonly storesService: StoresService) { }

    @Get()
    @ApiOperation({ summary: 'Get all stores with average ratings' })
    @ApiResponse({ status: 200, description: 'Returns list of stores' })
    async findAll(@Query() filters: FilterStoresDto) {
        return this.storesService.findAll(filters);
    }

    @Get(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Get store details with ratings' })
    @ApiResponse({ status: 200, description: 'Returns store details' })
    @ApiResponse({ status: 404, description: 'Store not found' })
    async findOne(@Param('id') id: string, @CurrentUser() user: any) {
        return this.storesService.findOne(+id, user?.id);
    }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Create new store (Admin only)' })
    @ApiResponse({ status: 201, description: 'Store created successfully' })
    async create(@Body() createStoreDto: CreateStoreDto) {
        return this.storesService.create(createStoreDto);
    }
}
