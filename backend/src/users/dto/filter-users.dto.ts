import { IsOptional, IsString, IsEnum } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Role } from '@prisma/client';

export class FilterUsersDto {
    @ApiPropertyOptional({ description: 'Filter by name' })
    @IsOptional()
    @IsString()
    name?: string;

    @ApiPropertyOptional({ description: 'Filter by email' })
    @IsOptional()
    @IsString()
    email?: string;

    @ApiPropertyOptional({ description: 'Filter by address' })
    @IsOptional()
    @IsString()
    address?: string;

    @ApiPropertyOptional({ enum: Role, description: 'Filter by role' })
    @IsOptional()
    @IsEnum(Role)
    role?: Role;
}
