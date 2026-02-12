import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
}
