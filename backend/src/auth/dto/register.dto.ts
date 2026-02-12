import { IsEmail, IsString, MinLength, MaxLength, Matches, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '@prisma/client';

export class RegisterDto {
    @ApiProperty({ example: 'John Doe Smith Johnson', minLength: 20, maxLength: 60 })
    @IsString()
    @MinLength(20, { message: 'Name must be at least 20 characters long' })
    @MaxLength(60, { message: 'Name must not exceed 60 characters' })
    name: string;

    @ApiProperty({ example: 'user@example.com' })
    @IsEmail({}, { message: 'Please provide a valid email address' })
    email: string;

    @ApiProperty({ example: 'Password123!', minLength: 8, maxLength: 16 })
    @IsString()
    @MinLength(8, { message: 'Password must be at least 8 characters long' })
    @MaxLength(16, { message: 'Password must not exceed 16 characters' })
    @Matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>])/, {
        message: 'Password must contain at least one uppercase letter and one special character',
    })
    password: string;

    @ApiProperty({ example: '123 Main Street, City, State, ZIP Code', required: false, maxLength: 400 })
    @IsOptional()
    @IsString()
    @MaxLength(400, { message: 'Address must not exceed 400 characters' })
    address?: string;

    @ApiProperty({ enum: Role, default: Role.USER, required: false })
    @IsOptional()
    @IsEnum(Role)
    role?: Role;
}
