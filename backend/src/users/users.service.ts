import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from '../auth/dto/register.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { FilterUsersDto } from './dto/filter-users.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    async findAll(filters: FilterUsersDto) {
        const where: any = {};

        if (filters.name) {
            where.name = { contains: filters.name, mode: 'insensitive' };
        }

        if (filters.email) {
            where.email = { contains: filters.email, mode: 'insensitive' };
        }

        if (filters.address) {
            where.address = { contains: filters.address, mode: 'insensitive' };
        }

        if (filters.role) {
            where.role = filters.role;
        }

        const users = await this.prisma.user.findMany({
            where,
            select: {
                id: true,
                name: true,
                email: true,
                address: true,
                role: true,
                storeId: true,
                createdAt: true,
                updatedAt: true,
            },
            orderBy: { createdAt: 'desc' },
        });

        return users;
    }

    async findOne(id: number) {
        const user = await this.prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                name: true,
                email: true,
                address: true,
                role: true,
                storeId: true,
                store: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        address: true,
                    },
                },
                ratings: {
                    select: {
                        id: true,
                        rating: true,
                        storeId: true,
                        store: {
                            select: {
                                name: true,
                            },
                        },
                        createdAt: true,
                    },
                    orderBy: { createdAt: 'desc' },
                },
                createdAt: true,
                updatedAt: true,
            },
        });

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return user;
    }

    async create(createUserDto: RegisterDto) {
        const { password, ...userData } = createUserDto;
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await this.prisma.user.create({
            data: {
                ...userData,
                password: hashedPassword,
            },
            select: {
                id: true,
                name: true,
                email: true,
                address: true,
                role: true,
                storeId: true,
                createdAt: true,
            },
        });

        return user;
    }

    async updatePassword(userId: number, updatePasswordDto: UpdatePasswordDto) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user) {
            throw new NotFoundException('User not found');
        }

        // Verify old password
        const isOldPasswordValid = await bcrypt.compare(
            updatePasswordDto.oldPassword,
            user.password,
        );

        if (!isOldPasswordValid) {
            throw new UnauthorizedException('Current password is incorrect');
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(updatePasswordDto.newPassword, 10);

        // Update password
        await this.prisma.user.update({
            where: { id: userId },
            data: { password: hashedPassword },
        });

        return { message: 'Password updated successfully' };
    }
}
