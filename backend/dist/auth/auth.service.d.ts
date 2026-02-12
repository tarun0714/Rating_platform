import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    register(registerDto: RegisterDto): Promise<{
        user: {
            email: string;
            name: string;
            address: string | null;
            role: import(".prisma/client").$Enums.Role;
            createdAt: Date;
            id: number;
            storeId: number | null;
        };
        access_token: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        user: {
            email: string;
            name: string;
            address: string | null;
            role: import(".prisma/client").$Enums.Role;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            storeId: number | null;
        };
        access_token: string;
    }>;
    validateUser(userId: number): Promise<{
        email: string;
        name: string;
        address: string | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        id: number;
        storeId: number | null;
    } | null>;
    private generateToken;
}
