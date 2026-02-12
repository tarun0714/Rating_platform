import { IsEmail, IsString, MinLength, MaxLength, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateStoreDto {
    @ApiProperty({ example: 'Electronics Store Premium Shop', minLength: 20, maxLength: 60 })
    @IsString()
    @MinLength(20, { message: 'Store name must be at least 20 characters long' })
    @MaxLength(60, { message: 'Store name must not exceed 60 characters' })
    name: string;

    @ApiProperty({ example: 'store@example.com' })
    @IsEmail({}, { message: 'Please provide a valid email address' })
    email: string;

    @ApiProperty({ example: '456 Commerce Street, Business District, City, ZIP', required: false, maxLength: 400 })
    @IsOptional()
    @IsString()
    @MaxLength(400, { message: 'Address must not exceed 400 characters' })
    address?: string;
}
