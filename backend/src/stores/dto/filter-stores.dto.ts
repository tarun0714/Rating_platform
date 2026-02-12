import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FilterStoresDto {
    @ApiPropertyOptional({ description: 'Filter by store name' })
    @IsOptional()
    @IsString()
    name?: string;

    @ApiPropertyOptional({ description: 'Filter by address' })
    @IsOptional()
    @IsString()
    address?: string;
}
