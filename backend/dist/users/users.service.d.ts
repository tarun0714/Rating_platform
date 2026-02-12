import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from '../auth/dto/register.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { FilterUsersDto } from './dto/filter-users.dto';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(filters: FilterUsersDto): Promise<{
        email: string;
        name: string;
        address: string | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        storeId: number | null;
    }[]>;
    findOne(id: number): Promise<{
        store: {
            email: string;
            name: string;
            address: string | null;
            id: number;
        } | null;
        email: string;
        name: string;
        address: string | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        ratings: {
            store: {
                name: string;
            };
            rating: number;
            createdAt: Date;
            id: number;
            storeId: number;
        }[];
        id: number;
        storeId: number | null;
    }>;
    create(createUserDto: RegisterDto): Promise<{
        email: string;
        name: string;
        address: string | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        id: number;
        storeId: number | null;
    }>;
    updatePassword(userId: number, updatePasswordDto: UpdatePasswordDto): Promise<{
        message: string;
    }>;
}
