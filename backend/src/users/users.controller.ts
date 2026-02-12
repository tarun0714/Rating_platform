import { Controller, Get, Post, Body, Param, Patch, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { RegisterDto } from '../auth/dto/register.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { FilterUsersDto } from './dto/filter-users.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Role } from '@prisma/client';

@ApiTags('Users')
@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get()
    @Roles(Role.ADMIN)
    @ApiOperation({ summary: 'Get all users with filters (Admin only)' })
    @ApiResponse({ status: 200, description: 'Returns list of users' })
    async findAll(@Query() filters: FilterUsersDto) {
        return this.usersService.findAll(filters);
    }

    @Get(':id')
    @Roles(Role.ADMIN)
    @ApiOperation({ summary: 'Get user by ID (Admin only)' })
    @ApiResponse({ status: 200, description: 'Returns user details' })
    @ApiResponse({ status: 404, description: 'User not found' })
    async findOne(@Param('id') id: string) {
        return this.usersService.findOne(+id);
    }

    @Post()
    @Roles(Role.ADMIN)
    @ApiOperation({ summary: 'Create new user (Admin only)' })
    @ApiResponse({ status: 201, description: 'User created successfully' })
    async create(@Body() createUserDto: RegisterDto) {
        return this.usersService.create(createUserDto);
    }

    @Patch('password')
    @ApiOperation({ summary: 'Update own password' })
    @ApiResponse({ status: 200, description: 'Password updated successfully' })
    @ApiResponse({ status: 401, description: 'Current password is incorrect' })
    async updatePassword(
        @CurrentUser() user: any,
        @Body() updatePasswordDto: UpdatePasswordDto,
    ) {
        return this.usersService.updatePassword(user.id, updatePasswordDto);
    }
}
