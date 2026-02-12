import { Controller, Get, UseGuards, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Role } from '@prisma/client';

@ApiTags('Dashboard')
@Controller('dashboard')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class DashboardController {
    constructor(private readonly dashboardService: DashboardService) { }

    @Get('admin')
    @Roles(Role.ADMIN)
    @ApiOperation({ summary: 'Get admin dashboard data' })
    @ApiResponse({ status: 200, description: 'Returns admin dashboard statistics' })
    async getAdminDashboard() {
        return this.dashboardService.getAdminDashboard();
    }

    @Get('user')
    @Roles(Role.USER)
    @ApiOperation({ summary: 'Get user dashboard data' })
    @ApiResponse({ status: 200, description: 'Returns user dashboard statistics' })
    async getUserDashboard(@CurrentUser() user: any) {
        return this.dashboardService.getUserDashboard(user.id);
    }

    @Get('store-owner')
    @Roles(Role.STORE_OWNER)
    @ApiOperation({ summary: 'Get store owner dashboard data' })
    @ApiResponse({ status: 200, description: 'Returns store owner dashboard statistics' })
    @ApiResponse({ status: 404, description: 'Store not found' })
    async getStoreOwnerDashboard(@CurrentUser() user: any) {
        if (!user.storeId) {
            throw new NotFoundException('No store associated with this account');
        }

        const dashboard = await this.dashboardService.getStoreOwnerDashboard(user.storeId);

        if (!dashboard) {
            throw new NotFoundException('Store not found');
        }

        return dashboard;
    }
}
